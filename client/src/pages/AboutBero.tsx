import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function AboutBero() {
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

      {/* Main Content */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto">
          {/* Page Title */}
          <h1 className="text-3xl md:text-5xl font-bold text-center mb-2 md:mb-4">
            <span className="text-accent">The Missing Tooth</span>
          </h1>
          <p className="text-center text-muted-foreground text-sm md:text-base mb-8 md:mb-12">Bero's Story</p>

          {/* Story Grid */}
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center mb-12 md:mb-20">
            {/* Image */}
            <div className="flex justify-center order-2 md:order-1">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663308301979/erxFEdwsr7TB4KaQapbYzU/bero_warm_with_bg_3d1caf85.png"
                alt="Bero - Warm Expression"
                className="w-full max-w-sm h-auto"
              />
            </div>

            {/* Story Text - Pure Narrative Flow */}
            <div className="space-y-4 md:space-y-6 order-1 md:order-2">
              <p className="text-base md:text-lg text-foreground leading-relaxed">
                On October 10, Bero got liquidated.
              </p>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Not a small loss. Everything was gone.
              </p>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                It slammed its head on the desk—hard enough to lose a tooth.
              </p>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                It stayed quiet for a while.
              </p>

              <p className="text-base md:text-lg text-foreground leading-relaxed font-semibold">
                Then, it picked up what was left…the money. And smiled again.
              </p>

              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Since then, it holds tighter than ever.
              </p>

              <p className="text-lg md:text-2xl text-foreground leading-relaxed font-bold">
                Just…one tooth less. 🐻
              </p>
            </div>
          </div>

          {/* Meaning Section */}
          <div className="bg-card border border-border rounded-lg p-6 md:p-8 my-12 md:my-20">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 md:mb-8">What Does This Mean?</h2>
            
            <div className="space-y-8 md:space-y-12">
              <div className="space-y-3">
                <h3 className="text-lg md:text-xl font-bold text-accent">Loss is real.</h3>
                <div className="text-sm md:text-base text-muted-foreground leading-relaxed space-y-2">
                  <p>It hurts.</p>
                  <p>It stays.</p>
                  <p className="text-foreground font-semibold">But it doesn't end you.</p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg md:text-xl font-bold text-accent">You don't quit.</h3>
                <div className="text-sm md:text-base text-muted-foreground leading-relaxed space-y-2">
                  <p>You pick up what's left.</p>
                  <p className="text-foreground font-semibold">And you keep going.</p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg md:text-xl font-bold text-accent">After that…</h3>
                <div className="text-sm md:text-base text-muted-foreground leading-relaxed space-y-2">
                  <p>You hold tighter.</p>
                  <p>Not out of fear—</p>
                  <p className="text-foreground font-semibold">but because you understand.</p>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg md:text-xl font-bold text-accent">And you smile.</h3>
                <div className="text-sm md:text-base text-muted-foreground leading-relaxed space-y-2">
                  <p>Not because it didn't hurt.</p>
                  <p className="text-foreground font-semibold">But because you survived.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-6 md:space-y-8">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3 md:mb-4">Are you a survivor?</h3>
              <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8 leading-relaxed">
                If you're still here—<br />
                <span className="text-foreground font-semibold">you're one of us.</span>
              </p>
            </div>

            <div className="flex flex-col gap-3">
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
                  🐦 Follow on X
                </Button>
              </a>
              <Link href="/" className="w-full">
                <Button variant="outline" className="w-full py-3 md:py-6 text-base md:text-lg font-semibold">
                  ← Back to Home
                </Button>
              </Link>
            </div>
          </div>

          {/* Footer Quote */}
          <div className="text-center mt-12 md:mt-20 pt-8 md:pt-12 border-t border-border">
            <p className="text-base md:text-lg text-muted-foreground italic">
              "In a bear market, you don't chase. You embrace."
            </p>
            <p className="text-base md:text-lg text-accent font-semibold mt-3 md:mt-4">
              — Bero
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-4 md:py-6 text-center text-xs md:text-sm text-muted-foreground mt-12 md:mt-20">
        <p>© XCC • Built for the bear market</p>
      </footer>
    </div>
  );
}
