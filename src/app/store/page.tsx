import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Sparkles, Zap, Trophy, Shield, Coins, Star, Clock, Check } from "lucide-react"

const RANKS = [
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

const SPECIAL_OFFERS = [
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
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow pt-32 pb-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          
          {/* Header & Launch Banner */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8 animate-pulse-subtle">
              <Clock className="size-4 text-primary" />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-primary">
                Launch Special: Extra 10% OFF on all items! (Excludes Bundles)
              </span>
            </div>
            <h1 className="text-6xl md:text-8xl font-black uppercase font-headline mb-6 tracking-tighter">
              The <span className="text-primary italic">Webstore</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 leading-relaxed font-medium">
              Elevate your gameplay on <span className="text-white">SPNETWORK</span>. 
              Limited time offers valid until next Sunday!
            </p>
          </div>

          {/* Featured Bundles */}
          <section className="mb-32">
            <div className="flex items-center gap-6 mb-12">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Limited <span className="text-accent">Bundles</span></h2>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {SPECIAL_OFFERS.map((offer, i) => (
                <div key={i} className={`glass-card relative overflow-hidden rounded-[2.5rem] p-10 border-white/10 hover:border-accent/40 transition-all duration-500 group bg-gradient-to-br ${offer.gradient}`}>
                  <div className="absolute top-8 right-8">
                    <Badge className="bg-accent text-accent-foreground font-black uppercase text-[10px] px-4 py-1.5 rounded-full tracking-widest">
                      {offer.badge}
                    </Badge>
                  </div>
                  <div className="flex flex-col h-full relative z-10">
                    <div className="mb-8">
                      <div className="size-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <Star className="size-8 text-accent fill-accent" />
                      </div>
                      <h3 className="text-4xl font-black uppercase tracking-tight mb-3">{offer.name}</h3>
                      <p className="text-white/60 font-medium text-lg">{offer.desc}</p>
                    </div>
                    <div className="mt-auto pt-8 border-t border-white/10">
                      <div className="flex items-baseline gap-4 mb-6">
                        <span className="text-5xl font-black text-white">{offer.price}</span>
                        <span className="text-2xl text-white/30 line-through">{offer.realPrice}</span>
                      </div>
                      <Button className="w-full h-16 bg-accent hover:bg-accent/90 text-accent-foreground font-black text-xl rounded-2xl uppercase tracking-widest shadow-[0_0_30px_rgba(255,215,0,0.2)] group-hover:shadow-[0_0_40px_rgba(255,215,0,0.4)] transition-all">
                        Buy Now
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Ranks Section */}
          <section className="mb-32">
            <div className="flex items-center gap-6 mb-12">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Global <span className="text-primary">Ranks</span></h2>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {RANKS.map((rank, i) => (
                <div key={i} className="glass-card rounded-[2rem] p-8 border-white/5 hover:border-primary/40 transition-all duration-300 flex flex-col group relative overflow-hidden">
                  <div className="absolute -right-8 -top-8 size-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
                  
                  <div className="mb-8 text-center">
                    <div className="size-14 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-colors">
                      <Trophy className={`size-7 ${rank.color}`} />
                    </div>
                    <h3 className={`text-3xl font-black uppercase tracking-tighter mb-2 ${rank.color}`}>{rank.name}</h3>
                    <div className="text-3xl font-black text-white">{rank.price}</div>
                  </div>

                  <ul className="space-y-4 mb-10 flex-grow">
                    {rank.features.map((feature, fIdx) => (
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
              ))}
            </div>
          </section>

          {/* Coins Section */}
          <section className="mb-32">
            <div className="flex items-center gap-6 mb-12">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Network <span className="text-primary">Coins</span></h2>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COINS.map((pkg, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 flex flex-col gap-6 hover:border-primary/30 transition-all group cursor-pointer bg-white/5 border-white/5">
                  <div className="flex items-center justify-between">
                    <div className="size-12 rounded-xl bg-yellow-400/10 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform">
                      <Coins className="size-6" />
                    </div>
                    <Badge variant="outline" className="border-white/10 text-[10px] font-black uppercase text-white/40">In-Game Currency</Badge>
                  </div>
                  <div>
                    <div className="text-2xl font-black uppercase tracking-tight text-white">{pkg.amount}</div>
                    <div className="text-lg text-primary font-black">{pkg.price}</div>
                  </div>
                  <Button className="w-full bg-white/5 hover:bg-primary hover:text-primary-foreground border-none text-xs font-black uppercase">
                    Add to Cart
                  </Button>
                </div>
              ))}
            </div>
          </section>

          {/* Trust Info */}
          <div className="p-10 md:p-16 rounded-[3rem] bg-secondary/30 border border-white/10 relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/5 blur-[100px] -z-10" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tight mb-6">Safe & Secure <span className="text-primary">Payments</span></h2>
                <p className="text-lg text-white/50 leading-relaxed mb-10 max-w-xl">
                  We partner with <span className="text-white font-bold">Tebex</span> to ensure your transactions are handled with industry-standard security. 
                  All purchases are delivered instantly.
                </p>
                <div className="flex flex-wrap gap-6 items-center">
                  <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-black text-xs tracking-widest opacity-40">PAYPAL</div>
                  <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-black text-xs tracking-widest opacity-40">STRIPE</div>
                  <div className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 font-black text-xs tracking-widest opacity-40">GOOGLE PAY</div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-8 rounded-3xl bg-white/5 border border-white/5">
                  <Shield className="size-10 text-primary mb-6" />
                  <h4 className="font-black uppercase text-sm mb-2 tracking-widest">Support</h4>
                  <p className="text-sm text-white/40">Open a ticket on Discord for any purchase issues.</p>
                </div>
                <div className="p-8 rounded-3xl bg-white/5 border border-white/5">
                  <Zap className="size-10 text-primary mb-6" />
                  <h4 className="font-black uppercase text-sm mb-2 tracking-widest">Instant</h4>
                  <p className="text-sm text-white/40">99% of orders are delivered within 5 minutes.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
