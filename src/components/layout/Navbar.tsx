
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Menu, X, User, LogIn, LogOut, Shield } from "lucide-react"
import { useState } from "react"

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Vote", href: "/vote" },
  { name: "Rules", href: "/rules" },
  { name: "Staff", href: "/staff" },
  { name: "Store", href: "/store" },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false) // Mock auth state

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="size-10 rounded-xl bg-primary flex items-center justify-center font-black text-white shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
                SP
              </div>
              <span className="text-xl font-black tracking-tighter uppercase font-headline">
                SPNETWORK
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/5",
                    pathname === link.href ? "text-primary bg-white/5" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Shield className="size-4 text-primary" />
                  Admin
                </Button>
                <div className="h-8 w-px bg-white/10" />
                <Button variant="ghost" size="icon" onClick={() => setIsLoggedIn(false)}>
                  <LogOut className="size-5" />
                </Button>
              </div>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <LogIn className="size-4" />
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button className="btn-primary" size="sm">
                    Register
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/5"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b border-white/5 p-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block px-4 py-3 rounded-xl text-base font-semibold",
                pathname === link.href ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-white/5"
              )}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-white/5 flex flex-col gap-2">
            <Link href="/auth/login" onClick={() => setIsOpen(false)}>
              <Button variant="outline" className="w-full justify-start gap-2">
                <LogIn className="size-4" />
                Login
              </Button>
            </Link>
            <Link href="/auth/register" onClick={() => setIsOpen(false)}>
              <Button className="w-full btn-primary">Register</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
