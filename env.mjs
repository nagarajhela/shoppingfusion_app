import { z } from "zod";

/**
 * ShopFusion OS Environment Validation
 * Ensures the application fails fast at build/boot time if critical secrets are missing.
 */

const serverSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1, "Missing SUPABASE_SERVICE_ROLE_KEY"),
  STRIPE_SECRET_KEY: z.string().startsWith("sk_", "Stripe Secret Key must start with sk_"),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith("whsec_", "Stripe Webhook Secret must start with whsec_"),
  KAFKA_BROKERS: z.string().optional(),
  OPENAI_API_KEY: z.string().startsWith("sk-", "OpenAI Key must start with sk-").optional(),
});

const clientSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url("Must be a valid URL"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1, "Missing SUPABASE_ANON_KEY"),
});

// Process.env validation logic
const processEnv = {
  NODE_ENV: process.env.NODE_ENV,
  SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET,
  KAFKA_BROKERS: process.env.KAFKA_BROKERS,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

const merged = serverSchema.merge(clientSchema);

// This function throws an error and crashes the build/server if env vars are invalid
const parsed = merged.safeParse(processEnv);

if (!parsed.success) {
  console.error(
    "❌ Invalid environment variables:",
    parsed.error.flatten().fieldErrors,
  );
  throw new Error("Invalid environment variables");
}

export const env = parsed.data;
