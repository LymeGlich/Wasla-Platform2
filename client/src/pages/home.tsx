import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Shield, Zap } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function HomePage() {
  const { t, isRtl } = useI18n();
  const { scrollYProgress } = useScroll({ offset: ["start 0.3", "end 0.7"] });
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, 50]);
  const featuresY = useTransform(scrollYProgress, [0.2, 0.5], [60, -60]);
  const ctaScale = useTransform(scrollYProgress, [0.7, 1], [0.85, 1]);

  return (
    <div className="flex flex-col min-h-screen selection:bg-primary/20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-40 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full -z-10" style={{ filter: 'url(#wasla-texture)' }}>
          <filter id="wasla-texture">
            <feTurbulence result="noise" numOctaves={3} baseFrequency="0.6" type="turbulence" />
            <feSpecularLighting result="specular" lightingColor="#3dd4a7" specularExponent={20} specularConstant="0.85" surfaceScale={2.5} in="noise">
              <fePointLight z={120} y={120} x={120} />
            </feSpecularLighting>
            <feComposite result="litNoise" operator="over" in2="SourceGraphic" in="specular" />
            <feBlend mode="screen" in2="litNoise" in="SourceGraphic" />
          </filter>
          <rect width="100%" height="100%" fill="url(#wasla-gradient)" />
          <defs>
            <linearGradient id="wasla-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#0d2e26', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#1a5548', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#0f3a32', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
        </svg>
        <motion.div style={{ y: heroY }} className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-20 opacity-40 dark:opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary rounded-full blur-[120px] mix-blend-multiply filter animate-blob" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-300 rounded-full blur-[120px] mix-blend-multiply filter animate-blob animation-delay-2000" />
        </motion.div>
        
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
              {t('hero.badge')}
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-foreground leading-[1.1]">
              {t('hero.title')} <br /><span className="text-gradient">{t('hero.titleAccent')}</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
              {t('hero.subtitle')}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
              <Button asChild size="lg" className="h-16 px-10 rounded-2xl text-lg font-bold shadow-2xl shadow-primary/30 hover:shadow-primary/40 transition-all hover:-translate-y-1 active:scale-95">
                <Link href="/helpers">
                  {t('hero.find')} <ArrowRight className={`ml-2 h-6 w-6 ${isRtl ? 'rotate-180' : ''}`} />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-16 px-10 rounded-2xl text-lg font-bold bg-background/50 backdrop-blur-md border-border/80 hover:bg-background/80 transition-all hover:-translate-y-1 active:scale-95">
                <Link href="/profile">
                  {t('hero.become')}
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full -z-10" style={{ filter: 'url(#features-texture)' }}>
          <filter id="features-texture">
            <feTurbulence result="noise" numOctaves={3} baseFrequency="0.6" type="turbulence" />
            <feSpecularLighting result="specular" lightingColor="#3dd4a7" specularExponent={20} specularConstant="0.8" surfaceScale={2} in="noise">
              <fePointLight z={100} y={120} x={120} />
            </feSpecularLighting>
            <feComposite result="litNoise" operator="over" in2="SourceGraphic" in="specular" />
            <feBlend mode="screen" in2="litNoise" in="SourceGraphic" />
          </filter>
          <rect width="100%" height="100%" fill="url(#features-gradient)" />
          <defs>
            <linearGradient id="features-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#0e342d', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#1a5b50', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#114036', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 -z-10 opacity-25 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px] animate-blob" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/20 rounded-full blur-[100px] animate-blob animation-delay-2000" />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-teal-500/10 rounded-full blur-[80px] animate-blob animation-delay-4000" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">{t('features.title')}</h2>
            <p className="text-muted-foreground text-xl max-w-2xl mx-auto font-medium">{t('features.subtitle')}</p>
          </div>
          
          <motion.div style={{ y: featuresY }} className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
            {/* Card 1 - Verified */}
            <div className="modern-card h-72 group">
              <div className="modern-card-glass" />
              <div className="modern-card-logo">
                <div className="modern-card-circle" style={{ width: '140px' }} />
                <div className="modern-card-circle" style={{ width: '110px', right: '10px', top: '10px' }} />
                <div className="modern-card-circle" style={{ width: '80px', right: '17px', top: '17px' }} />
              </div>
              <div className="modern-card-content">
                <div className="h-14 w-14 rounded-3xl bg-white/20 text-white flex items-center justify-center mb-4 shadow-inner">
                  <Shield className="h-7 w-7" />
                </div>
                <h3 className="modern-card-title text-lg">{t('features.verified.title')}</h3>
                <p className="modern-card-text">{t('features.verified.desc')}</p>
              </div>
            </div>
            
            {/* Card 2 - Localized */}
            <div className="modern-card h-72 group">
              <div className="modern-card-glass" />
              <div className="modern-card-logo">
                <div className="modern-card-circle" style={{ width: '140px' }} />
                <div className="modern-card-circle" style={{ width: '110px', right: '10px', top: '10px' }} />
                <div className="modern-card-circle" style={{ width: '80px', right: '17px', top: '17px' }} />
              </div>
              <div className="modern-card-content">
                <div className="h-14 w-14 rounded-3xl bg-white/20 text-white flex items-center justify-center mb-4 shadow-inner">
                  <Globe className="h-7 w-7" />
                </div>
                <h3 className="modern-card-title text-lg">{t('features.localized.title')}</h3>
                <p className="modern-card-text">{t('features.localized.desc')}</p>
              </div>
            </div>
            
            {/* Card 3 - Instant */}
            <div className="modern-card h-72 group">
              <div className="modern-card-glass" />
              <div className="modern-card-logo">
                <div className="modern-card-circle" style={{ width: '140px' }} />
                <div className="modern-card-circle" style={{ width: '110px', right: '10px', top: '10px' }} />
                <div className="modern-card-circle" style={{ width: '80px', right: '17px', top: '17px' }} />
              </div>
              <div className="modern-card-content">
                <div className="h-14 w-14 rounded-3xl bg-white/20 text-white flex items-center justify-center mb-4 shadow-inner">
                  <Zap className="h-7 w-7" />
                </div>
                <h3 className="modern-card-title text-lg">{t('features.instant.title')}</h3>
                <p className="modern-card-text">{t('features.instant.desc')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full -z-10" style={{ filter: 'url(#cta-texture)' }}>
          <filter id="cta-texture">
            <feTurbulence result="noise" numOctaves={3} baseFrequency="0.6" type="turbulence" />
            <feSpecularLighting result="specular" lightingColor="#3dd4a7" specularExponent={20} specularConstant="0.85" surfaceScale={2.5} in="noise">
              <fePointLight z={120} y={120} x={120} />
            </feSpecularLighting>
            <feComposite result="litNoise" operator="over" in2="SourceGraphic" in="specular" />
            <feBlend mode="screen" in2="litNoise" in="SourceGraphic" />
          </filter>
          <rect width="100%" height="100%" fill="url(#cta-gradient)" />
          <defs>
            <linearGradient id="cta-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#0d2e26', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#1a5548', stopOpacity: 1 }} />
            </linearGradient>
          </defs>
        </svg>
        <motion.div style={{ scale: ctaScale }} className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">{t('cta.title')}</h2>
            <p className="text-xl text-muted-foreground mb-12 font-medium leading-relaxed">
              {t('cta.subtitle')}
            </p>
            <Button asChild size="lg" className="h-16 px-12 rounded-[1.5rem] text-lg font-black shadow-2xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-1 active:scale-95 transition-all">
              <Link href="/api/login">{t('cta.button')}</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
