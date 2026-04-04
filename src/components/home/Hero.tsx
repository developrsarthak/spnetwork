
"use client"

import { Play, MessageCircle, ChevronDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion, useScroll, useTransform } from "framer-motion"

export function Hero() {
  const { toast } = useToast()
  const [ip] = useState("SPNETWORK.FUN")
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  const heroBg = PlaceHolderImages.find(img => img.id === "hero-bg")?.imageUrl || "https://picsum.photos/seed/mc-dark-bg/1920/1080"
  const logoImg = PlaceHolderImages.find(img => img.id === "network-logo")?.imageUrl || "https://i.ibb.co/Q7gsbjWp/logo.png"

  const copyIp = () => {
    navigator.clipboard.writeText(ip)
    toast({
      title: "IP Copied!",
      description: "Paste it in your Minecraft client to play.",
    })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      {/* Background with parallax optimized image */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <Image 
          src={heroBg}
          alt="Hero Background"
          fill
          className="object-cover opacity-60 scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.9)_100%)]" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center">
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8 mb-20">
          
          {/* Left Side: Player Count */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-6 order-2 lg:order-1"
          >
            <div className="text-right">
              <motion.div 
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-primary font-black text-2xl md:text-3xl leading-none tracking-tighter uppercase"
              >
                986 ONLINE
              </motion.div>
              <div className="text-white/40 text-[10px] md:text-xs font-black uppercase tracking-widest mt-1">MINECRAFT SERVER</div>
            </div>
            <motion.button 
              onClick={copyIp}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="relative size-16 md:size-20 rounded-2xl bg-primary/10 border-2 border-primary/30 flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(127,255,0,0.2)] group"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl bg-primary"
              />
              <Play className="relative size-7 md:size-8 text-white fill-white ml-1 group-hover:text-black group-hover:fill-black transition-colors" />
            </motion.button>
          </motion.div>

          {/* Center: Branding (Logo) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative group cursor-default text-center z-20 order-1 lg:order-2"
          >
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-150 animate-pulse" />
              <div className="relative w-[300px] h-[100px] sm:w-[400px] sm:h-[130px] md:w-[500px] md:h-[160px] lg:w-[650px] lg:h-[210px] mx-auto">
                <Image 
                  src={logoImg}
                  alt="SPNETWORK"
                  fill
                  className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.5)]"
                  priority
                />
              </div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-4 text-accent font-black uppercase tracking-[0.4em] text-xs md:text-sm"
              >
                THE ULTIMATE COMPETITION
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Side: Discord Count */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-6 flex-row-reverse lg:flex-row order-3"
          >
            <motion.button 
              whileHover={{ scale: 1.1, rotate: -5 }}
              whileTap={{ scale: 0.9 }}
              className="relative size-16 md:size-20 rounded-2xl bg-accent/10 border-2 border-accent/30 flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(255,215,0,0.2)] group"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                className="absolute inset-0 rounded-2xl bg-accent"
              />
              <MessageCircle className="relative size-7 md:size-8 text-white fill-white group-hover:text-black group-hover:fill-black transition-colors" />
            </motion.button>
            <div className="text-left">
              <motion.div 
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="text-accent font-black text-2xl md:text-3xl leading-none tracking-tighter uppercase"
              >
                3,535 ONLINE
              </motion.div>
              <div className="text-white/40 text-[10px] md:text-xs font-black uppercase tracking-widest mt-1">DISCORD COMMUNITY</div>
            </div>
          </motion.div>

        </div>

        {/* IP Address Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={copyIp}
          className="group relative cursor-pointer px-12 py-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-300"
        >
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
          <div className="relative flex flex-col items-center">
            <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Click to copy server IP</span>
            <span className="text-2xl md:text-3xl font-black text-white group-hover:text-primary transition-colors tracking-widest">{ip}</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-black uppercase tracking-widest text-white/20">Explore</span>
        <ChevronDown className="size-5 text-white/20" />
      </motion.div>
    </section>
  )
}
