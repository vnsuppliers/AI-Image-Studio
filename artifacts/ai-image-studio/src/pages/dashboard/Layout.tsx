import { Link, useLocation } from "wouter";
import { LayoutDashboard, Sliders, History, Download, CreditCard, Settings, LifeBuoy, LogOut, PanelLeftClose, PanelLeftOpen, Command } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: Sliders, label: "Image Studio", href: "/dashboard/studio" },
    { icon: History, label: "History", href: "/dashboard/history" },
    { icon: Download, label: "Downloads", href: "/dashboard/downloads" },
    { icon: CreditCard, label: "Pricing", href: "/dashboard/pricing" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
    { icon: LifeBuoy, label: "Support", href: "/dashboard/support" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ width: collapsed ? 80 : 256 }}
        className="flex-shrink-0 border-r border-border bg-card flex flex-col relative z-20"
      >
        <div className="h-16 flex items-center px-4 border-b border-border justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-8 w-8 rounded-lg bg-primary flex-shrink-0 flex items-center justify-center text-primary-foreground">
              <Command className="h-5 w-5" />
            </div>
            <AnimatePresence>
              {!collapsed && (
                <motion.span 
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="font-bold tracking-tight whitespace-nowrap"
                >
                  Image Studio
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item, i) => {
            const isActive = location === item.href;
            return (
              <Link key={i} href={item.href}>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer relative",
                    isActive 
                      ? "text-primary bg-primary/10" 
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  {isActive && (
                    <motion.div layoutId="active-nav" className="absolute left-0 top-1 bottom-1 w-1 bg-primary rounded-r-full" />
                  )}
                  <item.icon className={cn("h-5 w-5 flex-shrink-0", isActive ? "text-primary" : "")} />
                  
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-border">
          <div className={cn("flex items-center gap-3", collapsed ? "justify-center" : "")}>
            <Avatar className="h-10 w-10 border border-border">
              <AvatarFallback className="bg-primary/20 text-primary">AC</AvatarFallback>
            </Avatar>
            
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="flex-1 overflow-hidden whitespace-nowrap"
                >
                  <p className="text-sm font-medium leading-none">Alex Chen</p>
                  <p className="text-xs text-muted-foreground mt-1">Pro Plan</p>
                </motion.div>
              )}
            </AnimatePresence>
            
            {!collapsed && (
              <Link href="/">
                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                  <LogOut className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </div>
        </div>

        <Button 
          variant="ghost" 
          size="icon" 
          className="absolute -right-4 top-5 h-8 w-8 rounded-full border border-border bg-background shadow-md z-50"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
        </Button>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative z-10">
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}