
import Image from "next/image"
import { Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"

const POSTS = [
  {
    title: "Survival Season 4: The Great Awakening",
    date: "May 24, 2024",
    preview: "New custom enchantments, land claiming overhaul, and a brand new world map awaits our survival pioneers...",
    image: PlaceHolderImages.find(img => img.id === "announcement-1")?.imageUrl || "https://picsum.photos/seed/s1/800/450"
  },
  {
    title: "Staff Applications are now OPEN",
    date: "May 20, 2024",
    preview: "Think you have what it takes to join the SPNETWORK team? We're looking for passionate helpers and moderators...",
    image: PlaceHolderImages.find(img => img.id === "announcement-2")?.imageUrl || "https://picsum.photos/seed/s2/800/450"
  },
  {
    title: "Big Summer Sale: Up to 40% OFF",
    date: "May 15, 2024",
    preview: "Celebrate the heat with our biggest sale yet! All ranks and crate keys are currently discounted on the webstore...",
    image: PlaceHolderImages.find(img => img.id === "announcement-3")?.imageUrl || "https://picsum.photos/seed/s3/800/450"
  }
]

export function Announcements() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-black uppercase font-headline mb-4 tracking-tight">Latest <span className="text-primary">News</span></h2>
            <p className="text-muted-foreground text-lg">Stay updated with the latest changes and events on SPNETWORK.</p>
          </div>
          <Link href="/news" className="group flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm">
            View all news
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {POSTS.map((post, i) => (
            <div key={i} className="group glass-card rounded-3xl overflow-hidden flex flex-col hover:-translate-y-2 transition-all duration-500">
              <div className="relative h-56 overflow-hidden">
                <Image 
                  src={post.image} 
                  alt={post.title} 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-700" 
                  data-ai-hint="gaming background"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70">
                  <Calendar className="size-3 text-primary" />
                  {post.date}
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 leading-relaxed">
                  {post.preview}
                </p>
                <div className="mt-auto pt-4 border-t border-white/5">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary group-hover:gap-3 flex items-center gap-2 transition-all">
                    Read More <ArrowRight className="size-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
