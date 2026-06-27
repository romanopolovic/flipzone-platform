import { Link, useLocation } from "react-router-dom";
import { cn } from "../../lib/utils";
import { 
  LayoutDashboard, BookOpen, Truck, GraduationCap, FileText, 
  Download, Wrench, Settings, LogOut, MessageSquare, ShoppingBag, 
  Ticket, User
} from "lucide-react";
import { motion } from "motion/react";

const NAV_ITEMS = [
  { name: "Nadzorna ploča", href: "/dashboard", icon: LayoutDashboard },
  { name: "Obavijesti", href: "/dashboard/announcements", icon: MessageSquare },
  { name: "Video Lekcije", href: "/dashboard/lessons", icon: BookOpen },
  { name: "Dobavljači", href: "/dashboard/suppliers", icon: Truck },
  { name: "Mentori", href: "/dashboard/mentors", icon: GraduationCap },
  { name: "Vodiči", href: "/dashboard/guides", icon: FileText },
  { name: "Preuzimanja", href: "/dashboard/downloads", icon: Download },
  { name: "Alati", href: "/dashboard/tools", icon: Wrench },
  { name: "Tržnica", href: "/dashboard/marketplace", icon: ShoppingBag },
  { name: "Tiketi", href: "/dashboard/tickets", icon: Ticket },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-[280px] h-screen bg-[#0a0a0a]/40 backdrop-blur-3xl border-r border-white/[0.05] flex flex-col z-20">
      <div className="p-8 pb-4">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-white/20 to-white/5 border border-white/10 flex items-center justify-center shadow-lg backdrop-blur-md">
            <span className="font-display font-medium text-white text-sm">FZ</span>
          </div>
          <span className="font-display font-medium text-xl tracking-tight text-white">FlipZone</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 overflow-y-auto space-y-1.5 scrollbar-hide">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3.5 px-4 py-3 rounded-xl text-[15px] font-medium transition-all relative group",
                isActive ? "text-white" : "text-[#a1a1a6] hover:text-white"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-white/[0.08] rounded-xl border border-white/[0.05]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon className={cn("w-5 h-5 relative z-10 transition-colors", isActive ? "text-white" : "text-[#a1a1a6] group-hover:text-white")} />
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mx-4 mb-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] backdrop-blur-md space-y-1">
        <Link
          to="/dashboard/profile"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#a1a1a6] hover:text-white hover:bg-white/[0.05] transition-all"
        >
          <User className="w-4 h-4" />
          Profil
        </Link>
        <Link
          to="/dashboard/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-[#a1a1a6] hover:text-white hover:bg-white/[0.05] transition-all"
        >
          <Settings className="w-4 h-4" />
          Postavke
        </Link>
        <button
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Odjava
        </button>
      </div>
    </div>
  );
}
