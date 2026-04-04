
"use client"

import { Play, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion } from "framer-motion"

export function Hero() {
  const { toast } = useToast()
  const [ip] = useState("SPNETWORK.FUN")
  const heroBg = PlaceHolderImages.find(img => img.id === "hero-bg")?.imageUrl || "https://picsum.photos/seed/mc-dark-bg/1920/1080"

  const copyIp = () => {
    navigator.clipboard.writeText(ip)
    toast({
      title: "IP Copied!",
      description: "Paste it in your Minecraft client to play.",
    })
  }

  return (
    <section className="relative min-h-[50vh] flex items-center justify-center pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroBg}
          alt="Hero Background"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.9)_100%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 lg:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-5"
          >
            <div className="text-right">
              <div className="text-primary font-black text-lg md:text-xl leading-none tracking-tighter uppercase">986 PLAYERS ONLINE</div>
              <div className="text-white/40 text-[10px] md:text-xs font-black uppercase tracking-tighter mt-1">{ip}</div>
            </div>
            <button 
              onClick={copyIp}
              className="size-14 md:size-16 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center hover:scale-110 hover:bg-primary hover:border-primary transition-all duration-300 shadow-[0_0_25px_rgba(127,255,0,0.4)] group"
            >
              <Play className="size-6 text-white fill-white ml-1 group-hover:text-black group-hover:fill-black" />
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative group cursor-pointer transform hover:scale-105 transition-transform duration-500 text-center px-4"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-150 animate-pulse" />
            <div className="relative">
              <div className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] font-black leading-none text-primary drop-shadow-[0_8px_0_rgb(63,127,0)] tracking-tighter select-none uppercase">
                SPNETWORK
              </div>
              <div className="mt-2 text-accent font-bold uppercase tracking-[0.4em] text-xs md:text-sm drop-shadow-md">
                ESTABLISHED 2024
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-5 flex-row-reverse md:flex-row"
          >
            <button 
              className="size-14 md:size-16 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center hover:scale-110 hover:bg-accent hover:border-accent transition-all duration-300 shadow-[0_0_25px_rgba(255,215,0,0.4)] group"
            >
              <MessageCircle className="size-6 text-white fill-white group-hover:text-black group-hover:fill-black" />
            </button>
            <div className="text-left">
              <div className="text-accent font-black text-lg md:text-xl leading-none tracking-tighter uppercase">3535 ONLINE</div>
              <div className="text-white/40 text-[10px] md:text-xs font-black uppercase tracking-tighter mt-1">DISCORD.GG/SPNETWORK</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
