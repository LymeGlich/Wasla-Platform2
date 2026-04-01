import { useHelpers } from "@/hooks/use-users";
import { BookingDialog } from "@/components/booking-dialog";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Search, Filter, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { useI18n } from "@/lib/i18n";

export default function HelpersPage() {
  const { data: helpers, isLoading } = useHelpers();
  const [searchTerm, setSearchTerm] = useState("");
  const { t, isRtl } = useI18n();

  if (isLoading) return <LoadingScreen />;

  const filteredHelpers = helpers?.filter((h) => 
    (h.firstName + " " + h.lastName).toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.skills?.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()))
  ) || [];

  return (
    <div className="min-h-screen bg-background/50 pb-20 pt-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="mb-16 text-center max-w-3xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-black text-[10px] uppercase tracking-[0.2em] border border-primary/20"
          >
            <Sparkles className="h-3 w-3" /> {t('helpers.verified')}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black tracking-tighter leading-tight"
          >
            {t('helpers.title')} <span className="text-gradient">{t('helpers.titleAccent')}</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground font-medium"
          >
            {t('helpers.subtitle')}
          </motion.p>
        </header>

        {/* Search & Filter Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col md:flex-row gap-4 mb-16 max-w-4xl mx-auto p-2 bg-card rounded-[2rem] shadow-xl shadow-primary/5 border border-border/40"
        >
          <div className="relative flex-1">
            <Search className={`absolute ${isRtl ? 'right-6' : 'left-6'} top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground`} />
            <Input 
              placeholder={t('helpers.search')} 
              className={`h-16 ${isRtl ? 'pr-14 pl-6' : 'pl-14 pr-6'} rounded-[1.5rem] border-none bg-transparent text-lg font-medium focus-visible:ring-0`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button className="h-16 px-10 rounded-[1.5rem] font-black text-lg gap-3 shadow-lg shadow-primary/20">
            <Filter className="h-5 w-5" /> {t('helpers.filter')}
          </Button>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredHelpers.map((helper, index) => (
              <motion.div 
                key={helper.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="modern-card h-full group">
                  <div className="modern-card-glass" />
                  <div className="modern-card-logo">
                    <div className="modern-card-circle" style={{ width: '170px' }} />
                    <div className="modern-card-circle" style={{ width: '140px', right: '10px', top: '10px' }} />
                    <div className="modern-card-circle" style={{ width: '110px', right: '17px', top: '17px' }} />
                    <div className="modern-card-circle" style={{ width: '80px', right: '23px', top: '23px' }} />
                  </div>
                  
                  <div className="modern-card-content">
                    <div className="flex flex-col items-center text-center gap-4 mb-4">
                      <Avatar className="h-24 w-24 border-4 border-white shadow-lg group-hover:scale-105 transition-all duration-500 ease-out rounded-[1.5rem]">
                        <AvatarImage src={helper.profileImageUrl || undefined} />
                        <AvatarFallback className="bg-white/20 text-white text-2xl font-black">
                          {helper.firstName?.[0] || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h3 className="modern-card-title text-xl">{helper.firstName} {helper.lastName}</h3>
                        <div className="flex items-center justify-center gap-1.5 text-white/90 text-sm font-bold">
                          <Star className="h-3 w-3 fill-white" /> 4.9
                        </div>
                      </div>
                    </div>
                    
                    <p className="modern-card-text text-center">
                      {helper.bio || "Ready to assist you with expertise and dedication!"}
                    </p>
                    
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {helper.skills?.slice(0, 3).map(skill => (
                        <span key={skill} className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white/20 text-white border border-white/30">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="modern-card-bottom">
                      <div className="text-white font-black">
                        <span className="text-lg">{helper.hourlyRate}</span>
                        <span className="text-xs ml-1">EGP/hr</span>
                      </div>
                      <BookingDialog helper={helper}>
                        <button className="modern-card-button">
                          {t('helpers.profile')} →
                        </button>
                      </BookingDialog>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredHelpers.length === 0 && (
          <div className="text-center py-32 border-2 border-dashed rounded-[3rem] mt-10">
            <div className="bg-muted h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-8">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-black mb-2">{t('helpers.noResults')}</h3>
            <p className="text-muted-foreground font-medium italic">{t('helpers.noResultsDesc')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
