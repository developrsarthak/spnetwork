
'use client';

import { Hero } from "@/components/home/Hero"
import { Announcements } from "@/components/home/Announcements"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"
import { Shield, Zap, Trophy, Heart, Sword, Gamepad2, Users, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const STATS = [
  { label: "Uptime", value: "99.9%", sub: "Enterprise Grade" },
  { label: "Active Players", value: "1,240", sub: "Peak Time" },
  { label: "Staff", value: "24/7", sub: "Global Support" },
  { label: "Ping", value: "20ms", sub: "Ultra Low Latency" },
]

const MODES = [
  {
    title: "Lifesteal",
    desc: "The ultimate competitive survival. Kill players to gain hearts, die to lose them.",
    icon: <Heart className="size-8 text-red-500" />,
    color: "from-red-500/20 to-transparent",
    border: "group-hover:border-red-500/50",
    shadow: "group-hover:shadow-red-500/10"
  },
  {
    title: "Survival",
    desc: "A classic experience enhanced with custom biomes, economy, and player-driven markets.",
    icon: <Sword className="size-8 text-primary" />,
    color: "from-primary/20 to-transparent",
    border: "group-hover:border-primary/50",
    shadow: "group-hover:shadow-primary/10"
  },
  {
    title: "Practice",
    desc: "Refine your skills in our custom arenas. ELO-based matchmaking and instant respawns.",
    icon: <Gamepad2 className="size-8 text-blue-500" />,
    color: "from-blue-500/20 to-transparent",
    border: "group-hover:border-blue-500/50",
    shadow: "group-hover:shadow-blue-500/10"
  }
]

export default function Home() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])

  return (
    <div className="flex flex-col min-h-screen bg-black selection:bg-primary/30">
      <Navbar />
      <main className="flex-grow">
        <motion.div style={{ opacity, scale }}>
          <Hero />
        </motion.div>
        
        <section className="relative z-20 -mt-16 pb-24">
          <div className="container mx-auto px-4 lg:px-8">
            <Announcements />
            
            <div className="mt-24 space-y-32">
              {/* Features Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {MODES.map((mode, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      "group relative p-8 rounded-[2.5rem] bg-zinc-900/40 border border-white/5 backdrop-blur-xl transition-all duration-500",
                      mode.border,
                      "hover:-translate-y-2 shadow-2xl",
                      mode.shadow
                    )}
                  >
                    <div className={cn("absolute inset-0 rounded-[2.5rem] bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500", mode.color)} />
                    <div className="relative z-10">
                      <div className="size-16 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                        {mode.icon}
                      </div>
                      <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 italic group-hover:text-white transition-colors">
                        {mode.title}
                      </h3>
                      <p className="text-white/40 font-medium leading-relaxed mb-8 group-hover:text-white/60 transition-colors">
                        {mode.desc}
                      </p>
                      <Button asChild variant="ghost" className="p-0 hover:bg-transparent text-primary font-black uppercase tracking-widest text-[10px] gap-2">
                        <Link href="/store">Explore Rewards <ArrowRight className="size-3" /></Link>
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Stats Section */}
              <div className="relative rounded-[4rem] bg-white/5 border border-white/5 p-12 md:p-24 overflow-hidden">
                <div className="absolute top-0 right-0 size-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 size-96 bg-primary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-24 text-center">
                  {STATS.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className="text-5xl md:text-7xl font-black text-primary font-headline tracking-tighter mb-4 drop-shadow-[0_0_15px_rgba(127,255,0,0.3)]">
                        {stat.value}
                      </div>
                      <div className="text-xs font-black uppercase tracking-[0.4em] text-white/90 mb-2">{stat.label}</div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-white/20">{stat.sub}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Community CTA */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-primary p-8 md:p-16 rounded-[3rem] text-black">
                <div className="max-w-xl">
                  <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6">
                    Join the <span className="italic">Elite</span> Network
                  </h2>
                  <p className="text-black/60 font-bold uppercase tracking-widest text-xs md:text-sm">
                    Connect with thousands of players and climb the leaderboards today.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                  <Button asChild className="h-16 px-10 rounded-2xl bg-black text-white hover:bg-zinc-800 font-black uppercase tracking-widest text-xs shadow-2xl transition-all hover:scale-105">
                    <Link href="/auth/register">Get Started</Link>
                  </Button>
                  <Button asChild variant="outline" className="h-16 px-10 rounded-2xl border-black/20 hover:bg-black/5 text-black font-black uppercase tracking-widest text-xs transition-all">
                    <Link href="/vote">Vote for us</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Floating background elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[20%] left-[10%] size-96 bg-primary/5 blur-[150px] rounded-full animate-pulse" />
          <div className="absolute bottom-[20%] right-[10%] size-96 bg-blue-500/5 blur-[150px] rounded-full animate-pulse delay-700" />
        </div>
      </main>
      <Footer />
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
