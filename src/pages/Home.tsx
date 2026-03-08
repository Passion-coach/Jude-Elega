import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, Star, Plus, Minus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "How much time do I need to commit each week?",
      a: "The goal of this program is to give you time back, not take more of it. We typically require 2-3 hours per week for our sessions and implementation. Most clients start seeing 5-10 hours of 'founder time' freed up within the first 30 days."
    },
    {
      q: "My agency is unique. Will your systems work for me?",
      a: "While your creative output is unique, the mechanics of scaling an agency are universal. Whether you do SEO, Design, or Full-Service Marketing, the bottlenecks are always in Lead Gen, Fulfillment, or Talent. Our frameworks are adaptable to your specific niche."
    },
    {
      q: "I've tried other coaches before. How is this different?",
      a: "Most coaches focus on 'hustle' and 'more sales.' We focus on Operations and Profit. If you add more sales to a broken system, you just break faster. We fix the engine before we step on the gas."
    },
    {
      q: "What is the typical ROI for your clients?",
      a: "Our goal is a 10x return on your investment within 12 months. On average, our clients increase their net profit margins by 15-20% while reducing their personal working hours by 40%."
    },
    {
      q: "Do you offer a guarantee?",
      a: "We guarantee that you will have a fully documented, scalable operating system by the end of our 90 days together. If you follow the plan and don't see a measurable shift in your freedom and profit, we work with you for free until you do."
    }
  ];

  return (
    <div className="overflow-x-hidden">
      <SEO 
        title="Scale Your Agency to $100k/mo | Alex Rivers Coaching"
        description="Stop being the bottleneck. I help agency owners build systems and teams to scale from $20k to $100k/month without burnout. Apply for a strategy call."
        keywords="agency coaching, business systems, scale agency, alex rivers, agency accelerator"
      />
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6 border border-emerald-100">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              NOW ACCEPTING 3 NEW CLIENTS FOR Q2
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
              Stop Being the <span className="text-emerald-600 italic">Bottleneck</span> in Your Own Agency.
            </h1>
            <p className="text-xl text-zinc-600 mb-10 max-w-xl leading-relaxed">
              I help agency owners scale from $20k to $100k/month by installing the systems, team, and operations that allow the business to run without them.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/work-with-me" className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-2 group">
                Apply for The Agency Accelerator <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <p className="mt-6 text-sm text-zinc-400 flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-500" /> No more 60-hour weeks. Just pure, scalable growth.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Visual Note: High-quality, professional headshot of Alex in a modern office, looking confident and approachable. */}
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                alt="Alex Rivers - Agency Growth Coach" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl">
                <div className="flex gap-1 text-yellow-500 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-sm font-medium italic text-zinc-800">
                  "Alex helped us double our revenue in 6 months while I actually took my first 2-week vacation in 4 years."
                </p>
                <p className="text-xs font-bold mt-2 text-emerald-600 uppercase tracking-wider">— Sarah J., Creative Director</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-50 -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-zinc-50 border-y border-black/5 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-zinc-400 mb-8">Trusted by founders at</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale">
            {/* Credibility Markers */}
            <span className="text-xl font-black italic tracking-tighter">FORBES</span>
            <span className="text-xl font-black italic tracking-tighter">INC. 5000</span>
            <span className="text-xl font-black italic tracking-tighter">FAST COMPANY</span>
            <span className="text-xl font-black italic tracking-tighter">ENTREPRENEUR</span>
            <span className="text-xl font-black italic tracking-tighter">BUSINESS INSIDER</span>
          </div>
        </div>
      </section>

      {/* Problem Section (PAS) */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 tracking-tight">You started an agency for <span className="text-emerald-600">freedom</span>. So why does it feel like a prison?</h2>
          
          <div className="space-y-8 text-left text-lg text-zinc-600 leading-relaxed">
            <p>
              You're doing the sales. You're managing the clients. You're even jumping into the creative work because "it's just faster if I do it myself." Your inbox is a war zone, and your Slack notifications are the soundtrack to your sleepless nights.
            </p>
            <p>
              Every time you land a new client, instead of celebrating, you feel a pit in your stomach. You know that more revenue just means more work, more stress, and more fires to put out. You've hit a ceiling, and no amount of "hustle" is going to break it.
            </p>
            <p>
              The truth? You don't have a business. You have a high-paying, high-stress job where you're the boss, the employee, and the janitor. If you stopped working tomorrow, the revenue would stop too. That's not a legacy—it's a trap.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-32 px-6 bg-[#111] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight leading-tight">
              The "Founder Trap" ends here. Welcome to <span className="text-emerald-500 italic">The Scale Lab.</span>
            </h2>
            <p className="text-xl text-zinc-400 mb-12 leading-relaxed">
              I don't teach you how to work harder. I teach you how to build an engine that works for you. My methodology focuses on the three pillars of a scalable agency:
            </p>
            
            <div className="space-y-6">
              {[
                { title: "Predictable Acquisition", desc: "Systems that bring in high-ticket clients without you cold-calling." },
                { title: "Autonomous Fulfillment", desc: "A team and process that delivers world-class results without your input." },
                { title: "Profit-First Operations", desc: "Financial systems that ensure you actually keep the money you make." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-full bg-emerald-600/20 flex items-center justify-center text-emerald-500 shrink-0 font-bold">0{i+1}</div>
                  <div>
                    <h4 className="font-bold text-xl mb-1">{item.title}</h4>
                    <p className="text-zinc-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-emerald-600/20 rounded-full absolute -inset-20 blur-3xl"></div>
             <div className="relative z-10 bg-zinc-900 border border-white/10 p-8 rounded-3xl shadow-2xl">
                <div className="mb-8 pb-8 border-b border-white/10">
                  <p className="text-emerald-500 font-bold mb-2 uppercase tracking-widest text-xs">The Result</p>
                  <h3 className="text-3xl font-bold italic">"From 60 hours to 15 hours a week."</h3>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-end">
                    <span className="text-zinc-400 text-sm">Monthly Revenue</span>
                    <span className="text-2xl font-bold">$120,000</span>
                  </div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '85%' }}
                      className="bg-emerald-500 h-full"
                    ></motion.div>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-zinc-400 text-sm">Founder Involvement</span>
                    <span className="text-2xl font-bold text-emerald-500">Minimal</span>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-bold mb-4">Your Path to Freedom in 3 Steps</h2>
            <p className="text-zinc-500">A simple, proven process to reclaim your time.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "01", title: "The Systems Audit", desc: "We map out your current chaos and identify exactly where the bottlenecks are hiding." },
              { step: "02", title: "The Implementation", desc: "We install my 'Plug & Play' agency operating system and train your team to run it." },
              { step: "03", title: "The Scale Phase", desc: "With the foundation solid, we turn up the acquisition dial and watch your profit soar." }
            ].map((item, i) => (
              <div key={i} className="relative group">
                <div className="text-8xl font-black text-zinc-50 absolute -top-10 -left-4 group-hover:text-emerald-50 transition-colors -z-10">{item.step}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Marcus Thorne", role: "CEO, Thorne Media", text: "Before Alex, I was the only one who could talk to clients. Now, my account managers handle everything, and our retention has actually gone UP." },
              { name: "Elena Rodriguez", role: "Founder, Bloom SEO", text: "I went from $15k/mo to $45k/mo in 90 days. But the best part? I'm working less than I was at $15k. The systems Alex teaches are pure gold." },
              { name: "David Chen", role: "Director, Pixel Perfect", text: "The Agency Accelerator didn't just give me a business plan; it gave me my life back. I can finally be present with my kids without checking Slack." }
            ].map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl shadow-sm border border-black/5 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-emerald-500 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-lg text-zinc-700 italic mb-8 leading-relaxed">"{t.text}"</p>
                </div>
                <div>
                  <p className="font-bold text-zinc-900">{t.name}</p>
                  <p className="text-sm text-zinc-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          <div className="w-48 h-48 rounded-full overflow-hidden shrink-0 border-4 border-emerald-500/20">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400" 
              alt="Alex Rivers" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6 italic">"I've been where you are—burnt out and stuck."</h2>
            <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
              I built my first agency to 7-figures, but I nearly lost my health and my marriage in the process. I spent the next 3 years perfecting a way to scale without the sacrifice. Now, I help other founders do the same.
            </p>
            <Link to="/about" className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Read my full story <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-32 px-6 bg-zinc-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-black/5 overflow-hidden">
                <button 
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-zinc-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-bold text-lg">{faq.q}</span>
                  {openFaq === i ? <Minus className="text-emerald-600" /> : <Plus className="text-zinc-400" />}
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-8 pb-6 text-zinc-600 leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-32 px-6 bg-emerald-600 text-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Ready to build an agency that <span className="italic underline decoration-emerald-300">actually</span> serves you?</h2>
          <p className="text-xl text-emerald-50 mb-12 leading-relaxed">
            I only take on a handful of clients each quarter to ensure deep, hands-on support. If you're doing $20k+/mo and you're ready to scale, let's talk.
          </p>
          <Link to="/work-with-me" className="inline-flex bg-white text-emerald-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-emerald-50 transition-all shadow-2xl shadow-black/20 group">
            Apply for The Agency Accelerator <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="mt-8 text-emerald-100 text-sm font-medium">
            Next cohort starts April 1st. Only 3 spots remaining.
          </p>
        </div>
      </section>
    </div>
  );
}
