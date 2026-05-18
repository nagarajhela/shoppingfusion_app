import { createClient } from "@supabase/supabase-js";
import { Order, OrderSchema } from "../types/schema";

// Ensure server-side initialization only
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * OrderRepository handles all database interactions for the Order aggregate.
 * Enforces clean architecture by abstracting Supabase logic away from controllers.
 */
export class OrderRepository {
  
  /**
   * Fetches an order by ID and validates its shape using Zod.
   */
  async findById(orderId: string): Promise<Order | null> {
    const { data, error } = await supabaseAdmin
      .from('orders')
      .select('*, items:order_items(*)')
      .eq('id', orderId)
      .single();

    if (error || !data) {
      console.error(`[OrderRepository] Failed to find order ${orderId}:`, error?.message);
      return null;
    }

    try {
      // Enforce strict runtime validation
      return OrderSchema.parse(data);
    } catch (validationError) {
      console.error(`[OrderRepository] Data corruption detected for order ${orderId}:`, validationError);
      throw new Error("Invalid order data shape returned from database.");
    }
  }

  /**
   * Creates a new order in a transaction-safe manner using an RPC call.
   */
  async create(orderPayload: Omit<Order, 'id' | 'createdAt'>): Promise<string> {
    // We use a Postgres function (RPC) to handle the multi-table insert (orders + order_items)
    // to ensure Atomicity and consistency.
    const { data: newOrderId, error } = await supabaseAdmin.rpc('create_order_transaction', {
      payload: orderPayload
    });

    if (error) {
      console.error(`[OrderRepository] Failed to create order:`, error);
      throw new Error("Database transaction failed during order creation.");
    }

    return newOrderId;
  }

  /**
   * Updates order status (e.g., after successful Stripe webhook)
   */
  async updateStatus(orderId: string, status: Order["status"]): Promise<void> {
    const { error } = await supabaseAdmin
      .from('orders')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', orderId);

    if (error) {
      console.error(`[OrderRepository] Failed to update status for order ${orderId}:`, error);
      throw new Error("Failed to update order status.");
    }
  }
}
