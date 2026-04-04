
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Scale, CheckSquare, Map, ShoppingBag, ShieldCheck, FileText, LogIn, UserPlus, LogOut, ShieldAlert } from "lucide-react"
import { useUser, useAuth } from "@/firebase"
import { signOut } from "firebase/auth"
import { motion } from "framer-motion"

const NAV_LINKS = [
  { name: "Home", href: "/", icon: <Home className="size-4" /> },
  { name: "Rules", href: "/rules", icon: <Scale className="size-4" /> },
  { name: "Vote", href: "/vote", icon: <CheckSquare className="size-4" /> },
  { name: "Map", href: "#", icon: <Map className="size-4" /> },
  { name: "Store", href: "/store", icon: <ShoppingBag className="size-4" /> },
  { name: "Staff", href: "/staff", icon: <ShieldCheck className="size-4" /> },
  { name: "Apply", href: "#", icon: <FileText className="size-4" /> },
]

const ADMIN_EMAIL = "rg6636016@gmail.com";

export function Navbar() {
  const pathname = usePathname()
  const { user } = useUser();
  const auth = useAuth();

  return (
    <>
      {/* Floating Side Auth Bar */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {!user ? (
          <>
            <Link href="/auth/login">
              <motion.div 
                whileHover={{ scale: 1.1, x: 5 }}
                className="size-10 flex items-center justify-center rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/60 hover:text-primary hover:border-primary transition-all"
              >
                <LogIn className="size-5" />
              </motion.div>
            </Link>
            <Link href="/auth/register">
              <motion.div 
                whileHover={{ scale: 1.1, x: 5 }}
                className="size-10 flex items-center justify-center rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white/60 hover:text-primary hover:border-primary transition-all"
              >
                <UserPlus className="size-5" />
              </motion.div>
            </Link>
          </>
        ) : (
          <motion.button 
            whileHover={{ scale: 1.1, x: 5 }}
            onClick={() => signOut(auth)} 
            className="size-10 flex items-center justify-center rounded-lg bg-red-500/10 backdrop-blur-md border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all"
          >
            <LogOut className="size-5" />
          </motion.button>
        )}
      </div>

      {/* Main Navbar */}
      <nav className="fixed top-0 z-40 w-full flex justify-center pt-4">
        <div className="bg-black/40 backdrop-blur-md border border-white/5 rounded-full px-8 h-12 flex items-center shadow-2xl">
          <div className="flex items-center gap-1 md:gap-4 overflow-x-auto no-scrollbar scroll-smooth">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 py-2 px-3 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all hover:text-primary whitespace-nowrap",
                  pathname === link.href ? "text-primary" : "text-white/60"
                )}
              >
                {link.icon}
                <span className="hidden sm:inline">{link.name}</span>
              </Link>
            ))}
            
            {user?.email === ADMIN_EMAIL && (
              <Link
                href="/admin"
                className={cn(
                  "flex items-center gap-2 py-2 px-3 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all hover:text-red-500 whitespace-nowrap",
                  pathname === "/admin" ? "text-red-500" : "text-red-500/60"
                )}
              >
                <ShieldAlert className="size-4" />
                <span className="hidden sm:inline">Manage</span>
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  )
}
