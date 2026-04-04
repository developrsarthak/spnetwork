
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
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Brand/Logo Mobile Toggle placeholder could go here */}
        
        {/* Navigation Links - Scrollable on mobile */}
        <div className="flex-1 flex items-center gap-4 md:gap-6 overflow-x-auto no-scrollbar scroll-smooth">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "flex items-center gap-2 py-5 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all border-b-2 border-transparent hover:text-primary whitespace-nowrap",
                pathname === link.href ? "text-white border-primary" : "text-white/60"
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
                "flex items-center gap-2 py-5 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all border-b-2 border-transparent hover:text-red-500 whitespace-nowrap",
                pathname === "/admin" ? "text-red-500 border-red-500" : "text-red-500/60"
              )}
            >
              <ShieldAlert className="size-4" />
              <span className="hidden sm:inline">Manage</span>
            </Link>
          )}
        </div>

        {/* Right Auth Section - Fixed position */}
        <div className="flex items-center gap-2 shrink-0">
          {!user ? (
            <>
              <Link href="/auth/login">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-[9px] md:text-xs font-bold uppercase tracking-widest hover:bg-primary hover:text-black transition-all"
                >
                  <LogIn className="size-3 md:size-4" />
                  <span className="hidden xs:inline">Login</span>
                </motion.div>
              </Link>
              <Link href="/auth/register">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-primary text-black text-[9px] md:text-xs font-bold uppercase tracking-widest transition-all"
                >
                  <UserPlus className="size-3 md:size-4" />
                  <span className="hidden xs:inline">Join</span>
                </motion.div>
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <span className="hidden lg:block text-[10px] font-bold text-white/40 uppercase tracking-widest truncate max-w-[120px]">{user.email}</span>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => signOut(auth)} 
                className="flex items-center gap-2 px-3 md:px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-500 text-[9px] md:text-xs font-bold uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
              >
                <LogOut className="size-3 md:size-4" />
                Logout
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
