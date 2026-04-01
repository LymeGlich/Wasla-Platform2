import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { User, LogOut, LayoutDashboard, Settings, Search, Languages, Moon, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  const { user, logoutMutation } = useAuth();
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="glass shadow-sm shadow-primary/5 sticky top-0 z-50 bg-[#000000fc]">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 group-hover:rotate-6 transition-transform">
            <span className="font-black text-xl">W</span>
          </div>
          <span className="text-2xl font-black tracking-tighter text-gradient">
            Wasla
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-10">
          <Link href="/helpers" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
            <Search className="h-4 w-4 group-hover:scale-110 transition-transform" /> {t('nav.browse')}
          </Link>
          {user && (
            <Link href="/dashboard" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group">
              <LayoutDashboard className="h-4 w-4 group-hover:scale-110 transition-transform" /> {t('nav.dashboard')}
            </Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="rounded-xl hover:bg-primary/5"
            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
          >
            {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="rounded-xl hover:bg-primary/5"
          >
            <Languages className="h-5 w-5" />
          </Button>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-12 w-12 rounded-2xl border border-border/40 hover:bg-muted p-0 overflow-hidden transition-all active:scale-95">
                  <Avatar className="h-full w-full rounded-none">
                    <AvatarImage src={user.profileImageUrl || undefined} />
                    <AvatarFallback className="bg-primary/5 text-primary font-black">
                      {user.firstName?.[0]}{user.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64 rounded-2xl p-2 shadow-2xl border-border/40 backdrop-blur-xl">
                <div className="flex items-center gap-3 p-4">
                  <Avatar className="h-10 w-10 rounded-xl">
                    <AvatarImage src={user.profileImageUrl || undefined} />
                    <AvatarFallback className="bg-primary/5 text-primary font-black">
                      {user.firstName?.[0]}{user.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col">
                    <span className="font-black text-sm">{user.firstName} {user.lastName}</span>
                    <span className="text-xs text-muted-foreground font-medium truncate max-w-[140px]">{user.username}</span>
                  </div>
                </div>
                <DropdownMenuSeparator className="bg-border/40" />
                <DropdownMenuItem asChild className="rounded-xl h-11 cursor-pointer focus:bg-primary/5 focus:text-primary font-bold gap-3">
                  <Link href="/dashboard"><LayoutDashboard className="h-4 w-4" /> {t('nav.dashboard')}</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl h-11 cursor-pointer focus:bg-primary/5 focus:text-primary font-bold gap-3">
                  <Link href="/profile"><Settings className="h-4 w-4" /> {t('nav.settings')}</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border/40" />
                <DropdownMenuItem 
                  className="rounded-xl h-11 cursor-pointer focus:bg-destructive/5 focus:text-destructive font-bold text-destructive gap-3"
                  onClick={() => logoutMutation.mutate()}
                >
                  <LogOut className="h-4 w-4" /> {t('nav.logout')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild className="rounded-2xl h-12 px-8 font-black shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all active:scale-95">
              <a href="/api/login">{t('nav.login')}</a>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
