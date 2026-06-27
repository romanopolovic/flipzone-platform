import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Star, MessageCircle, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

const MENTORS = [
  { id: "1", name: "Ivan R.", role: "Stručnjak za Sneaker Sourcing", earnings: "€15k+/mj", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ivan", bio: "Započeo 2018. Stručnjak za EU i lokalne balkanske sneaker dropove, automatizaciju i Discord networking.", slots: 2 },
  { id: "2", name: "Marko D.", role: "Flipping Elektronike", earnings: "€8k+/mj", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marko", bio: "Mogu ti pomoći izgraditi eBay i lokalno carstvo preprodaje veleprodajne elektronike.", slots: 0 },
  { id: "3", name: "Elena V.", role: "Autentifikator Luksuznih Brendova", earnings: "€20k+/mj", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena", bio: "Bivša menadžerica luksuznog butika. Provjeravam i nabavljam vrhunske modne artikle iz Italije i Francuske.", slots: 5 },
];

export function MentorsPage() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-display font-medium tracking-tight mb-2 text-white">1-na-1 Mentorstvo</h1>
        <p className="text-[#a1a1a6]">Zakaži privatni poziv s našim vrhunskim provjerenim stručnjacima.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MENTORS.map((mentor, i) => (
          <motion.div
            key={mentor.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 300, damping: 30 }}
            className="h-full"
          >
            <Card className="flex flex-col h-full hover:bg-white/[0.04] transition-colors">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-white/[0.1] bg-white/[0.02]">
                  <img src={mentor.avatar} alt={mentor.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-lg text-white">{mentor.name}</h3>
                  <p className="text-sm text-[#a1a1a6] mb-2">{mentor.role}</p>
                  <div className="flex items-center gap-1 text-xs text-brand bg-brand/10 border border-brand/20 w-max px-2.5 py-1 rounded-full backdrop-blur-sm">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="font-medium">Provjerena Zarada ({mentor.earnings})</span>
                  </div>
                </div>
              </div>
              
              <p className="text-sm text-[#a1a1a6] leading-relaxed flex-1 mb-8">{mentor.bio}</p>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm px-1">
                  <span className="text-[#a1a1a6]">Slobodna mjesta</span>
                  <span className={mentor.slots > 0 ? "text-emerald-400 font-medium" : "text-[#a1a1a6] font-medium"}>
                    {mentor.slots > 0 ? `${mentor.slots} preostalo` : "Potpuno popunjeno"}
                  </span>
                </div>
                
                <Button className="w-full" disabled={mentor.slots === 0} variant={mentor.slots > 0 ? "primary" : "secondary"}>
                  {mentor.slots > 0 ? "Rezerviraj termin" : "Pridruži se listi čekanja"}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
