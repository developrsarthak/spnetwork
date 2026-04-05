'use client';

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Button } from "@/components/ui/button"
import { ExternalLink, CheckCircle2, Trophy, Loader2 } from "lucide-react"
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { motion } from "framer-motion";

export default function VotePage() {
  const { firestore, isUserLoading } = useFirebase();
  
  const voteQuery = useMemoFirebase(() => {
    if (isUserLoading || !firestore) return null;
    return query(collection(firestore, 'vote_links'), orderBy('order', 'asc'));
  }, [firestore, isUserLoading]);
  
  const { data: voteSites, isLoading } = useCollection(voteQuery);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-black uppercase font-headline mb-6 tracking-tighter leading-none">
                Vote and <span className="text-primary">Earn Rewards</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Voting helps us reach more players and grow our community. As a token of appreciation, you'll receive exclusive in-game rewards for every vote.
              </p>
              
              <div className="space-y-4 mb-10">
                {[
                  "Receive Vote Keys for every vote",
                  "Increase your rank progression",
                  "Chance to win monthly donor ranks",
                  "Double rewards on weekends"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="size-5 text-primary" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl bg-secondary/50 border border-white/5 flex items-center gap-6">
                <div className="size-16 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Trophy className="size-8" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-tight text-lg">Monthly Top Voter</h4>
                  <p className="text-sm text-muted-foreground">The player with the most votes at the end of the month wins a $50 store credit!</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-3xl p-8 space-y-4"
            >
              <h3 className="text-xl font-bold uppercase tracking-tight mb-4">Voting Links</h3>
              {isLoading || isUserLoading ? (
                <div className="py-12 flex flex-col items-center justify-center text-white/20">
                  <Loader2 className="size-8 animate-spin mb-4" />
                  <span className="text-xs font-black uppercase tracking-widest">Loading Sites...</span>
                </div>
              ) : voteSites && voteSites.length > 0 ? (
                voteSites.map((site, idx) => (
                  <a key={site.id} href={site.url} target="_blank" rel="noopener noreferrer" className="block group">
                    <motion.div 
                      whileHover={{ x: 10 }}
                      className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 group-hover:border-primary group-hover:bg-primary/5 transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <span className="size-8 flex items-center justify-center rounded-lg bg-background text-xs font-bold text-muted-foreground">#{idx + 1}</span>
                        <span className="font-bold">{site.title}</span>
                      </div>
                      <Button size="icon" variant="ghost" className="group-hover:text-primary transition-colors">
                        <ExternalLink className="size-5" />
                      </Button>
                    </motion.div>
                  </a>
                ))
              ) : (
                <div className="py-12 text-center text-white/20 font-bold uppercase text-xs tracking-widest">
                  No vote sites available
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
