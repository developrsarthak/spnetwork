
import { Hero } from "@/components/home/Hero"
import { Announcements } from "@/components/home/Announcements"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Announcements />
        
        {/* Simple features/stats CTA */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-4 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">99%</div>
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Uptime</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">10k+</div>
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Members</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">24/7</div>
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Support</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">0</div>
                <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Lag Spikes</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
