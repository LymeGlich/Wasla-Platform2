import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(161,242,201,0.15),rgba(255,255,255,0))] -z-10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-20 opacity-30 dark:opacity-10">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary rounded-full blur-[120px] mix-blend-multiply filter animate-blob" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-300 rounded-full blur-[120px] mix-blend-multiply filter animate-blob animation-delay-2000" />
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto space-y-10"
          >
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/10 text-primary font-semibold text-xs tracking-wider uppercase border border-primary/20 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Empowering the MENA region
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-foreground leading-[1.1]">
              Your Bridge to <br /><span className="text-gradient">Local Expertise</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
              Wasla connects seekers with verified local experts for micro-assistance. 
              Find the right expert in minutes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl text-lg font-bold shadow-2xl shadow-primary/30 hover:shadow-primary/40 transition-all hover:-translate-y-1 active:scale-95">
                <Link href="/helpers">
                  Find a Helper <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-16 px-10 rounded-2xl text-lg font-bold bg-background/50 backdrop-blur-md border-border/80 hover:bg-background/80 transition-all hover:-translate-y-1 active:scale-95">
                <Link href="/profile">
                  Become a Helper
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 bg-secondary/30 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Why Choose Wasla?</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">We provide a secure, localized, and efficient platform for knowledge exchange and micro-assistance.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] depth-layer-1 hover:depth-layer-2 transition-all duration-500"
            >
              <div className="h-16 w-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mb-8 shadow-inner">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-black mb-4">Verified Experts</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Every helper undergoes identity verification, ensuring a safe and trustworthy environment for your sessions.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] depth-layer-1 hover:depth-layer-2 transition-all duration-500"
            >
              <div className="h-16 w-16 rounded-3xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-8 shadow-inner">
                <Globe className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-black mb-4">Localized Platform</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Built for the Egyptian market with support for local payment methods, Arabic language, and cultural nuances.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] depth-layer-1 hover:depth-layer-2 transition-all duration-500"
            >
              <div className="h-16 w-16 rounded-3xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-8 shadow-inner">
                <Zap className="h-8 w-8" />
              </div>
              <h3 className="text-2xl font-black mb-4">Instant Booking</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">Find an expert, choose a time, and book instantly. Get the help you need precisely when you need it.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10" />
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">Ready to share <br/>your knowledge?</h2>
            <p className="text-xl text-muted-foreground mb-12 font-medium leading-relaxed">
              Join thousands of experts already earning on Wasla. Set your own rates, work on your schedule, and help others succeed.
            </p>
            <Button asChild size="lg" className="h-16 px-12 rounded-[1.5rem] text-lg font-black shadow-2xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-1 active:scale-95 transition-all">
              <Link href="/api/login">Join as a Helper</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
