import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-lg md:text-xl font-bold text-foreground">XCC</div>
          <div className="flex gap-2 md:gap-6 text-sm md:text-base">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition">Home</Link>
            <Link href="/about-bero" className="text-muted-foreground hover:text-foreground transition">Story</Link>
            <a href="#whitepaper" className="text-muted-foreground hover:text-foreground transition">Whitepaper</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20 text-center">
        {/* Top Tag */}
        <div className="mb-8 md:mb-12">
          <div className="inline-block border border-accent/50 rounded-full px-3 md:px-4 py-2 text-xs md:text-sm text-accent">
            XCC - Bear Market Survivor Club
          </div>
        </div>

        {/* Main Headline */}
        <div className="mb-12 md:mb-16">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            <span className="text-3xl md:text-4xl">🐻</span>
            <br />
            Bear market.
            <br />
            <span className="text-accent">Get a bear.</span>
          </h1>
          <p className="text-sm md:text-lg text-muted-foreground mt-4 md:mt-6 font-semibold">
            Got liquidated? <span className="text-accent">Get a bear.</span>
          </p>
        </div>

        {/* Bero Introduction Section */}
        <div className="bg-card border border-border rounded-lg p-6 md:p-8 space-y-6 mb-12 md:mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">
            {/* Bero Image */}
            <div className="flex justify-center order-2 md:order-1">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663308301979/erxFEdwsr7TB4KaQapbYzU/bero_happy_with_bg_652cabcf.png"
                alt="Bero - The Bear"
                className="w-full max-w-xs h-auto"
              />
            </div>
            
            {/* Bero Story */}
            <div className="text-left space-y-4 order-1 md:order-2">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">The Missing Tooth</h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                October 10.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Liquidated.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                One tooth gone.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Still smiling.
              </p>
              <div className="pt-2">
                <Link href="/about-bero" className="text-accent hover:text-accent/80 font-semibold underline text-sm md:text-base inline-block">
                  Read the story →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-3 md:space-y-4 text-muted-foreground mb-8 md:mb-12">
          <p className="text-sm md:text-base">Still here?</p>
          <p className="text-sm md:text-base leading-relaxed font-semibold text-foreground">
            You're one of us.
          </p>
        </div>

        {/* Action Buttons - Optimized for Mobile */}
        <div className="flex flex-col gap-3 mb-8 md:mb-12">
          <a 
            href="https://t.me/XCCcommunity"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button className="w-full bg-accent hover:bg-accent/90 text-background font-semibold py-3 md:py-6 text-base md:text-lg">
              💬 Join Telegram
            </Button>
          </a>
          <a 
            href="https://x.com/getabearxcc"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button className="w-full bg-secondary hover:bg-secondary/90 text-foreground font-semibold py-3 md:py-6 text-base md:text-lg">
              𝕏 Follow on X
            </Button>
          </a>
          <button
            onClick={() => document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" })}
            className="w-full"
          >
            <Button variant="outline" className="w-full py-3 md:py-6 text-base md:text-lg font-semibold">
              📖 Read Whitepaper
            </Button>
          </button>
        </div>

        {/* Footer CTA */}
        <div className="text-center text-xs md:text-sm text-muted-foreground">
          <p className="leading-relaxed">
            Join the community. Read the whitepaper.
            <br />
            <span className="font-bold text-foreground">Follow the story.</span>
          </p>
        </div>
      </section>

      {/* Whitepaper Section */}
      <section id="whitepaper" className="min-h-screen bg-background py-12 md:py-20 px-4 border-t border-border">
        <div className="container mx-auto max-w-2xl space-y-8 md:space-y-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-accent mb-8 md:mb-12">Whitepaper</h2>
          
          <div className="space-y-8 md:space-y-12 text-muted-foreground text-sm md:text-base">
            {/* Section 1: What is XCC */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">1. What is XCC?</h3>
              <p className="leading-relaxed">XCC is a meme.</p>
              <p className="leading-relaxed">Not a solution. Not a protocol. Not a revolution. Just a bear.</p>
              <p className="leading-relaxed">XCC comes from a Chinese phrase: "熊炒炒" (Xiong Chao Chao)</p>
              <p className="leading-relaxed">A bear market expression for those who still trade, still hope, and still try when everything is red.</p>
              <p className="leading-relaxed font-semibold text-foreground">That spirit became XCC.</p>
              <p className="leading-relaxed">👉 <span className="text-accent">Bear market? Get a bear.</span></p>
            </div>

            {/* Section 2: Why XCC exists */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">2. Why XCC exists</h3>
              <p className="leading-relaxed">Every cycle has a narrative.</p>
              <p className="leading-relaxed">Bull markets create heroes. Bear markets create confusion.</p>
              <p className="leading-relaxed">People ask: "What should I buy?"</p>
              <p className="leading-relaxed">We answer: Get a bear.</p>
            </div>

            {/* Section 3: Philosophy */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">3. Philosophy</h3>
              <p className="leading-relaxed">No roadmap. No promises. No expectations.</p>
              <p className="leading-relaxed">We don't predict the market. We react to it.</p>
              <p className="leading-relaxed">When everything goes down, we hold something that doesn't care.</p>
              <p className="leading-relaxed">A bear doesn't fight the bear market. It lives in it.</p>
            </div>

            {/* Section 4: Culture */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">4. Culture</h3>
              <p className="leading-relaxed">XCC is not about utility. It's about:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>vibes</li>
                <li>timing</li>
                <li>shared emotion</li>
              </ul>
              <p className="leading-relaxed">If you get it, you get it. If you don't, that's fine.</p>
              <p className="leading-relaxed">This is not for everyone.</p>
              <p className="leading-relaxed font-semibold text-foreground">XCC is not for winners. It's for survivors.</p>
            </div>

            {/* Section 5: Token */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">5. Token</h3>
              <p className="leading-relaxed">Ticker: XCC</p>
              <p className="leading-relaxed">XCC is a meme.</p>
              <p className="leading-relaxed">No complicated mechanics.</p>
              <p className="leading-relaxed">No hidden rules.</p>
              
              <p className="leading-relaxed mt-4 font-semibold text-foreground">Total Supply: 10,000,000,000</p>
              <p className="leading-relaxed">A big number.</p>
              <p className="leading-relaxed">Because in a bear market,</p>
              <p className="leading-relaxed">people don't count value.</p>
              <p className="leading-relaxed">They count what's left.</p>
              
              <p className="leading-relaxed mt-4 font-semibold text-foreground">Distribution:</p>
              <p className="leading-relaxed">— 80% — Liquidity</p>
              <p className="leading-relaxed">— 10% — Community</p>
              <p className="leading-relaxed">— 5% — Team</p>
              <p className="leading-relaxed">— 5% — Reserve</p>
              
              <p className="leading-relaxed mt-4">❗️Liquidity will be locked.</p>
              <p className="leading-relaxed">❗️No taxes.</p>
              <p className="leading-relaxed font-semibold text-foreground">Built simple.</p>
              <p className="leading-relaxed font-semibold text-foreground">Built transparent.</p>
              <p className="leading-relaxed font-semibold text-foreground">Built to stay.</p>
            </div>

            {/* Section 6: Community */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">6. Community</h3>
              <p className="leading-relaxed">There is no "team". Only those who are early.</p>
              <p className="leading-relaxed">Only those who stay. Only those who understand:</p>
              <p className="leading-relaxed italic">In a bear market, you don't chase. You embrace.</p>
            </div>

            {/* Section 7: Memory */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">7. Memory</h3>
              <p className="leading-relaxed">XCC is not here to be useful. It's here to be remembered.</p>
              <p className="leading-relaxed">Every loss. Every mistake. Every "why did I buy that?"</p>
              <p className="leading-relaxed">👉 <span className="text-accent">You will think of the bear.</span></p>
            </div>

            {/* Section 8: Final words */}
            <div className="space-y-3 md:space-y-4">
              <h3 className="text-xl md:text-2xl font-bold text-foreground">8. Final words</h3>
              <p className="leading-relaxed">This is not financial advice.</p>
              <p className="leading-relaxed">This is not a guarantee.</p>
              <p className="leading-relaxed">This is not a safe place.</p>
              <p className="leading-relaxed font-semibold text-foreground">This is a bear. 🐻</p>
            </div>
          </div>

          <div className="border-t border-border pt-6 md:pt-8 mt-8 md:mt-12 text-center text-xs md:text-sm text-muted-foreground">
            <p>Built for the bear market. By the survivors.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-4 md:py-6 text-center text-xs md:text-sm text-muted-foreground">
        <p>© XCC • Built for the bear market</p>
      </footer>
    </div>
  );
}
