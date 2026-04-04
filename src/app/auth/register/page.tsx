
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { UserPlus } from "lucide-react"

export default function RegisterPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-24">
        <div className="container mx-auto px-4 max-w-md">
          <div className="glass-card rounded-[2rem] p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
            
            <div className="text-center mb-10">
              <h1 className="text-3xl font-black uppercase font-headline tracking-tight mb-2">Join Network</h1>
              <p className="text-muted-foreground">Create your account to start playing</p>
            </div>

            <form className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="username">Minecraft Username</Label>
                <Input id="username" placeholder="MinecraftPlayer123" className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="steve@minecraft.net" className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" />
              </div>
              
              <div className="flex items-start space-x-3 pt-2">
                <Checkbox id="terms" className="mt-1" />
                <Label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                  I agree to the SPNETWORK <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/rules" className="text-primary hover:underline">Server Rules</Link>.
                </Label>
              </div>

              <Button className="w-full btn-primary h-12 rounded-xl text-lg gap-2">
                <UserPlus className="size-4" />
                Register Account
              </Button>
            </form>

            <div className="mt-10 pt-6 border-t border-white/5 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account? <Link href="/auth/login" className="text-primary font-bold hover:underline">Login here</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
