
'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { ShieldCheck, Star, Heart, Sword, Crown } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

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

  const getAvatarUrl = (member: any) => {
    if (member.avatarUrl && member.avatarUrl.length > 5) return member.avatarUrl;
    const ign = member.name || 'Steve';
    const type = member.viewType || 'head';
    return `https://mc-heads.net/${type}/${ign}/400`;
  };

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

          <div className="space-y-32">
            {groups.map((group, idx) => {
              const members = staff?.filter(m => m.role.toLowerCase() === group.role.toLowerCase()) || [];
              if (members.length === 0) return null;

              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="relative"
                >
                  <div className="flex items-center gap-6 mb-16">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="flex items-center gap-3 px-8 py-3 rounded-2xl border border-primary/20 bg-secondary/50 backdrop-blur-xl shadow-xl"
                    >
                      {group.icon}
                      <h2 className="text-xl font-black uppercase tracking-[0.2em]">{group.role}</h2>
                    </motion.div>
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-12 justify-center">
                    <AnimatePresence>
                      {members.map((member, mIdx) => (
                        <motion.div 
                          key={member.id} 
                          initial={{ opacity: 0, y: 40 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: mIdx * 0.1, duration: 0.6 }}
                          whileHover={{ y: -15 }}
                          className="group flex flex-col items-center"
                        >
                          <div className="relative size-36 md:size-48 mb-6 p-1 rounded-[2rem] border-2 border-transparent group-hover:border-primary group-hover:shadow-[0_0_30px_rgba(127,255,0,0.3)] transition-all duration-500">
                            <div className="relative h-full w-full rounded-[1.8rem] overflow-hidden shadow-2xl bg-white/5 flex items-center justify-center">
                              <Image 
                                src={getAvatarUrl(member)} 
                                alt={member.name} 
                                fill 
                                className="object-contain group-hover:scale-110 transition-transform duration-700" 
                                data-ai-hint="user avatar" 
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                          </div>
                          <motion.span 
                            className="text-xl font-black tracking-tight mb-1 group-hover:text-primary transition-colors"
                          >
                            {member.name}
                          </motion.span>
                          <span className="text-[10px] uppercase font-black tracking-[0.3em] text-white/30 group-hover:text-white/60 transition-colors">
                            {group.role}
                          </span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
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
