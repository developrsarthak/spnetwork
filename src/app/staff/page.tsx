import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import Image from "next/image"
import { ShieldCheck, Star, Heart, Sword, Crown } from "lucide-react"

const STAFF_GROUPS = [
  {
    role: "Founders",
    icon: <Crown className="size-5 text-accent" />,
    members: [
      { name: "RishavTheOG", avatar: "https://picsum.photos/seed/founder1/200/200" }
    ]
  },
  {
    role: "Management",
    icon: <ShieldCheck className="size-5 text-primary" />,
    members: [
      { name: "ApexCore", uuid: "f78acefd-613d-4c3d-888e-6c9213192461", avatar: "https://picsum.photos/seed/s1/200/200" },
      { name: "NovaAdmin", uuid: "f78acefd-613d-4c3d-888e-6c9213192462", avatar: "https://picsum.photos/seed/s2/200/200" }
    ]
  },
  {
    role: "Administrators",
    icon: <Star className="size-5 text-accent" />,
    members: [
      { name: "Zephyr", avatar: "https://picsum.photos/seed/s3/200/200" },
      { name: "EchoDev", avatar: "https://picsum.photos/seed/s4/200/200" },
      { name: "Titan", avatar: "https://picsum.photos/seed/s5/200/200" }
    ]
  },
  {
    role: "Moderators",
    icon: <Sword className="size-5 text-primary" />,
    members: [
      { name: "PixelMod", avatar: "https://picsum.photos/seed/s6/200/200" },
      { name: "Ghostly", avatar: "https://picsum.photos/seed/s7/200/200" },
      { name: "Shadow", avatar: "https://picsum.photos/seed/s8/200/200" },
      { name: "Frosty", avatar: "https://picsum.photos/seed/s9/200/200" }
    ]
  },
  {
    role: "Helpers",
    icon: <Heart className="size-5 text-accent" />,
    members: [
      { name: "KindSoul", avatar: "https://picsum.photos/seed/s10/200/200" },
      { name: "BuilderBoi", avatar: "https://picsum.photos/seed/s11/200/200" }
    ]
  }
]

export default function StaffPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-20">
            <h1 className="text-4xl md:text-6xl font-black uppercase font-headline mb-4 tracking-tighter">
              Meet the <span className="text-primary">Team</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The dedicated individuals working behind the scenes to keep SPNETWORK safe and fun.
            </p>
          </div>

          <div className="space-y-24">
            {STAFF_GROUPS.map((group, idx) => (
              <div key={idx} className="relative">
                <div className="flex items-center gap-4 mb-10">
                  <div className="h-px flex-1 bg-white/5" />
                  <div className="flex items-center gap-3 px-6 py-2 rounded-full border border-primary/20 bg-secondary/50 backdrop-blur">
                    {group.icon}
                    <h2 className="text-lg font-bold uppercase tracking-widest">{group.role}</h2>
                  </div>
                  <div className="h-px flex-1 bg-white/5" />
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-center">
                  {group.members.map((member, mIdx) => (
                    <div key={mIdx} className="group flex flex-col items-center">
                      <div className="relative size-32 md:size-40 mb-4 p-1 rounded-2xl border-2 border-transparent group-hover:border-primary transition-all duration-300">
                        <div className="relative h-full w-full rounded-xl overflow-hidden shadow-2xl">
                          <Image 
                            src={member.avatar} 
                            alt={member.name} 
                            fill 
                            className="object-cover group-hover:scale-110 transition-transform duration-500" 
                            data-ai-hint="user avatar"
                          />
                        </div>
                      </div>
                      <span className="text-lg font-bold tracking-tight">{member.name}</span>
                      <span className="text-xs uppercase font-bold tracking-widest text-muted-foreground">{group.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
