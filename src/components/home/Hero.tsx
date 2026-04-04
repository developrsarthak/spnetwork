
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
  const y1 = useTransform(scrollY, [0, 500], [0, 150])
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
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background with parallax optimized image */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <Image 
          src={heroBg}
          alt="Hero Background"
          fill
          className="object-cover opacity-60 scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.95)_100%)]" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center max-w-7xl">
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 mb-16">
          
          {/* Left Side: Player Count */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 sm:gap-8 order-2 lg:order-1 w-full lg:w-auto justify-center lg:justify-start"
          >
            <div className="flex flex-col text-left">
              <motion.div 
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="text-4xl sm:text-5xl md:text-7xl font-black leading-none tracking-tighter text-primary uppercase"
              >
                986
              </motion.div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-black leading-none tracking-tighter text-white uppercase -mt-1">
                ONLINE
              </div>
              <div className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mt-2">
                MINECRAFT SERVER
              </div>
            </div>
            
            <motion.button 
              onClick={copyIp}
              whileHover={{ scale: 1.05, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className="relative size-20 sm:size-24 md:size-32 rounded-[1.5rem] sm:rounded-[2.5rem] bg-primary/10 border-2 border-primary/40 flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(127,255,0,0.15)] group overflow-hidden shrink-0"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <Play className="relative size-8 sm:size-10 md:size-14 text-white fill-white ml-1.5 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]" />
            </motion.button>
          </motion.div>

          {/* Center: Branding (Logo) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative group cursor-default text-center z-20 order-1 lg:order-2 w-full max-w-[300px] sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px]"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full scale-125 animate-pulse" />
              <div className="relative aspect-[3/1] w-full mx-auto">
                <Image 
                  src={logoImg}
                  alt="SPNETWORK"
                  fill
                  className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                  priority
                />
              </div>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-2 text-accent font-black uppercase tracking-[0.3em] sm:tracking-[0.5em] text-[8px] sm:text-[10px] md:text-sm"
              >
                THE ULTIMATE COMPETITION
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Side: Discord Count */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 sm:gap-8 flex-row-reverse lg:flex-row order-3 w-full lg:w-auto justify-center lg:justify-end"
          >
            <motion.button 
              whileHover={{ scale: 1.05, rotate: -2 }}
              whileTap={{ scale: 0.95 }}
              className="relative size-20 sm:size-24 md:size-32 rounded-[1.5rem] sm:rounded-[2.5rem] bg-accent/10 border-2 border-accent/40 flex items-center justify-center transition-all duration-300 shadow-[0_0_30px_rgba(255,215,0,0.15)] group overflow-hidden shrink-0"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <MessageCircle className="relative size-8 sm:size-10 md:size-14 text-white fill-white drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]" />
            </motion.button>

            <div className="flex flex-col text-right lg:text-left">
              <motion.div 
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                className="text-4xl sm:text-5xl md:text-7xl font-black leading-none tracking-tighter text-accent uppercase"
              >
                3,535
              </motion.div>
              <div className="text-2xl sm:text-3xl md:text-4xl font-black leading-none tracking-tighter text-white uppercase -mt-1">
                ONLINE
              </div>
              <div className="text-[8px] sm:text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mt-2">
                DISCORD COMMUNITY
              </div>
            </div>
          </motion.div>

        </div>

        {/* IP Address Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={copyIp}
          className="group relative cursor-pointer w-full max-w-lg px-6 sm:px-12 py-4 sm:py-6 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all duration-500 overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative flex flex-col items-center text-center">
            <span className="text-white/20 text-[8px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-1 group-hover:text-primary/60 transition-colors">Click to copy server IP</span>
            <span className="text-xl sm:text-3xl md:text-4xl font-black text-white group-hover:text-primary transition-colors tracking-[0.1em] sm:tracking-[0.15em] break-all">
              {ip}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 sm:gap-2"
      >
        <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-white/20">Scroll to Explore</span>
        <ChevronDown className="size-4 sm:size-5 text-white/20" />
      </motion.div>
    </section>
  )
}
