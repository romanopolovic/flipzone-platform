import { Card } from "../ui/Card";
import { Play, Clock, BarChart2, Download } from "lucide-react";
import { motion } from "motion/react";

const LESSONS = [
  { id: "1", title: "Kompletan Vodič za Sneaker Botting 2024", category: "Napredno", duration: "45 min", difficulty: "Ekspert", thumbnail: "https://images.unsplash.com/photo-1552346154-21d32810baa3?auto=format&fit=crop&q=80&w=600", instructor: "FlipZone Founder" },
  { id: "2", title: "Kako profitabilno nabavljati AirPods", category: "Elektronika", duration: "28 min", difficulty: "Početnik", thumbnail: "https://images.unsplash.com/photo-1606220838315-056192d5e927?auto=format&fit=crop&q=80&w=600", instructor: "Tech Guru" },
  { id: "3", title: "Vinted Automatizacija i Skaliranje", category: "Skaliranje Poslovanja", duration: "35 min", difficulty: "Napredno", thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600", instructor: "Balkan Reseller" },
  { id: "4", title: "Porezi i Pravno Postavljanje na Balkanu", category: "Porezi", duration: "52 min", difficulty: "Početnik", thumbnail: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600", instructor: "Pravni Stručnjak" },
];

export function VideoLessonsPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-display font-medium tracking-tight mb-2 text-white">Video Lekcije</h1>
        <p className="text-[#a1a1a6]">Savladaj umjetnost resellinga od 0 do €10k/mjesečno.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {LESSONS.map((lesson, i) => (
          <motion.div
            key={lesson.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 30 }}
          >
            <Card className="p-0 overflow-hidden group cursor-pointer h-full flex flex-col border-white/5 hover:border-white/10 transition-all duration-500 rounded-[32px]">
              <div className="relative h-56 w-full overflow-hidden bg-[#0a0a0a]">
                <img 
                  src={lesson.thumbnail} 
                  alt={lesson.title} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-80" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)] border border-white/20">
                    <Play className="w-6 h-6 text-white ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute top-5 left-5">
                  <span className="bg-black/40 backdrop-blur-xl text-white/90 text-xs font-medium px-4 py-2 rounded-full border border-white/10">
                    {lesson.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-1 bg-white/[0.01]">
                <h3 className="text-xl font-medium font-display mb-3 text-white group-hover:text-brand-light transition-colors leading-snug">{lesson.title}</h3>
                
                <div className="flex items-center gap-5 text-sm text-[#a1a1a6] mt-auto pt-6 border-t border-white/[0.05]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white/40" />
                    <span>{lesson.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-white/40" />
                    <span>{lesson.difficulty}</span>
                  </div>
                  <div className="ml-auto w-8 h-8 rounded-full bg-white/[0.05] flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <Download className="w-4 h-4 text-white/70" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
