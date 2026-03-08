import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function About() {
  return (
    <div className="overflow-x-hidden">
      <SEO 
        title="About Alex Rivers | The Scale Lab Founder"
        description="From burnt-out agency owner to high-performance coach. Read the story of how I built a 7-figure agency and then fired myself to find freedom."
        keywords="alex rivers story, agency founder, business coach bio"
      />
      {/* Page Headline */}
      <section className="pt-24 pb-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            I'm not just a coach. I'm a <span className="text-emerald-600 italic">recovering</span> workaholic founder.
          </motion.h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed">
            I spent a decade in the trenches building agencies. Now, I'm here to make sure you don't make the same mistakes I did.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800" 
                alt="Alex Rivers working" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-emerald-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="text-4xl font-black italic">10+</p>
              <p className="text-sm font-bold uppercase tracking-widest opacity-80">Years in the game</p>
            </div>
          </div>
          <div className="space-y-8 text-lg text-zinc-600 leading-relaxed">
            <p>
              In 2018, my agency was "successful" by every external metric. We were doing $150k a month, we had a fancy office in downtown, and I was being invited to speak at conferences.
            </p>
            <p>
              But behind the scenes, I was falling apart. I was working 80 hours a week, my health was declining, and I hadn't seen my friends in months. I was the "hero" of my business, which meant if I didn't save the day, everything crashed.
            </p>
            <p>
              The breaking point came when I missed my sister's wedding because a client had a "website emergency" that only I knew how to fix. I realized I hadn't built a business—I'd built a cage.
            </p>
            <p>
              I spent the next two years obsessively studying systems, operations, and psychology. I fired myself from every role in my agency until it ran better without me than with me. That's when I realized my true calling wasn't running an agency—it was helping other founders reclaim their lives.
            </p>
          </div>
        </div>
      </section>

      {/* Credibility Section */}
      <section className="py-24 px-6 bg-white border-y border-black/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">The Proof is in the Profit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Client Revenue Generated", value: "$45M+" },
              { label: "Agencies Scaled", value: "120+" },
              { label: "Average Profit Increase", value: "34%" },
              { label: "Founder Hours Saved", value: "2,500+" }
            ].map((stat, i) => (
              <div key={i} className="p-8 bg-zinc-50 rounded-2xl text-center border border-black/5 hover:border-emerald-200 transition-colors">
                <p className="text-4xl font-black text-emerald-600 mb-2">{stat.value}</p>
                <p className="text-sm font-bold uppercase tracking-widest text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-20 flex flex-wrap justify-center gap-12 items-center opacity-40 grayscale">
             <span className="font-bold text-xl">Certified High Performance Coach</span>
             <span className="font-bold text-xl">Profit First Professional</span>
             <span className="font-bold text-xl">Agency Management Institute</span>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-32 px-6 bg-[#111] text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 italic">My Philosophy</h2>
          <div className="space-y-8 text-xl text-zinc-400 leading-relaxed">
            <p>
              I believe that a business should be an asset that serves your life, not a liability that consumes it. Most coaches focus on "more"—more leads, more sales, more revenue. I focus on "better."
            </p>
            <p>
              Better systems. Better margins. Better talent. When you focus on excellence in operations, growth becomes an inevitable byproduct, not a stressful pursuit.
            </p>
          </div>
        </div>
      </section>

      {/* Personal Details */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-16 text-center">When I'm not in the Lab...</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Coffee Snob", desc: "I take my morning pour-over very seriously. Current favorite: Ethiopian Yirgacheffe." },
              { title: "Trail Runner", desc: "The best business ideas usually come to me around mile 8 of a mountain trail." },
              { title: "Sci-Fi Nerd", desc: "If it involves space travel or time paradoxes, I've probably read it twice." },
              { title: "Family First", desc: "My wife and two daughters are my 'Why.' Everything I do is for them." }
            ].map((item, i) => (
              <div key={i} className="space-y-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="font-bold text-xl">{item.title}</h4>
                <p className="text-zinc-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Soft CTA */}
      <section className="py-32 px-6 bg-zinc-50 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Think we might be a good fit?</h2>
          <p className="text-lg text-zinc-600 mb-10">
            I don't do high-pressure sales calls. I do strategy sessions. If I can help you, I'll tell you how. If I can't, I'll point you to someone who can.
          </p>
          <Link to="/work-with-me" className="inline-flex items-center gap-2 text-emerald-600 font-bold text-xl hover:gap-4 transition-all">
            Explore working together <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
