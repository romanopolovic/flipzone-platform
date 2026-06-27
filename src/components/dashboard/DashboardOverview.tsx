import { motion } from "motion/react";
import { Card } from "../ui/Card";
import { TrendingUp, Users, DollarSign, Target, PlayCircle, Star } from "lucide-react";

export function DashboardOverview() {
  const stats = [
    { title: "Ukupni profit (ovaj mjesec)", value: "€2,450.00", icon: DollarSign, trend: "+12.5%" },
    { title: "Aktivni oglasi", value: "12", icon: Target, trend: "3 prodano danas" },
    { title: "Rang u zajednici", value: "Elite Reseller", icon: Star, trend: "Top 5%" },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-display font-medium tracking-tight mb-2 text-white">Dobrodošao natrag, Marko 👋</h1>
        <p className="text-[#a1a1a6]">Evo što se danas događa u tvom reselling poslovanju.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card>
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center backdrop-blur-md">
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full backdrop-blur-md">
                  {stat.trend}
                </span>
              </div>
              <h3 className="text-[#a1a1a6] text-sm font-medium mb-2">{stat.title}</h3>
              <p className="text-3xl font-display font-medium tracking-tight text-white">{stat.value}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-medium text-lg text-white">Nove video lekcije</h3>
            <button className="text-sm text-brand hover:text-brand-light transition-colors">Vidi sve</button>
          </div>
          <div className="space-y-4 flex-1">
            {[
              { title: "Napredne StockX strategije licitiranja", time: "12 min", tag: "Napredno" },
              { title: "Pronalazak privatnih Discord dobavljača", time: "18 min", tag: "Sourcing" },
              { title: "Vodič za EU poreze i carinu", time: "25 min", tag: "Pravno" },
            ].map((lesson, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/[0.03] border border-transparent hover:border-white/[0.05] transition-all cursor-pointer group">
                <div className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center relative overflow-hidden backdrop-blur-sm">
                  <PlayCircle className="w-6 h-6 text-white/70 group-hover:text-white group-hover:scale-110 transition-all duration-300" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm mb-1.5 text-white/90">{lesson.title}</h4>
                  <div className="flex items-center gap-2 text-xs text-[#a1a1a6]">
                    <span>{lesson.time}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20"></span>
                    <span>{lesson.tag}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-medium text-lg text-white">Nedavne obavijesti</h3>
            <button className="text-sm text-brand hover:text-brand-light transition-colors">Vidi sve</button>
          </div>
          <div className="space-y-4">
            {[
              { title: "🚨 OGROMAN NIKE RESTOCK - EU", date: "Prije 2 sata", urgent: true },
              { title: "Dodan novi dobavljač: Luksuzni satovi (Turska)", date: "Jučer", urgent: false },
              { title: "Tjedni glasovni poziv s mentorima @ 20:00 CET", date: "Prije 2 dana", urgent: false },
            ].map((announcement, i) => (
              <div key={i} className="p-5 rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.04] transition-colors cursor-pointer">
                <div className="flex items-center gap-2 mb-3">
                  {announcement.urgent && (
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                  )}
                  <span className="text-xs text-[#a1a1a6]">{announcement.date}</span>
                </div>
                <h4 className="font-medium text-sm text-white/90 leading-relaxed">{announcement.title}</h4>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
