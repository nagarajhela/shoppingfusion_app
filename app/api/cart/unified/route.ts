import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase Admin Client for secure API operations
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { userId, items, paymentMethodId, userLocation } = await req.json();

    if (!userId || !items || items.length === 0) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    // 1. Validate Stock & Pricing via Supabase
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const { data: product, error } = await supabaseAdmin
        .from('products')
        .select('id, price, seller_id, stock_quantity')
        .eq('id', item.productId)
        .single();

      if (error || !product) throw new Error(`Product ${item.productId} not found`);
      if (product.stock_quantity < item.quantity) throw new Error(`Insufficient stock for ${item.productId}`);

      totalAmount += product.price * item.quantity;
      validatedItems.push({ ...item, price: product.price, sellerId: product.seller_id });
    }

    // 2. Process Payment via Stripe/Razorpay (Simulated here)
    // const paymentIntent = await stripe.paymentIntents.create({ amount: totalAmount * 100, currency: 'usd' });
    const fakePaymentIntentId = `pi_${Math.random().toString(36).substring(7)}`;

    // 3. Create Master Order
    const { data: order, error: orderError } = await supabaseAdmin
      .from('orders')
      .insert({
        user_id: userId,
        total_amount: totalAmount,
        status: 'paid',
        payment_intent_id: fakePaymentIntentId,
        delivery_address: userLocation
      })
      .select()
      .single();

    if (orderError) throw orderError;

    // 4. Split Orders by Seller & Insert Order Items
    const orderItemsToInsert = validatedItems.map(item => ({
      order_id: order.id,
      product_id: item.productId,
      seller_id: item.sellerId,
      quantity: item.quantity,
      price_at_time: item.price,
      status: 'pending'
    }));

    await supabaseAdmin.from('order_items').insert(orderItemsToInsert);

    // 5. Trigger Realtime Delivery Request (Uber-style dispatch)
    // Creates a delivery job that nearby riders will see instantly
    await supabaseAdmin.from('deliveries').insert({
      order_id: order.id,
      status: 'assigned', // In reality, 'searching_for_rider'
      estimated_arrival: new Date(Date.now() + 30 * 60000).toISOString() // ETA +30 mins
    });

    // 6. Deduct Stock
    for (const item of validatedItems) {
      await supabaseAdmin.rpc('decrement_stock', {
        p_id: item.productId,
        qty: item.quantity
      });
    }

    // 7. Push Notification to User (Simulated Expo Push)
    // await sendExpoPushToken(user.push_token, "Unified Order Confirmed! ✨", "Your food and electronics are being prepared.");

    return NextResponse.json({ 
      success: true, 
      orderId: order.id, 
      totalAmount,
      message: "Unified Order processed successfully across multiple sellers." 
    }, { status: 200 });

  } catch (error: any) {
    console.error("Unified Checkout Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
