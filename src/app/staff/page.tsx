'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Crown, ShieldCheck, Star, Sword, Heart } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export default function StaffPage() {
  const firestore = useFirestore();
  const staffQuery = useMemoFirebase(() => query(collection(firestore, 'staff_members'), orderBy('order', 'asc')), [firestore]);
  const { data: staff, isLoading } = useCollection(staffQuery);

  const groups = [
    { role: "Founder", label: "Owners", color: "text-cyan-400", bg: "bg-cyan-400/5", icon: <Crown className="size-4 md:size-5" /> },
    { role: "Management", label: "Managers", color: "text-red-500", bg: "bg-red-500/5", icon: <ShieldCheck className="size-4 md:size-5" /> },
    { role: "Administrator", label: "Admins", color: "text-red-400", bg: "bg-red-400/5", icon: <Star className="size-4 md:size-5" /> },
    { role: "Moderator", label: "Moderators", color: "text-primary", bg: "bg-primary/5", icon: <Sword className="size-4 md:size-5" /> },
    { role: "Helper", label: "Helpers", color: "text-accent", bg: "bg-accent/5", icon: <Heart className="size-4 md:size-5" /> }
  ];

  const getAvatarUrl = (member: any) => {
    if (member.skinSource === 'custom' && member.avatarUrl && member.avatarUrl.trim().length > 5) {
      return member.avatarUrl.trim();
    }
    const ign = (member.name || 'Steve').trim();
    const type = member.viewType || 'head';
    return `https://mc-heads.net/${type}/${ign}/400`;
  };

  const isMemberInGroup = (memberRole: string, groupRole: string) => {
    const m = (memberRole || "").toLowerCase().trim();
    const g = (groupRole || "").toLowerCase().trim();
    return m === g || m === g.replace(/s$/, '') || (g === 'administrator' && (m === 'admin' || m === 'admins'));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex-grow py-24 md:py-32">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16 md:mb-20"
          >
            <h1 className="text-4xl md:text-6xl font-black uppercase font-headline mb-4 tracking-tighter">
              The <span className="text-primary">Team</span>
            </h1>
            <p className="text-white/40 text-[10px] md:text-sm font-bold uppercase tracking-[0.2em] md:tracking-[0.3em]">
              Authorized Network Staff Members
            </p>
          </motion.div>

          {isLoading ? (
            <div className="py-24 flex flex-col items-center justify-center text-white/20">
              <Loader2 className="size-8 animate-spin mb-4" />
              <span className="text-xs font-black uppercase tracking-widest">Loading...</span>
            </div>
          ) : (
            <div className="space-y-12 md:space-y-16">
              {groups.map((group) => {
                const members = staff?.filter(m => isMemberInGroup(m.role, group.role)) || [];
                if (members.length === 0) return null;

                return (
                  <div key={group.role} className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex items-center gap-4">
                      <h2 className={cn("text-lg md:text-xl font-black uppercase tracking-tight", group.color)}>
                        {group.label}
                      </h2>
                      <div className={cn("h-px flex-1", group.bg)} />
                    </motion.div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {members.map((member, mIdx) => {
                        const isBustOrFull = member.viewType === 'body' || member.viewType === 'player';
                        return (
                          <motion.div 
                            key={member.id} 
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: mIdx * 0.05 }}
                            className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all relative h-20 md:h-24"
                          >
                            <div className={cn(
                              "relative shrink-0 rounded-lg overflow-hidden bg-black/40 border border-white/5",
                              isBustOrFull ? "w-14 md:w-16 aspect-[3/4]" : "size-14 md:size-16"
                            )}>
                              <Image 
                                src={getAvatarUrl(member)} 
                                alt={member.name} 
                                fill 
                                className={cn(
                                  "transition-transform",
                                  isBustOrFull 
                                    ? "object-cover object-top scale-[4.0] origin-top translate-y-4" 
                                    : "object-contain p-1.5"
                                )} 
                                unoptimized 
                              />
                            </div>
                            <div className="flex flex-col gap-0.5 min-w-0">
                              <span className={cn("text-base md:text-lg font-black tracking-tight truncate", group.color)}>
                                {member.name}
                              </span>
                              <span className="text-[9px] uppercase font-black tracking-widest text-white/20">
                                {member.role}
                              </span>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Loader2({ className }: { className?: string }) {
  return <div className={cn("size-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin", className)} />;
}