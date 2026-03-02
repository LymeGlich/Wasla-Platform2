import { useAuth } from "@/hooks/use-auth";
import { useBookings, useUpdateBookingStatus } from "@/hooks/use-bookings";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  Clock, 
  MessageSquare, 
  Video, 
  Phone, 
  CheckCircle, 
  XCircle,
  TrendingUp,
  Users,
  DollarSign,
  ArrowUpRight,
  Sparkles,
  Shield
} from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();
  const updateStatus = useUpdateBookingStatus();
  const { t, isRtl } = useI18n();

  if (authLoading || bookingsLoading) return <LoadingScreen />;
  if (!user) {
    window.location.href = '/api/login';
    return null;
  }

  const isHelper = user.userType === 'helper';
  
  const myRequests = bookings?.filter(b => b.seekerId === user.id) || [];
  const incomingRequests = bookings?.filter(b => b.helperId === user.id) || [];

  const handleStatusUpdate = (id: string, status: string) => {
    updateStatus.mutate({ id, status });
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'requested': return <Badge variant="outline" className="bg-amber-500/10 text-amber-600 border-amber-500/20 rounded-full font-bold px-4 py-1">{t('dashboard.pending')}</Badge>;
      case 'confirmed': return <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 rounded-full font-bold px-4 py-1">{t('dashboard.confirmed')}</Badge>;
      case 'completed': return <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 rounded-full font-bold px-4 py-1">{t('dashboard.completed')}</Badge>;
      case 'cancelled': return <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20 rounded-full font-bold px-4 py-1">{t('dashboard.cancelled')}</Badge>;
      default: return <Badge className="rounded-full font-bold px-4 py-1">{status}</Badge>;
    }
  };

  const getSessionIcon = (type: string) => {
    switch(type) {
      case 'video': return <Video className="h-4 w-4" />;
      case 'voice': return <Phone className="h-4 w-4" />;
      case 'chat': return <MessageSquare className="h-4 w-4" />;
      default: return <MessageSquare className="h-4 w-4" />;
    }
  };

  const totalEarnings = bookings?.reduce((acc, b) => b.status === 'completed' ? acc + b.price : acc, 0) || 0;
  const activeBookingsCount = bookings?.filter(b => b.status === 'confirmed' || b.status === 'requested').length || 0;

  const BookingCard = ({ booking, isIncoming }: { booking: any, isIncoming: boolean }) => (
    <motion.div
      initial={{ opacity: 0, x: isRtl ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card className="premium-card group border-none p-0">
        <CardContent className="p-0 flex flex-col md:flex-row">
          <div className={`md:w-48 bg-muted/20 p-8 flex flex-col items-center justify-center text-center ${isRtl ? 'border-l' : 'border-r'} border-border/30`}>
            <div className="h-16 w-16 rounded-2xl bg-white dark:bg-zinc-900 shadow-sm flex flex-col items-center justify-center mb-2">
              <span className="text-xs font-black text-primary uppercase">{format(new Date(booking.scheduledStart), 'MMM')}</span>
              <span className="text-2xl font-black">{format(new Date(booking.scheduledStart), 'dd')}</span>
            </div>
            <span className="text-sm font-bold text-muted-foreground">{format(new Date(booking.scheduledStart), 'hh:mm a')}</span>
          </div>
          
          <div className="flex-1 p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-xl font-black">
                    {isIncoming ? t('dashboard.sessionWithSeeker') : t('dashboard.sessionWithExpert')}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-secondary px-2.5 py-1 rounded-lg text-secondary-foreground border border-border/50">
                    {getSessionIcon(booking.sessionType)}
                    <span>{booking.sessionType}</span>
                  </div>
                </div>
                <p className="text-muted-foreground font-bold flex items-center gap-2 text-sm">
                  <Clock className="h-4 w-4 text-primary" /> {booking.durationMinutes} Minutes • {booking.price} EGP
                </p>
              </div>
              <div>{getStatusBadge(booking.status)}</div>
            </div>
            
            {booking.description && (
              <p className="text-muted-foreground text-sm line-clamp-2 mb-6 font-medium italic">
                "{booking.description}"
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              {isIncoming && booking.status === 'requested' && (
                <>
                  <Button 
                    onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                    className="rounded-xl font-black h-10 px-6 shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
                  >
                    <CheckCircle className={`h-4 w-4 ${isRtl ? 'ml-2' : 'mr-2'}`} /> Accept
                  </Button>
                  <Button 
                    onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                    variant="outline"
                    className="rounded-xl font-black h-10 px-6 text-destructive hover:bg-destructive hover:text-white border-destructive/20 transition-all"
                  >
                    <XCircle className={`h-4 w-4 ${isRtl ? 'ml-2' : 'mr-2'}`} /> Decline
                  </Button>
                </>
              )}

              {booking.status === 'confirmed' && (
                <Button 
                  onClick={() => handleStatusUpdate(booking.id, 'completed')}
                  className="rounded-xl font-black h-10 px-6 shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
                >
                  {t('dashboard.startSession')}
                </Button>
              )}
              
              {booking.status === 'completed' && (
                <Button variant="outline" className="rounded-xl font-black h-10 px-6 border-border/80 hover:bg-muted transition-all">{t('dashboard.receipt')}</Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-background/50 pb-20 pt-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-balance">
          <motion.div initial={{ opacity: 0, x: isRtl ? 20 : -20 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-4xl font-black tracking-tight mb-2 leading-tight">{t('dashboard.welcome')}, {user?.firstName}!</h1>
            <p className="text-muted-foreground font-medium">{t('dashboard.subtitle')}</p>
          </motion.div>
          <Button asChild className="rounded-2xl h-14 px-8 font-black shadow-xl shadow-primary/20 hover:shadow-primary/30 transition-all hover:-translate-y-1">
            <a href="/helpers">{t('dashboard.findExpert')}</a>
          </Button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { label: t('dashboard.activeSessions'), value: activeBookingsCount, icon: Clock, color: "text-primary", bg: "bg-primary/10" },
            { label: t('dashboard.totalSessions'), value: bookings?.length || 0, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
            { label: isHelper ? t('dashboard.totalEarnings') : t('dashboard.totalSpent'), value: `${totalEarnings} EGP`, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
            { label: t('dashboard.completionRate'), value: "98%", icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-500/10" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="rounded-[2.5rem] border-border/40 shadow-sm hover:shadow-md transition-all group overflow-hidden relative p-8 bg-card">
                <div className={`absolute top-0 ${isRtl ? 'left-0 rounded-br-[3.5rem]' : 'right-0 rounded-bl-[3.5rem]'} p-8 ${stat.bg} transition-transform group-hover:scale-110`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="space-y-2">
                  <p className="font-black uppercase tracking-[0.2em] text-[10px] text-muted-foreground">{stat.label}</p>
                  <p className="text-4xl font-black tracking-tighter">{stat.value}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2">
            <Tabs defaultValue={isHelper ? "incoming" : "requests"} className="w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 px-2 gap-4">
                <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
                  {t('dashboard.history')} <ArrowUpRight className={`h-5 w-5 text-muted-foreground ${isRtl ? 'rotate-[-90deg]' : ''}`} />
                </h2>
                <TabsList className="bg-secondary/50 p-1 rounded-2xl h-12 border border-border/50">
                  {isHelper && <TabsTrigger value="incoming" className="rounded-xl font-black px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm">{t('dashboard.incoming')}</TabsTrigger>}
                  <TabsTrigger value="requests" className="rounded-xl font-black px-6 data-[state=active]:bg-background data-[state=active]:shadow-sm">{t('dashboard.myBookings')}</TabsTrigger>
                </TabsList>
              </div>
              
              {isHelper && (
                <TabsContent value="incoming" className="space-y-6 focus-visible:outline-none">
                  {incomingRequests.length === 0 ? (
                    <Card className="rounded-[2.5rem] border-dashed border-2 py-20 text-center bg-transparent">
                      <div className="bg-muted h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Calendar className="h-10 w-10 text-muted-foreground" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">{t('dashboard.noIncoming')}</h3>
                      <p className="text-muted-foreground max-w-xs mx-auto font-medium italic">{t('dashboard.noIncomingDesc')}</p>
                    </Card>
                  ) : (
                    incomingRequests.map(booking => (
                      <BookingCard key={booking.id} booking={booking} isIncoming={true} />
                    ))
                  )}
                </TabsContent>
              )}

              <TabsContent value="requests" className="space-y-6 focus-visible:outline-none">
                {myRequests.length === 0 ? (
                  <Card className="rounded-[2.5rem] border-dashed border-2 py-20 text-center bg-transparent">
                    <div className="bg-muted h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Calendar className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{t('dashboard.noBookings')}</h3>
                    <p className="text-muted-foreground max-w-xs mx-auto mb-8 font-medium italic">{t('dashboard.noBookingsDesc')}</p>
                    <Button asChild className="rounded-2xl px-10 h-14 font-black shadow-lg">
                      <a href="/helpers">{t('dashboard.browseExperts')}</a>
                    </Button>
                  </Card>
                ) : (
                  myRequests.map(booking => (
                    <BookingCard key={booking.id} booking={booking} isIncoming={false} />
                  ))
                )}
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-10">
            <h2 className="text-2xl font-black tracking-tight px-2">{t('dashboard.management')}</h2>
            <Card className="rounded-[2.5rem] border-none bg-primary p-10 text-primary-foreground shadow-2xl shadow-primary/30 relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 h-40 w-40 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
              <div className="relative z-10">
                <Sparkles className="h-10 w-10 mb-6 opacity-80" />
                <h3 className="text-2xl font-black mb-3">{t('dashboard.premiumTitle')}</h3>
                <p className="text-primary-foreground/80 mb-8 font-medium leading-relaxed text-balance">{t('dashboard.premiumDesc')}</p>
                <Button variant="secondary" className="w-full rounded-2xl h-14 font-black shadow-lg active:scale-95 transition-all">
                  {t('dashboard.upgrade')}
                </Button>
              </div>
            </Card>
            
            <Card className="rounded-[2.5rem] border-border/40 p-10 shadow-sm bg-card/50 backdrop-blur-sm">
              <h3 className="text-xl font-black mb-8">{t('dashboard.resources')}</h3>
              <div className="space-y-4">
                {[
                  { label: "Community Forum", icon: MessageSquare },
                  { label: "Trust & Safety", icon: Shield },
                  { label: "Payment FAQ", icon: DollarSign },
                ].map(item => (
                  <Button key={item.label} variant="outline" className="w-full justify-start rounded-2xl h-14 px-5 gap-4 border-border/60 hover:bg-muted font-bold transition-all hover:border-primary/30 group">
                    <div className="h-8 w-8 rounded-lg bg-primary/5 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                      <item.icon className="h-4 w-4" />
                    </div>
                    {item.label}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
