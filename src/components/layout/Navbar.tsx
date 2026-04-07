
"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Scale, CheckSquare, ShoppingBag, ShieldCheck, LogIn, UserPlus, LogOut, ShieldAlert, User as UserIcon, ArrowLeft } from "lucide-react"
import { useFirebase, useAuth, useFirestore, useDoc, useMemoFirebase } from "@/firebase"
import { signOut } from "firebase/auth"
import { doc } from "firebase/firestore"
import { motion, AnimatePresence } from "framer-motion"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"

const NAV_LINKS = [
  { name: "Home", href: "/", icon: <Home className="size-4" /> },
  { name: "Rules", href: "/rules", icon: <Scale className="size-4" /> },
  { name: "Vote", href: "/vote", icon: <CheckSquare className="size-4" /> },
  { name: "Store", href: "/store", icon: <ShoppingBag className="size-4" /> },
  { name: "Staff", href: "/staff", icon: <ShieldCheck className="size-4" /> },
]

const ADMIN_EMAIL = "rg6636016@gmail.com";

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, isUserLoading, firestore } = useFirebase();
  const auth = useAuth();

  const isStorePage = pathname === '/store'

  const adminRef = useMemoFirebase(() => {
    if (isUserLoading || !user || !firestore) return null;
    return doc(firestore, 'admin_roles', user.uid);
  }, [user, firestore, isUserLoading]);
  
  const { data: adminRole } = useDoc(adminRef);
  const isAdmin = user?.email === ADMIN_EMAIL || !!adminRole;

  // Enforce Admin Restriction
  useEffect(() => {
    if (!isUserLoading && isAdmin && pathname !== '/admin' && !pathname.startsWith('/auth')) {
      router.push('/admin');
    }
  }, [isAdmin, pathname, router, isUserLoading]);

  const handleBackToHome = () => {
    // Attempt to close the tab if it was opened in a new tab
    if (typeof window !== 'undefined') {
      window.close();
      // Fallback: if the tab doesn't close (browser restriction), navigate home
      setTimeout(() => {
        router.push('/');
      }, 100);
    }
  };

  return (
    <>
      {/* Floating Auth Dock - Hidden on Store Page to avoid clutter */}
      {!isStorePage && (
        <div className="fixed bottom-6 md:bottom-auto md:left-2 md:top-1/2 md:-translate-y-1/2 left-1/2 -translate-x-1/2 md:translate-x-0 z-50">
          <div className="flex flex-row md:flex-col gap-4 p-2 md:p-0 bg-black/60 md:bg-transparent backdrop-blur-xl md:backdrop-blur-none border border-white/10 md:border-none rounded-[2rem] md:rounded-none shadow-2xl md:shadow-none">
            <AnimatePresence mode="wait">
              {isUserLoading ? (
                <motion.div key="loading" className="size-12 flex items-center justify-center"><div className="size-4 border-2 border-primary/20 border-t-primary rounded-full animate-spin" /></motion.div>
              ) : !user ? (
                <motion.div 
                  key="logged-out"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex flex-row md:flex-col gap-4"
                >
                  <Link href="/auth/login">
                    <motion.div 
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="size-12 flex items-center justify-center rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-white/60 hover:text-primary hover:border-primary transition-all group relative"
                    >
                      <LogIn className="size-6 group-hover:drop-shadow-[0_0_8px_rgba(127,255,0,0.5)]" />
                      <span className="hidden md:block absolute left-16 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                        Login
                      </span>
                    </motion.div>
                  </Link>
                  <Link href="/auth/register">
                    <motion.div 
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="size-12 flex items-center justify-center rounded-2xl bg-black/60 backdrop-blur-xl border border-white/10 text-white/60 hover:text-primary hover:border-primary transition-all group relative"
                    >
                      <UserPlus className="size-6 group-hover:drop-shadow-[0_0_8px_rgba(127,255,0,0.5)]" />
                      <span className="hidden md:block absolute left-16 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                        Register
                      </span>
                    </motion.div>
                  </Link>
                </motion.div>
              ) : (
                <motion.div 
                  key="logged-in"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="flex flex-row md:flex-col gap-4"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, y: -5 }}
                    className="size-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-black text-xs group relative"
                  >
                    {user.displayName?.substring(0, 2).toUpperCase() || user.email?.substring(0, 2).toUpperCase() || <UserIcon className="size-5" />}
                    <span className="hidden md:block absolute left-16 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                      {user.displayName || 'Profile'}
                    </span>
                  </motion.div>
                  <motion.button 
                    whileHover={{ scale: 1.1, y: -5 }}
                    onClick={() => {
                      signOut(auth);
                      router.push('/');
                    }} 
                    className="size-12 flex items-center justify-center rounded-2xl bg-red-500/10 backdrop-blur-xl border border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white transition-all group relative"
                  >
                    <LogOut className="size-6" />
                    <span className="hidden md:block absolute left-16 bg-red-500/80 backdrop-blur-md border border-red-500/10 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all pointer-events-none whitespace-nowrap shadow-2xl">
                      Logout
                    </span>
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {/* Main Top Navbar */}
      <nav className={cn(
        "fixed top-4 md:top-8 z-40 w-full flex px-4 transition-all duration-500",
        isStorePage ? "justify-start" : "justify-center"
      )}>
        {!isStorePage ? (
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-full px-4 md:px-6 h-12 md:h-14 flex items-center shadow-[0_10px_40px_rgba(0,0,0,0.5)] max-w-full overflow-hidden"
          >
            <div className="flex items-center gap-0.5 md:gap-2 overflow-x-auto no-scrollbar scroll-smooth">
              {!isAdmin && NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target={link.href === "/store" ? "_blank" : undefined}
                  rel={link.href === "/store" ? "noopener noreferrer" : undefined}
                  className={cn(
                    "flex items-center gap-2 py-2 px-3 md:px-4 text-[9px] md:text-xs font-black uppercase tracking-[0.1em] md:tracking-[0.15em] transition-all hover:text-primary whitespace-nowrap rounded-full hover:bg-white/5",
                    pathname === link.href ? "text-primary bg-primary/5" : "text-white/40"
                  )}
                >
                  <span className="hidden md:inline">{link.name}</span>
                  <span className="md:hidden">{link.icon}</span>
                </Link>
              ))}
              
              {isAdmin && (
                <Link
                  href="/admin"
                  className={cn(
                    "flex items-center gap-2 py-2 px-3 md:px-4 text-[9px] md:text-xs font-black uppercase tracking-[0.1em] transition-all hover:text-red-500 whitespace-nowrap rounded-full bg-red-500/5",
                    pathname === "/admin" ? "text-red-500" : "text-red-500/60"
                  )}
                >
                  <ShieldAlert className="size-3 md:size-4" />
                  <span className="font-black uppercase tracking-widest">Management Panel</span>
                </Link>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            <Button 
              onClick={handleBackToHome}
              variant="outline"
              className="bg-black/40 backdrop-blur-xl border-white/10 hover:bg-white/5 text-white/60 hover:text-white rounded-2xl h-12 px-6 gap-3 font-black uppercase tracking-widest text-[10px] transition-all group shadow-2xl"
            >
              <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Button>
          </motion.div>
        )}
      </nav>
    </>
  )
}
