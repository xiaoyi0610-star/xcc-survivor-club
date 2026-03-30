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
            <Link href="/whitepaper" className="text-muted-foreground hover:text-foreground transition">Whitepaper</Link>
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
          <Link href="/whitepaper" className="w-full">
            <Button variant="outline" className="w-full py-3 md:py-6 text-base md:text-lg font-semibold">
              📖 Read Whitepaper
            </Button>
          </Link>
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

      {/* Tell Bero Section */}
      <section className="container mx-auto px-4 py-4 md:py-6 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
            if you have something to say,
            <br />
            <a
              href="mailto:getabearxcc@gmail.com"
              className="text-foreground hover:text-accent transition"
            >
              tell bero.
            </a>
            <br />
            <a
              href="mailto:getabearxcc@gmail.com"
              className="text-foreground hover:text-accent transition underline decoration-accent underline-offset-2 hover:decoration-2"
            >
              getabearxcc@gmail.com
            </a>
          </p>
        </div>

        {/* Contract Address Section */}
        <div className="py-4 md:py-6 px-4 space-y-2 text-sm md:text-base">
          <p className="text-muted-foreground">
            If you were looking for it—
            <br />
            <span className="text-foreground font-mono">CA: D3sHo2x96Rm8mTXE7FyWWhTJABcjQe2Ad5A5voKv248Q</span>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-4 md:py-6 text-center text-xs md:text-sm text-muted-foreground">
        <p>© XCC • Built for the bear market</p>
      </footer>
    </div>
  );
}
