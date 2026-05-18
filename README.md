# 🛒 ShopFusion — AI-Powered Hyperlocal Multi-Vendor Commerce Platform

ShopFusion is a modern, high-fidelity, full-stack Next.js 14 super-app designed to unify hyperlocal shopping experiences. Users can purchase groceries, order food delivery from local restaurants, buy electronics, and schedule rides — all grouped into a single unified checkout, split by vendor location, and processed securely via Stripe.

---

## ✨ Features & Architecture

### 🔑 1. Secure Authentication & Edge Middleware
- Integrated secure authentication utilizing **Supabase Auth**.
- Implemented **Edge Middleware protection** to restrict access to portals (`/dashboard/seller`, `/dashboard/admin`, etc.) based on active session tokens.
- Secure fallback structures to decode session payload tokens seamlessly in local development.

### 📦 2. Hyperlocal Order Split System
- Dynamic cart engine splits user transactions into dedicated hyperlocal order waves by vendor and category.
- Connects orders immediately to nearby delivery riders.

### 💳 3. Stripe Payment Gateway
- End-to-end payment integration using the **Stripe SDK** creating verified `PaymentIntent` sessions.
- Secure, production-ready Stripe Webhook endpoint (`/api/webhooks/stripe`) listens for transaction events and automatically transitions order statuses in the database from `'pending'` to `'paid'` in real-time.

### 🖼️ 4. Multi-Vendor Inventory & Storage
- Fully functional **Seller Portal** supporting direct drag-and-drop product catalog creation.
- Streamlined image upload directly to the **Supabase Storage** `product-images` bucket.
- Optimized optimistic UI updates on inventory stock adjustments (`+` / `-`) for a zero-lag user experience.

### 📊 5. Real-Time Admin Analytics & AI Fraud Engine
- Dynamic analytics dashboard fetching live revenue aggregates, active user counts, and order statistics directly from Postgres.
- Connected via **Postgres CDC (Change Data Capture)** WebSocket channels to push real-time updates as purchases happen.
- Integrated AI Fraud Risk evaluation flagging suspicious checkout attempts based on purchase volumes.

---

## 💻 Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Database & Backend Services**: [Supabase](https://supabase.com/) (Postgres DB, RLS policies, CDC WebSockets, Storage buckets)
- **Payment Processing**: [Stripe](https://stripe.com/)
- **UI Styling**: Vanilla CSS / Tailwind CSS
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Folder Structure

```text
├── app/
│   ├── api/
│   │   ├── cart/unified/route.ts      # Unified checkout & Stripe gateway
│   │   └── webhooks/stripe/route.ts   # Stripe Webhook payment receiver
│   ├── dashboard/
│   │   ├── admin/page.tsx             # Real-time WebSocket admin statistics
│   │   └── seller/page.tsx            # Catalog manager & photo uploader
│   ├── product/[id]/page.tsx          # Product detail page
│   ├── globals.css                    # Core styles & design tokens
│   └── page.tsx                       # Homepage & Curated recommendations
├── components/
│   ├── Hero.tsx                       # Stunning gradient UI entry
│   └── Navbar.tsx                     # Responsive navigation bar
├── supabase/
│   └── migrations/                    # Database DDL structure
├── tsconfig.json                      # Type configuration
└── package.json                       # Dependencies & build scripts
```

---

## 🚀 Installation & Local Launch

### Prerequisites
- Node.js (v18.x or later)
- Supabase Project
- Stripe Developer Account

### 1. Clone & Setup Workspace
```bash
git clone https://github.com/nagarajhela/shoppingfusion_app.git
cd shoppingfusion_app
```

### 2. Configure Environment `.env`
Create a `.env` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-public-anon-key
SUPABASE_JWT_SECRET=your-supabase-jwt-secret-key
STRIPE_SECRET_KEY=sk_test_your_secret_stripe_key
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_signing_secret
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Database Setup (Supabase)
Execute these configurations inside your Supabase SQL Editor:
- Redefine custom roles query check:
  ```sql
  CREATE OR REPLACE FUNCTION public.user_role()
  RETURNS text AS $$
    SELECT role::text FROM public.users WHERE id = auth.uid();
  $$ LANGUAGE sql STABLE SECURITY DEFINER;
  ```
- Set up the public storage bucket named `product-images` and enable insert/read RLS policies.

### 5. Launch Local Dev Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔮 Future Improvements
1. **Interactive Delivery Tracking**: Connect rider coordinates using live Mapbox interfaces.
2. **Dynamic Product Recommendations**: Connect OpenAI or local LLM pipelines to evaluate and recommend matches to users.
3. **Multi-Currency Support**: Expand the checkout endpoint to handle global Stripe payments in local denominations.

---

## 📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

---

## ✍️ Author
- **Nagaraj Hela** — [GitHub](https://github.com/nagarajhela)
