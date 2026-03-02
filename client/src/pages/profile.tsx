import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth } from "@/hooks/use-auth";
import { useUpdateProfile } from "@/hooks/use-users";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { UserCircle, Shield, CreditCard, Bell, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

// Frontend specific schema matching backend requirements
const profileSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  userType: z.string(),
  bio: z.string().optional(),
  skills: z.string().optional(), // We'll parse this to array
  hourlyRate: z.coerce.number().optional(),
  profileImageUrl: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();
  const { t } = useI18n();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      userType: "seeker",
      bio: "",
      skills: "",
      hourlyRate: 0,
      profileImageUrl: "",
    },
  });

  useEffect(() => {
    if (user) {
      form.reset({
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        userType: user.userType || "seeker",
        bio: user.bio || "",
        skills: user.skills?.join(", ") || "",
        hourlyRate: user.hourlyRate || 0,
        profileImageUrl: user.profileImageUrl || "",
      });
    }
  }, [user, form]);

  if (isLoading) return <LoadingScreen />;
  if (!user) {
    window.location.href = '/api/login';
    return null;
  }

  const onSubmit = (data: ProfileFormValues) => {
    const parsedSkills = data.skills 
      ? data.skills.split(",").map(s => s.trim()).filter(Boolean) 
      : [];

    updateProfile.mutate({
      ...data,
      skills: parsedSkills,
    }, {
      onSuccess: () => {
        toast({ title: "Success", description: t('profile.success') });
      },
      onError: (error) => {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      }
    });
  };

  const isHelper = form.watch("userType") === "helper";

  return (
    <div className="min-h-screen bg-background/50 pb-20 pt-10">
      <div className="container mx-auto px-4 max-w-5xl">
        <header className="mb-12">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-black tracking-tight mb-2">{t('profile.title')}</h1>
            <p className="text-muted-foreground font-medium">{t('profile.subtitle')}</p>
          </motion.div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-2">
            {[
              { label: t('profile.general'), icon: UserCircle, active: true },
              { label: t('profile.security'), icon: Shield, active: false },
              { label: t('profile.payments'), icon: CreditCard, active: false },
              { label: t('profile.notifications'), icon: Bell, active: false },
            ].map((item) => (
              <Button
                key={item.label}
                variant={item.active ? "secondary" : "ghost"}
                className={`w-full justify-start rounded-xl h-12 px-4 gap-3 font-bold transition-all ${item.active ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:text-foreground'}`}
              >
                <item.icon className="h-5 w-5" /> {item.label}
              </Button>
            ))}
          </div>

          <div className="lg:col-span-3">
            <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
              <Card className="rounded-[2.5rem] border-border/40 shadow-xl shadow-primary/5 overflow-hidden bg-card/50 backdrop-blur-sm">
                <CardHeader className="p-8 pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <Sparkles className="h-6 w-6 text-primary" />
                    <CardTitle className="text-2xl font-black tracking-tight">{t('profile.publicProfile')}</CardTitle>
                  </div>
                  <CardDescription className="font-medium">{t('profile.profileDesc')}</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <FormField
                          control={form.control}
                          name="firstName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">{t('profile.firstName')}</FormLabel>
                              <FormControl>
                                <Input {...field} className="rounded-xl h-12 bg-background/50 border-border/80 font-bold" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="lastName"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">{t('profile.lastName')}</FormLabel>
                              <FormControl>
                                <Input {...field} className="rounded-xl h-12 bg-background/50 border-border/80 font-bold" />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="userType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">{t('profile.role')}</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="rounded-xl h-12 bg-background/50 border-border/80 font-bold">
                                  <SelectValue placeholder="Select account type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="rounded-xl">
                                <SelectItem value="seeker">{t('profile.seeker')}</SelectItem>
                                <SelectItem value="helper">{t('profile.helper')}</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="profileImageUrl"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="font-black text-[10px] uppercase tracking-widest text-muted-foreground">{t('profile.avatar')}</FormLabel>
                            <FormControl>
                              <Input {...field} placeholder="https://..." className="rounded-xl h-12 bg-background/50 border-border/80 font-bold" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {isHelper && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8 p-8 bg-primary/5 rounded-[2rem] border border-primary/10">
                          <h3 className="font-black text-lg text-primary tracking-tight">{t('profile.helperConfig')}</h3>
                          <FormField
                            control={form.control}
                            name="bio"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-black text-[10px] uppercase tracking-widest text-primary/70">{t('profile.bio')}</FormLabel>
                                <FormControl>
                                  <Textarea {...field} className="rounded-2xl min-h-[120px] bg-background border-border/80 font-medium resize-none p-4" />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="skills"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="font-black text-[10px] uppercase tracking-widest text-primary/70">{t('profile.expertise')}</FormLabel>
                                  <FormControl>
                                    <Input {...field} placeholder="React, Math, Physics" className="rounded-xl h-12 bg-background border-border/80 font-bold" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="hourlyRate"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="font-black text-[10px] uppercase tracking-widest text-primary/70">{t('profile.rate')}</FormLabel>
                                  <FormControl>
                                    <Input type="number" {...field} className="rounded-xl h-12 bg-background border-border/80 font-bold" />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>
                        </motion.div>
                      )}

                      <div className="flex justify-end pt-4">
                        <Button 
                          type="submit" 
                          disabled={updateProfile.isPending}
                          className="rounded-2xl px-10 h-14 font-black text-lg shadow-xl shadow-primary/20 hover:shadow-primary/30 active:scale-95 transition-all"
                        >
                          {updateProfile.isPending ? t('profile.saving') : t('profile.save')}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
