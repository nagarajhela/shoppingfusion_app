-- ==============================================================================
-- SHOPFUSION OS: SECURE RPC FUNCTIONS
-- ==============================================================================
-- Moves critical business logic to the database layer to ensure atomicity,
-- prevent race conditions, and enforce authorization at the lowest level.

-- 1. Secure Unified Order Creation (Transaction Safe)
CREATE OR REPLACE FUNCTION create_order_transaction(payload json)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER -- Runs with elevated privileges to orchestrate the insert
AS $$
DECLARE
  new_order_id uuid;
  item json;
  total_calc decimal := 0;
  product_record record;
BEGIN
  -- Validate Auth: Only authenticated customers can place orders
  IF auth.user_role() != 'customer' THEN
    RAISE EXCEPTION 'Unauthorized: Only customers can place orders.';
  END IF;

  -- 1. Calculate and Verify Totals, Check Stock Lock (Row-level lock to prevent race conditions)
  FOR item IN SELECT * FROM json_array_elements(payload->'items')
  LOOP
    -- FOR UPDATE locks the product row so no one else can buy it simultaneously
    SELECT price, stock_quantity, seller_id INTO product_record 
    FROM public.products 
    WHERE id = (item->>'productId')::uuid 
    FOR UPDATE;

    IF product_record IS NULL THEN
      RAISE EXCEPTION 'Product % not found.', item->>'productId';
    END IF;

    IF product_record.stock_quantity < (item->>'quantity')::int THEN
      RAISE EXCEPTION 'Insufficient stock for product %.', item->>'productId';
    END IF;

    total_calc := total_calc + (product_record.price * (item->>'quantity')::int);
  END LOOP;

  -- 2. Insert Master Order
  INSERT INTO public.orders (user_id, status, total_amount, payment_intent_id)
  VALUES (auth.uid(), 'pending', total_calc, payload->>'paymentIntentId')
  RETURNING id INTO new_order_id;

  -- 3. Insert Order Items and Deduct Stock
  FOR item IN SELECT * FROM json_array_elements(payload->'items')
  LOOP
    SELECT price, seller_id INTO product_record FROM public.products WHERE id = (item->>'productId')::uuid;

    INSERT INTO public.order_items (order_id, product_id, seller_id, quantity, price_at_time, status)
    VALUES (
      new_order_id, 
      (item->>'productId')::uuid, 
      product_record.seller_id, 
      (item->>'quantity')::int, 
      product_record.price, 
      'pending'
    );

    -- Deduct stock
    UPDATE public.products 
    SET stock_quantity = stock_quantity - (item->>'quantity')::int
    WHERE id = (item->>'productId')::uuid;
  END LOOP;

  RETURN new_order_id;
END;
$$;


-- 2. Apply Dynamic Pricing (Only allowed by AI Service Role)
CREATE OR REPLACE FUNCTION apply_dynamic_pricing(p_product_id uuid, new_multiplier float)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Validate Auth: Only the AI Swarm (Service Role) can dynamically alter global pricing
  IF auth.user_role() != 'ai_service' THEN
    RAISE EXCEPTION 'Unauthorized: Dynamic pricing requires AI Service clearance.';
  END IF;

  -- Update price
  UPDATE public.products
  SET price = price * new_multiplier, updated_at = NOW()
  WHERE id = p_product_id;
  
  -- Audit log
  INSERT INTO public.analytics_events (event_type, reference_id, metadata)
  VALUES ('dynamic_pricing_applied', p_product_id, json_build_object('multiplier', new_multiplier));
END;
$$;
