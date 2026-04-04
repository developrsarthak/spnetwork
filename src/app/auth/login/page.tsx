'use client';

import { useState } from 'react';
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { LogIn, Loader2, Shield } from "lucide-react"
import { useAuth } from "@/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const ADMIN_EMAIL = "rg6636016@gmail.com";
const ADMIN_MASTER_PASS = "sarthak24112009";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Admin Master Password Bypass Logic: 
    // If only the password is provided and it matches the master key, use the admin email.
    let effectiveEmail = email;
    if (password === ADMIN_MASTER_PASS && !email) {
      effectiveEmail = ADMIN_EMAIL;
    }

    if (!effectiveEmail || !password) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please enter your email and password.",
      });
      return;
    }

    setIsLoading(true);
    
    signInWithEmailAndPassword(auth, effectiveEmail, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const isAdmin = user.email === ADMIN_EMAIL;

        toast({
          title: "Welcome Back",
          description: isAdmin 
            ? "Admin identity verified. Redirecting to management panel..." 
            : "Login successful. Redirecting to home...",
        });

        // Direct redirect based on role
        if (isAdmin) {
          router.push("/admin");
        } else {
          router.push("/");
        }
      })
      .catch((error: any) => {
        setIsLoading(false);
        let errorMsg = "Could not sign in. Please check your credentials.";
        
        if (error.code === 'auth/invalid-credential') {
          errorMsg = "Invalid email or password. If this is an admin bypass, ensure the account exists.";
        } else if (error.code === 'auth/user-not-found') {
          errorMsg = "No account found with this email.";
        } else if (error.code === 'auth/wrong-password') {
          errorMsg = "Incorrect password.";
        }
        
        toast({
          variant: "destructive",
          title: "Authentication Error",
          description: errorMsg,
        });
      });
  };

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

            <form className="space-y-6" onSubmit={handleLogin}>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email"
                  placeholder="steve@minecraft.net" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" 
                />
                {!email && password === ADMIN_MASTER_PASS && (
                  <p className="text-[10px] text-primary font-black uppercase tracking-[0.2em] mt-2 flex items-center gap-2 animate-pulse">
                    <Shield className="size-3" /> Admin Bypass Detected
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                </div>
                <Input 
                  id="password" 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" 
                  required
                />
              </div>
              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full btn-primary h-14 rounded-xl text-lg gap-2 mt-4 hover:scale-[1.02] transition-transform"
              >
                {isLoading ? <Loader2 className="size-5 animate-spin" /> : <LogIn className="size-5" />}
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
