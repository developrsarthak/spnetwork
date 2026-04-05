
'use client';

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Crown, ShieldCheck, Star, Sword, Heart, Users as UsersIcon, Loader2 } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function StaffPage() {
  const firestore = useFirestore();
  const staffQuery = useMemoFirebase(() => query(collection(firestore, 'staff_members'), orderBy('order', 'asc')), [firestore]);
  const { data: staff, isLoading } = useCollection(staffQuery);

  const groups = [
    { role: "Founder", label: "Owners", color: "text-cyan-400", bg: "bg-cyan-400/5", icon: <Crown className="size-4 md:size-5" />, aliases: ['owner', 'owners', 'founder'] },
    { role: "Management", label: "Managers", color: "text-red-500", bg: "bg-red-500/5", icon: <ShieldCheck className="size-4 md:size-5" />, aliases: ['manager', 'management', 'sr-admin'] },
    { role: "Administrator", label: "Admins", color: "text-red-400", bg: "bg-red-400/5", icon: <Star className="size-4 md:size-5" />, aliases: ['admin', 'admins', 'administrator'] },
    { role: "Moderator", label: "Moderators", color: "text-primary", bg: "bg-primary/5", icon: <Sword className="size-4 md:size-5" />, aliases: ['mod', 'mods', 'moderator', 'moderators'] },
    { role: "Helper", label: "Helpers", color: "text-accent", bg: "bg-accent/5", icon: <Heart className="size-4 md:size-5" />, aliases: ['helper', 'helpers'] }
  ];

  const getAvatarUrl = (member: any) => {
    if (member.skinSource === 'custom' && member.avatarUrl && member.avatarUrl.trim().length > 5) {
      return member.avatarUrl.trim();
    }
    const ign = (member.name || 'Steve').trim();
    const type = member.viewType || 'head';
    return `https://mc-heads.net/${type}/${ign}/400`;
  };

  const isMemberInGroup = (memberRole: string, group: any) => {
    const m = (memberRole || "").toLowerCase().trim();
    return group.aliases.some((alias: string) => m === alias);
  };

  // Track which members have been displayed in primary groups
  const displayedIds = new Set();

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
              <Loader2 className="size-8 animate-spin mb-4 text-primary" />
              <span className="text-xs font-black uppercase tracking-widest">Loading...</span>
            </div>
          ) : (
            <div className="space-y-12 md:space-y-16">
              {/* Primary Groups */}
              {groups.map((group) => {
                const members = staff?.filter(m => {
                  if (isMemberInGroup(m.role, group)) {
                    displayedIds.add(m.id);
                    return true;
                  }
                  return false;
                }) || [];

                if (members.length === 0) return null;

                return (
                  <div key={group.role} className="space-y-6">
                    <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex items-center gap-4">
                      <div className={cn("size-8 md:size-10 rounded-lg flex items-center justify-center shrink-0", group.bg)}>
                        {group.icon}
                      </div>
                      <h2 className={cn("text-lg md:text-xl font-black uppercase tracking-tight", group.color)}>
                        {group.label}
                      </h2>
                      <div className={cn("h-px flex-1 opacity-10", group.bg.replace('/5', ''))} />
                    </motion.div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {members.map((member, mIdx) => (
                        <StaffMemberCard key={member.id} member={member} colorClass={group.color} index={mIdx} />
                      ))}
                    </div>
                  </div>
                );
              })}

              {/* Catch-all for other roles (Builders, Devs, etc) */}
              {staff && staff.some(m => !displayedIds.has(m.id)) && (
                <div className="space-y-6">
                  <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex items-center gap-4">
                    <div className="size-8 md:size-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 text-white/40">
                      <UsersIcon className="size-4 md:size-5" />
                    </div>
                    <h2 className="text-lg md:text-xl font-black uppercase tracking-tight text-white/60">
                      Staff Team
                    </h2>
                    <div className="h-px flex-1 bg-white/10" />
                  </motion.div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {staff.filter(m => !displayedIds.has(m.id)).map((member, mIdx) => (
                      <StaffMemberCard key={member.id} member={member} colorClass="text-white/80" index={mIdx} />
                    ))}
                  </div>
                </div>
              )}

              {(!staff || staff.length === 0) && !isLoading && (
                <div className="py-24 text-center border-2 border-dashed border-white/5 rounded-[2.5rem]">
                  <p className="text-white/20 font-black uppercase tracking-widest text-xs">No active staff members found.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function StaffMemberCard({ member, colorClass, index }: { member: any, colorClass: string, index: number }) {
  const isBustOrFull = member.viewType === 'body' || member.viewType === 'player';
  
  const getAvatarUrl = (member: any) => {
    if (member.skinSource === 'custom' && member.avatarUrl && member.avatarUrl.trim().length > 5) {
      return member.avatarUrl.trim();
    }
    const ign = (member.name || 'Steve').trim();
    const type = member.viewType || 'head';
    return `https://mc-heads.net/${type}/${ign}/400`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-all relative h-20 md:h-24 group"
    >
      <div className={cn(
        "relative shrink-0 rounded-lg overflow-hidden bg-black/40 border border-white/5 transition-transform group-hover:scale-105",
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
        <span className={cn("text-base md:text-lg font-black tracking-tight truncate", colorClass)}>
          {member.name}
        </span>
        <span className="text-[9px] uppercase font-black tracking-widest text-white/20">
          {member.role}
        </span>
      </div>
    </motion.div>
  );
}
