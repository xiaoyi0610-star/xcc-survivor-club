import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-white">XCC - Bear Market Survivor Club</div>
          <div className="flex gap-4">
            <Link href="/" className="text-slate-300 hover:text-white transition">Home</Link>
            <Link href="/about-bero" className="text-slate-300 hover:text-white transition">About Bero</Link>
            <a href="#whitepaper" className="text-slate-300 hover:text-white transition">Whitepaper</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mb-12">
          <h1 className="text-6xl md:text-7xl font-black text-white mb-4 leading-tight">
            <span className="text-white">Bear market.</span>
            <br />
            <span className="text-orange-500">Get a bear.</span>
          </h1>
          <p className="text-xl text-slate-400 mt-6">
            When the market crashes, when you're down, when you need to hold tight—
            <br />
            <span className="text-orange-400 font-semibold">Meet Bero. Your bear market companion.</span>
          </p>
        </div>

        {/* Bero Introduction */}
        <div className="grid md:grid-cols-2 gap-12 items-center my-20">
          <div className="flex justify-center">
            <img 
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663308301979/erxFEdwsr7TB4KaQapbYzU/6060D503-898E-4CC7-AA56-DF1C46F596BF_acc0cbd0.png"
              alt="Bero - The Bear"
              className="w-full max-w-sm drop-shadow-2xl"
            />
          </div>
          <div className="text-left">
            <h2 className="text-4xl font-bold text-white mb-6">Meet Bero</h2>
            <p className="text-lg text-slate-300 mb-4">
              Bero is more than just a bear. Bero is a symbol of resilience, of getting back up when you fall, of holding tight when everything feels lost.
            </p>
            <p className="text-lg text-slate-300 mb-6">
              Notice the missing tooth? That's Bero's story. A story of loss, pain, and the choice to smile anyway.
            </p>
            <Link href="/about-bero">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg">
                Read Bero's Story
              </Button>
            </Link>
          </div>
        </div>

        {/* Community Section */}
        <div className="my-20 py-12 border-t border-b border-slate-800">
          <h3 className="text-3xl font-bold text-white mb-8">Join the Community</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <a 
              href="https://t.me/XCCcommunity"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-6 text-lg">
                💬 Telegram Community
              </Button>
            </a>
            <a 
              href="https://x.com/getabearxcc"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white py-6 text-lg">
                🐦 Follow on X
              </Button>
            </a>
          </div>
        </div>

        {/* Whitepaper Section */}
        <div id="whitepaper" className="my-20">
          <h3 className="text-3xl font-bold text-white mb-8">The Whitepaper</h3>
          <Card className="bg-slate-900 border-slate-800 p-8 max-w-3xl mx-auto">
            <p className="text-slate-300 mb-6">
              Dive deep into the XCC philosophy. Understand the bear market, the community, and why Bero matters.
            </p>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg">
              📖 Read Full Whitepaper
            </Button>
          </Card>
        </div>

        {/* Footer CTA */}
        <div className="my-20 text-center">
          <p className="text-2xl text-slate-300 mb-8">
            <span className="text-orange-400 font-bold">Stay chill.</span>
            <br />
            <span className="text-orange-400 font-bold">Stay early.</span>
            <br />
            <span className="text-slate-400">Just vibes.</span>
          </p>
        </div>
      </section>
    </div>
  );
}
