import { useHelpers } from "@/hooks/use-users";
import { BookingDialog } from "@/components/booking-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Star, Clock, Briefcase, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { motion } from "framer-motion";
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
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-card border-b border-border/50 py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Find Your Expert</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Browse our community of verified helpers and book a session that fits your schedule.
          </p>
          
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
            <Input 
              className="pl-12 h-12 rounded-full text-base shadow-sm border-border/80 focus-visible:ring-primary/20"
              placeholder="Search by name or skill (e.g. Programming, Arabic)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-12">
        {filteredHelpers.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">No helpers found</h3>
            <p className="text-muted-foreground">Try adjusting your search terms to find more experts.</p>
          </div>
        ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredHelpers.map((helper, index) => (
              <motion.div 
                key={helper.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Card className="h-full flex flex-col rounded-[2.5rem] overflow-hidden border-border/40 shadow-sm hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-500 group bg-card/50 backdrop-blur-sm">
                  <CardHeader className="pb-4 pt-10 px-8 relative">
                    <div className="absolute top-6 right-6 bg-primary/10 text-primary text-[10px] font-black tracking-widest uppercase px-3 py-1.5 rounded-full flex items-center gap-1.5 border border-primary/20">
                      <Star className="h-3 w-3 fill-current" /> 4.9
                    </div>
                    <div className="flex flex-col items-center text-center gap-6">
                      <Avatar className="h-28 w-28 border-4 border-background shadow-xl group-hover:scale-105 transition-all duration-500 ease-out">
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
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-8 font-medium">
                      {helper.bio || "No biography provided. This helper is ready to assist you!"}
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
                      <Button className="w-full rounded-2xl h-14 font-black tracking-tight text-lg shadow-xl shadow-primary/10 transition-all active:scale-95">
                        Book Session
                      </Button>
                    </BookingDialog>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
