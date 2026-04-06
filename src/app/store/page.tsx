'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  ShoppingBag, 
  Clock, 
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
  Tag
} from "lucide-react";
import { useState, useMemo, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, where, doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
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

const RANK_DATA = [
  { id: 'nova', name: "Nova", price: "69₹", color: "text-blue-400", type: 'ranks', category: 'lifesteal' },
  { id: 'reaper', name: "Reaper", price: "139₹", color: "text-purple-400", type: 'ranks', category: 'lifesteal' },
  { id: 'slayer', name: "Slayer", price: "219₹", color: "text-red-400", type: 'ranks', category: 'lifesteal' },
  { id: 'knight', name: "Knight", price: "299₹", color: "text-cyan-400", type: 'ranks', category: 'lifesteal' },
  { id: 'void', name: "Void", price: "449₹", color: "text-zinc-400", type: 'ranks', category: 'lifesteal' },
  { id: 'custom', name: "Custom", price: "649₹", color: "text-primary", type: 'ranks', category: 'lifesteal' },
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

export default function StorePage() {
  const { toast } = useToast();
  const { user, firestore, isUserLoading } = useFirebase();
  const router = useRouter();
  const [coupon, setCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string, percent: number } | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Checkout Info
  const [ign, setIgn] = useState("");
  const [platform, setPlatform] = useState<string>("");

  useEffect(() => {
    if (user?.displayName && !ign) {
      setIgn(user.displayName);
    }
  }, [user, ign]);

  // Cart State
  const [cart, setCart] = useState<any[]>([]);

  const storeQuery = useMemoFirebase(() => {
    if (isUserLoading || !firestore) return null;
    return query(collection(firestore, 'store_items'), orderBy('order', 'asc'));
  }, [firestore, isUserLoading]);

  const couponsQuery = useMemoFirebase(() => {
    if (isUserLoading || !firestore) return null;
    return query(collection(firestore, 'coupons'), where('isActive', '==', true));
  }, [firestore, isUserLoading]);

  const { data: storeItems, isLoading } = useCollection(storeQuery);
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
      return [...prev, { ...item, quantity: 1 }];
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
      toast({ 
        variant: "destructive", 
        title: "IGN Required", 
        description: "Please enter your Minecraft In-Game Name to receive items." 
      });
      return;
    }

    if (!platform) {
      toast({ 
        variant: "destructive", 
        title: "Platform Required", 
        description: "Please select whether you play on Java or PE." 
      });
      return;
    }

    setIsProcessing(true);
    
    // Process each item in cart as an order
    cart.forEach(item => {
      const orderId = doc(collection(firestore, 'orders')).id;
      setDocumentNonBlocking(doc(firestore, 'orders', orderId), {
        id: orderId,
        userId: user.uid,
        username: ign,
        platform: platform,
        itemName: `${item.quantity}x ${item.name || item.amount}`,
        price: `${parseInt(item.price.replace(/[^\d]/g, '')) * item.quantity}₹`,
        createdAt: new Date().toISOString(),
        status: "Success"
      }, { merge: true });
    });

    setTimeout(() => {
      setIsProcessing(false);
      setCart([]);
      toast({ 
        title: "Order Processed!", 
        description: "Thank you for your support! Items will be credited shortly." 
      });
    }, 1500);
  };

  const renderItems = (category: string, type: string) => {
    if (category === 'survival') return <ComingSoonSection mode="Survival" />;
    if (category === 'practice' && type !== 'ranks') return <ComingSoonSection mode={`Practice ${type}`} />;

    const filtered = storeItems?.filter(item => item.category?.toLowerCase() === category.toLowerCase() && item.type === type) || [];
    
    if (isLoading || isUserLoading) return <div className="py-24 flex justify-center"><Loader2 className="animate-spin text-primary" /></div>;

    if (filtered.length === 0) {
      if (type === 'ranks') {
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {RANK_DATA.map((rank) => (
              <StoreItemCard 
                key={rank.id}
                title={rank.name} 
                price={rank.price} 
                features={["Priority Access", "Exclusive Kit", "Custom Prefix"]} 
                color={rank.color} 
                onAddToCart={() => addToCart(rank)}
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
                key={coin.id}
                amount={coin.amount} 
                price={coin.price} 
                onAddToCart={() => addToCart(coin)}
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
              onAddToCart={() => addToCart({ id: 'void-c', name: 'Void Combo', price: '699₹' })}
            />
            <OfferCard 
              offer={{ id: 'cust-c', name: "Custom Combo", desc: "Custom Rank + 3200 Coins", price: "900₹", realPrice: "1148₹", badge: 'Launch' }} 
              onAddToCart={() => addToCart({ id: 'cust-c', name: 'Custom Combo', price: '900₹' })}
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

      {/* Cart Dialog */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-8 right-8 z-[60]"
          >
            <Dialog>
              <DialogTrigger asChild>
                <Button className="size-16 rounded-full bg-primary text-black shadow-2xl hover:scale-110 transition-transform group relative border-4 border-black/20">
                  <ShoppingCart className="size-7" />
                  <Badge className="absolute -top-2 -right-2 bg-white text-black font-black px-2 py-0.5 rounded-lg border-2 border-primary">
                    {cart.reduce((a, b) => a + (b.quantity || 1), 0)}
                  </Badge>
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-zinc-950 border-white/10 text-white w-[95vw] sm:max-w-md p-0 overflow-hidden rounded-[2.5rem] max-h-[90vh] flex flex-col">
                <DialogHeader className="p-6 border-b border-white/5 flex flex-row items-center justify-between shrink-0">
                  <DialogTitle className="text-2xl font-black uppercase tracking-tighter flex items-center gap-3">
                    <ShoppingBag className="size-6 text-primary" /> YOUR CART
                  </DialogTitle>
                </DialogHeader>
                
                {/* Scrollable middle section containing items and form */}
                <ScrollArea className="flex-1">
                  <div className="p-6 space-y-8">
                    {/* Cart Items List */}
                    <div className="space-y-6">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Purchasing Assets</Label>
                      {cart.map((item) => (
                        <div key={item.id} className="flex gap-4 group">
                          <div className="size-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                            {item.type === 'coins' ? <Coins className="size-6 text-yellow-400" /> : <ShoppingBag className="size-6 text-primary" />}
                          </div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-black uppercase text-xs tracking-widest">{item.name || item.amount}</h4>
                              <Button 
                                variant="ghost" 
                                size="icon" 
                                className="size-6 text-white/20 hover:text-red-500 hover:bg-red-500/10"
                                onClick={() => removeFromCart(item.id)}
                              >
                                <Trash2 className="size-3" />
                              </Button>
                            </div>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-2 bg-white/5 rounded-lg px-2 py-1">
                                <Button variant="ghost" size="icon" className="size-5 hover:bg-white/10" onClick={() => updateQuantity(item.id, -1)}><Minus className="size-2" /></Button>
                                <span className="text-[10px] font-black w-4 text-center">{item.quantity || 1}</span>
                                <Button variant="ghost" size="icon" className="size-5 hover:bg-white/10" onClick={() => updateQuantity(item.id, 1)}><Plus className="size-2" /></Button>
                              </div>
                              <span className="font-black text-primary text-sm">{item.price}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator className="bg-white/5" />

                    {/* Coupon Section */}
                    <div className="space-y-2">
                      <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                        <Tag className="size-3" /> Coupon Code
                      </Label>
                      <div className="flex gap-2">
                        <Input 
                          placeholder="ENTER CODE" 
                          value={coupon}
                          onChange={(e) => setCoupon(e.target.value)}
                          className="bg-black/40 border-white/10 rounded-xl h-11 text-[10px] font-black uppercase tracking-widest focus:border-primary/50"
                        />
                        <Button onClick={handleApplyCoupon} size="sm" className="bg-primary text-black font-black uppercase px-6 rounded-xl text-[10px] h-11">
                          Apply
                        </Button>
                      </div>
                    </div>

                    {/* Identity & Platform Collection */}
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 flex items-center gap-2">
                          <User className="size-3" /> Minecraft IGN
                        </Label>
                        <Input 
                          placeholder="In-Game Name" 
                          value={ign}
                          onChange={(e) => setIgn(e.target.value)}
                          className="bg-black/40 border-white/10 rounded-xl h-11 text-xs font-bold"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Select Platform</Label>
                        <RadioGroup value={platform} onValueChange={setPlatform} className="grid grid-cols-2 gap-2">
                          <div 
                            className={`flex items-center space-x-2 bg-black/40 px-3 py-3 rounded-xl border transition-all cursor-pointer ${platform === 'java' ? 'border-primary bg-primary/5' : 'border-white/10'}`}
                            onClick={() => setPlatform('java')}
                          >
                            <RadioGroupItem value="java" id="java" className="size-3" />
                            <Label htmlFor="java" className="font-black text-[9px] uppercase tracking-widest cursor-pointer">JAVA</Label>
                          </div>
                          <div 
                            className={`flex items-center space-x-2 bg-black/40 px-3 py-3 rounded-xl border transition-all cursor-pointer ${platform === 'pe' ? 'border-primary bg-primary/5' : 'border-white/10'}`}
                            onClick={() => setPlatform('pe')}
                          >
                            <RadioGroupItem value="pe" id="pe" className="size-3" />
                            <Label htmlFor="pe" className="font-black text-[9px] uppercase tracking-widest cursor-pointer">PE / Bedrock</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  </div>
                </ScrollArea>

                <DialogFooter className="p-6 bg-zinc-950 flex-col sm:flex-col gap-4 border-t border-white/5 shrink-0">
                  <div className="w-full space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">Subtotal</span>
                      <span className={`text-sm font-black ${appliedCoupon ? 'line-through text-white/20' : 'text-white/60'}`}>{totalRawPrice}₹</span>
                    </div>
                    {appliedCoupon && (
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase text-primary tracking-widest flex items-center gap-1">
                          <Ticket className="size-3" /> {appliedCoupon.code} (-{appliedCoupon.percent}%)
                        </span>
                        <span className="text-sm font-black text-primary">-{totalRawPrice - discountedPrice}₹</span>
                      </div>
                    )}
                    <Separator className="bg-white/10 my-3" />
                    <div className="flex justify-between items-end">
                      <span className="text-xs font-black uppercase tracking-[0.2em]">Total</span>
                      <span className="text-4xl font-black text-primary tracking-tighter drop-shadow-[0_0_15px_rgba(127,255,0,0.3)]">{discountedPrice}₹</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full h-14 rounded-xl bg-primary text-black font-black uppercase tracking-widest text-xs gap-3 mt-2 shadow-[0_0_30px_rgba(127,255,0,0.2)] hover:scale-[1.02] transition-transform"
                    onClick={handleCheckout}
                    disabled={isProcessing}
                  >
                    {isProcessing ? <Loader2 className="size-5 animate-spin" /> : <CreditCard className="size-5" />}
                    Proceed to Checkout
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

function StoreItemCard({ title, price, features, color, onAddToCart }: any) {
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
        onClick={onAddToCart}
        className="w-full h-11 md:h-12 rounded-xl border-white/10 hover:bg-primary hover:text-black text-[10px] md:text-xs font-black uppercase tracking-widest transition-all gap-2"
      >
        <ShoppingCart className="size-3 md:size-4" /> Add to Cart
      </Button>
    </div>
  );
}

function CoinCard({ amount, price, onAddToCart }: any) {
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
        onClick={onAddToCart}
        size="sm"
        className="w-full bg-white/5 hover:bg-primary hover:text-black border-none text-[9px] md:text-[10px] font-black uppercase mt-auto gap-2"
      >
        <Plus className="size-3" /> Add
      </Button>
    </div>
  );
}

function OfferCard({ offer, onAddToCart }: any) {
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
            onClick={onAddToCart}
            className="w-full h-14 md:h-16 bg-primary hover:bg-primary/90 text-black font-black text-lg md:text-xl rounded-xl md:rounded-2xl uppercase tracking-widest shadow-2xl transition-all gap-3"
          >
            <ShoppingCart className="size-6" /> Add Bundle to Cart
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
