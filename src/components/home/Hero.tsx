
"use client"

import { Play, MessageCircle, ChevronDown } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion, useScroll, useTransform, AnimatePresence, useMotionValue, useSpring } from "framer-motion"

export function Hero() {
  const { toast } = useToast()
  const [ip] = useState("SPNETWORK.FUN")
  const discordUrl = "https://discord.gg/29k8YpmRuY"
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  // Mouse Parallax for Logo
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 })
  const rotateX = useTransform(springY, [-400, 400], [10, -10])
  const rotateY = useTransform(springX, [-400, 400], [-10, 10])

  const [textIndex, setTextIndex] = useState(0)
  const playerTexts = ["986 PLAYERS ONLINE", "JOIN THE ADVENTURE", "VERSION 1.20.x"]
  const discordTexts = ["3,535 USERS ONLINE", "JOIN OUR COMMUNITY", "DISCORD.GG/29k8YpmRuY"]

  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % playerTexts.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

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
    <section 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden"
    >
      {/* Background with parallax optimized image */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <Image 
          src={heroBg}
          alt="Hero Background"
          fill
          className="object-cover opacity-40 scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-transparent to-black" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center max-w-7xl">
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-24 mb-16">
          
          {/* Left Side: Player Count */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            <div className="flex flex-col text-right h-12 justify-center">
              <div className="overflow-hidden h-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={textIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-[10px] md:text-xs font-black uppercase tracking-widest text-primary"
                  >
                    {playerTexts[textIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="text-sm md:text-lg font-black text-white tracking-widest uppercase mt-1">
                {ip}
              </div>
            </div>
            
            <motion.button 
              onClick={copyIp}
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9, rotate: -5 }}
              animate={{ boxShadow: ["0 0 20px rgba(127,255,0,0.2)", "0 0 50px rgba(127,255,0,0.6)", "0 0 20px rgba(127,255,0,0.2)"] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="size-12 md:size-14 rounded-full bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(127,255,0,0.4)] group relative overflow-hidden"
            >
              <Play className="size-6 text-black fill-black ml-1 relative z-10" />
              <motion.div 
                className="absolute inset-0 bg-white/20"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>
          </motion.div>

          {/* Center: Branding (Logo) with Tilt Interaction */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ rotateX, rotateY, perspective: 1000 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative flex justify-center"
          >
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[250px] md:w-[450px] aspect-[3/2] cursor-pointer"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75 animate-pulse" />
              <Image 
                src={logoImg}
                alt="SPNETWORK"
                fill
                className="object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
                priority
              />
            </motion.div>
          </motion.div>

          {/* Right Side: Discord Count */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4"
          >
            <a href={discordUrl} target="_blank" rel="noopener noreferrer">
              <motion.button 
                whileHover={{ scale: 1.15, rotate: -5 }}
                whileTap={{ scale: 0.9, rotate: 5 }}
                animate={{ boxShadow: ["0 0 20px rgba(127,255,0,0.2)", "0 0 50px rgba(127,255,0,0.6)", "0 0 20px rgba(127,255,0,0.2)"] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="size-12 md:size-14 rounded-full bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(127,255,0,0.4)] group relative overflow-hidden"
              >
                <MessageCircle className="size-6 text-black fill-black relative z-10" />
                <motion.div 
                  className="absolute inset-0 bg-white/20"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>
            </a>

            <div className="flex flex-col text-left h-12 justify-center cursor-pointer" onClick={() => window.open(discordUrl, '_blank')}>
              <div className="overflow-hidden h-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={textIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-[10px] md:text-xs font-black uppercase tracking-widest text-primary"
                  >
                    {discordTexts[textIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="text-sm md:text-lg font-black text-white tracking-widest uppercase mt-1">
                DISCORD.GG/29k8YpmRuY
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Explore</span>
        <ChevronDown className="size-6 text-white/20" />
      </motion.div>
    </section>
  )
}
