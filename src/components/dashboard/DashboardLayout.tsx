import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Bell, Search } from "lucide-react";
import { motion } from "motion/react";

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex relative overflow-hidden">
      {/* Dynamic Background Orbs */}
      <div className="orb-1 w-[800px] h-[800px] -top-[400px] -left-[200px]" />
      <div className="orb-2 w-[600px] h-[600px] bottom-0 right-0" />
      
      <div className="relative z-10 flex w-full">
        <Sidebar />
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          {/* Top Header */}
          <header className="h-20 liquid-glass-nav flex items-center justify-between px-8 z-20 sticky top-0">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-md w-full group">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#a1a1a6] group-focus-within:text-white transition-colors" />
                <input 
                  type="text" 
                  placeholder="Pretraži lekcije, dobavljače..." 
                  className="w-full bg-white/[0.03] border border-white/[0.05] rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder-[#a1a1a6] focus:outline-none focus:bg-white/[0.06] focus:border-white/[0.1] transition-all backdrop-blur-md"
                />
              </div>
            </div>
            <div className="flex items-center gap-6">
              <button className="relative p-2.5 rounded-full bg-white/[0.03] border border-white/[0.05] text-[#a1a1a6] hover:text-white hover:bg-white/[0.08] transition-all backdrop-blur-md">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-brand animate-pulse shadow-[0_0_8px_rgba(14,165,233,0.8)]" />
              </button>
              <div className="w-10 h-10 rounded-full border-2 border-white/10 overflow-hidden cursor-pointer hover:border-white/30 transition-colors">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full bg-white/[0.05]" />
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-8 relative z-10">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
