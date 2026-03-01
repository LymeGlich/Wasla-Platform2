import { useAuth } from "@/hooks/use-auth";
import { useBookings, useUpdateBookingStatus } from "@/hooks/use-bookings";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MessageSquare, Video, Phone, CheckCircle, XCircle } from "lucide-react";
import { format } from "date-fns";

export default function DashboardPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { data: bookings, isLoading: bookingsLoading } = useBookings();
  const updateStatus = useUpdateBookingStatus();

  if (authLoading || bookingsLoading) return <LoadingScreen />;
  if (!user) {
    window.location.href = '/api/login';
    return null;
  }

  const isHelper = user.userType === 'helper';
  
  // Split bookings based on role
  const myRequests = bookings?.filter(b => b.seekerId === user.id) || [];
  const incomingRequests = bookings?.filter(b => b.helperId === user.id) || [];

  const handleStatusUpdate = (id: string, status: string) => {
    updateStatus.mutate({ id, status });
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'requested': return <Badge variant="outline" className="bg-amber-500/10 text-amber-600 hover:bg-amber-500/20 border-amber-500/20">Pending</Badge>;
      case 'confirmed': return <Badge variant="outline" className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20">Confirmed</Badge>;
      case 'completed': return <Badge variant="outline" className="bg-blue-500/10 text-blue-600 hover:bg-blue-500/20 border-blue-500/20">Completed</Badge>;
      case 'cancelled': return <Badge variant="outline" className="bg-destructive/10 text-destructive hover:bg-destructive/20 border-destructive/20">Cancelled</Badge>;
      default: return <Badge>{status}</Badge>;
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

  const BookingCard = ({ booking, isIncoming }: { booking: any, isIncoming: boolean }) => (
    <Card className="rounded-2xl border-border/50 shadow-sm hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {getStatusBadge(booking.status)}
              <div className="flex items-center gap-1.5 text-sm font-medium bg-secondary px-2.5 py-1 rounded-md text-secondary-foreground">
                {getSessionIcon(booking.sessionType)}
                <span className="capitalize">{booking.sessionType}</span>
              </div>
              <span className="text-sm font-bold text-foreground">{booking.price} EGP</span>
            </div>
            
            <h4 className="font-semibold text-lg">
              {isIncoming ? `Session requested by Seeker` : `Session with Helper`}
            </h4>
            
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {format(new Date(booking.scheduledStart), "PPP")}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {format(new Date(booking.scheduledStart), "p")} ({booking.durationMinutes} min)
              </div>
            </div>
            
            {booking.description && (
              <p className="text-sm bg-muted/30 p-3 rounded-xl text-muted-foreground mt-2 border border-border/50">
                "{booking.description}"
              </p>
            )}
          </div>

          {isIncoming && booking.status === 'requested' && (
            <div className="flex flex-col gap-2 min-w-[140px]">
              <Button 
                onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                className="rounded-xl w-full bg-primary hover:bg-primary/90"
              >
                <CheckCircle className="h-4 w-4 mr-2" /> Accept
              </Button>
              <Button 
                onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                variant="outline"
                className="rounded-xl w-full text-destructive hover:bg-destructive hover:text-destructive-foreground border-destructive/20"
              >
                <XCircle className="h-4 w-4 mr-2" /> Decline
              </Button>
            </div>
          )}

          {booking.status === 'confirmed' && (
            <div className="flex flex-col gap-2 min-w-[140px]">
              <Button 
                onClick={() => handleStatusUpdate(booking.id, 'completed')}
                variant="secondary"
                className="rounded-xl w-full"
              >
                Mark Completed
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background/50 pb-20">
      <div className="bg-card border-b border-border/50 py-10">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Manage your sessions and track your history.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 pt-10 max-w-5xl">
        <Tabs defaultValue={isHelper ? "incoming" : "requests"} className="w-full">
          <TabsList className="grid w-full md:w-auto grid-cols-2 mb-8 h-12 bg-secondary/50 p-1 rounded-xl">
            {isHelper && <TabsTrigger value="incoming" className="rounded-lg font-medium">Incoming Requests</TabsTrigger>}
            <TabsTrigger value="requests" className="rounded-lg font-medium">My Bookings</TabsTrigger>
          </TabsList>
          
          {isHelper && (
            <TabsContent value="incoming" className="space-y-4">
              {incomingRequests.length === 0 ? (
                <div className="text-center py-20 border border-dashed rounded-3xl bg-card">
                  <p className="text-muted-foreground">You have no incoming session requests yet.</p>
                </div>
              ) : (
                incomingRequests.map(booking => (
                  <BookingCard key={booking.id} booking={booking} isIncoming={true} />
                ))
              )}
            </TabsContent>
          )}

          <TabsContent value="requests" className="space-y-4">
            {myRequests.length === 0 ? (
              <div className="text-center py-20 border border-dashed rounded-3xl bg-card">
                <p className="text-muted-foreground">You haven't booked any sessions yet.</p>
                <Button asChild className="mt-4 rounded-xl">
                  <a href="/helpers">Find a Helper</a>
                </Button>
              </div>
            ) : (
              myRequests.map(booking => (
                <BookingCard key={booking.id} booking={booking} isIncoming={false} />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
