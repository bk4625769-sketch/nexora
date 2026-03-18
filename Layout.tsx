import { Link, useLocation } from "wouter";
import { Sparkles, History, Zap, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { href: "/generator", label: "Generator", icon: Sparkles },
    { href: "/history", label: "History", icon: History },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row font-sans text-foreground">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-card">
        <Link href="/">
          <div className="flex items-center gap-2 font-display font-bold text-xl text-primary cursor-pointer">
            <Zap className="w-6 h-6 fill-current" />
            <span>Nexora</span>
          </div>
        </Link>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileOpen(!isMobileOpen)}>
          {isMobileOpen ? <X /> : <Menu />}
        </Button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={cn(
        "fixed md:sticky inset-y-0 left-0 z-40 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out md:translate-x-0",
        isMobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:shadow-none"
      )}>
        <div className="h-full flex flex-col p-6">
          <Link href="/">
            <div className="flex items-center gap-3 font-display font-bold text-2xl text-primary mb-10 cursor-pointer">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="w-6 h-6 fill-current" />
              </div>
              <span>Nexora</span>
            </div>
          </Link>

          <nav className="space-y-2 flex-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href}>
                  <div className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer group",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}>
                    <Icon className={cn("w-5 h-5", isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-primary")} />
                    <span className="font-medium">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-border mt-auto">
            <div className="p-4 rounded-xl bg-secondary/50 border border-border">
              <p className="text-xs font-semibold text-foreground mb-1">Pro Tip</p>
              <p className="text-xs text-muted-foreground">Be specific with your features for better results.</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-4 md:p-8 lg:p-12">
          {children}
        </div>
      </main>
    </div>
  );
}
