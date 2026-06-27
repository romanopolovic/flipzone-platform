import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Sparkles, Mail, Lock, User, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export function RegisterPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col md:flex-row relative overflow-hidden">
      <div className="orb-1 w-[800px] h-[800px] top-[-200px] right-[-200px]" />
      <div className="orb-2 w-[600px] h-[600px] bottom-[-100px] left-[-100px]" />

      {/* Left Panel */}
      <div className="hidden md:flex flex-1 relative items-center justify-center border-r border-white/[0.05] bg-black">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552346154-21d32810baa3?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-30 mix-blend-luminosity filter blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        
        <div className="relative z-10 max-w-lg px-12 liquid-glass-panel p-12 mx-12">
          <div className="w-16 h-16 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-8 backdrop-blur-md">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl font-display font-medium tracking-tight mb-8 leading-tight text-white">
            Započni svoje <br /> reselling putovanje danas.
          </h2>
          <div className="space-y-5 mt-8">
            {["100+ Provjerenih Dobavljača", "Premium Video Tečajevi", "1-na-1 Stručno Mentorstvo", "Prilagođeni Account Generatori"].map((benefit, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
                </div>
                <span className="text-white/80 font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-24 relative z-10">
        <div className="flex justify-end mb-16 md:hidden">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
              <span className="font-display font-medium text-white">FZ</span>
            </div>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 30 }}
          className="max-w-md w-full ml-auto md:ml-0 liquid-glass p-10"
        >
          <h1 className="text-3xl font-display font-medium tracking-tight mb-2 text-white">Kreiraj Račun</h1>
          <p className="text-[#a1a1a6] mb-8 text-sm">Pridruži se najekskluzivnijoj zajednici na Balkanu.</p>

          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); window.location.href = "/dashboard"; }}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#a1a1a6] mb-2">Ime</label>
                <div className="relative group">
                  <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-white transition-colors" />
                  <input 
                    type="text" 
                    required
                    placeholder="Marko"
                    className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:bg-white/[0.05] focus:border-white/30 transition-all backdrop-blur-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#a1a1a6] mb-2">Prezime</label>
                <input 
                  type="text" 
                  required
                  placeholder="Horvat"
                  className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:bg-white/[0.05] focus:border-white/30 transition-all backdrop-blur-sm"
                />
              </div>
            </div>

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
              <label className="block text-sm font-medium text-[#a1a1a6] mb-2">Lozinka</label>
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

            <Button type="submit" className="w-full h-14 mt-6 group" variant="primary">
              Nastavi na Plaćanje
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <p className="mt-8 text-sm text-[#a1a1a6] text-center">
            Već imaš račun? <Link to="/login" className="text-white hover:text-brand-light font-medium transition-colors">Prijavi se</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
