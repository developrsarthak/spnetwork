'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ShoppingBag, 
  Sparkles, 
  Zap, 
  Trophy, 
  Shield, 
  Coins, 
  Star, 
  Clock, 
  Check, 
  Tag,
  Gamepad2,
  Sword,
  HeartPulse,
  Construction,
  Loader2
} from "lucide-react";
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
      toast({ title: "Coupon Applied!", description: `Your ${found.discountPercent}% discount has been activated.` });
    } else {
      toast({ variant: "destructive", title: "Invalid Code", description: "This coupon does not exist or is inactive." });
    }
  };

  const handlePurchase = (item: any) => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Login Required",
        description: "Please sign in to your account to make purchases.",
      });
      router.push('/auth/login');
      return;
    }

    setIsProcessing(item.id);
    
    const orderId = doc(collection(firestore, 'orders')).id;
    const orderData = {
      id: orderId,
      userId: user.uid,
      username: user.displayName || user.email || "Unknown Player",
      itemName: item.name,
      price: item.price,
      category: item.category || "General",
      createdAt: new Date().toISOString(),
      status: "Success"
    };

    setDocumentNonBlocking(doc(firestore, 'orders', orderId), orderData, { merge: true });

    setTimeout(() => {
      setIsProcessing(null);
      toast({
        title: "Purchase Successful!",
        description: `Thank you for supporting SPNETWORK! ${item.name} has been added to your account.`,
      });
    }, 1000);
  };

  const renderItems = (category: string, type: string) => {
    // Survival is coming soon for everything
    if (category === 'survival') return <ComingSoonSection mode="Survival Mode" />;
    
    // Practice only has Ranks active
    if (category === 'practice' && type !== 'ranks') return <ComingSoonSection mode={`Practice ${type}`} />;

    const filtered = storeItems?.filter(item => item.category?.toLowerCase() === category.toLowerCase() && item.type === type) || [];
    
    if (isLoading) {
      return (
        <div className="py-12 flex flex-col items-center justify-center text-white/20">
          <Loader2 className="size-8 animate-spin mb-4" />
          <span className="text-xs font-black uppercase tracking-widest">Fetching items...</span>
        </div>
      );
    }

    // Default fallbacks if Firestore is empty
    if (filtered.length === 0) {
      if (type === 'ranks') {
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {RANK_DATA.map((rank, i) => (
              <StoreItemCard 
                key={rank.name}
                title={rank.name} 
                price={rank.price} 
                features={["Priority Queue", "Custom Prefix", "Exclusive Kits", "Access to /feed"]} 
                color={rank.color} 
                icon={<Trophy className={`size-7 ${rank.color}`} />} 
                isLoading={isProcessing === rank.name}
                onPurchase={() => handlePurchase(rank)}
              />
            ))}
          </div>
        );
      }
      if (type === 'coins' && category === 'lifesteal') {
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {COIN_DATA.map((coin, i) => (
              <CoinCard 
                key={coin.amount}
                amount={coin.amount} 
                price={coin.price} 
                isLoading={isProcessing === coin.amount}
                onPurchase={() => handlePurchase(coin)}
              />
            ))}
          </div>
        );
      }
      if (type === 'offers' && category === 'lifesteal') {
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <OfferCard 
              offer={{ 
                id: 'void-combo',
                name: "Void Combo", 
                desc: "Void Rank + 3200 Coins Package", 
                price: "699₹", 
                realPrice: "948₹", 
                badge: 'Launch Special', 
                gradient: 'from-zinc-900 to-primary/10' 
              }} 
              isLoading={isProcessing === 'void-combo'}
              onPurchase={() => handlePurchase({ id: 'void-combo', name: 'Void Combo', price: '699₹', category: 'Lifesteal' })}
            />
            <OfferCard 
              offer={{ 
                id: 'custom-combo',
                name: "Custom Combo", 
                desc: "Custom Rank + 3200 Coins Package", 
                price: "900₹", 
                realPrice: "1148₹", 
                badge: 'Best Value', 
                gradient: 'from-primary/20 to-yellow-500/20' 
              }} 
              isLoading={isProcessing === 'custom-combo'}
              onPurchase={() => handlePurchase({ id: 'custom-combo', name: 'Custom Combo', price: '900₹', category: 'Lifesteal' })}
            />
          </div>
        );
      }
      return <ComingSoonSection mode={`${category} ${type}`} />;
    }
    
    return (
      <motion.div 
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`grid grid-cols-1 ${type === 'coins' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-2 lg:grid-cols-3'} gap-8`}
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.05 }}
            >
              {type === 'coins' ? (
                <CoinCard 
                  amount={item.name} 
                  price={item.price} 
                  isLoading={isProcessing === item.id}
                  onPurchase={() => handlePurchase(item)}
                />
              ) : type === 'offers' ? (
                <OfferCard 
                  offer={{ 
                    id: item.id,
                    name: item.name, 
                    desc: item.features?.join(', ') || 'Special bundle package', 
                    price: item.price, 
                    realPrice: item.discountPrice, 
                    badge: item.isPopular ? 'Most Popular' : 'Special Offer', 
                    gradient: 'from-primary/20 to-yellow-500/20' 
                  }} 
                  isLoading={isProcessing === item.id}
                  onPurchase={() => handlePurchase(item)}
                />
              ) : (
                <StoreItemCard 
                  title={item.name} 
                  price={item.price} 
                  features={item.features || []} 
                  color={item.color || 'text-primary'} 
                  icon={<Trophy className={`size-7 ${item.color || 'text-primary'}`} />} 
                  isLoading={isProcessing === item.id}
                  onPurchase={() => handlePurchase(item)}
                />
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto mb-16"
          >
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8">
              <Clock className="size-4 text-primary" />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-primary">
                {appliedCoupon ? `Applied: ${appliedCoupon.code} (-${appliedCoupon.percent}%)` : "Launch Week Special: Extra 10% OFF on all Ranks & Coins!"}
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black uppercase font-headline mb-6 tracking-tighter">
              The <span className="text-primary italic">Webstore</span>
            </h1>
            
            <motion.div 
              whileFocus={{ scale: 1.02 }}
              className="max-w-md mx-auto mt-10 p-1 rounded-2xl bg-white/5 border border-white/10 flex gap-2"
            >
              <div className="flex-1 flex items-center px-4 gap-3">
                <Tag className="size-4 text-primary" />
                <Input 
                  placeholder="Enter Coupon Code" 
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="bg-transparent border-none focus-visible:ring-0 placeholder:text-white/20 font-bold uppercase"
                />
              </div>
              <Button onClick={handleApplyCoupon} className="bg-primary hover:bg-primary/90 text-black font-black uppercase px-6 rounded-xl transition-all">
                Apply
              </Button>
            </motion.div>
          </motion.div>

          <Tabs defaultValue="lifesteal" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-white/5 border border-white/10 p-1 h-14 md:h-16 rounded-2xl">
                <TabsTrigger value="lifesteal" className="px-8 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest gap-2">
                  <HeartPulse className="size-4" /> Lifesteal
                </TabsTrigger>
                <TabsTrigger value="survival" className="px-8 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest gap-2">
                  <Sword className="size-4" /> Survival
                </TabsTrigger>
                <TabsTrigger value="practice" className="px-8 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest gap-2">
                  <Gamepad2 className="size-4" /> Practice
                </TabsTrigger>
              </TabsList>
            </div>

            {['lifesteal', 'survival', 'practice'].map((cat) => (
              <TabsContent key={cat} value={cat}>
                <Tabs defaultValue="ranks" className="w-full">
                  <div className="flex justify-center mb-10">
                    <TabsList className="bg-transparent gap-8">
                      <TabsTrigger value="ranks" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Ranks</TabsTrigger>
                      <TabsTrigger value="coins" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Coins</TabsTrigger>
                      <TabsTrigger value="offers" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Special Offers</TabsTrigger>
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

function StoreItemCard({ title, price, features, color, icon, isLoading, onPurchase }: any) {
  return (
    <div className="glass-card rounded-[2rem] p-8 border-white/5 hover:border-primary/40 transition-all duration-300 flex flex-col group relative overflow-hidden h-full">
      <div className="absolute -right-8 -top-8 size-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
      <div className="mb-8 text-center">
        <div className="size-14 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
        <h3 className={`text-3xl font-black uppercase tracking-tighter mb-2 ${color}`}>{title}</h3>
        <div className="text-3xl font-black text-white">{price}</div>
      </div>
      <ul className="space-y-4 mb-10 flex-grow">
        {features.map((feature: string, fIdx: number) => (
          <li key={fIdx} className="flex items-center gap-3 text-sm font-bold text-white/50">
            <Check className="size-4 text-primary shrink-0" /> {feature}
          </li>
        ))}
      </ul>
      <Button 
        variant="outline" 
        onClick={onPurchase}
        disabled={isLoading}
        className="w-full h-12 rounded-xl border-white/10 hover:bg-primary hover:text-primary-foreground text-sm uppercase font-black tracking-widest transition-all"
      >
        {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Purchase"}
      </Button>
    </div>
  );
}

function CoinCard({ amount, price, isLoading, onPurchase }: any) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col gap-6 hover:border-primary/30 transition-all group cursor-pointer bg-white/5 border-white/5 h-full">
      <div className="flex items-center justify-between">
        <div className="size-12 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform"><Coins className="size-6" /></div>
        <Badge variant="outline" className="border-white/10 text-[10px] font-black uppercase text-white/40">In-Game Currency</Badge>
      </div>
      <div>
        <div className="text-2xl font-black uppercase tracking-tight text-white">{amount}</div>
        <div className="text-lg text-primary font-black">{price}</div>
      </div>
      <Button 
        onClick={onPurchase}
        disabled={isLoading}
        className="w-full bg-white/5 hover:bg-primary hover:text-primary-foreground border-none text-xs font-black uppercase mt-auto"
      >
        {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Add to Cart"}
      </Button>
    </div>
  );
}

function OfferCard({ offer, isLoading, onPurchase }: any) {
  return (
    <div className={`glass-card relative overflow-hidden rounded-[2.5rem] p-10 border-white/10 hover:border-primary/40 transition-all duration-500 group bg-gradient-to-br ${offer.gradient} h-full flex flex-col`}>
      <div className="absolute top-8 right-8">
        <Badge className="bg-primary text-black font-black uppercase text-[10px] px-4 py-1.5 rounded-full tracking-widest">{offer.badge}</Badge>
      </div>
      <div className="flex flex-col h-full relative z-10">
        <div className="mb-8">
          <div className="size-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Star className="size-8 text-primary fill-primary" /></div>
          <h3 className="text-4xl font-black uppercase tracking-tight mb-3">{offer.name}</h3>
          <p className="text-white/60 font-medium text-lg">{offer.desc}</p>
        </div>
        <div className="mt-auto pt-8 border-t border-white/10">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-5xl font-black text-white">{offer.price}</span>
            {offer.realPrice && <span className="text-2xl text-white/30 line-through">{offer.realPrice}</span>}
          </div>
          <Button 
            onClick={onPurchase}
            disabled={isLoading}
            className="w-full h-16 bg-primary hover:bg-primary/90 text-black font-black text-xl rounded-2xl uppercase tracking-widest shadow-[0_0_30px_rgba(127,255,0,0.2)] group-hover:shadow-[0_0_40px_rgba(127,255,0,0.4)] transition-all"
          >
            {isLoading ? <Loader2 className="size-6 animate-spin" /> : "Buy Bundle"}
          </Button>
        </div>
      </div>
    </div>
  );
}

function ComingSoonSection({ mode }: { mode: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="py-24 flex flex-col items-center justify-center text-center space-y-6 bg-white/5 rounded-[3rem] border border-white/5 w-full"
    >
      <motion.div 
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="size-20 rounded-full bg-primary/10 flex items-center justify-center text-primary"
      >
        <Construction className="size-10" />
      </motion.div>
      <div>
        <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">{mode} <span className="text-primary">Coming Soon</span></h2>
        <p className="text-white/40 font-bold uppercase tracking-widest text-sm">We are preparing something epic. Stay tuned!</p>
      </div>
    </motion.div>
  );
}