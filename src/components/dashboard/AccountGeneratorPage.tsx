import { useState } from "react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";
import { Copy, Plus, History, Loader2, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const BRANDS = ["Nike", "StockX", "GOAT", "Zalando", "JD Sports", "Foot Locker", "Snipes", "Amazon"];

export function AccountGeneratorPage() {
  const [selectedBrand, setSelectedBrand] = useState("Nike");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedAccount, setGeneratedAccount] = useState<{email: string, password: string} | null>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    setGeneratedAccount(null);
    // Simulate generation
    setTimeout(() => {
      setGeneratedAccount({
        email: `fz_${Math.random().toString(36).substring(7)}@catchall.com`,
        password: `Fz${Math.random().toString(36).substring(7).toUpperCase()}!#`
      });
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-display font-medium tracking-tight mb-2 text-white">Generator Računa</h1>
        <p className="text-[#a1a1a6]">Generiraj svježe, neblokirane račune za masovne dropove.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", stiffness: 300, damping: 30 }}>
          <Card className="flex flex-col h-full">
            <h2 className="text-xl font-medium mb-8 text-white">Novo Generiranje</h2>
            
            <div className="space-y-8 flex-1">
              <div>
                <label className="block text-sm font-medium text-[#a1a1a6] mb-4">Odaberi Brend</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {BRANDS.slice(0, 6).map(brand => (
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                        selectedBrand === brand
                          ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                          : "bg-white/[0.02] border border-white/[0.05] text-[#a1a1a6] hover:bg-white/[0.05] hover:text-white"
                      }`}
                    >
                      {brand}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#a1a1a6] mb-3">Catchall Domena (Opcionalno)</label>
                <input 
                  type="text" 
                  placeholder="@tvojadomena.com"
                  className="w-full bg-white/[0.02] border border-white/[0.1] rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30 focus:bg-white/[0.05] transition-all backdrop-blur-md"
                />
              </div>
            </div>

            <Button 
              className="w-full mt-10" 
              size="lg"
              onClick={handleGenerate}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Generiranje...
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 mr-2" />
                  Generiraj Račun
                </>
              )}
            </Button>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 30 }}>
          <Card className="flex flex-col relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 p-6">
              <History className="w-5 h-5 text-white/30" />
            </div>
            <h2 className="text-xl font-medium mb-8 text-white">Rezultat</h2>
            
            <div className="flex-1 flex flex-col justify-center items-center relative min-h-[300px]">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div
                    key="loading"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="w-16 h-16 rounded-full border-[3px] border-white/10 border-t-white animate-spin mb-6" />
                    <p className="text-white font-medium text-lg">Zaobilaženje zaštite...</p>
                    <p className="text-sm text-[#a1a1a6] mt-2">Kreiranje profila na {selectedBrand}</p>
                  </motion.div>
                ) : generatedAccount ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="w-full max-w-sm"
                  >
                    <div className="flex flex-col items-center text-center mb-8">
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400 backdrop-blur-md">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h3 className="font-medium text-xl text-white">Račun Spreman</h3>
                    </div>

                    <div className="space-y-3">
                      <div className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.05] flex justify-between items-center group cursor-pointer hover:bg-white/[0.04] transition-all">
                        <div className="overflow-hidden">
                          <p className="text-xs text-[#a1a1a6] mb-1 font-medium">Email</p>
                          <p className="font-mono text-sm text-white truncate">{generatedAccount.email}</p>
                        </div>
                        <Copy className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
                      </div>
                      <div className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.05] flex justify-between items-center group cursor-pointer hover:bg-white/[0.04] transition-all">
                        <div className="overflow-hidden">
                          <p className="text-xs text-[#a1a1a6] mb-1 font-medium">Lozinka</p>
                          <p className="font-mono text-sm text-white">{generatedAccount.password}</p>
                        </div>
                        <Copy className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center text-[#a1a1a6]"
                  >
                    <p>Konfiguriraj opcije i klikni generiraj.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
