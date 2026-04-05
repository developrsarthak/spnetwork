"use client"

import Image from "next/image"
import { Eye, MessageSquare, Share2, Newspaper } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion, AnimatePresence } from "framer-motion"
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase"
import { collection, query, orderBy, limit, where } from "firebase/firestore"

export function Announcements() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  
  const postsQuery = useMemoFirebase(() => {
    // Guard: only attempt query if auth state is resolved, firestore is ready, and user is authenticated
    // This prevents "Missing or insufficient permissions" for unauthenticated visitors
    if (isUserLoading || !firestore || !user) return null;
    
    return query(
      collection(firestore, 'posts'), 
      where('isPublished', '==', true),
      orderBy('createdAt', 'desc'), 
      limit(1)
    );
  }, [firestore, isUserLoading, user]);

  const { data: posts, isLoading: isPostsLoading } = useCollection(postsQuery);
  const featuredPost = posts?.[0];

  const defaultPost = {
    title: "SPNETWORK CHAPTER 2 - SEASON 1!",
    author: "Noxillio",
    date: "about 1 year ago",
    avatar: "https://picsum.photos/seed/author/80/80",
    imageUrl: PlaceHolderImages.find(img => img.id === "announcement-1")?.imageUrl || "https://picsum.photos/seed/s1/1200/600",
    content: "Welcome to the official SPNETWORK portal! Stay tuned for more updates as we revamp our systems for an even better player experience.",
    stats: {
      views: 31548,
      comments: 1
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

  // If no user is logged in, we show a CTA or the default post as a preview
  // Note: Based on security rules, actual posts require login to view.
  if (!user && !isUserLoading) {
    return (
      <section className="pt-0 pb-8">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-3xl p-12 flex flex-col items-center justify-center text-center border-dashed border-primary/20"
          >
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-6">
              <Newspaper className="size-8" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-4">Latest Announcements</h2>
            <p className="text-white/40 font-medium mb-8 max-w-md">Login to your account to view the latest network updates and community news.</p>
            <div className="flex gap-4">
              <a href="/auth/login" className="px-8 py-3 bg-primary text-black font-black uppercase rounded-xl hover:scale-105 transition-transform text-xs">Login</a>
              <a href="/auth/register" className="px-8 py-3 border border-white/10 font-black uppercase rounded-xl hover:bg-white/5 transition-colors text-xs">Register</a>
            </div>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-0 pb-8">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <AnimatePresence mode="wait">
          {(isPostsLoading || isUserLoading) ? (
            <div className="glass-card rounded-3xl p-12 flex flex-col items-center justify-center text-white/20">
              <div className="size-10 border-2 border-primary/20 border-t-primary rounded-full animate-spin mb-4" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em]">Retrieving Intel...</span>
            </div>
          ) : (
            <motion.div 
              key={post.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="glass-card rounded-3xl p-6 md:p-10 overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                <div className="flex items-center gap-3 mb-2 md:mb-0">
                  <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Newspaper className="size-4" />
                  </div>
                  <h2 className="text-2xl md:text-4xl font-black text-primary uppercase tracking-tighter max-w-2xl leading-tight">
                    {post.title}
                  </h2>
                </div>
                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="text-primary font-bold text-sm">{post.author}</div>
                    <div className="text-white/40 text-[10px] uppercase font-bold">{post.date}</div>
                  </div>
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="size-12 rounded-xl overflow-hidden border border-white/10 ring-2 ring-primary/20 shadow-xl"
                  >
                    <Image 
                      src={post.avatar} 
                      alt={post.author} 
                      width={48} 
                      height={48} 
                      className="object-cover"
                    />
                  </motion.div>
                </div>
              </div>

              <motion.div 
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative aspect-video rounded-2xl overflow-hidden mb-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group cursor-pointer"
              >
                <Image 
                  src={post.imageUrl} 
                  alt={post.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700" 
                  data-ai-hint="minecraft news"
                />
              </motion.div>

              <div className="space-y-6 text-white/70 text-base leading-relaxed mb-10 line-clamp-4">
                <p className="flex items-center gap-2 font-bold text-primary italic">
                  <span className="opacity-50 text-xl">📄</span> Latest Broadcast:
                </p>
                <div className="text-white/60 whitespace-pre-wrap">{post.content}</div>
              </div>

              <div className="flex items-center justify-between py-6 border-t border-white/5">
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter cursor-default">
                    <Eye className="size-4" />
                    {post.stats.views.toLocaleString()}
                  </div>
                  <div className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter cursor-default">
                    <MessageSquare className="size-4" />
                    {post.stats.comments}
                  </div>
                </div>
                <motion.button 
                  whileHover={{ x: 5, color: "#fff" }}
                  className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter hover:text-white transition-colors group"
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
