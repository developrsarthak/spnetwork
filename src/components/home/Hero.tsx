"use client"

import { Button } from "@/components/ui/button"
import { Play, MessageCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export function Hero() {
  const { toast } = useToast()
  const [ip] = useState("PLAY.SPNETWORK.FUN")

  const copyIp = () => {
    navigator.clipboard.writeText(ip)
    toast({
      title: "IP Copied!",
      description: "Paste it in your Minecraft client to play.",
    })
  }

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center pt-24 pb-12 overflow-hidden">
      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
          
          {/* Left: Players Online */}
          <div className="flex items-center gap-6 group">
            <div className="text-right">
              <div className="text-primary font-black text-xl leading-none">986 PLAYERS ONLINE</div>
              <div className="text-white/40 text-sm font-bold uppercase tracking-widest mt-1">{ip}</div>
            </div>
            <button 
              onClick={copyIp}
              className="size-16 rounded-full bg-primary/20 border-4 border-primary/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-[0_0_30px_rgba(255,0,0,0.3)]"
            >
              <Play className="size-8 text-white fill-white ml-1" />
            </button>
          </div>

          {/* Center: Logo */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full scale-150 animate-pulse" />
            <div className="relative flex flex-col items-center">
              <div className="size-32 bg-primary rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(255,0,0,0.5)] transform rotate-12 mb-2">
                <span className="text-white text-6xl font-black -rotate-12">MC</span>
              </div>
              <div className="absolute -top-6 bg-red-600 size-12 rounded-full border-4 border-black flex items-center justify-center">
                 <div className="size-2 bg-green-500 rounded-full absolute -top-2" />
              </div>
            </div>
          </div>

          {/* Right: Discord */}
          <div className="flex items-center gap-6 group flex-row-reverse md:flex-row">
            <button 
              className="size-16 rounded-full bg-primary/20 border-4 border-primary/40 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-[0_0_30px_rgba(255,0,0,0.3)]"
            >
              <MessageCircle className="size-8 text-white fill-white" />
            </button>
            <div className="text-left">
              <div className="text-primary font-black text-xl leading-none">3535 USERS ONLINE</div>
              <div className="text-white/40 text-sm font-bold uppercase tracking-widest mt-1">DISCORD.GG/SPNETWORK</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}