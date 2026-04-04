
'use client';

import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ShieldAlert, Users, MessageSquare, Gamepad } from "lucide-react"
import { motion } from "framer-motion"

const RULE_CATEGORIES = [
  {
    title: "General Conduct",
    icon: <Users className="size-5" />,
    rules: [
      "Respect all players and staff members at all times.",
      "Do not impersonate staff or other players.",
      "Hate speech, racism, and harassment are strictly prohibited.",
      "Advertising other servers or Discord links is not allowed."
    ]
  },
  {
    title: "Chat Rules",
    icon: <MessageSquare className="size-5" />,
    rules: [
      "Do not spam the chat or use excessive caps.",
      "Keep chat civil and helpful to new players.",
      "No begging for items, money, or ranks.",
      "Refrain from discussing controversial or sensitive topics."
    ]
  },
  {
    title: "Gameplay Integrity",
    icon: <Gamepad className="size-5" />,
    rules: [
      "Any form of cheating, hacking, or exploiting is a permanent ban.",
      "Macros and auto-clickers are prohibited unless explicitly allowed.",
      "Griefing is only allowed in designated survival wild zones.",
      "Alt accounts to bypass bans or farm rewards are prohibited."
    ]
  },
  {
    title: "Security & Accounts",
    icon: <ShieldAlert className="size-5" />,
    rules: [
      "You are responsible for your own account security.",
      "Chargebacks on the store will result in a permanent network ban.",
      "Trading in-game items for real money is strictly forbidden.",
      "Report any bugs or vulnerabilities immediately to staff."
    ]
  }
]

export default function RulesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow py-24">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-black uppercase font-headline mb-4 tracking-tighter">
              Server <span className="text-primary">Rules</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              By playing on SPNETWORK, you agree to abide by the following rules. Failure to comply will result in disciplinary actions.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-[2.5rem] p-6 md:p-12 border border-white/5 bg-white/5 shadow-2xl"
          >
            <Accordion type="single" collapsible className="w-full space-y-4">
              {RULE_CATEGORIES.map((category, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * idx }}
                >
                  <AccordionItem value={`item-${idx}`} className="border-white/5 py-2 px-6 rounded-2xl hover:bg-white/5 transition-colors">
                    <AccordionTrigger className="hover:no-underline py-4">
                      <div className="flex items-center gap-6 text-left">
                        <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-black transition-colors">
                          {category.icon}
                        </div>
                        <span className="text-xl font-black uppercase tracking-tight">{category.title}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4 pb-6">
                      <ul className="space-y-4 pl-4 md:pl-16">
                        {category.rules.map((rule, rIdx) => (
                          <motion.li 
                            key={rIdx} 
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * rIdx }}
                            className="flex gap-4 text-white/60 leading-relaxed font-medium"
                          >
                            <span className="text-primary font-black">#0{rIdx + 1}</span>
                            {rule}
                          </motion.li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 p-10 rounded-[2.5rem] bg-primary/5 border border-primary/20 text-center backdrop-blur-sm"
          >
            <p className="font-black text-primary mb-3 italic uppercase tracking-widest text-sm">Note to players</p>
            <p className="text-white/50 font-medium">Staff discretion applies to all situations. Rules are subject to change without notice to maintain a fair environment.</p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
