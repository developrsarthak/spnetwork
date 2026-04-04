'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Crown, ShieldCheck, Star, Sword, Heart, Users as UsersIcon } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function StaffPage() {
  const firestore = useFirestore();
  const staffQuery = useMemoFirebase(() => query(collection(firestore, 'staff_members'), orderBy('order', 'asc')), [firestore]);
  const { data: staff, isLoading } = useCollection(staffQuery);

  const groups = [
    { 
      role: "Founder", 
      label: "Owners", 
      color: "text-cyan-400", 
      bg: "bg-cyan-400/5", 
      border: "border-cyan-400/20",
      icon: <Crown className="size-5 text-cyan-400" /> 
    },
    { 
      role: "Management", 
      label: "Managers", 
      color: "text-red-500", 
      bg: "bg-red-500/5", 
      border: "border-red-500/20",
      icon: <ShieldCheck className="size-5 text-red-500" /> 
    },
    { 
      role: "Administrator", 
      label: "Administrators", 
      color: "text-red-400", 
      bg: "bg-red-400/5", 
      border: "border-red-400/20",
      icon: <Star className="size-5 text-red-400" /> 
    },
    { 
      role: "Moderator", 
      label: "Moderators", 
      color: "text-primary", 
      bg: "bg-primary/5", 
      border: "border-primary/20",
      icon: <Sword className="size-5 text-primary" /> 
    },
    { 
      role: "Helper", 
      label: "Helpers", 
      color: "text-accent", 
      bg: "bg-accent/5", 
      border: "border-accent/20",
      icon: <Heart className="size-5 text-accent" /> 
    }
  ];

  const getAvatarUrl = (member: any) => {
    if (member.avatarUrl && member.avatarUrl.length > 5) return member.avatarUrl;
    const ign = member.name || 'Steve';
    const type = member.viewType || 'head';
    return `https://mc-heads.net/${type}/${ign}/400`;
  };

  const isMemberInGroup = (memberRole: string, groupRole: string) => {
    const m = memberRole.toLowerCase().trim();
    const g = groupRole.toLowerCase().trim();
    return m === g || m === g + 's' || g === m + 's' || (g === 'managers' && m === 'management');
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-black uppercase font-headline mb-4 tracking-tighter">
              The <span className="text-primary">Team</span>
            </h1>
            <p className="text-white/40 text-sm font-bold uppercase tracking-[0.3em]">
              Authorized Network Staff Members
            </p>
          </motion.div>

          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center text-white/20">
              <div className="size-12 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-4" />
              <span className="text-xs font-black uppercase tracking-widest">Loading Roster...</span>
            </div>
          ) : (
            <div className="space-y-20">
              {groups.map((group, idx) => {
                const members = staff?.filter(m => isMemberInGroup(m.role, group.role)) || [];
                if (members.length === 0) return null;

                return (
                  <div key={idx} className="space-y-8">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4"
                    >
                      <h2 className={cn("text-2xl font-black uppercase tracking-tight", group.color)}>
                        {group.label}
                      </h2>
                      <div className={cn("h-px flex-1", group.bg)} />
                    </motion.div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <AnimatePresence>
                        {members.map((member, mIdx) => (
                          <motion.div 
                            key={member.id} 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: mIdx * 0.05 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group overflow-hidden relative shadow-2xl"
                          >
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/[0.02] opacity-0 group-hover:opacity-100 transition-opacity" />
                            
                            {/* Avatar Section */}
                            <div className="relative size-20 md:size-24 shrink-0 rounded-xl overflow-hidden bg-black/40 border border-white/5">
                              <Image 
                                src={getAvatarUrl(member)} 
                                alt={member.name} 
                                fill 
                                className="object-contain p-2 group-hover:scale-110 transition-transform duration-500" 
                                data-ai-hint="minecraft skin" 
                              />
                            </div>

                            {/* Info Section */}
                            <div className="flex flex-col gap-1 min-w-0">
                              <span className={cn("text-xl font-black tracking-tight truncate transition-colors", group.color)}>
                                {member.name}
                              </span>
                              <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/30 group-hover:text-white/50 transition-colors">
                                {member.role}
                              </span>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}

              {/* Show un-grouped members at the bottom */}
              {(() => {
                const groupedIds = new Set(groups.flatMap(g => staff?.filter(m => isMemberInGroup(m.role, g.role)).map(m => m.id) || []));
                const unGrouped = staff?.filter(m => !groupedIds.has(m.id)) || [];
                
                if (unGrouped.length === 0) return null;

                return (
                  <div className="space-y-8">
                    <motion.div 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-4"
                    >
                      <h2 className="text-2xl font-black uppercase tracking-tight text-white/40">
                        Other Staff
                      </h2>
                      <div className="h-px flex-1 bg-white/5" />
                    </motion.div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {unGrouped.map((member, mIdx) => (
                        <motion.div 
                          key={member.id} 
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: mIdx * 0.05 }}
                          whileHover={{ y: -5 }}
                          className="flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group"
                        >
                          <div className="relative size-20 md:size-24 shrink-0 rounded-xl overflow-hidden bg-black/40 border border-white/5">
                            <Image src={getAvatarUrl(member)} alt={member.name} fill className="object-contain p-2" />
                          </div>
                          <div className="flex flex-col gap-1">
                            <span className="text-xl font-black tracking-tight truncate">{member.name}</span>
                            <span className="text-[10px] uppercase font-black tracking-[0.2em] text-white/30">{member.role}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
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
