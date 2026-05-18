import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import Stripe from "stripe";

// Initialize Stripe client
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_mockstripekey54321", {
  apiVersion: "2024-04-10",
  typescript: true,
});

// Initialize Supabase Client using the public Anon Key (fully permitted via our MVP RLS policies)
const supabaseClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(req: NextRequest) {
  try {
    const { userId, items, userLocation } = await req.json();

    if (!userId || !items || items.length === 0) {
      return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
    }

    // 1. Validate Stock & Pricing via Supabase
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const { data: product, error } = await supabaseClient
        .from('products')
        .select('id, price, seller_id, stock_quantity')
        .eq('id', item.productId)
        .single();

      if (error || !product) throw new Error(`Product ${item.productId} not found`);
      if (product.stock_quantity < item.quantity) throw new Error(`Insufficient stock for ${item.productId}`);

      totalAmount += product.price * item.quantity;
      validatedItems.push({ ...item, price: product.price, sellerId: product.seller_id });
    }

    // 2. Process Payment via Stripe
    let paymentIntentId = `pi_${Math.random().toString(36).substring(7)}`;
    let clientSecret = "";

    try {
      if (process.env.STRIPE_SECRET_KEY && !process.env.STRIPE_SECRET_KEY.includes("mock")) {
        const paymentIntent = await stripe.paymentIntents.create({
          amount: Math.round(totalAmount * 100), // Amount in cents
          currency: 'usd',
          metadata: { userId },
        });
        paymentIntentId = paymentIntent.id;
        clientSecret = paymentIntent.client_secret || "";
      } else {
        console.warn("[Stripe Integration] 💳 Running in simulated/mock mode. Add a real sk_test_ Stripe key to .env for real Gateway payments.");
      }
    } catch (paymentError: any) {
      console.error("Stripe payment intent creation failed:", paymentError);
      throw new Error(`Payment processing failed: ${paymentError.message}`);
    }

    // 3. Create Master Order
    const { data: order, error: orderError } = await supabaseClient
      .from('orders')
      .insert({
        user_id: userId,
        total_amount: totalAmount,
        status: process.env.STRIPE_SECRET_KEY?.includes("mock") ? 'paid' : 'pending', // paid instantly in mock mode, pending in Stripe mode
        payment_intent_id: paymentIntentId,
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

    const { error: itemsError } = await supabaseClient.from('order_items').insert(orderItemsToInsert);
    if (itemsError) throw itemsError;

    // 5. Trigger Realtime Delivery Request
    const { error: deliveryError } = await supabaseClient.from('deliveries').insert({
      order_id: order.id,
      status: 'assigned',
      estimated_arrival: new Date(Date.now() + 30 * 60000).toISOString()
    });
    if (deliveryError) throw deliveryError;

    // 6. Deduct Stock
    for (const item of validatedItems) {
      const { error: rpcError } = await supabaseClient.rpc('decrement_stock', {
        p_id: item.productId,
        qty: item.quantity
      });
      if (rpcError) {
        console.error("Failed to decrement stock via RPC:", rpcError);
        // Fail-safe manual stock decrement in case RPC trigger permissions differ in client context
        await supabaseClient
          .from('products')
          .update({ stock_quantity: Math.max(0, item.stock_quantity - item.quantity) })
          .eq('id', item.productId);
      }
    }

    return NextResponse.json({ 
      success: true, 
      orderId: order.id, 
      totalAmount,
      paymentIntentId,
      clientSecret,
      message: "Order placed and synchronized across all sellers." 
    }, { status: 200 });

  } catch (error: any) {
    console.error("Unified Checkout Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
