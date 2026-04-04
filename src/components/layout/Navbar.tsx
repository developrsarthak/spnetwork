"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Scale, CheckSquare, Map, ShoppingBag, ShieldCheck, FileText, LogIn, UserPlus, LogOut, ShieldAlert } from "lucide-react"
import { useUser, useAuth } from "@/firebase"
import { signOut } from "firebase/auth"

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
      {/* Top Navigation */}
      <nav className="fixed top-0 z-50 w-full bg-black/40 backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-4 h-14 flex items-center justify-center">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-1 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-colors border-b-2 border-transparent hover:text-primary whitespace-nowrap",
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
                  "flex items-center gap-2 px-1 py-4 text-[10px] md:text-xs font-bold uppercase tracking-widest transition-colors border-b-2 border-transparent hover:text-red-500 whitespace-nowrap",
                  pathname === "/admin" ? "text-red-500 border-red-500" : "text-red-500/60"
                )}
              >
                <ShieldAlert className="size-4" />
                Manage
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Auth Sidebar */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-2">
        {!user ? (
          <>
            <Link href="/auth/login">
              <div title="Login" className="size-10 rounded-lg bg-black/60 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all text-white/80 hover:text-white shadow-xl">
                <LogIn className="size-5" />
              </div>
            </Link>
            <Link href="/auth/register">
              <div title="Register" className="size-10 rounded-lg bg-black/60 border border-white/10 flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all text-white/80 hover:text-white shadow-xl">
                <UserPlus className="size-5" />
              </div>
            </Link>
          </>
        ) : (
          <button onClick={() => signOut(auth)} title="Sign Out">
            <div className="size-10 rounded-lg bg-black/60 border border-white/10 flex items-center justify-center hover:bg-red-500/20 hover:border-red-500/50 transition-all text-white/80 hover:text-white shadow-xl">
              <LogOut className="size-5" />
            </div>
          </button>
        )}
      </div>
    </>
  )
}
