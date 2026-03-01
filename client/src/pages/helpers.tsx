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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHelpers.map((helper, index) => (
              <motion.div 
                key={helper.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col rounded-3xl overflow-hidden border-border/50 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 group">
                  <CardHeader className="pb-4 pt-6 px-6 relative">
                    <div className="absolute top-4 right-4 bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="h-3 w-3 fill-current" /> 4.9
                    </div>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16 border-2 border-background shadow-sm group-hover:scale-105 transition-transform">
                        <AvatarImage src={helper.profileImageUrl || undefined} />
                        <AvatarFallback className="bg-primary/5 text-primary text-xl">
                          {helper.firstName?.[0] || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-bold text-lg leading-tight">{helper.firstName} {helper.lastName}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <Briefcase className="h-3.5 w-3.5" /> 
                          {helper.hourlyRate} EGP / hour
                        </p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="px-6 flex-1">
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {helper.bio || "No biography provided. This helper is ready to assist you!"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {helper.skills?.slice(0, 3).map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-secondary/50 text-secondary-foreground font-medium rounded-md">
                          {skill}
                        </Badge>
                      ))}
                      {(helper.skills?.length || 0) > 3 && (
                        <Badge variant="outline" className="rounded-md">+{helper.skills!.length - 3}</Badge>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="px-6 pb-6 pt-4 border-t border-border/30 bg-muted/20">
                    <BookingDialog helper={helper}>
                      <Button className="w-full rounded-xl h-11 bg-foreground text-background hover:bg-primary transition-colors">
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
