'use client';

import { useState } from 'react';
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import Link from "next/link"
import { UserPlus, Loader2 } from "lucide-react"
import { useAuth, useFirestore } from "@/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "All fields are required to join the network.",
      });
      return;
    }

    setIsLoading(true);

    createUserWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        const user = userCredential.user;
        
        // Update user profile with Minecraft IGN
        await updateProfile(user, { displayName: username });

        // Initialize user document in Firestore
        await setDoc(doc(firestore, 'users', user.uid), {
          id: user.uid,
          username: username,
          email: email,
          role: 'player',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }, { merge: true });

        toast({
          title: "Welcome to SPNETWORK!",
          description: "Your account has been created successfully.",
        });
        router.push("/");
      })
      .catch((error: any) => {
        setIsLoading(false);
        toast({
          variant: "destructive",
          title: "Registration Error",
          description: error.message || "Failed to create account.",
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
              <h1 className="text-3xl font-black uppercase font-headline tracking-tight mb-2">Join Network</h1>
              <p className="text-muted-foreground">Create your account to start playing</p>
            </div>

            <form className="space-y-6" onSubmit={handleRegister}>
              <div className="space-y-2">
                <Label htmlFor="username">Minecraft Username</Label>
                <Input 
                  id="username" 
                  placeholder="MinecraftPlayer123" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" 
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="steve@minecraft.net" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl h-12 bg-white/5 border-white/5 focus:border-primary/50 transition-all" 
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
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
              
              <div className="flex items-start space-x-3 pt-2">
                <Checkbox id="terms" className="mt-1" required />
                <Label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed cursor-pointer">
                  I agree to the SPNETWORK <Link href="/terms" className="text-primary hover:underline">Terms of Service</Link> and <Link href="/rules" className="text-primary hover:underline">Server Rules</Link>.
                </Label>
              </div>

              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full btn-primary h-14 rounded-xl text-lg gap-2"
              >
                {isLoading ? <Loader2 className="size-5 animate-spin" /> : <UserPlus className="size-5" />}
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
