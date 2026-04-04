import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingBag, Sparkles, Zap, Trophy, Shield, Coins, Star, Clock } from "lucide-react"

const RANKS = [
  { name: "Nova", price: "69₹", color: "text-blue-400" },
  { name: "Reaper", price: "139₹", color: "text-purple-400" },
  { name: "Slayer", price: "219₹", color: "text-red-400" },
  { name: "Knight", price: "299₹", color: "text-yellow-400" },
  { name: "Void", price: "449₹", color: "text-indigo-400" },
  { name: "Custom", price: "649₹", color: "text-primary" }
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
    badge: "Most Popular"
  },
  { 
    name: "Custom Combo", 
    desc: "Custom Rank + 3200 Coins", 
    price: "900₹", 
    realPrice: "1148₹",
    badge: "Best Value"
  }
]

export default function StorePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 lg:px-8">
          
          {/* Hero Section */}
          <div className="text-center max-w-4xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-pulse-subtle">
              <Clock className="size-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Launch Special: Extra 10% OFF on all items! (Excludes Bundles)
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase font-headline mb-6 tracking-tighter">
              SPNETWORK <span className="text-primary italic">Webstore</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Support the server and get rewarded with exclusive ranks, perks, and coins. 
              Limited time offers valid until next Sunday!
            </p>
          </div>

          {/* Special Offers / Bundles */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Special <span className="text-accent">Bundles</span></h2>
              <div className="h-px flex-1 bg-white/5" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SPECIAL_OFFERS.map((offer, i) => (
                <div key={i} className="glass-card relative overflow-hidden rounded-[2rem] p-8 border-accent/20 hover:border-accent/50 transition-all group">
                  <div className="absolute top-6 right-6">
                    <Badge className="bg-accent text-accent-foreground font-black uppercase text-[10px] px-3 py-1">
                      {offer.badge}
                    </Badge>
                  </div>
                  <div className="flex flex-col h-full">
                    <div className="mb-6">
                      <Star className="size-10 text-accent mb-4 group-hover:scale-110 transition-transform" />
                      <h3 className="text-3xl font-black uppercase tracking-tight mb-2">{offer.name}</h3>
                      <p className="text-muted-foreground">{offer.desc}</p>
                    </div>
                    <div className="mt-auto pt-6 border-t border-white/5">
                      <div className="flex items-baseline gap-3 mb-4">
                        <span className="text-4xl font-black text-white">{offer.price}</span>
                        <span className="text-xl text-muted-foreground line-through opacity-50">{offer.realPrice}</span>
                      </div>
                      <Button className="w-full h-14 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg rounded-xl uppercase tracking-widest shadow-[0_0_20px_rgba(255,215,0,0.2)]">
                        Claim Bundle
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ranks Grid */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Server <span className="text-primary">Ranks</span></h2>
              <div className="h-px flex-1 bg-white/5" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {RANKS.map((rank, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 text-center hover:border-primary/30 transition-all flex flex-col justify-between group">
                  <div className="mb-4">
                    <div className="size-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/10 transition-colors">
                      <Trophy className="size-6 text-white" />
                    </div>
                    <h3 className={`text-xl font-black uppercase tracking-tighter ${rank.color}`}>{rank.name}</h3>
                  </div>
                  <div>
                    <div className="text-2xl font-black mb-4">{rank.price}</div>
                    <Button variant="outline" className="w-full rounded-lg border-white/10 hover:bg-primary hover:text-primary-foreground text-xs uppercase font-bold transition-all">
                      Select
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Coins Grid */}
          <div className="mb-24">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-black uppercase tracking-tighter">Network <span className="text-primary">Coins</span></h2>
              <div className="h-px flex-1 bg-white/5" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
              {COINS.map((pkg, i) => (
                <div key={i} className="glass-card rounded-2xl p-6 flex items-center justify-between hover:border-primary/30 transition-all group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="size-10 rounded-lg bg-yellow-400/10 flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform">
                      <Coins className="size-5" />
                    </div>
                    <div>
                      <div className="font-black uppercase tracking-tight">{pkg.amount}</div>
                      <div className="text-sm text-muted-foreground font-bold">{pkg.price}</div>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="rounded-full hover:bg-primary/20 hover:text-primary">
                    <Zap className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Info */}
          <div className="p-12 rounded-[2.5rem] bg-secondary/30 border border-white/5 relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-black uppercase tracking-tight mb-4">Payment & Delivery</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We use Tebex for all transactions. Items are typically delivered in-game within 5-10 minutes. 
                  If you encounter any issues, please contact our support team on Discord.
                </p>
                <div className="flex flex-wrap gap-4 opacity-30">
                  {["PAYPAL", "VISA", "MASTERCARD", "STRIPE"].map(p => (
                    <div key={p} className="h-8 w-20 bg-white/10 rounded flex items-center justify-center font-bold text-[10px] tracking-widest">{p}</div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="p-5 rounded-xl bg-white/5 border border-white/5 text-sm">
                  <p className="font-black text-primary mb-1 uppercase tracking-wider text-xs">Help Desk</p>
                  <p className="text-muted-foreground font-medium">support@spnetwork.fun</p>
                </div>
                <div className="p-5 rounded-xl bg-white/5 border border-white/5 text-sm">
                  <p className="font-black text-primary mb-1 uppercase tracking-wider text-xs">Discord Support</p>
                  <p className="text-muted-foreground font-medium">discord.gg/spnetwork</p>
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
