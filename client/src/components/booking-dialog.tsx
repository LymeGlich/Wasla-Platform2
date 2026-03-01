import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateBooking } from "@/hooks/use-bookings";
import { useToast } from "@/hooks/use-toast";
import { CalendarIcon, Clock, CreditCard } from "lucide-react";
import type { User } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";

export function BookingDialog({ helper, children }: { helper: User; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();
  const createBooking = useCreateBooking();

  const [sessionType, setSessionType] = useState<string>("video");
  const [duration, setDuration] = useState<string>("60");
  const [date, setDate] = useState<string>("");
  const [description, setDescription] = useState<string>("");

  const hourlyRate = helper.hourlyRate || 0;
  const calculatedPrice = (parseInt(duration) / 60) * hourlyRate;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({ title: "Login required", description: "Please log in to book a session", variant: "destructive" });
      return window.location.href = '/api/login';
    }

    if (!date) {
      toast({ title: "Date required", description: "Please select a date and time", variant: "destructive" });
      return;
    }

    createBooking.mutate({
      helperId: helper.id!,
      seekerId: user.id!,
      sessionType,
      durationMinutes: parseInt(duration),
      scheduledStart: new Date(date),
      price: calculatedPrice,
      description,
    }, {
      onSuccess: () => {
        toast({ title: "Booking requested!", description: "The helper will review your request shortly." });
        setOpen(false);
      },
      onError: (err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] p-6 rounded-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Book a Session</DialogTitle>
          <DialogDescription>
            Request a micro-assistance session with <span className="font-semibold text-foreground">{helper.firstName} {helper.lastName}</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Session Type</Label>
              <Select value={sessionType} onValueChange={setSessionType}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">Video Call</SelectItem>
                  <SelectItem value="voice">Voice Call</SelectItem>
                  <SelectItem value="chat">Text Chat</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Duration</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">30 Minutes</SelectItem>
                  <SelectItem value="60">1 Hour</SelectItem>
                  <SelectItem value="120">2 Hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Date & Time</Label>
            <div className="relative">
              <Input 
                type="datetime-local" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="pl-10 rounded-xl"
                required
              />
              <CalendarIcon className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-2">
            <Label>What do you need help with?</Label>
            <Textarea 
              placeholder="Briefly describe your requirements..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="resize-none rounded-xl h-24"
              required
            />
          </div>

          <div className="bg-secondary/50 p-4 rounded-2xl flex items-center justify-between border border-border">
            <div className="flex items-center gap-3 text-muted-foreground">
              <CreditCard className="h-5 w-5 text-primary" />
              <span className="font-medium">Estimated Price</span>
            </div>
            <span className="text-xl font-bold text-foreground">{calculatedPrice} EGP</span>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={createBooking.isPending}
              className="rounded-xl bg-gradient-to-r from-primary to-emerald-500 hover:shadow-lg hover:shadow-primary/25 transition-all"
            >
              {createBooking.isPending ? "Requesting..." : "Confirm Request"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
