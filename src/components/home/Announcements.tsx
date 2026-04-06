"use client"

import Image from "next/image"
import { Eye, MessageSquare, Share2, Newspaper } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion, AnimatePresence } from "framer-motion"
import { useFirebase, useCollection, useMemoFirebase } from "@/firebase"
import { collection, query, orderBy, limit, where } from "firebase/firestore"

export function Announcements() {
  const { firestore, isUserLoading } = useFirebase();
  
  const postsQuery = useMemoFirebase(() => {
    // Strictly gate the query until the authentication state is definitively resolved.
    // This prevents "Missing or insufficient permissions" errors by ensuring the 
    // SDK doesn't initiate requests before the user's identity context (guest or logged-in) is established.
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
    title: "Welcome to the Network!",
    author: "Noxillio",
    date: "Just now",
    avatar: "https://picsum.photos/seed/author/80/80",
    imageUrl: PlaceHolderImages.find(img => img.id === "announcement-1")?.imageUrl || "https://picsum.photos/seed/s1/1200/600",
    content: "Welcome to the official SPNETWORK portal! Stay tuned for more updates as we revamp our systems for an even better player experience.",
    stats: {
      views: 120,
      comments: 0
    }
  }

  const post = featuredPost ? {
    title: featuredPost.title,
    author: "Network Team",
    date: new Date(featuredPost.createdAt).toLocaleDateString(),
    avatar: "https://picsum.photos/seed/author/80/80",
    imageUrl: featuredPost.imageUrl || defaultPost.imageUrl,
    content: featuredPost.content,
    stats: {
      views: Math.floor(Math.random() * 5000) + 1000,
      comments: 0
    }
  } : defaultPost;

  return (
    <section className="pt-0 pb-4">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <AnimatePresence mode="wait">
          {isPostsLoading || isUserLoading ? (
            <div className="glass-card rounded-3xl p-8 flex flex-col items-center justify-center text-white/20">
              <div className="size-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Retrieving Intel...</span>
            </div>
          ) : (
            <motion.div 
              key={post.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="glass-card rounded-3xl p-5 md:p-8 overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Newspaper className="size-4" />
                  </div>
                  <h2 className="text-xl md:text-3xl font-black text-primary uppercase tracking-tighter max-w-2xl leading-tight">
                    {post.title}
                  </h2>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="text-right">
                    <div className="text-primary font-bold text-xs">{post.author}</div>
                    <div className="text-white/40 text-[9px] uppercase font-bold">{post.date}</div>
                  </div>
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="size-10 rounded-xl overflow-hidden border border-white/10 ring-2 ring-primary/20 shadow-xl"
                  >
                    <Image 
                      src={post.avatar} 
                      alt={post.author} 
                      width={40} 
                      height={40} 
                      className="object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              <motion.div 
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative aspect-video rounded-xl overflow-hidden mb-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group cursor-pointer"
              >
                <Image 
                  src={post.imageUrl} 
                  alt={post.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  data-ai-hint="minecraft news"
                />
              </motion.div>

              <div className="space-y-4 text-white/70 text-sm md:text-base leading-relaxed mb-6 line-clamp-4">
                <p className="flex items-center gap-2 font-bold text-primary italic">
                  <span className="opacity-50 text-lg">📄</span> Latest Broadcast:
                </p>
                <div className="text-white/60 whitespace-pre-wrap">{post.content}</div>
              </div>

              <div className="flex items-center justify-between py-4 border-t border-white/5">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-white/40 font-bold text-[10px] uppercase tracking-tighter cursor-default">
                    <Eye className="size-3.5" />
                    {post.stats.views.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-2 text-white/40 font-bold text-[10px] uppercase tracking-tighter cursor-default">
                    <MessageSquare className="size-3.5" />
                    {post.stats.comments}
                  </div>
                </div>
                <motion.button 
                  whileHover={{ x: 5, color: "#fff" }}
                  className="flex items-center gap-2 text-white/40 font-bold text-[10px] uppercase tracking-tighter hover:text-white transition-colors group"
                >
                  Read full story
                  <Share2 className="size-3 -rotate-90 group-hover:text-primary" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}