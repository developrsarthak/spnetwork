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

  const adminRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'admin_roles', user.uid);
  }, [user, firestore]);
  
  const { data: adminRole } = useDoc(adminRef);
  const isAdmin = user?.email === ADMIN_EMAIL || !!adminRole;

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
      className="relative min-h-[85vh] md:min-h-[80vh] flex flex-col items-center justify-center pt-48 md:pt-56 pb-20 overflow-hidden"
    >
      <AnimatePresence>
        {isAdmin && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-28 md:top-36 z-30"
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
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
          
          {/* Left Side: Player Count */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-4 md:gap-6 order-2 lg:order-1"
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
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                className="size-12 md:size-14 rounded-full bg-transparent border border-primary flex items-center justify-center shadow-2xl group relative overflow-hidden transition-colors"
              >
                <Play className="size-6 text-primary fill-primary ml-1 relative z-10" />
                <motion.div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
              <div className="w-6 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(127,255,0,0.5)]" />
            </div>
          </motion.div>

          {/* Center: Branding */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ rotateX, rotateY, perspective: 1000 }}
            className="relative flex justify-center order-1 lg:order-2"
          >
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[260px] md:w-[380px] aspect-[3/2]"
            >
              <div className="absolute inset-0 bg-primary/10 blur-[80px] rounded-full scale-75" />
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
            className="flex items-center gap-4 md:gap-6 order-3"
          >
            <div className="flex flex-col items-center gap-2">
              <a href={discordUrl} target="_blank" rel="noopener noreferrer">
                <motion.button 
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.9 }}
                  className="size-12 md:size-14 rounded-full bg-transparent border border-primary flex items-center justify-center shadow-2xl group relative overflow-hidden transition-colors"
                >
                  <DiscordIcon className="size-7 text-primary relative z-10" />
                  <motion.div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.button>
              </a>
              <div className="w-6 h-1 bg-primary rounded-full shadow-[0_0_10px_rgba(127,255,0,0.5)]" />
            </div>

            <div className="flex flex-col text-left h-12 justify-center">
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
                SPNETWORK.IN/DISCORD
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
