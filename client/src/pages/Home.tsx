import { Button } from "@/components/ui/button";
import { ExternalLink, Download } from "lucide-react";

export default function Home() {
  const bearImages = [
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663308301979/erxFEdwsr7TB4KaQapbYzU/xcc_bear_success_final-aMFqv5H5DCJnYqXUnYHf3i.webp",
      alt: "Bear Success",
      title: "Success Bear",
      description: "When the gains come through"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663308301979/erxFEdwsr7TB4KaQapbYzU/xcc_bear_breakdown_final-Yyyv5EGbPkryfp9WabAu6E.webp",
      alt: "Bear Breakdown",
      title: "Breakdown Bear",
      description: "When the losses hit hard"
    },
    {
      src: "https://d2xsxph8kpxj0f.cloudfront.net/310519663308301979/erxFEdwsr7TB4KaQapbYzU/xcc_bear_sleepless_final-2xCEMVQKTARfaxAM7WmXcp.webp",
      alt: "Bear Sleepless",
      title: "Sleepless Bear",
      description: "When the grind never stops"
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-8">
          {/* Top Tag */}
          <div className="text-center">
            <div className="inline-block border border-accent/50 rounded-full px-4 py-2 text-sm text-accent mb-8">
              XCC • Meme project for the bear market
            </div>
          </div>

          {/* Main Headline */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              <span className="text-4xl">🐻</span>
              <br />
              Bear market.
              <br />
              <span className="text-accent">Get a bear.</span>
            </h1>
          </div>

          {/* Description */}
          <div className="text-center space-y-4 text-muted-foreground">
            <p>A meme project built for this cycle.</p>
            <p>
              No fake roadmap. No forced narrative.
              <br />
              Just a simple meme, a clear identity, and a
              <br />
              community built for the bear market.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Button
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background"
              asChild
            >
              <a href="https://t.me/XCCcommunity" target="_blank" rel="noopener noreferrer">
                Telegram
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
            >
              <a href="https://x.com/getabearxcc" target="_blank" rel="noopener noreferrer">
                X / Twitter
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.getElementById("whitepaper")?.scrollIntoView({ behavior: "smooth" })}
            >
              Whitepaper
            </Button>
          </div>

          {/* Info Cards */}
          <div className="space-y-4 pt-8">
            {/* What is XCC */}
            <div className="border border-border rounded-lg p-6 space-y-3 bg-card/50">
              <h2 className="text-xl font-bold text-accent text-center">What is XCC?</h2>
              <p className="text-center text-muted-foreground leading-relaxed">
                XCC is a meme project born from the bear market.
              </p>
              <p className="text-center text-muted-foreground leading-relaxed">
                It is built around one simple idea:
                <br />
                when the market gets cold, people <span className="font-bold text-foreground">still need something clear, memorable, and easy to rally around.</span>
              </p>
            </div>

            {/* Why XCC */}
            <div className="border border-border rounded-lg p-6 space-y-3 bg-card/50">
              <h2 className="text-xl font-bold text-accent text-center">Why XCC?</h2>
              <p className="text-center text-muted-foreground leading-relaxed">
                Because not every project needs complicated words.
              </p>
              <p className="text-center text-muted-foreground leading-relaxed">
                XCC is simple:
                <br />
                <span className="font-bold text-foreground">a strong meme,</span>
                <br />
                <span className="font-bold text-foreground">a clear symbol,</span>
                <br />
                and a <span className="font-bold text-foreground">community that understands this market.</span>
              </p>
            </div>
          </div>

          {/* Footer CTA */}
          <div className="text-center text-sm text-muted-foreground pt-4">
            <p>
              Join the community. Read the whitepaper.
              <br />
              <span className="font-bold text-foreground">Follow the story.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
        <p>© XCC • Built for the bear market</p>
      </footer>

      {/* Bear Gallery Section */}
      <section className="min-h-screen bg-card/30 py-20 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <h2 className="text-4xl font-bold text-center text-accent mb-12">Meet the Bear</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bearImages.map((bear, idx) => (
              <div key={idx} className="flex flex-col items-center space-y-4">
                <div className="w-full aspect-square rounded-lg overflow-hidden border border-border bg-background/50">
                  <img 
                    src={bear.src} 
                    alt={bear.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="text-lg font-bold text-foreground">{bear.title}</h3>
                  <p className="text-sm text-muted-foreground">{bear.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <p className="text-muted-foreground mb-4">
              One bear, many moods. All holding on to the money.
            </p>
            <p className="text-sm text-accent font-semibold">
              More expressions coming soon...
            </p>
          </div>
        </div>
      </section>

      {/* Whitepaper Section */}
      <section id="whitepaper" className="min-h-screen bg-background py-20 px-4">
        <div className="max-w-2xl mx-auto space-y-12">
          <h2 className="text-4xl font-bold text-center text-accent mb-12">Whitepaper</h2>
          
          <div className="space-y-12 text-muted-foreground">
            {/* Section 1: What is XCC */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">1. What is XCC?</h3>
              <p className="leading-relaxed">XCC is a meme.</p>
              <p className="leading-relaxed">Not a solution. Not a protocol. Not a revolution. Just a bear.</p>
              <p className="leading-relaxed">XCC comes from a Chinese phrase: "熊炒炒" (Xiong Chao Chao)</p>
              <p className="leading-relaxed">A bear market expression for those who still trade, still hope, and still try when everything is red.</p>
              <p className="leading-relaxed font-semibold text-foreground">That spirit became XCC.</p>
              <p className="leading-relaxed">👉 <span className="text-accent">Bear market? Get a bear.</span></p>
            </div>

            {/* Section 2: Why XCC exists */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">2. Why XCC exists</h3>
              <p className="leading-relaxed">Every cycle has a narrative.</p>
              <p className="leading-relaxed">Bull markets create heroes. Bear markets create confusion.</p>
              <p className="leading-relaxed">People ask: "What should I buy?"</p>
              <p className="leading-relaxed">We answer: Get a bear.</p>
            </div>

            {/* Section 3: Philosophy */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">3. Philosophy</h3>
              <p className="leading-relaxed">No roadmap. No promises. No expectations.</p>
              <p className="leading-relaxed">We don't predict the market. We react to it.</p>
              <p className="leading-relaxed">When everything goes down, we hold something that doesn't care.</p>
              <p className="leading-relaxed">A bear doesn't fight the bear market. It lives in it.</p>
            </div>

            {/* Section 4: Culture */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">4. Culture</h3>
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
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">5. Token</h3>
              <p className="leading-relaxed">Ticker: XCC</p>
              <p className="leading-relaxed">No complicated tokenomics. No hidden mechanics.</p>
              <p className="leading-relaxed">Just a meme that moves when people believe in it.</p>
              <p className="leading-relaxed">Not because it should. But because it exists.</p>
            </div>

            {/* Section 6: Community */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">6. Community</h3>
              <p className="leading-relaxed">There is no "team". Only those who are early.</p>
              <p className="leading-relaxed">Only those who stay. Only those who understand:</p>
              <p className="leading-relaxed italic">In a bear market, you don't chase. You embrace.</p>
            </div>

            {/* Section 7: Memory */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">7. Memory</h3>
              <p className="leading-relaxed">XCC is not here to be useful. It's here to be remembered.</p>
              <p className="leading-relaxed">Every loss. Every mistake. Every "why did I buy that?"</p>
              <p className="leading-relaxed">👉 <span className="text-accent">You will think of the bear.</span></p>
            </div>

            {/* Section 8: Final words */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-foreground">8. Final words</h3>
              <p className="leading-relaxed">This is not financial advice.</p>
              <p className="leading-relaxed">This is not a guarantee.</p>
              <p className="leading-relaxed">This is not a safe place.</p>
              <p className="leading-relaxed font-semibold text-foreground">This is a bear. 🐻</p>
            </div>
          </div>

          <div className="border-t border-border pt-8 mt-12 text-center text-sm text-muted-foreground">
            <p>Built for the bear market. By the survivors.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
