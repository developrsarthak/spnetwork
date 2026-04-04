
'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { ShieldCheck, Star, Heart, Sword, Crown, Users as UsersIcon } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

export default function StaffPage() {
  const firestore = useFirestore();
  const staffQuery = useMemoFirebase(() => query(collection(firestore, 'staff_members'), orderBy('order', 'asc')), [firestore]);
  const { data: staff, isLoading } = useCollection(staffQuery);

  const groups = [
    { role: "Founder", label: "Founders", icon: <Crown className="size-5 text-accent" /> },
    { role: "Management", label: "Management", icon: <ShieldCheck className="size-5 text-primary" /> },
    { role: "Administrator", label: "Administrators", icon: <Star className="size-5 text-accent" /> },
    { role: "Moderator", label: "Moderators", icon: <Sword className="size-5 text-primary" /> },
    { role: "Helper", label: "Helpers", icon: <Heart className="size-5 text-accent" /> }
  ];

  const getAvatarUrl = (member: any) => {
    if (member.avatarUrl && member.avatarUrl.length > 5) return member.avatarUrl;
    const ign = member.name || 'Steve';
    const type = member.viewType || 'head';
    return `https://mc-heads.net/${type}/${ign}/400`;
  };

  // Helper to check if a member belongs to a group (handling plural/singular)
  const isMemberInGroup = (memberRole: string, groupRole: string) => {
    const m = memberRole.toLowerCase().trim();
    const g = groupRole.toLowerCase().trim();
    return m === g || m === g + 's' || g === m + 's';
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

          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center text-white/20">
              <div className="size-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4" />
              <span className="text-xs font-black uppercase tracking-widest">Loading Roster...</span>
            </div>
          ) : (
            <div className="space-y-32">
              {groups.map((group, idx) => {
                const members = staff?.filter(m => isMemberInGroup(m.role, group.role)) || [];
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
                        <h2 className="text-xl font-black uppercase tracking-[0.2em]">{group.label}</h2>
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
                              {member.role}
                            </span>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}

              {/* Show un-grouped members at the bottom */}
              {(() => {
                const groupedIds = new Set(groups.flatMap(g => staff?.filter(m => isMemberInGroup(m.role, g.role)).map(m => m.id) || []));
                const unGrouped = staff?.filter(m => !groupedIds.has(m.id)) || [];
                
                if (unGrouped.length === 0) return null;

                return (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                  >
                    <div className="flex items-center gap-6 mb-16">
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                      <div className="flex items-center gap-3 px-8 py-3 rounded-2xl border border-white/10 bg-secondary/50 backdrop-blur-xl">
                        <UsersIcon className="size-5 text-white/40" />
                        <h2 className="text-xl font-black uppercase tracking-[0.2em] text-white/40">Other Staff</h2>
                      </div>
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-12 justify-center">
                      {unGrouped.map((member, mIdx) => (
                        <motion.div key={member.id} className="group flex flex-col items-center">
                          <div className="relative size-36 md:size-48 mb-6 p-1 rounded-[2rem] border-2 border-transparent group-hover:border-primary transition-all">
                            <div className="relative h-full w-full rounded-[1.8rem] overflow-hidden bg-white/5 flex items-center justify-center">
                              <Image src={getAvatarUrl(member)} alt={member.name} fill className="object-contain" />
                            </div>
                          </div>
                          <span className="text-xl font-black tracking-tight mb-1">{member.name}</span>
                          <span className="text-[10px] uppercase font-black tracking-[0.3em] text-white/30">{member.role}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })()}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
