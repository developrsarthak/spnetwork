import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Sparkles, Zap, Trophy, Shield } from "lucide-react"

const CATEGORIES = [
  { name: "Ranks", icon: <Sparkles className="size-8" />, desc: "Permanent network-wide rank upgrades" },
  { name: "Crate Keys", icon: <Zap className="size-8" />, desc: "Unlock random epic loot boxes" },
  { name: "Unbans", icon: <Shield className="size-8" />, desc: "Second chance for banned players" },
  { name: "Cosmetics", icon: <Trophy className="size-8" />, desc: "Stand out with unique particles" }
]

export default function StorePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Sparkles className="size-4 text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Summer Sale Active - 30% OFF</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase font-headline mb-6 tracking-tighter">
              The <span className="text-primary italic">Shop</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10">
              Support the server and get rewarded with exclusive ranks, perks, and cosmetics. 
              All purchases go directly towards hosting and development.
            </p>
            <a href="https://spnetwork.tebex.io" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="btn-primary h-16 px-12 rounded-2xl text-xl gap-3">
                <ShoppingBag className="size-6" />
                Browse Web Store
              </Button>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((cat, i) => (
              <div key={i} className="glass-card rounded-3xl p-8 text-center group hover:border-primary/30 transition-all duration-300">
                <div className="size-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mx-auto mb-6 group-hover:scale-110 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">{cat.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-8">{cat.desc}</p>
                <Button variant="secondary" className="w-full rounded-xl border border-white/5 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  View Items
                </Button>
              </div>
            ))}
          </div>

          <div className="mt-24 p-12 rounded-[2.5rem] bg-secondary/30 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <ShoppingBag className="size-64 text-primary" />
            </div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-black uppercase tracking-tight mb-4">Payment Methods</h2>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  We use Tebex as our official payment processor. They support 100+ local payment methods worldwide 
                  including PayPal, Credit Cards, Paysafecard, and more.
                </p>
                <div className="flex flex-wrap gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
                  <div className="h-8 w-20 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">PAYPAL</div>
                  <div className="h-8 w-20 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">VISA</div>
                  <div className="h-8 w-20 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">MASTERCARD</div>
                  <div className="h-8 w-20 bg-white/10 rounded flex items-center justify-center font-bold text-[10px]">STRIPE</div>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-sm">
                  <p className="font-bold text-primary mb-1 uppercase tracking-wider text-xs">Need Help?</p>
                  <p className="text-muted-foreground">Contact us on Discord or email at support@spnetwork.fun</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-sm">
                  <p className="font-bold text-primary mb-1 uppercase tracking-wider text-xs">Fast Delivery</p>
                  <p className="text-muted-foreground">Most items are delivered in-game within 5-10 minutes.</p>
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