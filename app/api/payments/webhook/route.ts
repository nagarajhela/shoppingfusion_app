import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { OrderRepository } from "../../../../repositories/order.repository";

// ----------------------------------------------------
// ENTERPRISE STRIPE WEBHOOK HANDLER
// ----------------------------------------------------

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-04-10",
  typescript: true,
});

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;
const orderRepo = new OrderRepository();

export async function POST(req: NextRequest) {
  const payload = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    console.error("[Stripe Webhook] Missing signature header");
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    // Cryptographically verify the webhook payload to prevent spoofing
    event = stripe.webhooks.constructEvent(payload, signature, endpointSecret);
  } catch (err: any) {
    console.error(`[Stripe Webhook] Verification failed: ${err.message}`);
    // Security: Return generic 400 to avoid leaking validation details to attackers
    return NextResponse.json({ error: "Webhook Error" }, { status: 400 });
  }

  try {
    // ----------------------------------------------------
    // EVENT ROUTING & HANDLING
    // ----------------------------------------------------
    switch (event.type) {
      
      case "payment_intent.succeeded": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const orderId = paymentIntent.metadata?.orderId;
        
        if (!orderId) {
          console.error(`[Stripe Webhook] PaymentIntent ${paymentIntent.id} missing orderId metadata.`);
          break; // Don't throw, just acknowledge to Stripe so it doesn't retry endlessly
        }

        console.log(`[Stripe Webhook] 💰 Payment succeeded for Order ${orderId}`);
        await orderRepo.updateStatus(orderId, "paid");
        
        // Trigger event bus here (e.g., Kafka) to notify Delivery Agent
        // globalEventBus.emit('commerce.order.paid', { orderId });
        break;
      }

      case "payment_intent.payment_failed": {
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const orderId = paymentIntent.metadata?.orderId;
        const declineReason = paymentIntent.last_payment_error?.message;

        if (orderId) {
          console.warn(`[Stripe Webhook] ❌ Payment failed for Order ${orderId}. Reason: ${declineReason}`);
          await orderRepo.updateStatus(orderId, "cancelled"); // Or 'payment_failed' if added to schema
        }
        break;
      }

      case "customer.subscription.created":
      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        // Handling SAAS Monetization (Premium Memberships / Seller Plans)
        const subscription = event.data.object as Stripe.Subscription;
        console.log(`[Stripe Webhook] 🔄 Subscription ${subscription.id} status changed to ${subscription.status}`);
        // await subscriptionRepo.syncStatus(subscription.id, subscription.status);
        break;
      }

      default:
        console.log(`[Stripe Webhook] Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err: any) {
    console.error(`[Stripe Webhook] Processing Error:`, err);
    // Returning 500 tells Stripe to retry this webhook later (resilience)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
