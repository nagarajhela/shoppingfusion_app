import { z } from "zod";

// ----------------------------------------------------
// CORE DOMAIN TYPES (Zod Schemas)
// ----------------------------------------------------

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  role: z.enum(["customer", "seller", "rider", "admin", "superadmin"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const ProductSchema = z.object({
  id: z.string().uuid(),
  sellerId: z.string().uuid(),
  title: z.string().min(3).max(100),
  description: z.string().max(1000),
  price: z.number().positive(),
  stockQuantity: z.number().int().min(0),
  category: z.enum(["food", "grocery", "electronics", "fashion", "pharmacy"]),
  images: z.array(z.string().url()).min(1),
  isActive: z.boolean().default(true),
});

export const OrderItemSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive(),
  priceAtTime: z.number().positive(),
});

export const OrderSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  status: z.enum(["pending", "paid", "processing", "out_for_delivery", "delivered", "cancelled", "refunded"]),
  totalAmount: z.number().positive(),
  items: z.array(OrderItemSchema).min(1),
  paymentIntentId: z.string().optional(),
  createdAt: z.string().datetime(),
});

export const SubscriptionPlanSchema = z.object({
  id: z.string().uuid(),
  tier: z.enum(["basic", "pro", "enterprise"]),
  monthlyPrice: z.number().nonnegative(),
  features: z.array(z.string()),
});

// ----------------------------------------------------
// INFERRED TYPES FOR STRICT COMPILER SAFETY
// ----------------------------------------------------
export type User = z.infer<typeof UserSchema>;
export type Product = z.infer<typeof ProductSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type OrderItem = z.infer<typeof OrderItemSchema>;
export type SubscriptionPlan = z.infer<typeof SubscriptionPlanSchema>;
