"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Scale, CheckSquare, Map, ShoppingBag, ShieldCheck, FileText, LogIn, UserPlus } from "lucide-react"
import { useState } from "react"

const NAV_LINKS = [
  { name: "Home", href: "/", icon: <Home className="size-4" /> },
  { name: "Rules", href: "/rules", icon: <Scale className="size-4" /> },
  { name: "Vote", href: "/vote", icon: <CheckSquare className="size-4" /> },
  { name: "Map", href: "#", icon: <Map className="size-4" /> },
  { name: "Store", href: "/store", icon: <ShoppingBag className="size-4" /> },
  { name: "Staff", href: "/staff", icon: <ShieldCheck className="size-4" /> },
  { name: "Apply", href: "#", icon: <FileText className="size-4" /> },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <>
      {/* Top Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-black/40 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-4 h-14 flex items-center justify-center">
          <div className="flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-1 py-4 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 border-transparent hover:text-primary",
                  pathname === link.href ? "text-white border-primary" : "text-white/60"
                )}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Auth Sidebar */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        <Link href="/auth/login">
          <div className="size-10 rounded-lg bg-black/60 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all text-white/80 hover:text-white shadow-xl">
            <LogIn className="size-5" />
          </div>
        </Link>
        <Link href="/auth/register">
          <div className="size-10 rounded-lg bg-black/60 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all text-white/80 hover:text-white shadow-xl">
            <UserPlus className="size-5" />
          </div>
        </Link>
      </div>
    </>
  )
}