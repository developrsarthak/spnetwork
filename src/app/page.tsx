import { Hero } from "@/components/home/Hero"
import { Announcements } from "@/components/home/Announcements"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <div className="bg-[#0a0a0a] border-y border-white/5">
          <Announcements />
          
          <div className="container mx-auto px-4 pb-20 flex justify-center">
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-tighter rounded-md px-6 py-6 text-xs">
              View older news posts
            </Button>
          </div>
        </div>

        <section className="py-20 bg-black">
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
