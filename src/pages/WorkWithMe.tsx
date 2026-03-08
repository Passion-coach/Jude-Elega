import { motion } from 'motion/react';
import { CheckCircle2, XCircle, ArrowRight, Star } from 'lucide-react';
import SEO from '../components/SEO';

export default function WorkWithMe() {
  return (
    <div className="overflow-x-hidden">
      <SEO 
        title="The Agency Accelerator | 90-Day Scale Program"
        description="The proven roadmap to turn your founder-led agency into a self-scaling profit machine. 1:1 coaching, SOPs, and team training included."
        keywords="agency accelerator, scale program, agency operations coaching"
      />
      {/* Page Headline */}
      <section className="pt-24 pb-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold tracking-tight mb-8"
          >
            The <span className="text-emerald-600 italic">Agency Accelerator</span> Program
          </motion.h1>
          <p className="text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed">
            A 90-day intensive designed to turn your founder-led agency into a self-scaling profit machine.
          </p>
        </div>
      </section>

      {/* Who This Is For / Not For */}
      <section className="py-24 px-6 bg-zinc-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-white p-12 rounded-3xl shadow-sm border border-black/5">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <CheckCircle2 className="text-emerald-500" /> This is for you if...
            </h3>
            <ul className="space-y-6">
              {[
                "You're an agency owner doing $20k - $50k in monthly revenue.",
                "You feel like you're 'babysitting' your team instead of leading them.",
                "You're the primary person responsible for sales and high-level strategy.",
                "You have a 'leaky bucket' problem where clients leave as fast as they arrive.",
                "You're ready to stop being the hero and start being the CEO.",
                "You value profit and freedom over vanity metrics and 'hustle culture'."
              ].map((item, i) => (
                <li key={i} className="flex gap-4 text-zinc-600 leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2.5 shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-zinc-900 text-white p-12 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <XCircle className="text-rose-500" /> This is NOT for you if...
            </h3>
            <ul className="space-y-6">
              {[
                "You're a brand new freelancer just looking for your first client.",
                "You're looking for a 'magic pill' or a get-rich-quick scheme.",
                "You're not willing to delegate or let go of control over the creative work.",
                "You're happy working 60+ hours a week and don't want to change."
              ].map((item, i) => (
                <li key={i} className="flex gap-4 text-zinc-400 leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2.5 shrink-0"></div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Everything You Need to Scale</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "1:1 Strategic Coaching", desc: "Bi-weekly deep dives with me to solve your specific bottlenecks and map your growth." },
              { title: "The Agency OS Library", desc: "My full library of SOPs, hiring templates, and financial models. Just plug and play." },
              { title: "Team Training Access", desc: "I'll train your project managers and account leads on how to run the systems for you." },
              { title: "Private Slack Support", desc: "Direct access to me for those 'emergency' questions that can't wait for a call." },
              { title: "The Hiring Vault", desc: "Proven job descriptions and interview scripts to find A-player talent in any market." },
              { title: "Quarterly Masterminds", desc: "Exclusive access to a small group of high-level founders for peer-to-peer growth." }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-3xl border border-black/5 hover:border-emerald-200 transition-all hover:shadow-lg">
                <h4 className="font-bold text-xl mb-4">{item.title}</h4>
                <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Arc */}
      <section className="py-32 px-6 bg-[#111] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">The Transformation</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-left p-8 bg-white/5 rounded-3xl border border-white/10">
              <p className="text-rose-400 font-bold mb-4 uppercase tracking-widest text-xs">Before</p>
              <p className="text-zinc-400 italic">
                "I was the first one in and the last one out. I was terrified to take a weekend off because I knew something would break. I was making money, but I had zero life."
              </p>
            </div>
            <div className="text-left p-8 bg-emerald-600/10 rounded-3xl border border-emerald-500/20">
              <p className="text-emerald-400 font-bold mb-4 uppercase tracking-widest text-xs">After</p>
              <p className="text-zinc-100 italic">
                "The business runs like a clock. I spend my time on high-level strategy and vision. I'm working 20 hours a week, and our profit margins have doubled."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-32 px-6 bg-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">The Investment</h2>
          <p className="text-xl text-zinc-600 mb-12 leading-relaxed">
            The Agency Accelerator is a high-touch, premium program. We don't just give you information; we provide implementation. Because of the level of support, we only accept 3 new clients per month.
          </p>
          <div className="p-12 bg-zinc-50 rounded-3xl border border-black/5 mb-12">
            <p className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4">Investment Starts At</p>
            <p className="text-6xl font-black text-zinc-900 mb-4">$5,000<span className="text-xl font-normal text-zinc-400">/quarter</span></p>
            <p className="text-emerald-600 font-bold italic">"The best $5k I ever spent. It paid for itself in 30 days."</p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 px-6 bg-zinc-50">
        <div className="max-w-4xl mx-auto bg-white p-16 rounded-[3rem] shadow-xl border border-black/5 relative">
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-emerald-600 rounded-full flex items-center justify-center text-white shadow-lg">
            <Star size={32} fill="currentColor" />
          </div>
          <p className="text-2xl md:text-3xl text-zinc-800 italic text-center leading-relaxed mb-12">
            "Alex didn't just help me scale my agency; he helped me save my marriage. I was so stressed and absent that I was losing everything that mattered. Today, I have a thriving 7-figure business and a happy home. You can't put a price on that."
          </p>
          <div className="text-center">
            <p className="font-bold text-xl">Michael Sterling</p>
            <p className="text-zinc-500">Founder, Sterling Digital</p>
          </div>
        </div>
      </section>

      {/* Application CTA */}
      <section className="py-32 px-6 bg-white text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Ready to reclaim your freedom?</h2>
          <p className="text-xl text-zinc-600 mb-12">
            Click below to apply. If your application is a good fit, we'll book a 45-minute Strategy Session to map out your scale plan.
          </p>
          <button className="bg-emerald-600 text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-emerald-700 transition-all shadow-2xl shadow-emerald-600/20 flex items-center justify-center gap-3 mx-auto group">
            Apply for The Accelerator <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
          <p className="mt-8 text-zinc-400 text-sm">
            Strictly limited to 3 spots for the April cohort.
          </p>
        </div>
      </section>
    </div>
  );
}
