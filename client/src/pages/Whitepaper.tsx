import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function Whitepaper() {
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

      {/* Whitepaper Content */}
      <section className="min-h-screen bg-background py-12 md:py-20 px-4">
        <div className="container mx-auto max-w-3xl space-y-10 md:space-y-14">
          {/* Header */}
          <div className="space-y-4 md:space-y-6 text-center border-b border-border pb-8 md:pb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-accent">Whitepaper</h1>
            <p className="text-sm md:text-base text-muted-foreground">
              XCC - Bear Market Survivor Club
            </p>
            <p className="text-xs md:text-sm text-muted-foreground/70">
              Built for those who stay. Built for survivors.
            </p>
          </div>

          {/* Table of Contents */}
          <div className="bg-card border border-border rounded-lg p-6 md:p-8">
            <h2 className="text-lg md:text-xl font-bold text-foreground mb-4">Contents</h2>
            <ul className="space-y-2 text-sm md:text-base text-muted-foreground">
              <li><a href="#section-1" className="hover:text-accent transition">1. What is XCC?</a></li>
              <li><a href="#section-2" className="hover:text-accent transition">2. Why XCC exists</a></li>
              <li><a href="#section-3" className="hover:text-accent transition">3. Philosophy</a></li>
              <li><a href="#section-4" className="hover:text-accent transition">4. Culture</a></li>
              <li><a href="#section-5" className="hover:text-accent transition">5. Token</a></li>
              <li><a href="#section-6" className="hover:text-accent transition">6. Community</a></li>
              <li><a href="#section-7" className="hover:text-accent transition">7. Memory</a></li>
              <li><a href="#section-8" className="hover:text-accent transition">8. Final words</a></li>
            </ul>
          </div>

          {/* Content Sections */}
          <div className="space-y-12 md:space-y-16 text-muted-foreground">
            {/* Section 1 */}
            <div id="section-1" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                1. What is XCC?
              </h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base leading-relaxed">
                <p>XCC is a meme.</p>
                <p>Not a solution. Not a protocol. Not a revolution. Just a bear.</p>
                <p>XCC comes from a Chinese phrase: <span className="text-accent font-semibold">"熊炒炒" (Xiong Chao Chao)</span></p>
                <p>A bear market expression for those who still trade, still hope, and still try when everything is red.</p>
                <p className="font-semibold text-foreground">That spirit became XCC.</p>
                <p className="pt-2">👉 <span className="text-accent font-semibold">Bear market? Get a bear.</span></p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50"></div>

            {/* Section 2 */}
            <div id="section-2" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                2. Why XCC exists
              </h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base leading-relaxed">
                <p>Every cycle has a narrative.</p>
                <p>Bull markets create heroes. Bear markets create confusion.</p>
                <p>People ask: <span className="italic">"What should I buy?"</span></p>
                <p>We answer: <span className="text-accent font-semibold">Get a bear.</span></p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50"></div>

            {/* Section 3 */}
            <div id="section-3" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                3. Philosophy
              </h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base leading-relaxed">
                <p>No roadmap. No promises. No expectations.</p>
                <p>We don't predict the market. We react to it.</p>
                <p>When everything goes down, we hold something that doesn't care.</p>
                <p className="font-semibold text-foreground">A bear doesn't fight the bear market. It lives in it.</p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50"></div>

            {/* Section 4 */}
            <div id="section-4" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                4. Culture
              </h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base leading-relaxed">
                <p>XCC is not about utility. It's about:</p>
                <ul className="list-disc list-inside space-y-2 ml-2 text-muted-foreground">
                  <li>vibes</li>
                  <li>timing</li>
                  <li>shared emotion</li>
                </ul>
                <p className="pt-2">If you get it, you get it. If you don't, that's fine.</p>
                <p>This is not for everyone.</p>
                <p className="font-semibold text-foreground">XCC is not for winners. It's for survivors.</p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50"></div>

            {/* Section 5 */}
            <div id="section-5" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                5. Token
              </h2>
              <div className="space-y-5 md:space-y-6 text-sm md:text-base leading-relaxed">
                {/* Basic Info */}
                <div className="space-y-2">
                  <p><span className="font-semibold text-foreground">Ticker:</span> XCC</p>
                  <p>XCC is a meme.</p>
                  <p>No complicated mechanics.</p>
                  <p>No hidden rules.</p>
                </div>

                {/* Supply */}
                <div className="bg-card/50 border border-border rounded p-4 md:p-5 space-y-3">
                  <p className="font-bold text-foreground text-lg">Total Supply: 10,000,000,000</p>
                  <p>A big number.</p>
                  <p>Because in a bear market,</p>
                  <p>people don't count value.</p>
                  <p className="font-semibold text-foreground">They count what's left.</p>
                </div>

                {/* Distribution */}
                <div className="space-y-3">
                  <p className="font-bold text-foreground">Distribution:</p>
                  <div className="space-y-2 ml-4 text-sm md:text-base">
                    <p>— 70% — Liquidity</p>
                    <p>— 15% — Community</p>
                    <p>— 5% — Team</p>
                    <p>— 10% — Reserve</p>
                  </div>
                </div>

                {/* Commitments */}
                <div className="bg-accent/10 border border-accent/20 rounded p-4 md:p-5 space-y-3">
                  <p>❗️ <span className="font-semibold text-foreground">Liquidity locked for 1 year.</span></p>
                  <p>❗️ <span className="font-semibold text-foreground">No taxes.</span></p>
                </div>

                {/* Contract Address */}
                <div className="space-y-2">
                  <p className="font-bold text-foreground">Contract Address</p>
                  <p className="font-mono text-sm md:text-base break-all">D3sHo2x96Rm8mTXE7FyWWhTJABcjQe2Ad5A5voKv248Q</p>
                </div>

                {/* Final Statement */}
                <div className="space-y-2 pt-2">
                  <p className="font-bold text-foreground">Built simple.</p>
                  <p className="font-bold text-foreground">Built transparent.</p>
                  <p className="font-bold text-foreground">Built to stay.</p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50"></div>

            {/* Section 6 */}
            <div id="section-6" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                6. Community
              </h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base leading-relaxed">
                <p>There is no "team". Only those who are early.</p>
                <p>Only those who stay. Only those who understand:</p>
                <p className="italic font-semibold text-foreground">In a bear market, you don't chase. You embrace.</p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50"></div>

            {/* Section 7 */}
            <div id="section-7" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                7. Memory
              </h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base leading-relaxed">
                <p>XCC is not here to be useful. It's here to be remembered.</p>
                <p>Every loss. Every mistake. Every <span className="italic">"why did I buy that?"</span></p>
                <p className="pt-2">👉 <span className="text-accent font-semibold">You will think of the bear.</span></p>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50"></div>

            {/* Section 8 */}
            <div id="section-8" className="space-y-4 md:space-y-5 scroll-mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground border-l-4 border-accent pl-4">
                8. Final words
              </h2>
              <div className="space-y-3 md:space-y-4 text-sm md:text-base leading-relaxed">
                <p>This is not financial advice.</p>
                <p>This is not a guarantee.</p>
                <p>This is not a safe place.</p>
                <p className="font-bold text-foreground text-lg">This is a bear. 🐻</p>
              </div>
            </div>
          </div>

          {/* Footer Section */}
          <div className="border-t border-border pt-8 md:pt-12 space-y-6 md:space-y-8">
            <div className="text-center space-y-4">
              <p className="text-sm md:text-base text-muted-foreground">
                Built for the bear market. By the survivors.
              </p>
              <div className="flex flex-col gap-3">
                <Link href="/" className="w-full">
                  <button className="w-full px-4 py-3 md:py-4 bg-accent hover:bg-accent/90 text-background font-semibold rounded transition text-sm md:text-base">
                    ← Back to Home
                  </button>
                </Link>
              </div>
            </div>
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
