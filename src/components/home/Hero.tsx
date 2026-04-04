"use client"

import { Play, ChevronDown, ShieldAlert } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { Button } from "@/components/ui/button"

const ADMIN_EMAIL = "rg6636016@gmail.com";

// Official Discord Logo SVG
const DiscordIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 127.14 96.36" 
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.71,32.65-1.82,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14h0C130.46,50.45,122.3,26.78,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
  </svg>
)

export function Hero() {
  const { toast } = useToast()
  const { user } = useUser()
  const firestore = useFirestore()
  const [ip] = useState("SPNETWORK.IN")
  const discordUrl = "https://discord.gg/29k8YpmRuY"
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 150])

  // Admin check
  const adminRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'admin_roles', user.uid);
  }, [user, firestore]);
  
  const { data: adminRole } = useDoc(adminRef);
  const isAdmin = user?.email === ADMIN_EMAIL || !!adminRole;

  // Mouse Parallax for Logo
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 })
  const rotateX = useTransform(springY, [-400, 400], [10, -10])
  const rotateY = useTransform(springX, [-400, 400], [-10, 10])

  const [textIndex, setTextIndex] = useState(0)
  const playerTexts = ["986 PLAYERS ONLINE", "JOIN THE ADVENTURE", "VERSION 1.20.x"]
  const discordTexts = ["3,535 USERS ONLINE", "JOIN OUR COMMUNITY", "DISCORD.GG/SPNETWORK"]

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
  const logoImg = "https://i.ibb.co/Q7gsbjWp/logo.png"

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
      className="relative min-h-[50vh] flex flex-col items-center justify-center pt-16 pb-2 overflow-hidden"
    >
      {/* Admin Quick Access - Draggable */}
      <AnimatePresence>
        {isAdmin && (
          <motion.div 
            drag
            dragMomentum={false}
            dragConstraints={{ left: -300, right: 300, top: -100, bottom: 400 }}
            whileDrag={{ scale: 1.1, zIndex: 50 }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-28 z-30 cursor-grab active:cursor-grabbing"
          >
            <Button asChild variant="outline" className="h-8 rounded-full bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all text-[9px] font-black uppercase tracking-widest gap-2 backdrop-blur-md shadow-2xl">
              <Link href="/admin">
                <ShieldAlert className="size-3" />
                Management Panel
              </Link>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background with parallax optimized image */}
      <motion.div style={{ y: y1 }} className="absolute inset-0 z-0">
        <Image 
          src={heroBg}
          alt="Hero Background"
          fill
          className="object-cover opacity-30 scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-transparent to-black" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center max-w-7xl">
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-12 mb-4">
          
          {/* Left Side: Player Count */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-6"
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
            
            <div className="flex flex-col items-center gap-2">
              <motion.button 
                onClick={copyIp}
                whileHover={{ 
                  scale: 1.15, 
                  rotate: 5,
                  backgroundColor: "rgba(127, 255, 0, 0.05)"
                }}
                whileTap={{ scale: 0.9, rotate: -5 }}
                animate={{ boxShadow: ["0 0 20px rgba(127,255,0,0.1)", "0 0 40px rgba(127,255,0,0.3)", "0 0 20px rgba(127,255,0,0.1)"] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="size-12 md:size-14 rounded-full bg-transparent border border-primary flex items-center justify-center shadow-2xl group relative overflow-hidden transition-colors"
              >
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative z-10 flex items-center justify-center"
                >
                  <Play className="size-6 text-primary fill-primary ml-1" />
                </motion.div>
                <motion.div 
                  className="absolute inset-0 bg-primary/20"
                  initial={{ x: "-100%", opacity: 0 }}
                  whileHover={{ x: "0%", opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
              <motion.div 
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(127,255,0,0.5)]" 
              />
            </div>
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
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[180px] md:w-[320px] aspect-[3/2] cursor-pointer"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full scale-75 animate-pulse" />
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
            className="flex items-center gap-6"
          >
            <div className="flex flex-col items-center gap-2">
              <a href={discordUrl} target="_blank" rel="noopener noreferrer">
                <motion.button 
                  whileHover={{ 
                    scale: 1.15, 
                    rotate: -5,
                    backgroundColor: "rgba(127, 255, 0, 0.05)"
                  }}
                  whileTap={{ scale: 0.9, rotate: 5 }}
                  animate={{ boxShadow: ["0 0 20px rgba(127,255,0,0.1)", "0 0 40px rgba(127,255,0,0.3)", "0 0 20px rgba(127,255,0,0.1)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="size-12 md:size-14 rounded-full bg-transparent border border-primary flex items-center justify-center shadow-2xl group relative overflow-hidden transition-colors"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="relative z-10 flex items-center justify-center"
                  >
                    <DiscordIcon className="size-7 text-primary" />
                  </motion.div>
                  <motion.div 
                    className="absolute inset-0 bg-primary/20"
                    initial={{ x: "100%", opacity: 0 }}
                    whileHover={{ x: "0%", opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </a>
              <motion.div 
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-6 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(127,255,0,0.5)]" 
              />
            </div>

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
                DISCORD.GG/SPNETWORK
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}