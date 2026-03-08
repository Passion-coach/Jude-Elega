import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';
import SEO from '../components/SEO';

export default function LeadMagnet() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-zinc-50 px-6 py-20">
      <SEO 
        title="Free Agency Systems Audit | Find Your Bottlenecks"
        description="Download the 12-point checklist to find exactly where your agency is leaking profit and reclaim 10+ hours of your week."
        keywords="free agency audit, systems checklist, agency SOPs"
      />
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-sm font-bold mb-6">
            FREE DOWNLOAD
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-8 leading-tight">
            The <span className="text-emerald-600 italic">Agency Systems Audit</span>: Find Your Growth Bottlenecks in 15 Minutes.
          </h1>
          <p className="text-xl text-zinc-600 mb-10 leading-relaxed">
            Stop guessing why you're stuck. This 12-point checklist reveals exactly which systems are holding your agency back from the next $50k/month.
          </p>
          
          <ul className="space-y-4 mb-10">
            {[
              "The 'Founder Trap' Scorecard: See how much the business relies on you.",
              "The 3 Essential SOPs every agency needs before hiring their next employee.",
              "The Profit Leak Detector: Find where you're losing money in fulfillment.",
              "A step-by-step roadmap to delegating your most hated tasks."
            ].map((item, i) => (
              <li key={i} className="flex gap-3 text-zinc-700 font-medium">
                <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[2.5rem] shadow-2xl border border-black/5 relative"
        >
          {!submitted ? (
            <>
              <h3 className="text-2xl font-bold mb-2">Get the Audit Now</h3>
              <p className="text-zinc-500 mb-8">Enter your details and I'll send the PDF straight to your inbox.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2">First Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Alex"
                    className="w-full px-6 py-4 rounded-xl border border-zinc-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold uppercase tracking-widest text-zinc-400 mb-2">Work Email</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="alex@agency.com"
                    className="w-full px-6 py-4 rounded-xl border border-zinc-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-emerald-600 text-white py-5 rounded-xl font-black text-xl hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 flex items-center justify-center gap-2 group"
                >
                  Send Me The Audit <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
              
              <div className="mt-8 flex items-center justify-center gap-2 text-zinc-400 text-sm">
                <ShieldCheck size={16} />
                <span>Your data is safe. No spam, ever.</span>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-3xl font-bold mb-4">Check your inbox!</h3>
              <p className="text-zinc-600 text-lg leading-relaxed">
                The Agency Systems Audit is on its way. In the meantime, why not check out my latest case studies?
              </p>
              <button className="mt-8 text-emerald-600 font-bold flex items-center gap-2 mx-auto hover:gap-4 transition-all">
                Back to Homepage <ArrowRight />
              </button>
            </div>
          )}

          {/* Decorative PDF preview */}
          <div className="absolute -top-12 -right-12 w-32 h-40 bg-zinc-100 rounded-xl border-4 border-white shadow-xl rotate-12 hidden lg:flex items-center justify-center text-zinc-300 font-black text-xs text-center p-4">
            AGENCY AUDIT PDF
          </div>
        </motion.div>
      </div>
    </div>
  );
}
