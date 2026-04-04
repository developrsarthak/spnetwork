
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { LogIn } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-24">
        <div className="container mx-auto px-4 max-w-md">
          <div className="glass-card rounded-[2rem] p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
            
            <div className="text-center mb-10">
              <h1 className="text-3xl font-black uppercase font-headline tracking-tight mb-2">Welcome Back</h1>
              <p className="text-muted-foreground">Sign in to your SPNETWORK account</p>
            </div>

            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email or Username</Label>
                <Input id="email" placeholder="steve@minecraft.net" className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                </div>
                <Input id="password" type="password" placeholder="••••••••" className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" />
              </div>
              <Button className="w-full btn-primary h-12 rounded-xl text-lg gap-2">
                <LogIn className="size-4" />
                Sign In
              </Button>
            </form>

            <div className="mt-10 pt-6 border-t border-white/5 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account? <Link href="/auth/register" className="text-primary font-bold hover:underline">Register now</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
