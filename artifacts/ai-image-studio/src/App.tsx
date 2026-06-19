import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect } from "react";

import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import ForgotPassword from "@/pages/ForgotPassword";
import DashboardLayout from "@/pages/dashboard/Layout";
import DashboardHome from "@/pages/dashboard/Home";
import Studio from "@/pages/dashboard/Studio";
import History from "@/pages/dashboard/History";
import Downloads from "@/pages/dashboard/Downloads";
import Pricing from "@/pages/dashboard/Pricing";
import Settings from "@/pages/dashboard/Settings";
import Support from "@/pages/dashboard/Support";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Landing} />
      <Route path="/login" component={Login} />
      <Route path="/register" component={Register} />
      <Route path="/forgot-password" component={ForgotPassword} />
      
      <Route path="/dashboard" component={() => <DashboardLayout><DashboardHome /></DashboardLayout>} />
      <Route path="/dashboard/studio" component={() => <DashboardLayout><Studio /></DashboardLayout>} />
      <Route path="/dashboard/history" component={() => <DashboardLayout><History /></DashboardLayout>} />
      <Route path="/dashboard/downloads" component={() => <DashboardLayout><Downloads /></DashboardLayout>} />
      <Route path="/dashboard/pricing" component={() => <DashboardLayout><Pricing /></DashboardLayout>} />
      <Route path="/dashboard/settings" component={() => <DashboardLayout><Settings /></DashboardLayout>} />
      <Route path="/dashboard/support" component={() => <DashboardLayout><Support /></DashboardLayout>} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;