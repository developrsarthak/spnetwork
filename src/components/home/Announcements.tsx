
"use client"

import Image from "next/image"
import { Eye, MessageSquare, Share2, Newspaper, ArrowRight, Sparkles } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion, AnimatePresence } from "framer-motion"
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, limit, where } from "firebase/firestore"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Announcements() {
  const { firestore, isUserLoading } = useFirebase();
  
  const postsQuery = useMemoFirebase(() => {
    // Strictly gate the query initialization to resolve authentication context.
    // This prevents premature 'list' method calls that trigger permission errors.
    if (isUserLoading || !firestore) return null;
    
    return query(
      collection(firestore, 'posts'), 
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc'), 
      limit(1)
    );
  }, [firestore, isUserLoading]);

  const { data: posts, isLoading: isPostsLoading } = useCollection(postsQuery);
  const featuredPost = posts?.[0];

  const defaultPost = {
    title: "Official Network Revamp Launch",
    author: "Network Lead",
    date: "Latest Transmission",
    avatar: "https://mc-heads.net/avatar/Steve/64",
    imageUrl: "https://picsum.photos/seed/mc1/1200/600",
    content: "We are excited to announce a complete overhaul of the SPNETWORK infrastructure. New hardware, custom gamemodes, and a better economy system await you.",
    stats: { views: 12500, comments: 42 }
  }

  const post = featuredPost ? {
    title: featuredPost.title,
    author: "Administration",
    date: new Date(featuredPost.createdAt).toLocaleDateString(),
    avatar: `https://mc-heads.net/avatar/${featuredPost.authorId || 'Steve'}/64`,
    imageUrl: featuredPost.imageUrl || defaultPost.imageUrl,
    content: featuredPost.content,
    stats: {
      views: Math.floor(Math.random() * 8000) + 2000,
      comments: 0
    }
  } : defaultPost;

  return (
    <section className="relative">
      <AnimatePresence mode="wait">
        {isPostsLoading || isUserLoading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-[400px] flex flex-col items-center justify-center bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-[3rem] shadow-2xl"
          >
            <div className="relative size-20">
              <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
              <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
            </div>
            <span className="mt-8 text-[10px] font-black uppercase tracking-[0.5em] text-primary animate-pulse">Establishing Secure Uplink</span>
          </motion.div>
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative bg-zinc-900/40 backdrop-blur-2xl border border-white/5 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]"
          >
            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
            
            <div className="flex flex-col lg:flex-row">
              {/* Media Section */}
              <div className="w-full lg:w-3/5 relative aspect-video lg:aspect-auto h-[300px] lg:h-auto overflow-hidden">
                <Image 
                  src={post.imageUrl} 
                  alt={post.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" 
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-zinc-950/20" />
                
                <div className="absolute top-6 left-6">
                  <div className="px-4 py-2 bg-primary text-black font-black uppercase tracking-widest text-[9px] rounded-xl flex items-center gap-2 shadow-2xl">
                    <Sparkles className="size-3" /> Featured Post
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-1 p-8 md:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className="size-12 rounded-2xl overflow-hidden border border-white/10 ring-4 ring-primary/5 shadow-2xl">
                      <Image src={post.avatar} alt="A" width={48} height={48} className="object-cover" />
                    </div>
                    <div>
                      <h4 className="text-primary font-black uppercase text-[10px] tracking-widest leading-none mb-1">{post.author}</h4>
                      <p className="text-white/30 font-bold uppercase text-[9px] tracking-widest">{post.date}</p>
                    </div>
                  </div>

                  <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-[0.9] mb-6 italic group-hover:text-white transition-colors">
                    {post.title}
                  </h2>
                  
                  <div className="text-white/40 font-medium leading-relaxed mb-10 line-clamp-3 md:line-clamp-4 text-base italic">
                    {post.content}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2 text-white/20 font-black text-[10px] uppercase tracking-widest">
                      <Eye className="size-4 text-primary/40" /> {post.stats.views.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-2 text-white/20 font-black text-[10px] uppercase tracking-widest">
                      <MessageSquare className="size-4 text-primary/40" /> {post.stats.comments}
                    </div>
                  </div>
                  
                  <Button asChild className="w-full sm:w-auto h-12 px-8 rounded-xl bg-white/5 border border-white/10 hover:bg-primary hover:text-black hover:border-primary transition-all duration-500 font-black uppercase tracking-widest text-[10px] gap-3">
                    <Link href="/staff">
                      Full Story <ArrowRight className="size-3" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
