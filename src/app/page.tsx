import { Hero } from "@/components/home/Hero"
import { Announcements } from "@/components/home/Announcements"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Image from "next/image"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black/20">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* Horizontal News Strip */}
        <div className="bg-black/80 border-y border-white/5 py-6">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-primary font-black text-xl uppercase tracking-tighter">SPNETWORK CHAPTER 2 - SEASON 1!</h2>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-primary font-bold text-sm">Noxillio</div>
                  <div className="text-white/40 text-xs">about 1 hour ago</div>
                </div>
                <div className="size-10 rounded-lg bg-blue-500 overflow-hidden border-2 border-white/10">
                  <Image 
                    src="https://picsum.photos/seed/author/40/40" 
                    alt="Author" 
                    width={40} 
                    height={40} 
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <Announcements />
        
        <section className="py-20 bg-black/40">
          <div className="container mx-auto px-4 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">99%</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/40">Uptime</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">10k+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/40">Members</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">24/7</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/40">Support</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">0</div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/40">Lag Spikes</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}