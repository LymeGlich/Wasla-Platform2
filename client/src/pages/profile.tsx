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
import { UserCircle } from "lucide-react";

// Frontend specific schema matching backend requirements
const profileSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  userType: z.string(),
  bio: z.string().optional(),
  skills: z.string().optional(), // We'll parse this to array
  hourlyRate: z.coerce.number().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

export default function ProfilePage() {
  const { user, isLoading } = useAuth();
  const updateProfile = useUpdateProfile();
  const { toast } = useToast();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      userType: "seeker",
      bio: "",
      skills: "",
      hourlyRate: 0,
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
      });
    }
  }, [user, form]);

  if (isLoading) return <LoadingScreen />;
  if (!user) {
    window.location.href = '/api/login';
    return null;
  }

  const onSubmit = (data: ProfileFormValues) => {
    // Transform skills back to array
    const parsedSkills = data.skills 
      ? data.skills.split(",").map(s => s.trim()).filter(Boolean) 
      : [];

    updateProfile.mutate({
      firstName: data.firstName,
      lastName: data.lastName,
      userType: data.userType,
      bio: data.bio,
      skills: parsedSkills,
      hourlyRate: data.hourlyRate,
    }, {
      onSuccess: () => {
        toast({ title: "Success", description: "Profile updated successfully!" });
      },
      onError: (error) => {
        toast({ title: "Error", description: error.message, variant: "destructive" });
      }
    });
  };

  const isHelper = form.watch("userType") === "helper";

  return (
    <div className="min-h-screen bg-background/50 py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
            <UserCircle className="h-8 w-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Profile Settings</h1>
            <p className="text-muted-foreground">Manage your personal information and preferences.</p>
          </div>
        </div>

        <Card className="rounded-3xl border-border/50 shadow-sm overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary/20 to-emerald-500/20" />
          <CardContent className="px-8 pt-8 pb-10">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Ahmed" className="rounded-xl bg-muted/20" {...field} />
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
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Hassan" className="rounded-xl bg-muted/20" {...field} />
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
                      <FormLabel>Account Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="rounded-xl bg-muted/20">
                            <SelectValue placeholder="Select account type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="seeker">Seeker (Looking for help)</SelectItem>
                          <SelectItem value="helper">Helper (Providing help)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormDescription>
                        Helpers appear in the public directory and can receive booking requests.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {isHelper && (
                  <div className="space-y-8 p-6 bg-secondary/30 rounded-2xl border border-border/50">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      Helper Details
                      <span className="text-xs font-normal bg-primary/10 text-primary px-2 py-0.5 rounded-full">Public</span>
                    </h3>
                    
                    <FormField
                      control={form.control}
                      name="bio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Professional Bio</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell seekers about your experience and expertise..." 
                              className="rounded-xl h-24 bg-background" 
                              {...field} 
                            />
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
                            <FormLabel>Skills (Comma separated)</FormLabel>
                            <FormControl>
                              <Input placeholder="React, Mathematics, Career Advice" className="rounded-xl bg-background" {...field} />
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
                            <FormLabel>Hourly Rate (EGP)</FormLabel>
                            <FormControl>
                              <Input type="number" min="0" className="rounded-xl bg-background" {...field} />
                            </FormControl>
                            <FormDescription>Your suggested rate for a 60-min session.</FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end pt-4">
                  <Button 
                    type="submit" 
                    disabled={updateProfile.isPending}
                    className="rounded-xl px-8 h-12 shadow-lg shadow-primary/20 hover:-translate-y-0.5 transition-all"
                  >
                    {updateProfile.isPending ? "Saving..." : "Save Changes"}
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
