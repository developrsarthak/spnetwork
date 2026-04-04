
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
    <nav className="fixed top-0 z-50 w-full bg-black/60 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left/Center Navigation Links */}
        <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-2 px-1 py-5 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all border-b-2 border-transparent hover:text-primary whitespace-nowrap",
                pathname === link.href ? "text-white border-primary" : "text-white/60"
              )}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
          
          {/* Conditional Admin Link */}
          {user?.email === ADMIN_EMAIL && (
            <Link
              href="/admin"
              className={cn(
                "flex items-center gap-2 px-1 py-5 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all border-b-2 border-transparent hover:text-red-500 whitespace-nowrap",
                pathname === "/admin" ? "text-red-500 border-red-500" : "text-red-500/60"
              )}
            >
              <ShieldAlert className="size-4" />
              Manage
            </Link>
          )}
        </div>

        {/* Right Auth Section */}
        <div className="flex items-center gap-3 ml-4">
          {!user ? (
            <>
              <Link href="/auth/login">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-black transition-all"
                >
                  <LogIn className="size-4" />
                  Login
                </motion.div>
              </Link>
              <Link href="/auth/register">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-black text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all"
                >
                  <UserPlus className="size-4" />
                  Join
                </motion.div>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <span className="hidden md:block text-[10px] font-bold text-white/40 uppercase tracking-widest">{user.email}</span>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => signOut(auth)} 
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-[10px] md:text-xs font-bold uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
              >
                <LogOut className="size-4" />
                Logout
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
