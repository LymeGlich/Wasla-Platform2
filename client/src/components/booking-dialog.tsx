import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateBooking } from "@/hooks/use-bookings";
import { useToast } from "@/hooks/use-toast";
import { CalendarIcon, Clock, CreditCard, Sparkles, Video, Phone, MessageSquare } from "lucide-react";
import type { User } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function BookingDialog({ helper, children }: { helper: User; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();
  const { t, isRtl } = useI18n();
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
        toast({ title: t('booking.success'), description: t('booking.successDesc') });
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
      <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-none shadow-2xl p-0 overflow-hidden bg-card">
        <div className="bg-primary/5 p-8 pb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <DialogHeader className="p-0 text-left">
              <DialogTitle className="text-2xl font-black tracking-tight">{t('booking.title')}</DialogTitle>
              <DialogDescription className="font-medium">
                {t('booking.subtitle')} {helper.firstName}
              </DialogDescription>
            </DialogHeader>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 pt-2 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">{t('booking.type')}</Label>
              <Select value={sessionType} onValueChange={setSessionType}>
                <SelectTrigger className="h-12 rounded-xl bg-background/50 border-border/80 font-bold">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="video" className="rounded-lg font-bold py-3"><div className="flex items-center gap-2"><Video className="h-4 w-4" /> {t('booking.video')}</div></SelectItem>
                  <SelectItem value="voice" className="rounded-lg font-bold py-3"><div className="flex items-center gap-2"><Phone className="h-4 w-4" /> {t('booking.voice')}</div></SelectItem>
                  <SelectItem value="chat" className="rounded-lg font-bold py-3"><div className="flex items-center gap-2"><MessageSquare className="h-4 w-4" /> {t('booking.chat')}</div></SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">Duration</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger className="h-12 rounded-xl bg-background/50 border-border/80 font-bold">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="30" className="rounded-lg font-bold py-3">30 Minutes</SelectItem>
                  <SelectItem value="60" className="rounded-lg font-bold py-3">1 Hour</SelectItem>
                  <SelectItem value="120" className="rounded-lg font-bold py-3">2 Hours</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">{t('booking.date')}</Label>
            <div className="relative">
              <Input 
                type="datetime-local" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={cn(
                  "h-12 rounded-xl bg-background/50 border-border/80 font-bold",
                  isRtl ? "pr-10" : "pl-10"
                )}
                required
              />
              <CalendarIcon className={cn("absolute top-3.5 h-5 w-5 text-muted-foreground opacity-50", isRtl ? "right-3" : "left-3")} />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">{t('booking.description')}</Label>
            <Textarea 
              placeholder={t('booking.descriptionPlaceholder')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-2xl min-h-[100px] bg-background/50 border-border/80 font-medium resize-none p-4"
              required
            />
          </div>

          <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-primary/70">{t('booking.price')}</p>
              <p className="text-2xl font-black tracking-tighter">{calculatedPrice} <span className="text-sm font-bold text-muted-foreground">EGP</span></p>
            </div>
            <div className="flex gap-3">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)} className="rounded-xl font-bold">{t('booking.cancel')}</Button>
              <Button 
                type="submit" 
                disabled={createBooking.isPending}
                className="rounded-xl h-12 px-8 font-black shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-95"
              >
                {createBooking.isPending ? t('booking.booking') : t('booking.submit')}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
