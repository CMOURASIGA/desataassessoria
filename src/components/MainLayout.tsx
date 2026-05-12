import React, { useState } from "react";
import { Menu, MessageSquare, PieChart, UserPlus, LogOut, X, Settings } from "lucide-react";
import { ChatView } from "./ChatView";
import { MetricsDashboard } from "./MetricsDashboard";
import { CustomerRegistration } from "./CustomerRegistration";
import { Settings as SettingsView } from "./Settings";

type View = "chat" | "metrics" | "registration" | "settings";

interface MainLayoutProps {
  onLogout: () => void;
}

export function MainLayout({ onLogout }: MainLayoutProps) {
  const [currentView, setCurrentView] = useState<View>("chat");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { id: "chat", label: "Atendimento", icon: MessageSquare },
    { id: "metrics", label: "Dashboard", icon: PieChart },
    { id: "registration", label: "Novo Cliente", icon: UserPlus },
    { id: "settings", label: "Configuração", icon: Settings },
  ] as const;

  const renderView = () => {
    switch (currentView) {
      case "chat":
        return <ChatView />;
      case "metrics":
        return <MetricsDashboard />;
      case "registration":
        return <CustomerRegistration />;
      case "settings":
        return <SettingsView />;
    }
  };

  const NavContent = () => (
    <div className="flex flex-col h-full bg-card text-card-foreground  border-r border-border  text-foreground ">
      <div className="p-4 border-b border-border  flex items-center justify-between md:justify-center">
        <img
          src="https://imgur.com/RcNSnlE.png"
          alt="Desata Assessoria"
          className="h-8 object-contain "
        />
        <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden p-2">
          <X size={20} className="text-muted-foreground " />
        </button>
      </div>
      <nav className="flex-1 py-4 flex flex-col gap-2 px-3">
        {navigation.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-sm font-medium ${
                isActive
                  ? "bg-primary text-white "
                  : "text-foreground  hover:bg-muted  hover:text-primary "
              }`}
            >
              <item.icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border ">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-red-600 hover:bg-red-50 transition-colors text-sm font-medium"
        >
          <LogOut size={20} />
          Sair
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-screen w-full flex bg-background  overflow-hidden text-foreground ">
      {/* Sidebar for Desktop */}
      <div className="hidden md:block w-64 shrink-0 shadow-lg z-20">
        <NavContent />
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="absolute left-0 top-0 bottom-0 w-64 shadow-xl" onClick={e => e.stopPropagation()}>
            <NavContent />
          </div>
        </div>
      )}

      {/* Main Content Workspace */}
      <main className="flex-1 flex flex-col overflow-hidden w-full relative">
        {/* Mobile Header (only visible on mobile or small screens) */}
        {/* The user requested the light mode to be truly light/white and avoid the heavy blue banner, and apply the corporate blue heavily only in dark mode */}
        <header className="md:hidden h-14 bg-card text-card-foreground  border-b border-border  shrink-0 px-4 flex items-center justify-between shadow-sm z-20">
          <div className="flex items-center gap-3">
            <button onClick={() => setIsMobileMenuOpen(true)} className="text-primary  p-1">
              <Menu size={24} />
            </button>
            <span className="text-primary  font-hanken font-medium">Desata Assessoria</span>
          </div>
          <div className="w-8 h-8 bg-primary  rounded-full flex items-center justify-center text-white border border-transparent  text-xs shadow-sm">
            O1
          </div>
        </header>
        
        {/* Render View Container */}
        <div className="flex-1 overflow-hidden bg-card">
          {renderView()}
        </div>
        
        {/* Bottom Navigation for Mobile */}
        <div className="md:hidden h-16 bg-card text-card-foreground  border-t border-border  flex justify-around items-center shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-20 pb-safe">
          {navigation.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                  isActive ? "text-primary " : "text-muted-foreground "
                }`}
              >
                <item.icon size={20} className={isActive ? "text-primary " : ""} />
                <span className={`text-[10px] font-medium ${isActive ? "text-primary " : ""}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
