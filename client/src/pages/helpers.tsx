import { useHelpers } from "@/hooks/use-users";
import { BookingDialog } from "@/components/booking-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Star, Clock, Briefcase, Search, Filter, Sparkles, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/components/ui/loading-screen";

export default function HelpersPage() {
  const { data: helpers, isLoading } = useHelpers();
  const [searchTerm, setSearchTerm] = useState("");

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
            <Sparkles className="h-3 w-3" /> Expert Directory
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-black tracking-tighter leading-tight"
          >
            Find the Perfect <span className="text-gradient">Local Expert</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-muted-foreground font-medium"
          >
            Connect with verified professionals for personalized 1-on-1 micro-assistance sessions.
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
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by name, skill, or expertise..." 
              className="h-16 pl-14 pr-6 rounded-[1.5rem] border-none bg-transparent text-lg font-medium focus-visible:ring-0"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button className="h-16 px-10 rounded-[1.5rem] font-black text-lg gap-3 shadow-lg shadow-primary/20">
            <Filter className="h-5 w-5" /> Filter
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
                <Card className="h-full flex flex-col rounded-[2.5rem] overflow-hidden border-border/40 shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-500 group bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-4 pt-10 px-8 relative">
                    <div className="absolute top-6 right-6 bg-primary/10 text-primary text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-primary/20">
                      <Star className="h-3 w-3 fill-current" /> 4.9
                    </div>
                    <div className="flex flex-col items-center text-center gap-6">
                      <Avatar className="h-28 w-28 border-4 border-background shadow-xl group-hover:scale-105 transition-all duration-500 ease-out rounded-[1.5rem]">
                        <AvatarImage src={helper.profileImageUrl || undefined} />
                        <AvatarFallback className="bg-primary/5 text-primary text-3xl font-black">
                          {helper.firstName?.[0] || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <h3 className="font-black text-2xl tracking-tight leading-tight">{helper.firstName} {helper.lastName}</h3>
                        <p className="text-primary font-bold flex items-center justify-center gap-1.5 text-sm">
                          <Briefcase className="h-4 w-4" /> 
                          {helper.hourlyRate} EGP / hour
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="px-8 flex-1 text-center">
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-8 font-medium italic">
                      "{helper.bio || "No biography provided. This helper is ready to assist you!"}"
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {helper.skills?.slice(0, 3).map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-primary/5 text-primary/80 border border-primary/10 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-lg">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="px-8 pb-10 pt-6">
                    <BookingDialog helper={helper}>
                      <Button className="w-full rounded-2xl h-14 font-black tracking-tight text-lg shadow-xl shadow-primary/10 transition-all active:scale-95 group-hover:-translate-y-1">
                        Book Session <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </BookingDialog>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredHelpers.length === 0 && (
          <div className="text-center py-32 border-2 border-dashed rounded-[3rem] mt-10">
            <div className="bg-muted h-24 w-24 rounded-full flex items-center justify-center mx-auto mb-8">
              <Search className="h-10 w-10 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-black mb-2">No experts found</h3>
            <p className="text-muted-foreground font-medium italic">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </div>
    </div>
  );
}
