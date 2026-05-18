"use client";

import { motion, AnimatePresence } from "framer-motion";
import { 
  LineChart, 
  LayoutDashboard, 
  Package, 
  ShoppingBag, 
  Settings, 
  Bell, 
  Plus, 
  Trash2, 
  ChevronUp, 
  LogOut, 
  Lock, 
  Mail, 
  Loader2,
  RefreshCw 
} from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/services/supabase";

type Product = {
  id: string;
  title: string;
  price: number;
  stock_quantity: number;
  is_active: boolean;
  image_url?: string;
  created_at: string;
};

export default function SellerDashboard() {
  // Navigation & Tab State
  const [activeTab, setActiveTab] = useState<"Overview" | "Products" | "Orders" | "Analytics" | "Settings">("Overview");

  // Auth & Session State
  const [session, setSession] = useState<any>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [email, setEmail] = useState("seller@shopfusion.com");
  const [password, setPassword] = useState("password123");
  const [authError, setAuthError] = useState("");
  const [submittingAuth, setSubmittingAuth] = useState(false);

  // Database / CRUD state
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Add Product Form State
  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newStock, setNewStock] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  // 1. Session check on load
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoadingAuth(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Fetch Products and setup Realtime subscription
  useEffect(() => {
    if (!session) return;

    fetchProducts();

    // Enable Realtime Sync
    const channel = supabase
      .channel(`realtime-products-seller-${session.user.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "products",
          filter: `seller_id=eq.${session.user.id}`,
        },
        (payload) => {
          console.log("Realtime change detected:", payload);
          if (payload.eventType === "INSERT") {
            setProducts((prev) => [payload.new as Product, ...prev]);
          } else if (payload.eventType === "DELETE") {
            setProducts((prev) => prev.filter((p) => p.id !== payload.old.id));
          } else if (payload.eventType === "UPDATE") {
            setProducts((prev) =>
              prev.map((p) => (p.id === payload.new.id ? (payload.new as Product) : p))
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [session]);

  const fetchProducts = async () => {
    setLoadingData(true);
    try {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("seller_id", session.user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (err: any) {
      console.error("Error fetching products:", err.message);
    } finally {
      setLoadingData(false);
    }
  };

  // Auth Operations
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingAuth(true);
    setAuthError("");
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      setSession(data.session);
    } catch (err: any) {
      setAuthError(err.message || "Invalid login credentials.");
    } finally {
      setSubmittingAuth(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setProducts([]);
  };

  // CRUD Operations
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice || !newStock) return;

    setUploadingImage(true);
    try {
      let uploadedImageUrl = null;
      if (imageFile) {
        const fileExt = imageFile.name.split('.').pop();
        const fileName = `${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${session.user.id}/${fileName}`;
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('product-images')
          .upload(filePath, imageFile);
          
        if (uploadError) throw uploadError;
        
        const { data: { publicUrl } } = supabase.storage
          .from('product-images')
          .getPublicUrl(filePath);
          
        uploadedImageUrl = publicUrl;
      }

      const { error } = await supabase.from("products").insert([
        {
          title: newTitle,
          price: parseFloat(newPrice),
          stock_quantity: parseInt(newStock),
          seller_id: session.user.id,
          is_active: true,
          image_url: uploadedImageUrl,
        },
      ]);

      if (error) throw error;

      // Reset form
      setNewTitle("");
      setNewPrice("");
      setNewStock("");
      setImageFile(null);
      setShowAddForm(false);
      
      // Force refresh
      fetchProducts();
    } catch (err: any) {
      alert("Error adding product: " + err.message);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw error;
      
      // Update state locally in case realtime latency exists
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      alert("Error deleting product: " + err.message);
    }
  };

  const handleUpdateStock = async (id: string, currentStock: number, delta: number) => {
    const nextStock = Math.max(0, currentStock + delta);
    
    // Optimistic UI state update for instant client-side feedback
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock_quantity: nextStock } : p))
    );

    try {
      const { error } = await supabase
        .from("products")
        .update({ stock_quantity: nextStock })
        .eq("id", id);
      if (error) throw error;
    } catch (err: any) {
      alert("Error updating stock: " + err.message);
      // Rollback to previous state on failure
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, stock_quantity: currentStock } : p))
      );
    }
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center text-white">
        <Loader2 size={36} className="animate-spin text-[#A855F7]" />
      </div>
    );
  }

  // PROTECTION: If no session exists, render a clean, high-fidelity auth entry screen
  if (!session) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center p-6 relative overflow-hidden font-sans">
        <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] bg-[#7C3AED]/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] bg-[#00D9FF]/10 blur-[120px] rounded-full pointer-events-none"></div>

        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="max-w-md w-full bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-3xl relative z-10"
        >
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center font-bold text-xl mx-auto mb-4">
              S
            </div>
            <h2 className="text-2xl font-black tracking-tight">Seller Verification</h2>
            <p className="text-sm text-gray-400 mt-1">Authenticate to access the multi-vendor commerce hub.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-4 text-gray-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#A855F7] transition" 
                  placeholder="seller@shopfusion.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-4 text-gray-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:border-[#A855F7] transition" 
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {authError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl p-3 text-xs text-center font-medium">
                {authError}
              </div>
            )}

            <button 
              type="submit" 
              disabled={submittingAuth}
              className="w-full py-4 bg-gradient-to-r from-[#7C3AED] to-[#A855F7] hover:scale-[1.02] rounded-2xl font-bold text-sm text-white shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-transform flex items-center justify-center gap-2"
            >
              {submittingAuth ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Verifying Credentials...
                </>
              ) : (
                "Authenticate & Open Hub"
              )}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050816] text-white flex font-sans">
      
      {/* Sidebar Navigation */}
      <motion.aside 
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 bg-black/50 border-r border-white/10 p-6 flex flex-col backdrop-blur-xl z-20"
      >
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#A855F7] flex items-center justify-center font-bold">
            S
          </div>
          <span className="font-bold tracking-wider text-xl">SELLER<span className="text-[#A855F7]">HUB</span></span>
        </div>

        <nav className="flex-1 space-y-2">
          {[
            { name: "Overview", icon: <LayoutDashboard size={18} /> },
            { name: "Products", icon: <Package size={18} /> },
            { name: "Orders", icon: <ShoppingBag size={18} /> },
            { name: "Analytics", icon: <LineChart size={18} /> },
            { name: "Settings", icon: <Settings size={18} /> }
          ].map((item, i) => (
            <div 
              key={i}
              onClick={() => setActiveTab(item.name as any)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${
                activeTab === item.name 
                  ? 'bg-gradient-to-r from-[#7C3AED]/20 to-transparent text-white border-l-2 border-[#A855F7]' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              <span className="text-sm font-medium">{item.name}</span>
            </div>
          ))}
        </nav>

        {/* User profile & Logout */}
        <div className="mt-auto space-y-4">
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-3 rounded-xl">
            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${session.user.email}`} alt="Avatar" className="w-9 h-9 bg-black rounded-full" />
            <div className="overflow-hidden">
              <h5 className="text-xs font-bold truncate">{session.user.email}</h5>
              <span className="text-[10px] text-gray-400 tracking-wider uppercase font-bold text-[#A855F7]">Seller Role</span>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 border border-red-500/10"
          >
            <LogOut size={14} /> Log Out
          </button>
        </div>
      </motion.aside>

      {/* Main Dashboard Panel */}
      <main className="flex-1 p-8 overflow-y-auto relative">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, Hub Seller</h1>
            <p className="text-sm text-gray-400 mt-1">Here is what&apos;s happening with your store today.</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={fetchProducts}
              disabled={loadingData}
              className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition"
            >
              <RefreshCw size={16} className={`text-gray-300 ${loadingData ? 'animate-spin' : ''}`} />
            </button>
            <button className="relative w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition">
              <Bell size={18} className="text-gray-300" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#FF7A00] rounded-full border-2 border-[#050816]"></span>
            </button>
          </div>
        </header>

        {/* Tab Routing views */}
        <AnimatePresence mode="wait">
          {activeTab === "Overview" && (
            <motion.div 
              key="Overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6">
                {[
                  { label: "Today's Sales", value: `$${products.reduce((acc, p) => acc + (p.price * 5), 0).toFixed(2)}`, trend: "+14%" },
                  { label: "Active Products (Real)", value: products.length.toString(), trend: "Live" },
                  { label: "Total Inventory Stock", value: products.reduce((acc, p) => acc + p.stock_quantity, 0).toString(), trend: "Synced" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md relative overflow-hidden group hover:border-white/20 transition">
                    <h3 className="text-gray-400 text-sm font-medium">{stat.label}</h3>
                    <div className="flex items-end gap-3 mt-2">
                      <span className="text-3xl font-bold">{stat.value}</span>
                      <span className="text-[#00FF9D] text-xs font-bold flex items-center mb-1 bg-[#00FF9D]/10 px-1.5 py-0.5 rounded">
                        <ChevronUp size={12} /> {stat.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Connected Products Table */}
              <div className="grid grid-cols-3 gap-6">
                <div className="col-span-2 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md overflow-hidden flex flex-col">
                  <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/20">
                    <h2 className="font-bold">Managed Inventory</h2>
                    <button onClick={() => setActiveTab("Products")} className="text-xs text-[#00D9FF] hover:underline">Manage All</button>
                  </div>
                  <div className="p-6 flex-1">
                    {loadingData ? (
                      <div className="h-48 flex items-center justify-center">
                        <Loader2 className="animate-spin text-[#A855F7]" />
                      </div>
                    ) : products.length === 0 ? (
                      <div className="h-48 flex flex-col items-center justify-center text-gray-400 text-sm">
                        No products seeded. Use the Add Product form to create one!
                      </div>
                    ) : (
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="text-gray-400 border-b border-white/10">
                            <th className="pb-3 font-medium">Product</th>
                            <th className="pb-3 font-medium">Stock</th>
                            <th className="pb-3 font-medium">Price</th>
                            <th className="pb-3 font-medium text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.slice(0, 4).map((p) => (
                            <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                              <td className="py-4 font-medium flex items-center gap-3">
                                {p.image_url ? (
                                  <img src={p.image_url} alt={p.title} className="w-8 h-8 rounded object-cover" />
                                ) : (
                                  <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                                    <Package size={14} />
                                  </div>
                                )}
                                {p.title}
                              </td>
                              <td className="py-4">
                                <div className="flex items-center gap-2">
                                  <button onClick={() => handleUpdateStock(p.id, p.stock_quantity, -1)} className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-xs">-</button>
                                  <span className={`px-2 py-1 rounded text-xs font-bold ${p.stock_quantity < 10 ? 'bg-red-500/20 text-red-500' : 'bg-white/10'}`}>
                                    {p.stock_quantity}
                                  </span>
                                  <button onClick={() => handleUpdateStock(p.id, p.stock_quantity, 1)} className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded text-xs">+</button>
                                </div>
                              </td>
                              <td className="py-4 font-bold text-[#A855F7]">${p.price.toFixed(2)}</td>
                              <td className="py-4 text-right">
                                <button onClick={() => handleDeleteProduct(p.id)} className="text-red-500 hover:text-red-400 p-2">
                                  <Trash2 size={14} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                </div>

                {/* Quick Add Form */}
                <div className="col-span-1 space-y-6">
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                    <h3 className="font-bold text-sm mb-4 flex items-center gap-2 text-[#00D9FF]">
                      <Plus size={16} /> Add Product
                    </h3>
                    <form onSubmit={handleAddProduct} className="space-y-4">
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Title</label>
                        <input 
                          type="text" 
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#A855F7]" 
                          placeholder="Keychron K2"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Price ($)</label>
                          <input 
                            type="number" 
                            step="0.01"
                            value={newPrice}
                            onChange={(e) => setNewPrice(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#A855F7]" 
                            placeholder="99.99"
                            required
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Stock</label>
                          <input 
                            type="number" 
                            value={newStock}
                            onChange={(e) => setNewStock(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#A855F7]" 
                            placeholder="20"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Product Photo</label>
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={(e) => {
                            if (e.target.files && e.target.files.length > 0) {
                              setImageFile(e.target.files[0]);
                            }
                          }}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-3 text-xs focus:outline-none focus:border-[#A855F7] text-gray-400 file:mr-4 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20" 
                        />
                      </div>
                      <button 
                        type="submit" 
                        disabled={uploadingImage}
                        className="w-full py-2.5 bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-xs font-bold rounded-xl hover:scale-[1.02] transition flex items-center justify-center gap-2"
                      >
                        {uploadingImage ? (
                          <>
                            <Loader2 size={12} className="animate-spin" /> Uploading & Saving...
                          </>
                        ) : (
                          "Insert into Database"
                        )}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "Products" && (
            <motion.div 
              key="Products"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Catalog Administration</h2>
                <button onClick={() => setActiveTab("Overview")} className="px-4 py-2 bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-xs font-bold rounded-xl hover:scale-105 transition flex items-center gap-2">
                  <Plus size={14} /> Quick Add Product
                </button>
              </div>

              {loadingData ? (
                <div className="h-64 flex items-center justify-center">
                  <Loader2 className="animate-spin text-[#A855F7]" />
                </div>
              ) : products.length === 0 ? (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  No products in your catalog. Add some items to populate this list.
                </div>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-gray-400 border-b border-white/10">
                      <th className="pb-3 font-medium">Product ID</th>
                      <th className="pb-3 font-medium">Title</th>
                      <th className="pb-3 font-medium">Price</th>
                      <th className="pb-3 font-medium">Stock Level</th>
                      <th className="pb-3 font-medium text-right">Delete</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="py-4 text-xs font-mono text-gray-400">{p.id.slice(0, 8)}...</td>
                        <td className="py-4 font-bold flex items-center gap-3">
                          {p.image_url ? (
                            <img src={p.image_url} alt={p.title} className="w-8 h-8 rounded object-cover" />
                          ) : (
                            <div className="w-8 h-8 rounded bg-white/10 flex items-center justify-center">
                              <Package size={14} />
                            </div>
                          )}
                          {p.title}
                        </td>
                        <td className="py-4 text-[#00D9FF]">${p.price.toFixed(2)}</td>
                        <td className="py-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${p.stock_quantity < 10 ? 'bg-red-500/20 text-red-500' : 'bg-white/10'}`}>
                            {p.stock_quantity} In Stock
                          </span>
                        </td>
                        <td className="py-4 text-right">
                          <button onClick={() => handleDeleteProduct(p.id)} className="text-red-500 hover:text-red-400">
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </motion.div>
          )}

          {activeTab === "Orders" && (
            <motion.div 
              key="Orders"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md text-center py-20"
            >
              <ShoppingBag size={48} className="mx-auto text-[#A855F7] mb-4 opacity-50" />
              <h2 className="text-lg font-bold">Dynamic Orders Hub</h2>
              <p className="text-sm text-gray-400 mt-2 max-w-sm mx-auto">
                Orders containing your products appear here in real-time. Make sure to complete payments via the API to trigger live feeds.
              </p>
            </motion.div>
          )}

          {activeTab === "Analytics" && (
            <motion.div 
              key="Analytics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md text-center py-20"
            >
              <LineChart size={48} className="mx-auto text-[#00D9FF] mb-4 opacity-50" />
              <h2 className="text-lg font-bold">Intelligent Sales Forecasting</h2>
              <p className="text-sm text-gray-400 mt-2 max-w-sm mx-auto">
                Dynamic charts compile click behavior and demand curves based on products.
              </p>
            </motion.div>
          )}

          {activeTab === "Settings" && (
            <motion.div 
              key="Settings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md"
            >
              <h2 className="text-xl font-bold mb-6">Hub Administration Settings</h2>
              <div className="space-y-4 max-w-md">
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-bold">Shop Display Name</label>
                  <input type="text" value="TechStore" disabled className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs cursor-not-allowed opacity-55" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-gray-400 font-bold">Registered Seller Account</label>
                  <input type="text" value={session.user.email} disabled className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-xs cursor-not-allowed opacity-55" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
