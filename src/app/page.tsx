'use client';

import { Hero } from "@/components/home/Hero"
import { Announcements } from "@/components/home/Announcements"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"

const STATS = [
  { label: "Uptime", value: "99%", sub: "High Performance" },
  { label: "Members", value: "10k+", sub: "Growing Daily" },
  { label: "Support", value: "24/7", sub: "Instant Response" },
  { label: "Stability", value: "100%", sub: "Zero Lag" },
]

export default function Home() {
  const { scrollYProgress } = useScroll()
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        <motion.div 
          style={{ scale }}
          className="bg-transparent relative z-20 mt-[-20px] md:mt-[-40px]"
        >
          <Announcements />
          
          <div className="container mx-auto px-4 pb-12 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }} 
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-primary hover:bg-primary/90 text-black font-black uppercase tracking-tighter rounded-xl px-12 py-7 text-xs transition-all shadow-[0_0_30px_rgba(127,255,0,0.1)] group overflow-hidden relative">
                <span className="relative z-10">View older news posts</span>
                <motion.div 
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </Button>
            </motion.div>
          </div>
        </motion.div>

        <section className="py-20 bg-black relative overflow-hidden">
          {/* Subtle Grid Pattern with Mouse Interaction */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
               style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`, backgroundSize: '60px 60px' }} />
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 lg:gap-24">
              {STATS.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, type: "spring", damping: 15 }}
                  whileHover={{ y: -10 }}
                  className="group cursor-default"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="text-6xl md:text-8xl font-black text-primary mb-4 drop-shadow-sm group-hover:drop-shadow-[0_0_20px_rgba(127,255,0,0.5)] transition-all font-headline tracking-tighter"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-[10px] md:text-xs font-black uppercase tracking-[0.4em] text-white/90 mb-2 group-hover:text-primary transition-colors">{stat.label}</div>
                  <div className="text-[9px] font-bold uppercase tracking-widest text-white/20">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Floating interactive particles background */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute size-32 md:size-64 rounded-full bg-primary/5 blur-[100px] pointer-events-none"
              animate={{
                x: [0, 100, -100, 0],
                y: [0, -100, 100, 0],
                scale: [1, 1.2, 0.8, 1],
              }}
              transition={{
                duration: 10 + i * 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                left: `${20 * i}%`,
                top: `${10 * i}%`
              }}
            />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  )
}