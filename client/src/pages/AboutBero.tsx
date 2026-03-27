import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

export default function AboutBero() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-white">XCC - Bear Market Survivor Club</div>
          <div className="flex gap-4">
            <Link href="/" className="text-slate-300 hover:text-white transition">Home</Link>
            <Link href="/about-bero" className="text-slate-300 hover:text-white transition">About Bero</Link>
            <a href="/#whitepaper" className="text-slate-300 hover:text-white transition">Whitepaper</a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto">
          {/* Page Title */}
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4 text-center">
            <span className="text-orange-500">The Missing Tooth</span>
          </h1>
          <p className="text-center text-slate-400 text-lg mb-12">Bero's Story</p>

          {/* Story Grid */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Image */}
            <div className="flex justify-center">
              <img 
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663308301979/erxFEdwsr7TB4KaQapbYzU/CE70C4A5-4E82-4209-BCF8-D4DF5F5D1AAD_2221e86d.png"
                alt="Bero - Warm Expression"
                className="w-full max-w-sm drop-shadow-2xl"
              />
            </div>

            {/* Story Text */}
            <div className="space-y-6">
              <div className="bg-slate-900 border-l-4 border-orange-500 p-6 rounded">
                <p className="text-xl text-slate-200 leading-relaxed">
                  On October 10, Bero got liquidated.
                </p>
              </div>

              <p className="text-lg text-slate-300 leading-relaxed">
                Not a small loss. Everything was gone.
              </p>

              <p className="text-lg text-slate-300 leading-relaxed">
                It slammed its head on the desk—hard enough to lose a tooth.
              </p>

              <p className="text-lg text-slate-300 leading-relaxed">
                It stayed quiet for a while.
              </p>

              <div className="bg-slate-900 border-l-4 border-orange-500 p-6 rounded">
                <p className="text-xl text-slate-200 leading-relaxed font-semibold">
                  Then, it picked up what was left…the money. And smiled again.
                </p>
              </div>

              <p className="text-lg text-slate-300 leading-relaxed">
                Since then, it holds tighter than ever.
              </p>

              <div className="bg-slate-900 border-l-4 border-orange-500 p-6 rounded">
                <p className="text-2xl text-slate-200 leading-relaxed font-bold">
                  Just…one tooth less. 🐻
                </p>
              </div>
            </div>
          </div>

          {/* Meaning Section */}
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-12 my-20">
            <h2 className="text-3xl font-bold text-white mb-8">What Does This Mean?</h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-orange-400 mb-3">Loss is Real</h3>
                <p className="text-slate-300 leading-relaxed">
                  In crypto, losses hurt. They're not theoretical. The missing tooth is a permanent reminder that failure leaves marks. But marks don't define you.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-orange-400 mb-3">Recovery is a Choice</h3>
                <p className="text-slate-300 leading-relaxed">
                  Bero didn't disappear after the liquidation. Bero didn't quit. Bero picked up what was left and smiled again. That's the choice every survivor makes.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-orange-400 mb-3">Hold Tighter</h3>
                <p className="text-slate-300 leading-relaxed">
                  After the pain, Bero holds tighter than ever. Not out of desperation, but out of understanding. You learn to hold only after you've lost everything.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-orange-400 mb-3">The Smile</h3>
                <p className="text-slate-300 leading-relaxed">
                  The smile is not about forgetting. It's about acceptance. It's about knowing that you survived, and that survival is enough.
                </p>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Are You a Survivor?</h3>
              <p className="text-lg text-slate-300 mb-8">
                If you've been through the bear market, if you've felt the pain, if you're still here—you're one of us.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://t.me/XCCcommunity"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg">
                  💬 Join Telegram
                </Button>
              </a>
              <a 
                href="https://x.com/getabearxcc"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-slate-700 hover:bg-slate-600 text-white px-8 py-6 text-lg">
                  🐦 Follow on X
                </Button>
              </a>
              <Link href="/">
                <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg">
                  ← Back to Home
                </Button>
              </Link>
            </div>
          </div>

          {/* Footer Quote */}
          <div className="text-center mt-20 pt-12 border-t border-slate-800">
            <p className="text-xl text-slate-400 italic">
              "In a bear market, you don't chase. You embrace."
            </p>
            <p className="text-lg text-orange-400 font-semibold mt-4">
              — Bero
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
