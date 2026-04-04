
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
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card rounded-xl overflow-hidden border-none bg-transparent"
        >
          {/* Post Header */}
          <div className="flex items-start justify-between mb-8">
            <h2 className="text-xl md:text-2xl font-black text-primary uppercase tracking-tighter">
              {featuredPost.title}
            </h2>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-primary font-bold text-sm">{featuredPost.author}</div>
                <div className="text-white/40 text-[10px] uppercase font-bold">{featuredPost.date}</div>
              </div>
              <div className="size-10 rounded-lg overflow-hidden border border-white/10">
                <Image 
                  src={featuredPost.avatar} 
                  alt={featuredPost.author} 
                  width={40} 
                  height={40} 
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative aspect-video rounded-lg overflow-hidden mb-12 shadow-2xl"
          >
            <Image 
              src={featuredPost.image} 
              alt={featuredPost.title} 
              fill 
              className="object-cover" 
              data-ai-hint="minecraft update"
            />
          </motion.div>

          {/* Post Content */}
          <div className="space-y-6 text-white/70 text-sm leading-relaxed mb-12">
            <p className="flex items-center gap-2">
              <span className="opacity-50">📄</span> {featuredPost.excerpt[0]}
            </p>
            {featuredPost.excerpt.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          {/* Post Footer */}
          <div className="flex items-center justify-between py-4 border-t border-white/5">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter">
                <Eye className="size-4" />
                {featuredPost.stats.views}
              </div>
              <div className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter">
                <MessageSquare className="size-4" />
                {featuredPost.stats.comments}
              </div>
            </div>
            <button className="flex items-center gap-2 text-white/40 font-bold text-xs uppercase tracking-tighter hover:text-white transition-colors">
              Read full post
              <Share2 className="size-3 -rotate-90" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
