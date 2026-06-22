import { Link, useLocation } from "wouter";
import {
  LayoutDashboard,
  Sliders,
  History,
  Download,
  CreditCard,
  Settings,
  LifeBuoy,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  Command,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard",   href: "/dashboard" },
    { icon: Sliders,         label: "Image Studio", href: "/dashboard/studio" },
    { icon: History,         label: "History",      href: "/dashboard/history" },
    { icon: Download,        label: "Downloads",    href: "/dashboard/downloads" },
    { icon: CreditCard,      label: "Pricing",      href: "/dashboard/pricing" },
    { icon: Settings,        label: "Settings",     href: "/dashboard/settings" },
    { icon: LifeBuoy,        label: "Support",      href: "/dashboard/support" },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* ── Sidebar ── */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 64 : 240 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="flex-shrink-0 border-r border-border bg-card flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="h-16 flex items-center px-3 border-b border-border justify-between flex-shrink-0">
          <div className="flex items-center gap-3 overflow-hidden min-w-0">
            <div className="h-8 w-8 rounded-lg bg-primary flex-shrink-0 flex items-center justify-center text-primary-foreground">
              <Command className="h-5 w-5" />
            </div>
            <AnimatePresence initial={false}>
              {!collapsed && (
                <motion.span
                  key="label"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.15 }}
                  className="font-bold tracking-tight whitespace-nowrap overflow-hidden"
                >
                  Image Studio
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* Collapse toggle — inside the header, always visible */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 flex-shrink-0 text-muted-foreground hover:text-foreground"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Nav items */}
        <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto overflow-x-hidden">
          {navItems.map((item, i) => {
            const isActive = location === item.href;
            return (
              <Link key={i} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer relative group",
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                  title={collapsed ? item.label : undefined}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-nav"
                      className="absolute left-0 top-1 bottom-1 w-0.5 bg-primary rounded-r-full"
                    />
                  )}
                  <item.icon
                    className={cn(
                      "h-5 w-5 flex-shrink-0",
                      isActive ? "text-primary" : ""
                    )}
                  />
                  <AnimatePresence initial={false}>
                    {!collapsed && (
                      <motion.span
                        key={item.label}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.1 }}
                        className="whitespace-nowrap overflow-hidden"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="flex-shrink-0 p-3 border-t border-border">
          <div
            className={cn(
              "flex items-center gap-3",
              collapsed ? "justify-center" : ""
            )}
          >
            <Avatar className="h-9 w-9 flex-shrink-0 border border-border">
              <AvatarFallback className="bg-primary/20 text-primary text-sm">
                AC
              </AvatarFallback>
            </Avatar>

            <AnimatePresence initial={false}>
              {!collapsed && (
                <motion.div
                  key="userinfo"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="flex-1 overflow-hidden min-w-0"
                >
                  <p className="text-sm font-medium leading-none truncate">Alex Chen</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Pro Plan</p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence initial={false}>
              {!collapsed && (
                <motion.div
                  key="logout"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.1 }}
                  className="flex-shrink-0"
                >
                  <Link href="/">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-foreground"
                      title="Log out"
                    >
                      <LogOut className="h-4 w-4" />
                    </Button>
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.aside>

      {/* ── Main content ── */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
