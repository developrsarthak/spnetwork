"use client"

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Construction
} from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

const RANKS_LIFESTEAL = [
  { name: "Nova", price: "69₹", color: "text-blue-400", features: ["Basic Kit", "Blue Name", "1x Monthly Key"] },
  { name: "Reaper", price: "139₹", color: "text-purple-400", features: ["Reaper Kit", "Purple Name", "2x Monthly Keys"] },
  { name: "Slayer", price: "219₹", color: "text-red-400", features: ["Slayer Kit", "Red Name", "3x Monthly Keys"] },
  { name: "Knight", price: "299₹", color: "text-yellow-400", features: ["Knight Kit", "Yellow Name", "5x Monthly Keys"] },
  { name: "Void", price: "449₹", color: "text-indigo-400", features: ["Void Kit", "Animated Name", "10x Monthly Keys"] },
  { name: "Custom", price: "649₹", color: "text-primary", features: ["Custom Tag", "Exclusive Kit", "All Previous Perks"] }
]

const COINS = [
  { amount: "40 Coins", price: "19₹" },
  { amount: "85 Coins", price: "29₹" },
  { amount: "250 Coins", price: "49₹" },
  { amount: "500 Coins", price: "99₹" },
  { amount: "800 Coins", price: "149₹" },
  { amount: "1100 Coins", price: "199₹" },
  { amount: "1800 Coins", price: "299₹" },
  { amount: "3200 Coins", price: "499₹" }
]

const OFFERS = [
  { 
    name: "Void Combo", 
    desc: "Void Rank + 3200 Coins", 
    price: "699₹", 
    realPrice: "948₹",
    badge: "Most Popular",
    gradient: "from-indigo-500/20 to-primary/20"
  },
  { 
    name: "Custom Combo", 
    desc: "Custom Rank + 3200 Coins", 
    price: "900₹", 
    realPrice: "1148₹",
    badge: "Best Value",
    gradient: "from-yellow-500/20 to-primary/20"
  }
]

export default function StorePage() {
  const { toast } = useToast()
  const [coupon, setCoupon] = useState("")

  const handleApplyCoupon = () => {
    if (coupon.toUpperCase() === "LAUNCH") {
      toast({
        title: "Coupon Applied!",
        description: "Your 10% discount has been activated.",
      })
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Code",
        description: "This coupon does not exist or has expired.",
      })
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          
          {/* Header & Launch Banner */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8 animate-pulse-subtle">
              <Clock className="size-4 text-primary" />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-primary">
                Launch Special: Extra 10% OFF on all items! (Excludes Bundles)
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black uppercase font-headline mb-6 tracking-tighter">
              The <span className="text-primary italic">Webstore</span>
            </h1>
            
            {/* Coupon Section */}
            <div className="max-w-md mx-auto mt-10 p-1 rounded-2xl bg-white/5 border border-white/10 flex gap-2">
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
            </div>
          </div>

          <Tabs defaultValue="lifesteal" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-white/5 border border-white/10 p-1 h-14 md:h-16 rounded-2xl">
                <TabsTrigger value="lifesteal" className="px-8 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest gap-2">
                  <HeartPulse className="size-4" />
                  Lifesteal
                </TabsTrigger>
                <TabsTrigger value="survival" className="px-8 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest gap-2">
                  <Sword className="size-4" />
                  Survival
                </TabsTrigger>
                <TabsTrigger value="practice" className="px-8 rounded-xl data-[state=active]:bg-primary data-[state=active]:text-black font-black uppercase tracking-widest gap-2">
                  <Gamepad2 className="size-4" />
                  Practice
                </TabsTrigger>
              </TabsList>
            </div>

            {/* Lifesteal Content */}
            <TabsContent value="lifesteal">
              <Tabs defaultValue="ranks" className="w-full">
                <div className="flex justify-center mb-10">
                  <TabsList className="bg-transparent gap-8">
                    <TabsTrigger value="ranks" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Ranks</TabsTrigger>
                    <TabsTrigger value="coins" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Coins</TabsTrigger>
                    <TabsTrigger value="offers" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Special Offers</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="ranks" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {RANKS_LIFESTEAL.map((rank, i) => (
                    <StoreItemCard key={i} title={rank.name} price={rank.price} features={rank.features} color={rank.color} icon={<Trophy className={`size-7 ${rank.color}`} />} />
                  ))}
                </TabsContent>

                <TabsContent value="coins" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {COINS.map((coin, i) => (
                    <CoinCard key={i} amount={coin.amount} price={coin.price} />
                  ))}
                </TabsContent>

                <TabsContent value="offers" className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {OFFERS.map((offer, i) => (
                    <OfferCard key={i} offer={offer} />
                  ))}
                </TabsContent>
              </Tabs>
            </TabsContent>

            {/* Survival Content */}
            <TabsContent value="survival">
              <ComingSoonSection mode="Survival" />
            </TabsContent>

            {/* Practice Content */}
            <TabsContent value="practice">
               <Tabs defaultValue="ranks" className="w-full">
                <div className="flex justify-center mb-10">
                  <TabsList className="bg-transparent gap-8">
                    <TabsTrigger value="ranks" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Ranks</TabsTrigger>
                    <TabsTrigger value="coins" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Coins</TabsTrigger>
                    <TabsTrigger value="offers" className="border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none bg-transparent font-black uppercase tracking-widest px-0 pb-2">Special Offers</TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="ranks" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {RANKS_LIFESTEAL.map((rank, i) => (
                    <StoreItemCard key={i} title={rank.name} price={rank.price} features={rank.features} color={rank.color} icon={<Trophy className={`size-7 ${rank.color}`} />} />
                  ))}
                </TabsContent>

                <TabsContent value="coins">
                  <ComingSoonSection mode="Practice Coins" />
                </TabsContent>

                <TabsContent value="offers">
                  <ComingSoonSection mode="Practice Offers" />
                </TabsContent>
              </Tabs>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function StoreItemCard({ title, price, features, color, icon }: any) {
  return (
    <div className="glass-card rounded-[2rem] p-8 border-white/5 hover:border-primary/40 transition-all duration-300 flex flex-col group relative overflow-hidden">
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
            <Check className="size-4 text-primary shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <Button variant="outline" className="w-full h-12 rounded-xl border-white/10 hover:bg-primary hover:text-primary-foreground text-sm uppercase font-black tracking-widest transition-all">
        Purchase
      </Button>
    </div>
  )
}

function CoinCard({ amount, price }: any) {
  return (
    <div className="glass-card rounded-2xl p-6 flex flex-col gap-6 hover:border-primary/30 transition-all group cursor-pointer bg-white/5 border-white/5">
      <div className="flex items-center justify-between">
        <div className="size-12 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform">
          <Coins className="size-6" />
        </div>
        <Badge variant="outline" className="border-white/10 text-[10px] font-black uppercase text-white/40">In-Game Currency</Badge>
      </div>
      <div>
        <div className="text-2xl font-black uppercase tracking-tight text-white">{amount}</div>
        <div className="text-lg text-primary font-black">{price}</div>
      </div>
      <Button className="w-full bg-white/5 hover:bg-primary hover:text-primary-foreground border-none text-xs font-black uppercase">
        Add to Cart
      </Button>
    </div>
  )
}

function OfferCard({ offer }: any) {
  return (
    <div className={`glass-card relative overflow-hidden rounded-[2.5rem] p-10 border-white/10 hover:border-primary/40 transition-all duration-500 group bg-gradient-to-br ${offer.gradient}`}>
      <div className="absolute top-8 right-8">
        <Badge className="bg-primary text-black font-black uppercase text-[10px] px-4 py-1.5 rounded-full tracking-widest">
          {offer.badge}
        </Badge>
      </div>
      <div className="flex flex-col h-full relative z-10">
        <div className="mb-8">
          <div className="size-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Star className="size-8 text-primary fill-primary" />
          </div>
          <h3 className="text-4xl font-black uppercase tracking-tight mb-3">{offer.name}</h3>
          <p className="text-white/60 font-medium text-lg">{offer.desc}</p>
        </div>
        <div className="mt-auto pt-8 border-t border-white/10">
          <div className="flex items-baseline gap-4 mb-6">
            <span className="text-5xl font-black text-white">{offer.price}</span>
            <span className="text-2xl text-white/30 line-through">{offer.realPrice}</span>
          </div>
          <Button className="w-full h-16 bg-primary hover:bg-primary/90 text-black font-black text-xl rounded-2xl uppercase tracking-widest shadow-[0_0_30px_rgba(127,255,0,0.2)] group-hover:shadow-[0_0_40px_rgba(127,255,0,0.4)] transition-all">
            Buy Bundle
          </Button>
        </div>
      </div>
    </div>
  )
}

function ComingSoonSection({ mode }: { mode: string }) {
  return (
    <div className="py-24 flex flex-col items-center justify-center text-center space-y-6 bg-white/5 rounded-[3rem] border border-white/5">
      <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center text-primary animate-bounce">
        <Construction className="size-10" />
      </div>
      <div>
        <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">{mode} <span className="text-primary">Coming Soon</span></h2>
        <p className="text-white/40 font-bold uppercase tracking-widest text-sm">We are preparing something epic. Stay tuned!</p>
      </div>
      <Button variant="outline" disabled className="border-white/10 opacity-50 uppercase font-black">Notify Me</Button>
    </div>
  )
}
