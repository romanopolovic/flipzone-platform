import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Sparkles, Mail, Lock, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function LoginPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col md:flex-row relative overflow-hidden">
      {/* Background gradients */}
      <div className="orb-1 w-[800px] h-[800px] top-[-200px] left-[-200px]" />
      <div className="orb-2 w-[600px] h-[600px] bottom-[-100px] right-[-100px]" />

      {/* Left Panel */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-24 relative z-10">
        <Link to="/" className="flex items-center gap-3 mb-16">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/10 flex items-center justify-center shadow-lg backdrop-blur-md">
            <span className="font-display font-medium text-white">FZ</span>
          </div>
          <span className="font-display font-medium text-2xl tracking-tight">FlipZone</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 30 }}
          className="max-w-md w-full liquid-glass p-10"
        >
          <h1 className="text-3xl font-display font-medium tracking-tight mb-2 text-white">Dobrodošli Natrag</h1>
          <p className="text-[#a1a1a6] mb-8 text-sm">Unesite svoje podatke za pristup nadzornoj ploči.</p>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); window.location.href = "/dashboard"; }}>
            <div>
              <label className="block text-sm font-medium text-[#a1a1a6] mb-2">Email Adresa</label>
              <div className="relative group">
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-white transition-colors" />
                <input 
                  type="email" 
                  required
                  placeholder="ime@primjer.com"
                  className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:bg-white/[0.05] focus:border-white/30 transition-all backdrop-blur-sm"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-[#a1a1a6]">Lozinka</label>
                <a href="#" className="text-xs text-brand hover:text-brand-light transition-colors">Zaboravljena lozinka?</a>
              </div>
              <div className="relative group">
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-white transition-colors" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:bg-white/[0.05] focus:border-white/30 transition-all backdrop-blur-sm"
                />
              </div>
            </div>

            <Button type="submit" className="w-full h-14 mt-4 group" variant="primary">
              Prijavi Se
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <p className="mt-8 text-sm text-[#a1a1a6] text-center">
            Nemate račun? <Link to="/register" className="text-white hover:text-brand-light font-medium transition-colors">Kreirajte ga</Link>
          </p>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div className="hidden md:flex flex-1 relative items-center justify-center border-l border-white/[0.05] bg-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mix-blend-luminosity filter blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        
        <div className="relative z-10 max-w-lg px-12 liquid-glass-panel p-12 mx-12">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-8 backdrop-blur-md">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-display font-medium tracking-tight mb-6 leading-tight text-white">
            Elitna mreža <br /> balkanskih preprodavača.
          </h2>
          <p className="text-[#a1a1a6] leading-relaxed mb-8">
            "Otkako sam se pridružio FlipZoneu, moj mjesečni profit je porastao s 500€ na 8,000€. Privatna Discord grupa i lista provjerenih dobavljača su neprocjenjivi."
          </p>
          <div className="flex items-center gap-4 pt-6 border-t border-white/[0.1]">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" className="w-12 h-12 rounded-full border border-white/20 bg-white/5" />
            <div>
              <p className="font-medium text-white">Luka M.</p>
              <p className="text-sm text-[#a1a1a6]">Top 1% Zarada</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
