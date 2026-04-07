'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import AuthSwitch from "@/components/ui/auth-switch";
import { motion } from "framer-motion";

export default function RegisterPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow flex items-center justify-center py-24 md:py-40 relative px-4">
        {/* Decorative Gradients */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 w-full flex justify-center"
        >
          <AuthSwitch initialMode="register" />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
