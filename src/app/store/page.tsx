'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingBag, Sparkles, Zap, Trophy, Shield, Coins, Star, Clock, Check, Tag, Gamepad2, Sword, HeartPulse, Construction, Loader2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useFirestore, useCollection, useUser, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, where, doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const RANK_DATA = [
  { name: "Nova", price: "69₹", color: "text-blue-400" },
  { name: "Reaper", price: "139₹", color: "text-purple-400" },
  { name: "Slayer", price: "219₹", color: "text-red-400" },
  { name: "Knight", price: "299₹", color: "text-cyan-400" },
  { name: "Void", price: "449₹", color: "text-zinc-400" },
  { name: "Custom", price: "649₹", color: "text-primary" },
];

const COIN_DATA = [
  { amount: "40 Coins", price: "19₹" },
  { amount: "85 Coins", price: "29₹" },
  { amount: "250 Coins", price: "49₹" },
  { amount: "500 Coins", price: "99₹" },
  { amount: "800 Coins", price: "149₹" },
  { amount: "1100 Coins", price: "199₹" },
  { amount: "1800 Coins", price: "299₹" },
  { amount: "3200 Coins", price: "499₹" },
];

export default function StorePage() {
  const { toast } = useToast();
  const { user } = useUser();
  const router = useRouter();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string, percent: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const firestore = useFirestore();

  const storeQuery = useMemoFirebase(() => query(collection(firestore, 'store_items'), orderBy('order', 'asc')), [firestore]);
  const couponsQuery = useMemoFirebase(() => query(collection(firestore, 'coupons'), where('isActive', '==', true)), [firestore]);

  const { data: storeItems, isLoading } = useCollection(storeQuery);
  const { data: coupons } = useCollection(couponsQuery);

  const handleApplyCoupon = () => {
    const found = coupons?.find(c => c.code.toUpperCase() === coupon.toUpperCase());
    if (found) {
      setAppliedCoupon({ code: found.code, percent: found.discountPercent });
      toast({ title: "Applied!" });
    } else {
      toast({ variant: "destructive", title: "Invalid Code" });
    }
  };

  const handlePurchase = (item: any) => {
    if (!user) {
      toast({ variant: "destructive", title: "Login Required" });
      router.push('/auth/login');
      return;
    }

    setIsProcessing(item.id);
    const orderId = doc(collection(firestore, 'orders')).id;
    setDocumentNonBlocking(doc(firestore, 'orders', orderId), {
      id: orderId,
      userId: user.uid,
      username: user.displayName || user.email || "Player",
      itemName: item.name || item.amount,
      price: item.price,
      createdAt: new Date().toISOString(),
      status: "Success"
    }, { merge: true });

    setTimeout(() => {
      setIsProcessing(null);
      toast({ title: "Success!", description: "Support received. Checking inventory..." });
    }, 1200);
  };

  const renderItems = (category: string, type: string) => {
    if (category === 'survival') return <ComingSoonSection mode="Survival" />;
    if (category === 'practice' && type !== 'ranks') return <ComingSoonSection mode={`Practice ${type}`} />;

    const filtered = storeItems?.filter(item => item.category?.toLowerCase() === category.toLowerCase() && item.type === type) || [];
    
    if (isLoading) return <div className="py-24 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>;

    if (filtered.length === 0) {
      if (type === 'ranks') {
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {RANK_DATA.map((rank) => (
              <StoreItemCard 
                key={rank.name}
                title={rank.name} 
                price={rank.price} 
                features={["Priority Access", "Exclusive Kit", "Custom Prefix"]} 
                color={rank.color} 
                isLoading={isProcessing === rank.name}
                onPurchase={() => handlePurchase({ id: rank.name, ...rank })}
              />
            ))}
          </div>
        );
      }
      if (type === 'coins') {
        return (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {COIN_DATA.map((coin) => (
              <CoinCard 
                key={coin.amount}
                amount={coin.amount} 
                price={coin.price} 
                isLoading={isProcessing === coin.amount}
                onPurchase={() => handlePurchase({ id: coin.amount, ...coin })}
              />
            ))}
          </div>
        );
      }
      if (type === 'offers') {
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <OfferCard 
              offer={{ id: 'void-c', name: "Void Combo", desc: "Void Rank + 3200 Coins", price: "699₹", realPrice: "948₹", badge: 'Limited' }} 
              isLoading={isProcessing === 'void-c'}
              onPurchase={() => handlePurchase({ id: 'void-c', name: 'Void Combo', price: '699₹' })}
            />
            <OfferCard 
              offer={{ id: 'cust-c', name: "Custom Combo", desc: "Custom Rank + 3200 Coins", price: "900₹", realPrice: "1148₹", badge: 'Launch' }} 
              isLoading={isProcessing === 'cust-c'}
              onPurchase={() => handlePurchase({ id: 'cust-c', name: 'Custom Combo', price: '900₹' })}
            />
          </div>
        );
      }
    }
    return null;
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-24 md:pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6 md:mb-8">
              <Clock className="size-3 text-primary" />
              <span className="text-[9px] md:text-xs font-black uppercase tracking-widest text-primary">
                Launch Special: Extra 10% OFF on all Ranks!
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase font-headline mb-6 tracking-tighter">
              The <span className="text-primary italic">Webstore</span>
            </h1>
            
            <div className="max-w-xs md:max-w-md mx-auto mt-8 p-1 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 flex gap-2">
              <Input 
                placeholder="Coupon" 
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="bg-transparent border-none text-xs md:text-sm font-bold uppercase pl-4"
              />
              <Button onClick={handleApplyCoupon} className="bg-primary text-black font-black uppercase px-4 md:px-6 rounded-lg md:rounded-xl text-xs">
                Apply
              </Button>
            </div>
          </motion.div>

          <Tabs defaultValue="lifesteal" className="w-full">
            <div className="flex justify-center mb-8 md:mb-12">
              <TabsList className="bg-white/5 border border-white/10 p-1 h-12 md:h-16 rounded-xl md:rounded-2xl w-full max-w-lg md:max-w-none md:w-auto overflow-x-auto no-scrollbar">
                <TabsTrigger value="lifesteal" className="flex-1 md:flex-none md:px-8 rounded-lg md:rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-[10px] md:text-xs gap-2">
                  <HeartPulse className="size-3 md:size-4" /> Lifesteal
                </TabsTrigger>
                <TabsTrigger value="survival" className="flex-1 md:flex-none md:px-8 rounded-lg md:rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-[10px] md:text-xs gap-2">
                  <Sword className="size-3 md:size-4" /> Survival
                </TabsTrigger>
                <TabsTrigger value="practice" className="flex-1 md:flex-none md:px-8 rounded-lg md:rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest text-[10px] md:text-xs gap-2">
                  <Gamepad2 className="size-3 md:size-4" /> Practice
                </TabsTrigger>
              </TabsList>
            </div>

            {['lifesteal', 'survival', 'practice'].map((cat) => (
              <TabsContent key={cat} value={cat}>
                <Tabs defaultValue="ranks" className="w-full">
                  <div className="flex justify-center mb-8 md:mb-10">
                    <TabsList className="bg-transparent gap-4 md:gap-8 overflow-x-auto no-scrollbar">
                      <TabsTrigger value="ranks" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none bg-transparent font-black uppercase tracking-widest text-[10px] md:text-xs px-0 pb-1">Ranks</TabsTrigger>
                      <TabsTrigger value="coins" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none bg-transparent font-black uppercase tracking-widest text-[10px] md:text-xs px-0 pb-1">Coins</TabsTrigger>
                      <TabsTrigger value="offers" className="data-[state=active]:text-primary border-b-2 border-transparent data-[state=active]:border-primary rounded-none bg-transparent font-black uppercase tracking-widest text-[10px] md:text-xs px-0 pb-1">Offers</TabsTrigger>
                    </TabsList>
                  </div>
                  <TabsContent value="ranks">{renderItems(cat, 'ranks')}</TabsContent>
                  <TabsContent value="coins">{renderItems(cat, 'coins')}</TabsContent>
                  <TabsContent value="offers">{renderItems(cat, 'offers')}</TabsContent>
                </Tabs>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StoreItemCard({ title, price, features, color, isLoading, onPurchase }: any) {
  return (
    <div className="glass-card rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 border-white/5 hover:border-primary/40 transition-all flex flex-col group h-full">
      <div className="mb-6 md:mb-8 text-center">
        <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tighter mb-1 ${color}`}>{title}</h3>
        <div className="text-2xl md:text-3xl font-black text-white">{price}</div>
      </div>
      <ul className="space-y-3 md:space-y-4 mb-8 md:mb-10 flex-grow">
        {features.map((feature: string, fIdx: number) => (
          <li key={fIdx} className="flex items-center gap-2 md:gap-3 text-xs md:text-sm font-bold text-white/50">
            <Check className="size-3 md:size-4 text-primary shrink-0" /> {feature}
          </li>
        ))}
      </ul>
      <Button 
        variant="outline" 
        onClick={onPurchase}
        disabled={isLoading}
        className="w-full h-11 md:h-12 rounded-xl border-white/10 hover:bg-primary hover:text-black text-[10px] md:text-xs font-black uppercase tracking-widest transition-all"
      >
        {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Purchase"}
      </Button>
    </div>
  );
}

function CoinCard({ amount, price, isLoading, onPurchase }: any) {
  return (
    <div className="glass-card rounded-xl md:rounded-2xl p-4 md:p-6 flex flex-col gap-4 md:gap-6 hover:border-primary/30 transition-all bg-white/5 border-white/5 h-full">
      <div className="flex items-center justify-between">
        <Coins className="size-5 md:size-6 text-yellow-400" />
        <Badge variant="outline" className="border-white/10 text-[8px] md:text-[9px] font-black uppercase text-white/40">Coins</Badge>
      </div>
      <div>
        <div className="text-xl md:text-2xl font-black uppercase tracking-tight text-white leading-tight">{amount}</div>
        <div className="text-base md:text-lg text-primary font-black mt-1">{price}</div>
      </div>
      <Button 
        onClick={onPurchase}
        disabled={isLoading}
        size="sm"
        className="w-full bg-white/5 hover:bg-primary hover:text-black border-none text-[9px] md:text-[10px] font-black uppercase mt-auto"
      >
        {isLoading ? <Loader2 className="size-3 md:size-4 animate-spin" /> : "Add"}
      </Button>
    </div>
  );
}

function OfferCard({ offer, isLoading, onPurchase }: any) {
  return (
    <div className="glass-card relative overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-10 border-white/10 hover:border-primary/40 transition-all duration-500 bg-white/5 h-full flex flex-col">
      <div className="absolute top-4 right-4 md:top-8 md:right-8">
        <Badge className="bg-primary text-black font-black uppercase text-[8px] md:text-[10px] px-3 md:px-4 py-1 rounded-full tracking-widest">{offer.badge}</Badge>
      </div>
      <div className="flex flex-col h-full relative z-10">
        <div className="mb-6 md:mb-8">
          <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-2">{offer.name}</h3>
          <p className="text-white/60 font-medium text-sm md:text-base">{offer.desc}</p>
        </div>
        <div className="mt-auto pt-6 md:pt-8 border-t border-white/10">
          <div className="flex items-baseline gap-3 md:gap-4 mb-6">
            <span className="text-4xl md:text-5xl font-black text-white">{offer.price}</span>
            {offer.realPrice && <span className="text-xl md:text-2xl text-white/30 line-through">{offer.realPrice}</span>}
          </div>
          <Button 
            onClick={onPurchase}
            disabled={isLoading}
            className="w-full h-14 md:h-16 bg-primary hover:bg-primary/90 text-black font-black text-lg md:text-xl rounded-xl md:rounded-2xl uppercase tracking-widest shadow-2xl transition-all"
          >
            {isLoading ? <Loader2 className="size-5 md:size-6 animate-spin" /> : "Buy Bundle"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function ComingSoonSection({ mode }: { mode: string }) {
  return (
    <div className="py-16 md:py-24 flex flex-col items-center justify-center text-center space-y-4 md:space-y-6 bg-white/5 rounded-[2rem] md:rounded-[3rem] border border-white/5 w-full">
      <Construction className="size-10 md:size-12 text-primary/40 animate-pulse-subtle" />
      <div>
        <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-1">{mode} <span className="text-primary">Mode</span></h2>
        <p className="text-white/30 font-bold uppercase tracking-widest text-[10px] md:text-xs">Preparing for deployment...</p>
      </div>
    </div>
  );
}