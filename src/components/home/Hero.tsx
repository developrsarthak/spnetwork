"use client"

import { Play, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Hero() {
  const { toast } = useToast()
  const [ip] = useState("APPLEMC.FUN")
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
      {/* Background with darker overlay and vignette */}
      <div className="absolute inset-0 z-0">
        <Image 
          src={heroBg}
          alt="Hero Background"
          fill
          className="object-cover opacity-70"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          
          {/* Left Stats */}
          <div className="flex items-center gap-5">
            <div className="text-right">
              <div className="text-primary font-black text-base md:text-lg leading-none tracking-tighter uppercase">986 PLAYERS ONLINE</div>
              <div className="text-white/60 text-[10px] md:text-xs font-black uppercase tracking-tighter mt-1">{ip}</div>
            </div>
            <button 
              onClick={copyIp}
              className="size-12 md:size-14 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center hover:scale-110 hover:bg-primary hover:border-primary transition-all duration-300 shadow-[0_0_20px_rgba(255,0,0,0.3)] relative group"
            >
              <Play className="size-6 text-white fill-white ml-1" />
              <div className="absolute -bottom-1 w-4 h-1 bg-primary rounded-full group-hover:bg-white" />
            </button>
          </div>

          {/* Central Logo */}
          <div className="relative group cursor-pointer transform hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full scale-150 animate-pulse" />
            <div className="relative flex flex-col items-center">
              <div className="relative">
                <div className="text-[100px] md:text-[140px] font-black leading-none text-primary drop-shadow-[0_12px_0_rgb(153,0,0)] tracking-tighter select-none">
                  MC
                </div>
                {/* The "Apple" icon above the text */}
                <div className="absolute -top-12 md:-top-16 left-1/2 -translate-x-1/2">
                   <div className="size-14 md:size-18 bg-primary rounded-[1.5rem] border-4 border-black/20 flex items-center justify-center shadow-2xl transform rotate-12 group-hover:rotate-0 transition-transform duration-300">
                      <div className="size-3 md:size-4 bg-green-500 rounded-full absolute -top-1" />
                      <div className="size-2 bg-white/20 rounded-full absolute top-2 right-2" />
                   </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Stats */}
          <div className="flex items-center gap-5 flex-row-reverse md:flex-row">
            <button 
              className="size-12 md:size-14 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center hover:scale-110 hover:bg-primary hover:border-primary transition-all duration-300 shadow-[0_0_20px_rgba(255,0,0,0.3)] relative group"
            >
              <MessageCircle className="size-6 text-white fill-white" />
              <div className="absolute -bottom-1 w-4 h-1 bg-primary rounded-full group-hover:bg-white" />
            </button>
            <div className="text-left">
              <div className="text-primary font-black text-base md:text-lg leading-none tracking-tighter uppercase">3535 USERS ONLINE</div>
              <div className="text-white/60 text-[10px] md:text-xs font-black uppercase tracking-tighter mt-1">DISCORD.GG/APPLEMC</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}