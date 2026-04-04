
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
    <section className="relative min-h-[60vh] md:min-h-[80vh] flex items-center justify-center pt-32 pb-24 overflow-hidden">
      {/* Background with optimized image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroBg}
          alt="Hero Background"
          fill
          className="object-cover opacity-60 scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.9)_100%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-24">
          
          {/* Left Side: Player Count */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-6"
          >
            <div className="text-right">
              <motion.div 
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-primary font-black text-2xl md:text-3xl leading-none tracking-tighter uppercase"
              >
                986 PLAYERS ONLINE
              </motion.div>
              <div className="text-white/40 text-xs md:text-sm font-black uppercase tracking-widest mt-1">{ip}</div>
            </div>
            <motion.button 
              onClick={copyIp}
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="relative size-16 md:size-20 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center transition-all duration-300 shadow-[0_0_25px_rgba(127,255,0,0.3)] group"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-primary"
              />
              <Play className="relative size-7 md:size-8 text-white fill-white ml-1 group-hover:text-black group-hover:fill-black transition-colors" />
            </motion.button>
          </motion.div>

          {/* Center: Branding */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring", stiffness: 100, damping: 10 }}
            className="relative group cursor-pointer text-center px-4"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full scale-150 animate-pulse" />
            <div className="relative">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="text-[48px] sm:text-[64px] md:text-[80px] lg:text-[110px] font-black leading-none text-primary drop-shadow-[0_12px_0_rgb(63,127,0)] tracking-tighter select-none uppercase font-headline"
              >
                SPNETWORK
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-4 text-accent font-black uppercase tracking-[0.5em] text-sm md:text-base drop-shadow-lg"
              >
                ESTABLISHED 2024
              </motion.div>
            </div>
          </motion.div>

          {/* Right Side: Discord Count */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-6 flex-row-reverse lg:flex-row"
          >
            <motion.button 
              whileHover={{ scale: 1.15, rotate: -5 }}
              whileTap={{ scale: 0.95 }}
              className="relative size-16 md:size-20 rounded-full bg-accent/20 border-2 border-accent/40 flex items-center justify-center transition-all duration-300 shadow-[0_0_25px_rgba(255,215,0,0.3)] group"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-accent"
              />
              <MessageCircle className="relative size-7 md:size-8 text-white fill-white group-hover:text-black group-hover:fill-black transition-colors" />
            </motion.button>
            <div className="text-left">
              <motion.div 
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="text-accent font-black text-2xl md:text-3xl leading-none tracking-tighter uppercase"
              >
                3535 ONLINE
              </motion.div>
              <div className="text-white/40 text-xs md:text-sm font-black uppercase tracking-widest mt-1">DISCORD.GG/SPNETWORK</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
