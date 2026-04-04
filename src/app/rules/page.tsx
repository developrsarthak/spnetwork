
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ShieldAlert, Users, MessageSquare, Gamepad } from "lucide-react"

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
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-black uppercase font-headline mb-4 tracking-tighter">
              Server <span className="text-primary">Rules</span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              By playing on SPNETWORK, you agree to abide by the following rules. Failure to comply will result in disciplinary actions.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 md:p-10">
            <Accordion type="single" collapsible className="w-full">
              {RULE_CATEGORIES.map((category, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border-white/5 py-4">
                  <AccordionTrigger className="hover:no-underline py-2">
                    <div className="flex items-center gap-4 text-left">
                      <div className="size-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        {category.icon}
                      </div>
                      <span className="text-xl font-bold uppercase tracking-tight">{category.title}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pt-4 pb-2">
                    <ul className="space-y-4 pl-14">
                      {category.rules.map((rule, rIdx) => (
                        <li key={rIdx} className="flex gap-3 text-muted-foreground leading-relaxed">
                          <span className="text-primary font-bold">#0{rIdx + 1}</span>
                          {rule}
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          
          <div className="mt-12 p-8 rounded-3xl bg-primary/10 border border-primary/20 text-center">
            <p className="font-bold text-primary mb-2 italic">Note to players:</p>
            <p className="text-sm text-muted-foreground">Staff discretion applies to all situations. Rules are subject to change without notice.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
