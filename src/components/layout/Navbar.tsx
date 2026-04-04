
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Scale, CheckSquare, Map, ShoppingBag, ShieldCheck, FileText, LogIn, UserPlus, LogOut, ShieldAlert, User as UserIcon } from "lucide-react"
import { useUser, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase"
import { signOut } from "firebase/auth"
import { doc } from "firebase/firestore"
import { motion, AnimatePresence } from "framer-motion"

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
  const firestore = useFirestore();

  // Check if user is admin via Firestore roles collection
  const adminRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'admin_roles', user.uid);
  }, [user, firestore]);
  
  const { data: adminRole } = useDoc(adminRef);
  
  const isAdmin = user?.email === ADMIN_EMAIL || !!adminRole;

  return (
    <>
      {/* Floating Side Auth Bar - Left */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
        <AnimatePresence mode="wait">
          {!user ? (
            <motion.div 
              key="logged-out"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <Link href="/auth/login">
                <motion.div 
                  whileHover={{ scale: 1.1, x: 5 }}
                  className="size-12 flex items-center justify-center rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-white/60 hover:text-primary hover:border-primary transition-all shadow-2xl group relative"
                >
                  <LogIn className="size-6 group-hover:drop-shadow-[0_0_8px_rgba(127,255,0,0.5)]" />
                  <span className="absolute left-16 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                    Login
                  </span>
                </motion.div>
              </Link>
              <Link href="/auth/register">
                <motion.div 
                  whileHover={{ scale: 1.1, x: 5 }}
                  className="size-12 flex items-center justify-center rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-white/60 hover:text-primary hover:border-primary transition-all shadow-2xl group relative"
                >
                  <UserPlus className="size-6 group-hover:drop-shadow-[0_0_8px_rgba(127,255,0,0.5)]" />
                  <span className="absolute left-16 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                    Register
                  </span>
                </motion.div>
              </Link>
            </motion.div>
          ) : (
            <motion.div 
              key="logged-in"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex flex-col gap-4"
            >
              <motion.div 
                whileHover={{ scale: 1.1, x: 5 }}
                className="size-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-black text-xs shadow-lg group relative"
              >
                {user.displayName?.substring(0, 2).toUpperCase() || user.email?.substring(0, 2).toUpperCase() || <UserIcon className="size-5" />}
                <span className="absolute left-16 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                  {user.displayName || 'Profile'}
                </span>
              </motion.div>
              <motion.button 
                whileHover={{ scale: 1.1, x: 5 }}
                onClick={() => signOut(auth)} 
                className="size-12 flex items-center justify-center rounded-2xl bg-red-500/10 backdrop-blur-xl border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-2xl group relative"
              >
                <LogOut className="size-6" />
                <span className="absolute left-16 bg-red-500/80 backdrop-blur-md border border-red-500/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                  Logout
                </span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Top Navbar */}
      <nav className="fixed top-8 z-40 w-full flex justify-center px-4">
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-6 h-14 flex items-center shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center gap-1 md:gap-2 overflow-x-auto no-scrollbar scroll-smooth">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 py-2 px-4 text-[10px] md:text-xs font-black uppercase tracking-[0.15em] transition-all hover:text-primary whitespace-nowrap rounded-full hover:bg-white/5",
                  pathname === link.href ? "text-primary bg-primary/5" : "text-white/40"
                )}
              >
                <span className="hidden sm:inline">{link.name}</span>
                <span className="sm:hidden">{link.icon}</span>
              </Link>
            ))}
            
            {isAdmin && (
              <Link
                href="/admin"
                className={cn(
                  "flex items-center gap-2 py-2 px-4 text-[10px] md:text-xs font-black uppercase tracking-[0.15em] transition-all hover:text-red-500 whitespace-nowrap rounded-full hover:bg-red-500/10",
                  pathname === "/admin" ? "text-red-500 bg-red-500/5" : "text-red-500/60"
                )}
              >
                <ShieldAlert className="size-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            )}
          </div>
        </motion.div>
      </nav>
    </>
  )
}
