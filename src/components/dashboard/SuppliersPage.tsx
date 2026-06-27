import { useState } from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Search, Star, ExternalLink, ShieldCheck, MapPin, Package, Truck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const SUPPLIERS = [
  { id: "1", name: "EU Sneaker Connect", category: "Tenisice", region: "Europa", rating: 4.9, moq: "5 pari", shipping: "2-4 Dana", description: "Premium dobavljač za limitirane Nike & Jordan modele.", trusted: true },
  { id: "2", name: "TechWholesale DE", category: "Elektronika", region: "Europa", rating: 4.8, moq: "10 komada", shipping: "3-5 Dana", description: "AirPods, iPhone i Apple dodaci po veleprodajnim cijenama.", trusted: true },
  { id: "3", name: "Balkan Luxury Source", category: "Luksuz", region: "Balkan", rating: 4.7, moq: "1 artikal", shipping: "1-2 Dana", description: "Dizajnerska odjeća i torbe. Isključivo autentično.", trusted: true },
  { id: "4", name: "Shenzhen Direct", category: "Elektronika", region: "Kina", rating: 4.5, moq: "50 komada", shipping: "7-14 Dana", description: "Direktni kontakt s tvornicom za nebrendiranu elektroniku.", trusted: false },
];

const CATEGORIES = ["Sve", "Tenisice", "Elektronika", "Luksuz", "Moda", "Pakiranje"];

export function SuppliersPage() {
  const [activeCategory, setActiveCategory] = useState("Sve");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSuppliers = SUPPLIERS.filter(s => 
    (activeCategory === "Sve" || s.category === activeCategory) &&
    (s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.description.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-medium tracking-tight mb-2 text-white">Provjereni Dobavljači</h1>
          <p className="text-[#a1a1a6]">Ekskluzivni kontakti za najveće profitne marže.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input 
            type="text" 
            placeholder="Pretraži dobavljače..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/[0.02] border border-white/[0.1] rounded-full pl-12 pr-6 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:bg-white/[0.05] focus:border-white/30 transition-all backdrop-blur-md"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide">
        {CATEGORIES.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
              activeCategory === category 
                ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]" 
                : "bg-white/[0.02] border border-white/[0.05] text-[#a1a1a6] hover:bg-white/[0.05] hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredSuppliers.map((supplier, i) => (
            <motion.div
              key={supplier.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 30 }}
            >
              <Card className="h-full flex flex-col hover:bg-white/[0.04] transition-colors group p-6">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/10 flex items-center justify-center font-display font-medium text-2xl text-white shadow-inner">
                      {supplier.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-medium font-display text-lg leading-tight text-white mb-1.5">{supplier.name}</h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs text-brand bg-brand/10 border border-brand/20 px-2.5 py-1 rounded-full font-medium">{supplier.category}</span>
                        {supplier.trusted && (
                          <span className="text-xs text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-1 rounded-full font-medium flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" />
                            Provjereno
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#a1a1a6] mb-8 flex-1 leading-relaxed">{supplier.description}</p>

                <div className="grid grid-cols-2 gap-y-5 gap-x-4 mb-8 text-sm p-4 rounded-2xl bg-white/[0.02] border border-white/[0.03]">
                  <div>
                    <div className="text-[#a1a1a6] mb-1.5 text-xs flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Regija</div>
                    <div className="font-medium text-white/90">{supplier.region}</div>
                  </div>
                  <div>
                    <div className="text-[#a1a1a6] mb-1.5 text-xs flex items-center gap-1.5"><Star className="w-3.5 h-3.5" /> Ocjena</div>
                    <div className="font-medium text-white/90 flex items-center gap-1">
                      {supplier.rating}
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    </div>
                  </div>
                  <div>
                    <div className="text-[#a1a1a6] mb-1.5 text-xs flex items-center gap-1.5"><Package className="w-3.5 h-3.5" /> Minimum</div>
                    <div className="font-medium text-white/90">{supplier.moq}</div>
                  </div>
                  <div>
                    <div className="text-[#a1a1a6] mb-1.5 text-xs flex items-center gap-1.5"><Truck className="w-3.5 h-3.5" /> Dostava</div>
                    <div className="font-medium text-white/90">{supplier.shipping}</div>
                  </div>
                </div>

                <Button className="w-full" variant="secondary">
                  Detalji Dobavljača
                </Button>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
