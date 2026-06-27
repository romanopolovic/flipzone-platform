import { Link } from "react-router-dom";
import { Button } from "./ui/Button";
import { Sparkles, ArrowRight, ShieldCheck, Zap, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

export function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col bg-[#0a0a0a]">
      {/* Background gradients */}
      <div className="orb-1 w-[800px] h-[800px] top-[-20%] left-[-10%]" />
      <div className="orb-2 w-[800px] h-[800px] bottom-[-20%] right-[-10%]" />

      {/* Navbar */}
      <header className="container mx-auto px-6 py-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-lg backdrop-blur-md">
            <span className="font-display font-medium text-white text-sm">FZ</span>
          </div>
          <span className="text-xl font-display font-medium tracking-tight text-white">FlipZone</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#a1a1a6]">
          <a href="#features" className="hover:text-white transition-colors">Značajke</a>
          <a href="#about" className="hover:text-white transition-colors">O nama</a>
          <a href="#pricing" className="hover:text-white transition-colors">Članstvo</a>
        </nav>
        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost" size="sm">Prijava</Button>
          </Link>
          <Link to="/register">
            <Button variant="glass" size="sm">Pridruži se</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col relative z-10">
        <section className="container mx-auto px-6 pt-32 pb-32 text-center max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, type: "spring", stiffness: 300, damping: 30 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/[0.1] bg-white/[0.03] backdrop-blur-md text-xs font-medium text-white mb-8">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse shadow-[0_0_8px_rgba(14,165,233,0.8)]" />
              Premium Balkan Zajednica
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-6xl md:text-8xl font-display font-medium tracking-tight mb-8 leading-[1.1] text-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 300, damping: 30 }}
          >
            Najveća Balkan <br />
            <span className="brand-gradient">Reselling Zajednica.</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg md:text-xl text-[#a1a1a6] max-w-2xl mx-auto mb-12 font-light leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 300, damping: 30 }}
          >
            Nauči kako zarađivati kroz reselling uz provjerene dobavljače, mentorstvo, ekskluzivne vodiče i privatnu zajednicu.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, type: "spring", stiffness: 300, damping: 30 }}
          >
            <Link to="/register">
              <Button size="lg" className="w-full sm:w-auto group" variant="primary">
                Pridruži se
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href="#about">
              <Button variant="glass" size="lg" className="w-full sm:w-auto">
                Saznaj Više
              </Button>
            </a>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section id="features" className="container mx-auto px-6 py-32 border-t border-white/[0.05]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: "Provjereni Dobavljači", desc: "Baza 100+ provjerenih tvornica i dobavljača iz Europe, Kine i Balkana." },
              { icon: Zap, title: "1-na-1 Mentorstvo", desc: "Ekskluzivna podrška naših stručnjaka koji zarađuju 5-10k€+ mjesečno." },
              { icon: TrendingUp, title: "Alati za Profit", desc: "Profit kalkulatori, account generatori i alati za automatizaciju." },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 30 }}
                className="liquid-glass p-10 hover:bg-white/[0.04] transition-colors group"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-8 border border-white/[0.1] group-hover:scale-110 transition-transform duration-500">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-medium mb-4 font-display text-white">{f.title}</h3>
                <p className="text-[#a1a1a6] leading-relaxed text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="container mx-auto px-6 py-32">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tight mb-6 text-white">Odaberi svoje članstvo</h2>
            <p className="text-lg text-[#a1a1a6] font-light">Pristup svim resursima, alatima i privatnoj zajednici.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
            {/* Monthly */}
            <div className="liquid-glass p-10 flex flex-col relative">
              <h3 className="text-2xl font-display font-medium mb-2 text-white">Mjesečno</h3>
              <p className="text-[#a1a1a6] text-sm mb-8">Fleksibilno plaćanje svaki mjesec.</p>
              <div className="mb-10">
                <span className="text-5xl font-display font-medium text-white">€35</span>
                <span className="text-[#a1a1a6]">/mj</span>
              </div>
              <ul className="space-y-5 mb-10 flex-1">
                {["Pristup Discord grupi", "Osnovni dobavljači", "Video lekcije", "Podrška zajednice"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <ShieldCheck className="w-5 h-5 text-brand" />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/register"><Button className="w-full" variant="glass">Kupi Mjesečno</Button></Link>
            </div>

            {/* Yearly */}
            <div className="liquid-glass-panel p-12 flex flex-col relative md:scale-105 z-10 bg-brand/5 border-brand/20 shadow-[0_0_50px_rgba(14,165,233,0.15)]">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-medium px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">
                Najpopularnije
              </div>
              <h3 className="text-2xl font-display font-medium mb-2 text-white">Godišnje</h3>
              <p className="text-brand-light text-sm mb-8">Uštedi 2 mjeseca uz godišnju uplatu.</p>
              <div className="mb-10">
                <span className="text-6xl font-display font-medium text-white">€350</span>
                <span className="text-brand-light/70">/god</span>
              </div>
              <ul className="space-y-5 mb-10 flex-1">
                {["Sve iz Mjesečnog", "VIP Dobavljači", "Account Generatori", "Prioritetna podrška", "1x Mentorski Poziv"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <ShieldCheck className="w-5 h-5 text-white" />
                    <span className="text-white">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/register"><Button className="w-full" variant="primary">Kupi Godišnje</Button></Link>
            </div>

            {/* Lifetime */}
            <div className="liquid-glass p-10 flex flex-col relative">
              <h3 className="text-2xl font-display font-medium mb-2 text-white">Zauvijek</h3>
              <p className="text-[#a1a1a6] text-sm mb-8">Jednokratna uplata za trajni pristup.</p>
              <div className="mb-10">
                <span className="text-5xl font-display font-medium text-white">€999</span>
                <span className="text-[#a1a1a6]">/zauvijek</span>
              </div>
              <ul className="space-y-5 mb-10 flex-1">
                {["Sve iz Godišnjeg", "Neograničeno mentorstvo", "Investicijski alati", "Rani pristup", "Osobni kontakt bota"].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <ShieldCheck className="w-5 h-5 text-purple-400" />
                    <span className="text-white/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/register"><Button className="w-full" variant="glass">Kupi Zauvijek</Button></Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.05] bg-[#0a0a0a]/80 backdrop-blur-xl relative z-10">
        <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <span className="font-display font-medium text-white/50 text-xs">FZ</span>
            </div>
            <span className="text-[#a1a1a6] font-medium text-sm">FlipZone Balkan © 2026</span>
          </div>
          <div className="flex items-center gap-8 text-sm text-[#a1a1a6]">
            <a href="#" className="hover:text-white transition-colors">Uvjeti korištenja</a>
            <a href="#" className="hover:text-white transition-colors">Privatnost</a>
            <a href="#" className="hover:text-white transition-colors">Kontakt</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
