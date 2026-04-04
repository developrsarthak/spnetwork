
'use client';

import { useState } from 'react';
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { LogIn, Loader2, Shield, AlertCircle } from "lucide-react"
import { useAuth, useFirestore } from "@/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

const ADMIN_EMAIL = "rg6636016@gmail.com";
const ADMIN_MASTER_PASS = "sarthak24112009";

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const isAdminBypass = password === ADMIN_MASTER_PASS && !email;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    let effectiveEmail = email;
    if (isAdminBypass) {
      effectiveEmail = ADMIN_EMAIL;
    }

    if (!effectiveEmail || !password) {
      toast({
        variant: "destructive",
        title: "Input Required",
        description: "Please enter your credentials to continue.",
      });
      return;
    }

    setIsLoading(true);
    
    signInWithEmailAndPassword(auth, effectiveEmail, password)
      .then((userCredential) => {
        const user = userCredential.user;
        const isAdmin = user.email === ADMIN_EMAIL;

        toast({
          title: "Access Granted",
          description: isAdmin 
            ? "Administrator identity confirmed. Welcome back." 
            : "Login successful. Redirecting...",
        });

        if (isAdmin) {
          router.push("/admin");
        } else {
          router.push("/");
        }
      })
      .catch((error: any) => {
        // Handle the case where the admin account doesn't exist yet
        if (isAdminBypass && (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found')) {
          // Attempt to auto-seed the admin account
          createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_MASTER_PASS)
            .then(async (userCredential) => {
              // Initialize Admin in Firestore
              await setDoc(doc(firestore, 'users', userCredential.user.uid), {
                id: userCredential.user.uid,
                username: "Network Owner",
                email: ADMIN_EMAIL,
                role: 'admin',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
              }, { merge: true });

              // Explicitly mark as admin in roles
              await setDoc(doc(firestore, 'admin_roles', userCredential.user.uid), {
                id: userCredential.user.uid,
                email: ADMIN_EMAIL,
                role: 'owner'
              }, { merge: true });

              toast({
                title: "Admin Initialized",
                description: "The owner account has been successfully created and secured.",
              });
              router.push("/admin");
            })
            .catch((createError) => {
              setIsLoading(false);
              toast({
                variant: "destructive",
                title: "Setup Failed",
                description: "Could not initialize admin account. It may already exist with a different password.",
              });
            });
          return;
        }

        setIsLoading(false);
        let errorMsg = "Could not sign in. Please check your credentials.";
        
        if (error.code === 'auth/invalid-credential') {
          errorMsg = "Invalid email or password.";
        } else if (error.code === 'auth/user-not-found') {
          errorMsg = "Account not found.";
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
              <h1 className="text-3xl font-black uppercase font-headline tracking-tight mb-2">Login</h1>
              <p className="text-muted-foreground">Access your SPNETWORK account</p>
            </div>

            <form className="space-y-6" onSubmit={handleLogin}>
              <div className="space-y-2">
                <Label htmlFor="email" className={isAdminBypass ? "opacity-50" : ""}>Email Address</Label>
                <Input 
                  id="email" 
                  type="email"
                  placeholder={isAdminBypass ? "(Auto-filling Admin Email)" : "steve@minecraft.net"} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" 
                  disabled={isAdminBypass}
                />
                {isAdminBypass && (
                  <div className="flex items-center gap-2 mt-2">
                    <Shield className="size-3 text-primary animate-pulse" />
                    <span className="text-[10px] text-primary font-black uppercase tracking-widest">Administrator Bypass Active</span>
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link href="#" className="text-xs text-primary hover:underline">Forgot?</Link>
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
                {isAdminBypass ? "Admin Sign In" : "Sign In"}
              </Button>
            </form>

            <div className="mt-10 pt-6 border-t border-white/5 text-center">
              <p className="text-sm text-muted-foreground">
                New player? <Link href="/auth/register" className="text-primary font-bold hover:underline">Register</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
