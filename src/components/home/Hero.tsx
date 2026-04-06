
"use client"

import { Play, ShieldAlert, Sparkles, Trophy, Users } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { useFirebase, useDoc, useMemoFirebase } from "@/firebase"
import { doc } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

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
  const { user, firestore, isUserLoading } = useFirebase()
  const [ip] = useState("SPNETWORK.IN")
  const discordUrl = "https://discord.gg/29k8YpmRuY"
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 150])

  const adminRef = useMemoFirebase(() => {
    // Only fetch admin status if auth is definitively resolved and user exists
    if (isUserLoading || !user || !firestore) return null;
    return doc(firestore, 'admin_roles', user.uid);
  }, [user, firestore, isUserLoading]);
  
  const { data: adminRole, isLoading: isAdminLoading } = useDoc(adminRef);
  const isAdmin = user?.email === ADMIN_EMAIL || (!!adminRole && !isAdminLoading);

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 20 })
  const rotateX = useTransform(springY, [-400, 400], [12, -12])
  const rotateY = useTransform(springX, [-400, 400], [-12, 12])

  const [textIndex, setTextIndex] = useState(0)
  const cycleTexts = ["PLAY NOW", "JOIN 1,240 ONLINE", "VERSION 1.20.X", "NO LAG EXPERIENCE"]

  useEffect(() => {
    const timer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % cycleTexts.length)
    }, 3000)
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

  const heroBg = "https://i.ibb.co/vxM6cdCT/bg.png"
  const logoImg = "https://i.ibb.co/Q7gsbjWp/logo.png"

  const copyIp = () => {
    navigator.clipboard.writeText(ip)
    toast({
      title: "IP Copied to Clipboard!",
      description: "Join the network using version 1.20.1 - 1.21.x",
    })
  }

  return (
    <section 
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[90vh] md:min-h-[100vh] flex flex-col items-center justify-center overflow-hidden"
    >
      <AnimatePresence>
        {isAdmin && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-32 z-30"
          >
            <Button asChild variant="outline" className="h-10 rounded-full bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500 hover:text-white transition-all text-xs font-black uppercase tracking-[0.2em] gap-2 backdrop-blur-md shadow-2xl">
              <Link href="/admin">
                <ShieldAlert className="size-4" />
                Access System Management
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
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center pb-32 pt-20">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-12"
        >
          {/* Logo with 3D Interaction */}
          <motion.div 
            style={{ rotateX, rotateY, perspective: 1000 }}
            className="relative"
          >
            <motion.div 
              animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-[280px] md:w-[420px] lg:w-[500px] aspect-[4/3] flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full scale-75 animate-pulse" />
              <Image 
                src={logoImg}
                alt="SPNETWORK"
                fill
                className="object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.9)]"
                priority
              />
            </motion.div>
          </motion.div>

          {/* Action Center */}
          <div className="flex flex-col items-center gap-8 w-full max-w-2xl">
            <div className="flex flex-col md:flex-row items-center gap-6 w-full">
              
              {/* Play Button / IP Copy */}
              <motion.div 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 w-full bg-primary/10 backdrop-blur-xl border border-primary/30 p-1.5 rounded-3xl flex items-center gap-4 group cursor-pointer shadow-2xl hover:border-primary transition-all duration-500"
                onClick={copyIp}
              >
                <div className="size-14 md:size-16 rounded-2xl bg-primary flex items-center justify-center text-black shrink-0 shadow-[0_0_30px_rgba(127,255,0,0.5)] group-hover:scale-105 transition-transform duration-500">
                  <Play className="size-8 fill-black ml-1" />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 overflow-hidden h-5">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={textIndex}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="text-[10px] md:text-xs font-black uppercase tracking-widest text-primary italic"
                      >
                        {cycleTexts[textIndex]}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <div className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter leading-none mt-1">
                    {ip}
                  </div>
                </div>
                <div className="pr-6">
                  <Badge variant="outline" className="border-primary/20 text-primary uppercase text-[9px] px-3 font-black">COPY</Badge>
                </div>
              </motion.div>

              {/* Discord Button */}
              <motion.a 
                href={discordUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full md:w-auto px-8 h-[76px] md:h-[92px] rounded-3xl bg-[#5865F2]/10 backdrop-blur-xl border border-[#5865F2]/30 flex items-center justify-center gap-4 hover:border-[#5865F2] transition-all duration-500 group shadow-2xl"
              >
                <DiscordIcon className="size-8 md:size-10 text-[#5865F2] group-hover:scale-110 transition-transform duration-500" />
                <div className="flex flex-col text-left">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#5865F2]/80 italic leading-none mb-1">Join Community</span>
                  <span className="text-lg md:text-xl font-black text-white uppercase tracking-tighter leading-none">Discord</span>
                </div>
              </motion.a>
            </div>

            {/* Micro Stats */}
            <div className="flex flex-wrap justify-center gap-8 md:gap-16">
              <div className="flex items-center gap-3">
                <Users className="size-4 text-primary" />
                <div className="flex flex-col">
                  <span className="text-lg font-black text-white leading-none">1.2k+</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/30">Players Today</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Trophy className="size-4 text-primary" />
                <div className="flex flex-col">
                  <span className="text-lg font-black text-white leading-none">Active</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/30">Daily Events</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="size-4 text-primary" />
                <div className="flex flex-col">
                  <span className="text-lg font-black text-white leading-none">No Lag</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-white/30">Optimized Hardware</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative side gradients */}
      <div className="absolute top-0 left-0 w-1/4 h-full bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/4 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-12 flex flex-col items-center gap-3 opacity-20"
      >
        <span className="text-[9px] font-black uppercase tracking-[0.4em] text-white">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  )
}
