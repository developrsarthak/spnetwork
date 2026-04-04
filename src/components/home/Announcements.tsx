
'use client';

import Image from "next/image"
import { Eye, MessageSquare, Share2 } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { motion } from "framer-motion"

export function Announcements() {
  const featuredPost = {
    title: "SPNETWORK CHAPTER 2 - SEASON 1!",
    author: "Noxillio",
    date: "about 1 year ago",
    avatar: "https://picsum.photos/seed/author/80/80",
    image: PlaceHolderImages.find(img => img.id === "announcement-1")?.imageUrl || "https://picsum.photos/seed/s1/1200/600",
    excerpt: [
      "Hello everyone!",
      "We would like to inform you that for the past several weeks we have been working on a total revamp of SPNETWORK.",
      "We are bringing you this update because in our eyes SPNETWORK does not look like it once was in its former glory, and that hurts to see. Therefore, we are developing a massive update which will bring back many old features and much fewer bugs.",
      "As part of this update, we have chosen to reduce the number of gamemodes available, because many have simply gone unplayed, which results in us having less time to release critical updates and bug fixes for the major gamemodes. Please see ..."
    ],
    stats: {
      views: 31548,
      comments: 1
    }
  }

  return (
    <section className="pt-24 pb-12">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="glass-card rounded-3xl p-8 md:p-12 overflow-hidden border border-white/5 bg-white/5 backdrop-blur-sm"
        >
          {/* Post Header */}
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-10">
            <h2 className="text-2xl md:text-4xl font-black text-primary uppercase tracking-tighter max-w-2xl leading-tight">
              {featuredPost.title}
            </h2>
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-right">
                <div className="text-primary font-bold text-sm">{featuredPost.author}</div>
                <div className="text-white/40 text-[10px] uppercase font-bold">{featuredPost.date}</div>
              </div>
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="size-12 rounded-xl overflow-hidden border border-white/10 ring-2 ring-primary/20 shadow-xl"
              >
                <Image 
                  src={featuredPost.avatar} 
                  alt={featuredPost.author} 
                  width={48} 
                  height={48} 
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>

          {/* Featured Image */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="relative aspect-video rounded-2xl overflow-hidden mb-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group cursor-pointer"
          >
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
            <Image 
              src={featuredPost.image} 
              alt={featuredPost.title} 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700" 
              data-ai-hint="minecraft update"
            />
          </motion.div>

          {/* Post Content */}
          <div className="space-y-6 text-white/70 text-base leading-relaxed mb-12">
            <p className="flex items-center gap-2 font-bold text-primary italic">
              <span className="opacity-50 text-xl">📄</span> {featuredPost.excerpt[0]}
            </p>
            {featuredPost.excerpt.slice(1).map((para, i) => (
              <p key={i} className="text-white/60">{para}</p>
            ))}
          </div>

          {/* Post Footer */}
          <div className="flex items-center justify-between py-6 border-t border-white/5">
            <div className="flex items-center gap-8">
              <motion.div 
                whileHover={{ scale: 1.1, color: "#7fff00" }}
                className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter cursor-default"
              >
                <Eye className="size-4" />
                {featuredPost.stats.views.toLocaleString()}
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.1, color: "#7fff00" }}
                className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter cursor-default"
              >
                <MessageSquare className="size-4" />
                {featuredPost.stats.comments}
              </motion.div>
            </div>
            <motion.button 
              whileHover={{ x: 5, color: "#fff" }}
              className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter hover:text-white transition-colors group"
            >
              Read full post
              <Share2 className="size-3 -rotate-90 group-hover:text-primary" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
