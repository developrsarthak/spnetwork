
'use client';

import { Hero } from "@/components/home/Hero"
import { Announcements } from "@/components/home/Announcements"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const STATS = [
  { label: "Uptime", value: "99%", sub: "High Performance" },
  { label: "Members", value: "10k+", sub: "Growing Daily" },
  { label: "Support", value: "24/7", sub: "Instant Response" },
  { label: "Stability", value: "100%", sub: "Zero Lag" },
]

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <div className="bg-[#0a0a0a] border-y border-white/5">
          <Announcements />
          
          <div className="container mx-auto px-4 pb-20 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold uppercase tracking-tighter rounded-md px-10 py-6 text-xs transition-all shadow-[0_0_20px_rgba(127,255,0,0.1)]">
                View older news posts
              </Button>
            </motion.div>
          </div>
        </div>

        <section className="py-32 bg-black relative overflow-hidden">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '40px 40px' }} />
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {STATS.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="text-5xl md:text-7xl font-black text-primary mb-3 drop-shadow-sm group-hover:drop-shadow-[0_0_15px_rgba(127,255,0,0.4)] transition-all"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs font-black uppercase tracking-[0.3em] text-white/80 mb-1">{stat.label}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-white/20">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
