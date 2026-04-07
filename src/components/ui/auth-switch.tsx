'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth, useFirestore } from "@/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { LogIn, UserPlus, Loader2, Shield, AlertCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const ADMIN_EMAIL = "rg6636016@gmail.com";
const ADMIN_MASTER_PASS = "sarthak24112009";

interface AuthSwitchProps {
  initialMode?: 'login' | 'register';
}

export default function AuthSwitch({ initialMode = 'login' }: AuthSwitchProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const isAdminBypass = mode === 'login' && password === ADMIN_MASTER_PASS && !email;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (mode === 'login') {
      let effectiveEmail = email;
      if (isAdminBypass) effectiveEmail = ADMIN_EMAIL;

      if (!effectiveEmail || !password) {
        toast({ variant: "destructive", title: "Missing Credentials" });
        setIsLoading(false);
        return;
      }

      signInWithEmailAndPassword(auth, effectiveEmail, password)
        .then((userCredential) => {
          const user = userCredential.user;
          const isAdmin = user.email === ADMIN_EMAIL;
          toast({ title: "Access Granted", description: isAdmin ? "Admin session initialized." : "Welcome back!" });
          router.push(isAdmin ? "/admin" : "/");
        })
        .catch(async (error: any) => {
          if (isAdminBypass && (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found')) {
            // Auto-seed admin if bypass is used and account doesn't exist
            try {
              const userCredential = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_MASTER_PASS);
              await setDoc(doc(firestore, 'users', userCredential.user.uid), {
                id: userCredential.user.uid,
                username: "Network Owner",
                email: ADMIN_EMAIL,
                role: 'admin',
                createdAt: new Date().toISOString()
              }, { merge: true });
              await setDoc(doc(firestore, 'admin_roles', userCredential.user.uid), {
                id: userCredential.user.uid,
                email: ADMIN_EMAIL,
                role: 'owner'
              }, { merge: true });
              toast({ title: "Admin Initialized" });
              router.push("/admin");
            } catch (err) {
              setIsLoading(false);
              toast({ variant: "destructive", title: "Setup Failed" });
            }
            return;
          }
          setIsLoading(false);
          toast({ variant: "destructive", title: "Error", description: error.message });
        });
    } else {
      if (!username || !email || !password) {
        toast({ variant: "destructive", title: "Missing fields" });
        setIsLoading(false);
        return;
      }

      createUserWithEmailAndPassword(auth, email, password)
        .then(async (userCredential) => {
          await updateProfile(userCredential.user, { displayName: username });
          await setDoc(doc(firestore, 'users', userCredential.user.uid), {
            id: userCredential.user.uid,
            username: username,
            email: email,
            role: 'player',
            createdAt: new Date().toISOString()
          }, { merge: true });
          toast({ title: "Welcome to SPNETWORK!" });
          router.push("/");
        })
        .catch((error: any) => {
          setIsLoading(false);
          toast({ variant: "destructive", title: "Registration Failed", description: error.message });
        });
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="glass-card rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
        <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
        
        {/* Toggle Header */}
        <div className="flex bg-black/40 p-1 rounded-2xl border border-white/5 mb-10">
          <button 
            onClick={() => setMode('login')}
            className={cn(
              "flex-1 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              mode === 'login' ? "bg-primary text-black shadow-xl" : "text-white/30 hover:text-white"
            )}
          >
            Sign In
          </button>
          <button 
            onClick={() => setMode('register')}
            className={cn(
              "flex-1 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              mode === 'register' ? "bg-primary text-black shadow-xl" : "text-white/30 hover:text-white"
            )}
          >
            Join Now
          </button>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-black uppercase font-headline tracking-tighter italic">
            {mode === 'login' ? 'Welcome Back' : 'Create Identity'}
          </h1>
          <p className="text-white/30 text-[10px] font-bold uppercase tracking-widest mt-2">
            {mode === 'login' ? 'Access your network profile' : 'Secure your spot on the network'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, x: mode === 'login' ? -10 : 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: mode === 'login' ? 10 : -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              {mode === 'register' && (
                <div className="space-y-2">
                  <Label className="text-[9px] font-black uppercase tracking-widest text-white/40 ml-1">Minecraft Username</Label>
                  <Input 
                    placeholder="Steve" 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="h-12 bg-black/40 border-white/5 rounded-xl font-bold text-xs focus:border-primary/50"
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label className="text-[9px] font-black uppercase tracking-widest text-white/40 ml-1">Email Address</Label>
                <Input 
                  type="email"
                  placeholder="player@spnetwork.in" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12 bg-black/40 border-white/5 rounded-xl font-bold text-xs focus:border-primary/50"
                  disabled={isAdminBypass}
                />
                {isAdminBypass && (
                  <div className="flex items-center gap-2 mt-2 px-1">
                    <Shield className="size-3 text-primary animate-pulse" />
                    <span className="text-[8px] text-primary font-black uppercase tracking-widest">Administrator Bypass Active</span>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <Label className="text-[9px] font-black uppercase tracking-widest text-white/40">Password</Label>
                  {mode === 'login' && <Link href="#" className="text-[8px] font-black uppercase tracking-widest text-primary hover:underline">Forgot?</Link>}
                </div>
                <Input 
                  type="password"
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-black/40 border-white/5 rounded-xl font-bold text-xs focus:border-primary/50"
                />
              </div>

              {mode === 'register' && (
                <div className="flex items-start gap-3 p-1">
                  <Checkbox id="terms" className="mt-1 border-white/10" required />
                  <label htmlFor="terms" className="text-[9px] font-bold text-white/30 leading-tight uppercase tracking-widest cursor-pointer">
                    I agree to the <Link href="/terms" className="text-primary hover:underline">Terms</Link> and <Link href="/rules" className="text-primary hover:underline">Server Rules</Link>.
                  </label>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <Button 
            type="submit" 
            disabled={isLoading}
            className="w-full h-14 rounded-xl bg-primary text-black font-black uppercase tracking-[0.2em] text-xs shadow-[0_0_20px_rgba(127,255,0,0.2)] hover:scale-[1.02] transition-all active:scale-95 gap-3"
          >
            {isLoading ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <>
                {mode === 'login' ? <LogIn className="size-4" /> : <UserPlus className="size-4" />}
                {mode === 'login' ? (isAdminBypass ? 'Admin Auth' : 'Authorize') : 'Create Profile'}
              </>
            )}
          </Button>
        </form>

        <div className="mt-10 pt-6 border-t border-white/5 text-center">
          <p className="text-[10px] font-black uppercase tracking-widest text-white/20">
            Secure Authentication Protocol v2.4
          </p>
        </div>
      </div>
    </div>
  );
}
