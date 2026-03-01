import { Switch, Route, Link } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Navbar } from "@/components/layout/Navbar";
import HomePage from "@/pages/home";
import HelpersPage from "@/pages/helpers";
import DashboardPage from "@/pages/dashboard";
import ProfilePage from "@/pages/profile";

function Router() {
  return (
    <div className="min-h-screen flex flex-col flex-1">
      <Navbar />
      <main className="flex-1 w-full">
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/helpers" component={HelpersPage} />
          <Route path="/dashboard" component={DashboardPage} />
          <Route path="/profile" component={ProfilePage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex flex-col items-center md:items-start gap-4">
              <Link href="/" className="font-black text-2xl tracking-tighter text-gradient">
                Wasla
              </Link>
              <p className="text-muted-foreground text-sm max-w-xs text-center md:text-left font-medium">
                The MENA region's leading micro-assistance platform for verified local expertise.
              </p>
            </div>
            <div className="flex gap-10 text-sm font-bold text-muted-foreground/80">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <Link href="/helpers" className="hover:text-primary transition-colors">Find Helpers</Link>
              <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-border/40 text-center text-muted-foreground text-xs font-medium">
            <p>© {new Date().getFullYear()} Wasla Platform. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
