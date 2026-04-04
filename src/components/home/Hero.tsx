
"use client"

import { Button } from "@/components/ui/button"
import { Copy, Gamepad2, Users } from "lucide-react"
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
    <section className="relative py-24 lg:py-40 overflow-hidden flex items-center justify-center">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[120px] rounded-full opacity-30 animate-pulse-subtle" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-green-500">
            1,248 Players Online
          </span>
        </div>

        <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase font-headline animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          The <span className="text-primary italic">Ultimate</span><br />Network
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          Join the most competitive and innovative Minecraft network today. 
          Experience survival, skyblock, and more like never before.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <div 
            onClick={copyIp}
            className="group flex items-center gap-4 bg-secondary/80 backdrop-blur-md border border-white/10 p-1.5 pl-6 rounded-2xl cursor-pointer hover:border-primary/50 transition-all duration-300 shadow-xl"
          >
            <span className="font-mono font-bold tracking-tight text-lg md:text-xl">{ip}</span>
            <Button size="icon" className="size-12 rounded-xl btn-primary">
              <Copy className="size-5" />
            </Button>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <Button size="lg" className="flex-1 md:flex-none btn-primary h-14 px-8 rounded-2xl gap-2 text-lg">
              <Gamepad2 className="size-5" />
              Play Now
            </Button>
            <Button size="lg" variant="secondary" className="flex-1 md:flex-none h-14 px-8 rounded-2xl gap-2 text-lg border border-white/5">
              <Users className="size-5" />
              Discord
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
