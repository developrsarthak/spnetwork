import Link from "next/link"

export function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-secondary/50 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="size-8 rounded-lg bg-primary flex items-center justify-center font-black text-white text-xs">
                SP
              </div>
              <span className="text-xl font-black uppercase tracking-tighter">SPNETWORK</span>
            </div>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              Experience the ultimate Minecraft network. High-quality game modes, fair play, and a passionate community. Join thousands of players today.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-widest text-primary">Information</h4>
            <ul className="space-y-3">
              <li><Link href="/rules" className="text-muted-foreground hover:text-primary transition-colors">Server Rules</Link></li>
              <li><Link href="/staff" className="text-muted-foreground hover:text-primary transition-colors">Our Staff</Link></li>
              <li><Link href="/vote" className="text-muted-foreground hover:text-primary transition-colors">Vote for Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 uppercase text-sm tracking-widest text-primary">Support</h4>
            <ul className="space-y-3">
              <li><Link href="/store" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Web Store</Link></li>
              <li><a href="https://discord.gg/29k8YpmRuY" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Discord Support</a></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} SPNETWORK. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground max-w-md italic">
            Not affiliated with Mojang AB or Microsoft.
          </p>
        </div>
      </div>
    </footer>
  )
}
