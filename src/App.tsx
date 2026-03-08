import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#1A1A1A] font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold tracking-tighter flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-black italic">S</div>
            THE SCALE LAB
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/about" className="text-sm font-medium hover:text-emerald-600 transition-colors">About</Link>
            <Link to="/work-with-me" className="text-sm font-medium hover:text-emerald-600 transition-colors">Work With Me</Link>
            <Link to="/free-audit" className="text-sm font-medium hover:text-emerald-600 transition-colors">Free Audit</Link>
            <Link to="/work-with-me" className="bg-emerald-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all hover:shadow-lg hover:shadow-emerald-600/20 flex items-center gap-2">
              Book My Strategy Call <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-20 left-0 right-0 bg-white border-b border-black/5 p-6 flex flex-col gap-4 md:hidden shadow-xl"
            >
              <Link to="/about" className="text-lg font-medium">About</Link>
              <Link to="/work-with-me" className="text-lg font-medium">Work With Me</Link>
              <Link to="/free-audit" className="text-lg font-medium">Free Audit</Link>
              <Link to="/work-with-me" className="bg-emerald-600 text-white px-6 py-4 rounded-xl text-center font-bold">
                Book My Strategy Call
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-20">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#111] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold tracking-tighter mb-4 italic">THE SCALE LAB</div>
            <p className="text-zinc-400 max-w-sm">
              Helping agency owners scale from founder-led chaos to system-driven growth.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-emerald-500">Quick Links</h4>
            <div className="flex flex-col gap-4 text-zinc-400">
              <Link to="/about" className="hover:text-white transition-colors">About Alex</Link>
              <Link to="/work-with-me" className="hover:text-white transition-colors">The Agency Accelerator</Link>
              <Link to="/free-audit" className="hover:text-white transition-colors">Free Systems Audit</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-emerald-500">Legal</h4>
            <div className="flex flex-col gap-4 text-zinc-400">
              <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-white transition-colors">Terms of Service</span>
              <p className="text-xs pt-4">© 2026 The Scale Lab. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
