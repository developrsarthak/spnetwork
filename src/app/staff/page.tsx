
'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { ShieldCheck, Star, Heart, Sword, Crown } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { motion } from "framer-motion";

export default function StaffPage() {
  const firestore = useFirestore();
  const staffQuery = useMemoFirebase(() => query(collection(firestore, 'staff_members'), orderBy('order', 'asc')), [firestore]);
  const { data: staff } = useCollection(staffQuery);

  const groups = [
    { role: "Founders", icon: <Crown className="size-5 text-accent" /> },
    { role: "Management", icon: <ShieldCheck className="size-5 text-primary" /> },
    { role: "Administrators", icon: <Star className="size-5 text-accent" /> },
    { role: "Moderators", icon: <Sword className="size-5 text-primary" /> },
    { role: "Helpers", icon: <Heart className="size-5 text-accent" /> }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-black uppercase font-headline mb-4 tracking-tighter">
              Meet the <span className="text-primary">Team</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The dedicated individuals working behind the scenes to keep SPNETWORK safe and fun.
            </p>
          </motion.div>

          <div className="space-y-24">
            {groups.map((group, idx) => {
              const members = staff?.filter(m => m.role.toLowerCase() === group.role.toLowerCase()) || [];
              if (members.length === 0) return null;

              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="flex items-center gap-4 mb-10">
                    <div className="h-px flex-1 bg-white/5" />
                    <motion.div 
                      initial={{ scale: 0.8 }}
                      whileInView={{ scale: 1 }}
                      className="flex items-center gap-3 px-6 py-2 rounded-full border border-primary/20 bg-secondary/50 backdrop-blur"
                    >
                      {group.icon}
                      <h2 className="text-lg font-bold uppercase tracking-widest">{group.role}</h2>
                    </motion.div>
                    <div className="h-px flex-1 bg-white/5" />
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-center">
                    {members.map((member, mIdx) => (
                      <motion.div 
                        key={mIdx} 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: mIdx * 0.1 }}
                        whileHover={{ y: -10 }}
                        className="group flex flex-col items-center"
                      >
                        <div className="relative size-32 md:size-40 mb-4 p-1 rounded-2xl border-2 border-transparent group-hover:border-primary transition-all duration-300">
                          <div className="relative h-full w-full rounded-xl overflow-hidden shadow-2xl">
                            <Image src={member.avatarUrl} alt={member.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" data-ai-hint="user avatar" />
                          </div>
                        </div>
                        <span className="text-lg font-bold tracking-tight">{member.name}</span>
                        <span className="text-xs uppercase font-bold tracking-widest text-muted-foreground">{group.role}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
