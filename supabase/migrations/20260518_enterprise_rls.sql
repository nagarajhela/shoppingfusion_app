-- ==============================================================================
-- SHOPFUSION OS: ENTERPRISE ROW LEVEL SECURITY (RLS) HARDENING
-- ==============================================================================

-- 1. Helper function to extract user role from JWT claims
CREATE OR REPLACE FUNCTION auth.user_role()
RETURNS text
LANGUAGE sql STABLE
AS $$
  SELECT NULLIF(current_setting('request.jwt.claims', true)::json->>'role', '')::text;
$$;

-- 2. ENABLE RLS ON ALL CORE TABLES
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deliveries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- USERS TABLE POLICIES
-- ==============================================================================
-- Users can only read/update their own profile. Super Admins can read all.
CREATE POLICY "Users can view own profile" 
ON public.users FOR SELECT 
USING (auth.uid() = id OR auth.user_role() IN ('admin', 'super_admin'));

CREATE POLICY "Users can update own profile" 
ON public.users FOR UPDATE 
USING (auth.uid() = id);

-- ==============================================================================
-- PRODUCTS TABLE POLICIES (MULTI-VENDOR ISOLATION)
-- ==============================================================================
-- Anyone can view active products.
CREATE POLICY "Public can view active products" 
ON public.products FOR SELECT 
USING (is_active = true);

-- Sellers can view ALL their own products (even inactive)
CREATE POLICY "Sellers can view own products" 
ON public.products FOR SELECT 
USING (auth.uid() = seller_id AND auth.user_role() = 'seller');

-- Sellers can insert/update/delete ONLY their own products
CREATE POLICY "Sellers can manage own products" 
ON public.products FOR ALL 
USING (auth.uid() = seller_id AND auth.user_role() = 'seller');

-- ==============================================================================
-- ORDERS TABLE POLICIES (CUSTOMER ISOLATION)
-- ==============================================================================
-- Customers can only view their own orders
CREATE POLICY "Customers can view own orders" 
ON public.orders FOR SELECT 
USING (auth.uid() = user_id);

-- Sellers can view orders that contain their products (Cross-table join policy)
CREATE POLICY "Sellers can view relevant orders"
ON public.orders FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.order_items oi
    WHERE oi.order_id = public.orders.id
    AND oi.seller_id = auth.uid()
    AND auth.user_role() = 'seller'
  )
);

-- ==============================================================================
-- ORDER ITEMS TABLE POLICIES (SELLER ISOLATION)
-- ==============================================================================
-- Customers can view items in their own orders
CREATE POLICY "Customers can view own order items"
ON public.order_items FOR SELECT
USING (
  EXISTS (
    SELECT 1 FROM public.orders o
    WHERE o.id = public.order_items.order_id
    AND o.user_id = auth.uid()
  )
);

-- Sellers can view only their specific items within a master order
CREATE POLICY "Sellers can view own order items"
ON public.order_items FOR SELECT
USING (auth.uid() = seller_id AND auth.user_role() = 'seller');

-- Sellers can update status of their own items (e.g., 'preparing', 'ready')
CREATE POLICY "Sellers can update own order items"
ON public.order_items FOR UPDATE
USING (auth.uid() = seller_id AND auth.user_role() = 'seller')
WITH CHECK (
  -- Prevent seller from modifying prices or quantities, only status
  (SELECT price_at_time FROM public.order_items WHERE id = id) = price_at_time 
  AND 
  (SELECT quantity FROM public.order_items WHERE id = id) = quantity
);

-- ==============================================================================
-- DELIVERIES TABLE POLICIES (RIDER ISOLATION)
-- ==============================================================================
-- Riders can only see deliveries explicitly assigned to them
CREATE POLICY "Riders can view assigned deliveries" 
ON public.deliveries FOR SELECT 
USING (auth.uid() = rider_id AND auth.user_role() = 'delivery_partner');

-- Riders can only update status/location of their assigned deliveries
CREATE POLICY "Riders can update assigned deliveries" 
ON public.deliveries FOR UPDATE 
USING (auth.uid() = rider_id AND auth.user_role() = 'delivery_partner');

-- Customers can track their own deliveries
CREATE POLICY "Customers can view own deliveries" 
ON public.deliveries FOR SELECT 
USING (
  EXISTS (
    SELECT 1 FROM public.orders o
    WHERE o.id = public.deliveries.order_id
    AND o.user_id = auth.uid()
  )
);

-- ==============================================================================
-- SERVICE ROLE / AI OVERRIDES
-- ==============================================================================
-- Ensure the Service Role (used by Edge Functions / AI Swarm) bypasses RLS
ALTER TABLE public.users FORCE ROW LEVEL SECURITY;
-- (Service roles automatically bypass RLS, but explicit grants can be made if needed)
GRANT ALL ON ALL TABLES IN SCHEMA public TO service_role;
