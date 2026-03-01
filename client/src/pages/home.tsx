import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent -z-10" />
        <div className="absolute -top-[500px] -right-[500px] w-[1000px] h-[1000px] rounded-full bg-primary/5 blur-[120px] -z-10" />
        
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Empowering the MENA region
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
              Your Bridge to <span className="text-gradient">Local Expertise</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Wasla connects seekers with verified local experts for micro-assistance. 
              Whether you need programming help, academic tutoring, or business consulting, 
              find the right expert in minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
              <Button asChild size="lg" className="h-14 px-8 rounded-full text-base shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-0.5">
                <Link href="/helpers">
                  Find a Helper <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 rounded-full text-base bg-white/50 backdrop-blur-sm border-border hover:bg-white/80 transition-all">
                <Link href="/profile">
                  Become a Helper
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold">Why Choose Wasla?</h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">We provide a secure, localized, and efficient platform for knowledge exchange and micro-assistance.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="p-8 rounded-3xl bg-secondary/50 border border-border/50 hover:bg-secondary transition-colors duration-300">
              <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <Shield className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Verified Experts</h3>
              <p className="text-muted-foreground leading-relaxed">Every helper undergoes identity verification, ensuring a safe and trustworthy environment for your sessions.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-secondary/50 border border-border/50 hover:bg-secondary transition-colors duration-300">
              <div className="h-12 w-12 rounded-2xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-6">
                <Globe className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Localized Platform</h3>
              <p className="text-muted-foreground leading-relaxed">Built for the Egyptian market with support for local payment methods, Arabic language, and cultural nuances.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-secondary/50 border border-border/50 hover:bg-secondary transition-colors duration-300">
              <div className="h-12 w-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6">
                <Zap className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Booking</h3>
              <p className="text-muted-foreground leading-relaxed">Find an expert, choose a time, and book instantly. Get the help you need precisely when you need it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to share your knowledge?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Join thousands of experts already earning on Wasla. Set your own rates, work on your schedule, and help others succeed.
          </p>
          <Button asChild size="lg" className="h-14 px-10 rounded-full text-base shadow-xl hover:-translate-y-1 transition-all">
            <Link href="/api/login">Join as a Helper</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
