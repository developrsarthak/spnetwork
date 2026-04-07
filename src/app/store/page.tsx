'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  ShoppingBag, 
  Check, 
  HeartPulse, 
  Sword, 
  Gamepad2, 
  Construction, 
  Loader2, 
  Coins, 
  ShoppingCart, 
  Trash2, 
  CreditCard,
  Plus,
  Minus,
  User,
  Ticket,
  Mail,
  ShieldCheck,
  Diamond,
  Gift,
  Home as HomeIcon,
  Package
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, where, doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const RANK_DATA = [
  { id: 'nova', name: "Nova Rank", price: "69₹", color: "text-blue-400", type: 'ranks', category: 'lifesteal' },
  { id: 'reaper', name: "Reaper Rank", price: "139₹", color: "text-purple-400", type: 'ranks', category: 'lifesteal' },
  { id: 'slayer', name: "Slayer Rank", price: "219₹", color: "text-red-400", type: 'ranks', category: 'lifesteal' },
  { id: 'knight', name: "Knight Rank", price: "299₹", color: "text-cyan-400", type: 'ranks', category: 'lifesteal' },
  { id: 'void', name: "Void Rank", price: "449₹", color: "text-zinc-400", type: 'ranks', category: 'lifesteal' },
  { id: 'custom', name: "Custom Rank", price: "649₹", color: "text-primary", type: 'ranks', category: 'lifesteal' },
];

const COIN_DATA = [
  { id: 'c40', amount: "40 Coins", price: "19₹", type: 'coins', category: 'lifesteal' },
  { id: 'c85', amount: "85 Coins", price: "29₹", type: 'coins', category: 'lifesteal' },
  { id: 'c250', amount: "250 Coins", price: "49₹", type: 'coins', category: 'lifesteal' },
  { id: 'c500', amount: "500 Coins", price: "99₹", type: 'coins', category: 'lifesteal' },
  { id: 'c800', amount: "800 Coins", price: "149₹", type: 'coins', category: 'lifesteal' },
  { id: 'c1100', amount: "1100 Coins", price: "199₹", type: 'coins', category: 'lifesteal' },
  { id: 'c1800', amount: "1800 Coins", price: "299₹", type: 'coins', category: 'lifesteal' },
  { id: 'c3200', amount: "3200 Coins", price: "499₹", type: 'coins', category: 'lifesteal' },
];

const KIT_DATA = [
  { id: 'k-starter', name: "Starter Kit", price: "49₹", type: 'kits', category: 'lifesteal' },
  { id: 'k-diamond', name: "Diamond Kit", price: "149₹", type: 'kits', category: 'lifesteal' },
  { id: 'k-netherite', name: "Netherite Kit", price: "299₹", type: 'kits', category: 'lifesteal' },
];

export default function StorePage() {
  const { toast } = useToast();
  const { user, firestore, isUserLoading } = useFirebase();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("home");
  const [lifestealSubTab, setLifestealSubTab] = useState("ranks");
  
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string, percent: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [ign, setIgn] = useState("");
  const [platform, setPlatform] = useState<string>("");
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    if (user?.displayName && !ign) {
      setIgn(user.displayName);
    }
  }, [user, ign]);

  const storeQuery = useMemoFirebase(() => {
    if (isUserLoading || !firestore) return null;
    return query(collection(firestore, 'store_items'), orderBy('order', 'asc'));
  }, [firestore, isUserLoading]);

  const couponsQuery = useMemoFirebase(() => {
    if (isUserLoading || !firestore) return null;
    return query(collection(firestore, 'coupons'), where('isActive', '==', true));
  }, [firestore, isUserLoading]);

  const { data: storeItems } = useCollection(storeQuery);
  const { data: coupons } = useCollection(couponsQuery);

  const handleApplyCoupon = () => {
    if (!coupon.trim()) return;
    const found = coupons?.find(c => c.code.toUpperCase() === coupon.toUpperCase());
    if (found) {
      setAppliedCoupon({ code: found.code, percent: found.discountPercent });
      toast({ title: "Coupon Applied!", description: `${found.discountPercent}% discount active.` });
    } else {
      toast({ variant: "destructive", title: "Invalid Code", description: "This coupon does not exist or is inactive." });
    }
  };

  const addToCart = (item: any) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: (i.quantity || 1) + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, category: item.category || activeCategory }];
    });
    toast({ title: "Added to cart", description: `${item.name || item.amount} added.` });
  };

  const removeFromCart = (itemId: string) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === itemId) {
        const newQty = Math.max(1, (i.quantity || 1) + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const totalRawPrice = useMemo(() => {
    return cart.reduce((acc, item) => {
      const priceVal = parseInt(item.price.replace(/[^\d]/g, ''));
      return acc + (priceVal * (item.quantity || 1));
    }, 0);
  }, [cart]);

  const discountedPrice = useMemo(() => {
    if (!appliedCoupon) return totalRawPrice;
    return Math.floor(totalRawPrice * (1 - appliedCoupon.percent / 100));
  }, [totalRawPrice, appliedCoupon]);

  const handleCheckout = () => {
    if (!user) {
      toast({ variant: "destructive", title: "Login Required" });
      router.push('/auth/login');
      return;
    }
    if (cart.length === 0) return;
    if (!ign.trim()) {
      toast({ variant: "destructive", title: "IGN Required" });
      return;
    }
    if (!platform) {
      toast({ variant: "destructive", title: "Platform Required" });
      return;
    }
    setIsProcessing(true);
    cart.forEach(item => {
      const orderId = doc(collection(firestore, 'orders')).id;
      setDocumentNonBlocking(doc(firestore, 'orders', orderId), {
        id: orderId,
        userId: user.uid,
        username: ign,
        platform: platform,
        itemName: `${item.quantity}x ${item.name || item.amount}`,
        category: item.category || activeCategory,
        price: `${parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity}₹`,
        createdAt: new Date().toISOString(),
        status: "Success"
      }, { merge: true });
    });
    setTimeout(() => {
      setIsProcessing(false);
      setCart([]);
      toast({ title: "Order Processed!", description: "Thank you for your support!" });
    }, 1500);
  };

  const sideMenu = [
    { id: 'home', label: 'Home', icon: <HomeIcon className="size-4" /> },
    { id: 'lifesteal', label: 'Lifesteal Realm', icon: <Diamond className="size-4 text-red-500" /> },
    { id: 'survival', label: 'Survival Realm', icon: <Sword className="size-4 text-primary" /> },
    { id: 'practice', label: 'Practice Realm', icon: <Gamepad2 className="size-4 text-blue-500" /> },
  ];

  const renderContent = () => {
    if (activeCategory === 'home') return <StoreHomeView />;
    
    if (activeCategory === 'lifesteal') {
      return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-2xl font-black uppercase tracking-tighter">Lifesteal <span className="text-red-500">Realm</span></h2>
            
            <div className="flex bg-black/40 p-1 rounded-xl border border-white/5">
              {['ranks', 'coins', 'kits'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setLifestealSubTab(tab)}
                  className={cn(
                    "px-6 py-2 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all",
                    lifestealSubTab === tab 
                      ? "bg-white/10 text-white shadow-xl" 
                      : "text-white/40 hover:text-white"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4">
            {lifestealSubTab === 'ranks' && <ItemsView items={RANK_DATA} onAddToCart={addToCart} title="Lifesteal Ranks" />}
            {lifestealSubTab === 'coins' && <ItemsView items={COIN_DATA} onAddToCart={addToCart} title="Lifesteal Coins" isCoin />}
            {lifestealSubTab === 'kits' && <ItemsView items={KIT_DATA} onAddToCart={addToCart} title="Lifesteal Kits" isKit />}
          </div>
        </div>
      );
    }
    
    if (activeCategory === 'survival') return <ComingSoonSection mode="Survival" />;
    if (activeCategory === 'practice') return <ComingSoonSection mode="Practice" />;
    
    const filtered = storeItems?.filter(item => item.category?.toLowerCase() === activeCategory.toLowerCase()) || [];
    return <ItemsView items={filtered} onAddToCart={addToCart} title={`${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Assets`} />;
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-28 md:pt-36 pb-24 px-4 lg:px-8">
        <div className="container mx-auto max-w-7xl flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0 space-y-4">
            {/* Profile Card - Small */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-xl p-3 flex items-center gap-3">
              <div className="size-10 rounded-lg bg-black/40 border border-white/10 relative overflow-hidden shrink-0">
                <Image 
                  src={user ? `https://mc-heads.net/avatar/${user.displayName || 'Steve'}/64` : `https://mc-heads.net/avatar/Steve/64`} 
                  alt="Avatar" 
                  fill 
                  unoptimized 
                />
              </div>
              <div className="flex-grow min-w-0">
                <h4 className="text-[11px] font-black text-white truncate uppercase tracking-widest">{user?.displayName || 'Guest'}</h4>
                {!user && (
                  <Link href="/auth/login" className="text-[9px] font-black text-white/30 uppercase hover:text-primary transition-colors">Login</Link>
                )}
              </div>
            </div>

            {/* Nav Menu */}
            <nav className="bg-zinc-900/40 border border-white/5 rounded-xl p-1.5 space-y-1">
              {sideMenu.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveCategory(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all relative group",
                    activeCategory === item.id 
                      ? "bg-white/5 text-white" 
                      : "text-white/40 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {activeCategory === item.id && (
                    <motion.div layoutId="activeBar" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-red-500 rounded-r-full" />
                  )}
                  <span className={cn("transition-transform group-hover:scale-110", activeCategory === item.id ? "text-red-500" : "")}>{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Main Content Area */}
          <div className="flex-grow space-y-6">
            {/* Featured Section */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6">
              <h3 className="text-white/20 text-[9px] font-black uppercase tracking-[0.2em] mb-4">Featured Packages</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FeaturedCard 
                  title="Ninja Rank (+950 Coins)" 
                  price="699₹" 
                  image="https://picsum.photos/seed/ninja/120/120"
                  onAdd={() => addToCart({ id: 'f-ninja', name: 'Ninja Rank (+950 Coins)', price: '699₹', category: 'Lifesteal' })}
                />
                <FeaturedCard 
                  title="9,750 Coins Bundle" 
                  price="1249₹" 
                  image="https://picsum.photos/seed/coinsc/120/120"
                  onAdd={() => addToCart({ id: 'f-coinsc', name: '9,750 Coins Bundle', price: '1249₹', category: 'Lifesteal' })}
                />
              </div>
            </div>

            {/* Dynamic Content */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-8 md:p-10 min-h-[400px]">
              {renderContent()}
            </div>
          </div>
        </div>
      </main>

      {/* Cart Dialog - Small & Centered */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="fixed bottom-6 right-6 z-[60]">
            <Dialog>
              <DialogTrigger asChild>
                <Button className="size-14 rounded-full bg-primary text-black shadow-2xl hover:scale-105 transition-transform group relative border-4 border-black/20">
                  <ShoppingCart className="size-5" />
                  <Badge className="absolute -top-1.5 -right-1.5 bg-white text-black font-black px-1.5 py-0.5 rounded-md border-2 border-primary text-[10px]">
                    {cart.reduce((a, b) => a + (b.quantity || 1), 0)}
                  </Badge>
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-zinc-950 border-white/10 text-white w-[92vw] sm:max-w-sm p-0 overflow-hidden rounded-[2rem] max-h-[80vh] flex flex-col">
                <DialogHeader className="p-4 border-b border-white/5 flex flex-row items-center justify-between shrink-0">
                  <DialogTitle className="text-lg font-black uppercase tracking-tighter flex items-center gap-2">
                    <ShoppingBag className="size-4 text-primary" /> CART
                  </DialogTitle>
                </DialogHeader>
                <ScrollArea className="flex-1">
                  <div className="p-4 space-y-5">
                    <div className="space-y-4">
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-3 group">
                          <div className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                            {item.type === 'coins' ? <Coins className="size-4 text-yellow-400" /> : <ShoppingBag className="size-4 text-primary" />}
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-start mb-0.5">
                              <h4 className="font-black uppercase text-[10px] tracking-widest">{item.name || item.amount}</h4>
                              <Button variant="ghost" size="icon" className="size-5 text-white/20 hover:text-red-500" onClick={() => removeFromCart(item.id)}><Trash2 className="size-2.5" /></Button>
                            </div>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-1.5 bg-white/5 rounded-md px-1.5 py-0.5">
                                <Button variant="ghost" size="icon" className="size-4" onClick={() => updateQuantity(item.id, -1)}><Minus className="size-2" /></Button>
                                <span className="text-[9px] font-black w-3 text-center">{item.quantity || 1}</span>
                                <Button variant="ghost" size="icon" className="size-4" onClick={() => updateQuantity(item.id, 1)}><Plus className="size-2" /></Button>
                              </div>
                              <span className="font-black text-primary text-xs">{item.price}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Separator className="bg-white/5" />
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 flex items-center gap-1.5"><Ticket className="size-2.5" /> Code</Label>
                        {appliedCoupon && <span className="text-[8px] font-black text-primary uppercase">Active: {appliedCoupon.percent}% OFF</span>}
                      </div>
                      <div className="flex gap-1.5">
                        <Input placeholder="PROMO" value={coupon} onChange={(e) => setCoupon(e.target.value)} className="bg-black/40 border-white/10 h-9 text-[9px] font-black" />
                        <Button onClick={handleApplyCoupon} size="sm" className="bg-primary text-black font-black uppercase px-4 rounded-lg text-[9px] h-9">Apply</Button>
                      </div>
                    </div>
                    <div className="space-y-4 pt-1">
                      <div className="space-y-1.5">
                        <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 flex items-center gap-1.5"><User className="size-2.5" /> Minecraft IGN</Label>
                        <Input placeholder="In-Game Name" value={ign} onChange={(e) => setIgn(e.target.value)} className="bg-black/40 border-white/10 h-9 text-xs font-bold" />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-[9px] font-black uppercase tracking-[0.2em] text-white/30 flex items-center gap-1.5">Platform</Label>
                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className={cn("flex-1 h-9 text-[9px] font-black uppercase tracking-widest border-white/10", platform === 'java' ? "bg-primary text-black" : "bg-black/40")}
                            onClick={() => setPlatform('java')}
                          >
                            Java Edition
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className={cn("flex-1 h-9 text-[9px] font-black uppercase tracking-widest border-white/10", platform === 'pe' ? "bg-primary text-black" : "bg-black/40")}
                            onClick={() => setPlatform('pe')}
                          >
                            Bedrock / PE
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollArea>
                <DialogFooter className="p-4 bg-zinc-950 flex-col sm:flex-col gap-3 border-t border-white/5 shrink-0">
                  <div className="w-full space-y-0.5">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="font-black uppercase text-white/30 tracking-widest">Subtotal</span>
                      <span className={cn("font-black", appliedCoupon ? 'line-through text-white/20' : 'text-white/60')}>{totalRawPrice}₹</span>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-black uppercase text-primary tracking-widest flex items-center gap-1"><Ticket className="size-2.5" /> {appliedCoupon.code}</span>
                        <span className="font-black text-primary">-{totalRawPrice - discountedPrice}₹</span>
                      </div>
                    )}
                    <Separator className="bg-white/5 my-2" />
                    <div className="flex justify-between items-end">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em]">Total</span>
                      <span className="text-2xl font-black text-primary tracking-tighter">{discountedPrice}₹</span>
                    </div>
                  </div>
                  <Button className="w-full h-11 bg-primary text-black font-black uppercase tracking-widest text-[10px]" onClick={handleCheckout} disabled={isProcessing}>
                    {isProcessing ? <Loader2 className="size-3 animate-spin" /> : <CreditCard className="size-3" />} Checkout
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

function StoreHomeView() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter">SPNETWORK Store</h2>
        <div className="h-1 w-24 bg-red-500 mx-auto rounded-full" />
      </div>

      <div className="space-y-8 max-w-2xl mx-auto">
        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <Mail className="size-4 text-red-500" /> Welcome
          </h4>
          <p className="text-white/50 text-xs leading-relaxed font-medium">
            If you have made a purchase but haven't received it then please make a ticket in our support Discord server for help. Any billing issues or other payment-related inquiries can be sent by creating a ticket on our support Discord server, where you will receive a response within 48 hours.
          </p>
          <p className="text-white/50 text-[11px] font-medium">
            Or use our Contact Email: <span className="text-red-500 font-black">support@spnetwork.in</span>
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest flex items-center gap-2">
            <ShieldCheck className="size-4 text-red-500" /> Refund policy
          </h4>
          <p className="text-white/50 text-xs leading-relaxed font-medium">
            All payments are final and non-refundable. Initiating a chargeback or opening a PayPal dispute will result in a permanent and irreversible ban from all of our servers and other Minecraft stores.
          </p>
          <p className="text-white/40 text-[10px] font-medium italic">
            Please note that it may take between 1 to 20 minutes for your purchase to be credited in-game. If you haven't been credited after this time frame, kindly create a support ticket on our support Discord with proof of purchase, and we will investigate your issue.
          </p>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="pt-8 border-t border-white/5">
        <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/PayPal.svg/1200px-PayPal.svg.png" alt="PayPal" width={40} height={10} className="h-2 md:h-2.5 w-auto object-contain" unoptimized />
          <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" alt="UPI" width={30} height={10} className="h-2 md:h-2.5 w-auto object-contain" unoptimized />
          <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Apple_Pay_logo.svg/1200px-Apple_Pay_logo.svg.png" alt="Apple Pay" width={30} height={10} className="h-2 md:h-2.5 w-auto object-contain" unoptimized />
          <Image src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Google_Pay_Logo.svg/1200px-Google_Pay_Logo.svg.png" alt="Google Pay" width={30} height={10} className="h-2 md:h-2.5 w-auto object-contain" unoptimized />
        </div>
      </div>
      
      <p className="text-center text-white/10 text-[8px] font-black uppercase tracking-[0.4em]">
        SPNETWORK © {new Date().getFullYear()}. All rights reserved.
      </p>
    </div>
  );
}

function FeaturedCard({ title, price, image, onAdd }: any) {
  return (
    <div className="bg-black/20 border border-white/5 rounded-xl p-3 flex items-center gap-4 hover:border-white/10 transition-all group cursor-pointer" onClick={onAdd}>
      <div className="size-14 rounded-lg bg-white/5 overflow-hidden shrink-0 relative">
        <Image src={image} alt="Package" fill className="object-cover group-hover:scale-110 transition-transform" unoptimized />
      </div>
      <div className="flex-grow min-w-0">
        <h4 className="text-[10px] font-black text-white uppercase tracking-tight truncate mb-1">{title}</h4>
        <p className="text-white/40 font-black text-[10px]">{price}</p>
      </div>
    </div>
  );
}

function ItemsView({ items, onAddToCart, title, isCoin = false, isKit = false }: any) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-lg font-black uppercase tracking-tighter">{title}</h3>
        <Badge variant="outline" className="border-white/5 text-[8px] uppercase font-black text-white/20">{items.length} Assets</Badge>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item: any) => (
          <div key={item.id} className="bg-zinc-900/60 border border-white/5 rounded-2xl p-6 flex flex-col gap-6 hover:border-primary/20 transition-all group relative overflow-hidden">
            <div className="flex justify-between items-start relative z-10">
              <div className="size-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center shadow-inner group-hover:scale-105 transition-transform">
                {isCoin ? <Coins className="size-6 text-primary" /> : isKit ? <Package className="size-6 text-primary" /> : <Diamond className="size-6 text-primary" />}
              </div>
              <Badge className="bg-primary/10 text-primary border-primary/20 text-[8px] font-black uppercase tracking-widest px-2 py-1">Active</Badge>
            </div>
            
            <div className="space-y-2 relative z-10">
              <h3 className="text-sm font-black uppercase tracking-tighter text-white/90 group-hover:text-white transition-colors">
                {item.name || item.amount}
              </h3>
              <div className="text-3xl font-black text-primary tracking-tighter drop-shadow-[0_0_10px_rgba(127,255,0,0.2)]">
                {item.price}
              </div>
            </div>

            <Button 
              onClick={() => onAddToCart(item)} 
              className="w-full h-11 bg-white/5 hover:bg-primary hover:text-black border-none text-[9px] font-black uppercase tracking-widest gap-2 relative z-10 transition-all active:scale-95"
            >
              <ShoppingCart className="size-3" /> Add to cart
            </Button>

            {/* Subtle glow effect */}
            <div className="absolute -bottom-10 -right-10 size-32 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ComingSoonSection({ mode }: { mode: string }) {
  return (
    <div className="py-24 flex flex-col items-center justify-center text-center space-y-6">
      <Construction className="size-10 text-white/10 animate-pulse-subtle" />
      <div>
        <h2 className="text-2xl font-black uppercase tracking-tighter mb-1">{mode} <span className="text-red-500">Mode</span></h2>
        <p className="text-white/20 font-bold uppercase tracking-widest text-[10px]">Preparing for deployment...</p>
      </div>
    </div>
  );
}
