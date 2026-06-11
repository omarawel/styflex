'use client';

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle, ArrowRight, Sparkles, Home, Calendar, User, Bell, Star, Award, Clock, QrCode } from "lucide-react";
import { useEffect, useState } from "react";
import { getHomepageImages } from "@/lib/firebase/homepage-service";
import { Skeleton } from "../ui/skeleton";
import { Badge } from "../ui/badge";

export function HeroSection() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-24 md:pb-32 overflow-hidden bg-background">
      {/* Aurora Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-40 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[140px] animate-pulse"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-accent/15 rounded-full blur-[120px] animate-pulse [animation-delay:2s]"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto space-y-10">
          
          {/* Top Badge */}
          <Badge variant="secondary" className="px-5 py-2 rounded-full bg-primary/10 text-primary border-primary/20 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-700 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-[0.15em]">Die Beauty-Flatrate für Düsseldorf</span>
          </Badge>

          {/* Main Title */}
          <h1 className="text-5xl md:text-8xl font-black text-foreground leading-[1.05] tracking-tighter animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {t('heroTitle').split(':').map((part: string, i: number) => (
              <span key={i} className={i === 1 ? "text-primary block" : "block"}>
                {part}
              </span>
            ))}
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            {t('heroSubtitle')}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5 w-full pt-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <Button asChild size="lg" className="h-16 px-10 rounded-[1.25rem] text-lg font-bold shadow-[0_20px_50px_rgba(179,122,89,0.3)] hover:scale-105 transition-all duration-300 w-full sm:w-auto">
              <Link href="/auth" className="flex items-center gap-3">
                {t('getStarted')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="h-16 px-10 rounded-[1.25rem] text-lg font-semibold hover:bg-secondary transition-all w-full sm:w-auto border border-border/50">
              <Link href="#" className="flex items-center gap-3">
                <PlayCircle className="w-6 h-6 text-primary" />
                {t('watchIntro')}
              </Link>
            </Button>
          </div>

          {/* Main Visual: Customer Preview Mockup instead of static image */}
          <div className="relative w-full pt-20 animate-in fade-in zoom-in-95 duration-1000 delay-500">
            {/* Visual Frame */}
            <div className="absolute -inset-2 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 rounded-[3rem] blur-3xl opacity-50"></div>
            
            <div className="relative bg-white dark:bg-[#0A0A0A] rounded-[2.5rem] border-[8px] md:border-[12px] border-background shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col md:flex-row min-h-[500px] text-left">
              
              {loading ? (
                <Skeleton className="w-full h-full min-h-[500px]" />
              ) : (
                <>
                  {/* Mini Sidebar */}
                  <aside className="w-20 border-r border-border p-6 bg-secondary/5 hidden md:flex flex-col items-center gap-8">
                    <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                      <Home className="w-6 h-6" />
                    </div>
                    <Calendar className="w-6 h-6 text-muted-foreground/40" />
                    <User className="w-6 h-6 text-muted-foreground/40" />
                    <div className="mt-auto">
                      <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-[10px] font-bold text-accent">AM</div>
                    </div>
                  </aside>

                  {/* App Content Area */}
                  <div className="flex-1 flex flex-col">
                    <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-background/30 backdrop-blur-md">
                      <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Member App</div>
                      <Bell className="w-5 h-5 text-muted-foreground" />
                    </header>

                    <div className="p-8 space-y-8 overflow-y-auto">
                      {/* Highlights Stats */}
                      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                        <div className="bg-card border border-border p-5 rounded-[2rem]">
                          <div className="bg-primary/10 text-primary w-8 h-8 rounded-xl flex items-center justify-center mb-3">
                            <Star className="w-4 h-4" />
                          </div>
                          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Leistungen</div>
                          <div className="text-2xl font-bold">3 frei</div>
                        </div>
                        <div className="bg-card border border-border p-5 rounded-[2rem] hidden sm:block">
                          <div className="bg-green-500/10 text-green-600 w-8 h-8 rounded-xl flex items-center justify-center mb-3">
                            <Clock className="w-4 h-4" />
                          </div>
                          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Termin</div>
                          <div className="text-2xl font-bold">10:00</div>
                        </div>
                        <div className="bg-card border border-border p-5 rounded-[2rem]">
                          <div className="bg-yellow-500/10 text-yellow-600 w-8 h-8 rounded-xl flex items-center justify-center mb-3">
                            <Award className="w-4 h-4" />
                          </div>
                          <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Punkte</div>
                          <div className="text-2xl font-bold">820</div>
                        </div>
                      </div>

                      {/* The Pass & Info */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                         {/* Card visual */}
                        <div className="bg-primary p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-white flex flex-col justify-between group min-h-[240px]">
                          <div className="absolute top-[-10%] right-[-10%] w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
                          <div className="relative z-10">
                            <div className="bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-[0.2em] mb-3 w-fit">
                              Premium Member
                            </div>
                            <h5 className="text-2xl font-black tracking-tight leading-none">Alex Müller</h5>
                            <p className="text-xs opacity-60 mt-1">Düsseldorf • #884-219</p>
                          </div>
                          <div className="relative z-10 flex justify-between items-end">
                            <div>
                              <p className="text-[9px] font-bold opacity-60 uppercase mb-1 tracking-widest">Status</p>
                              <p className="text-base font-bold">Gold</p>
                            </div>
                            <div className="bg-white p-2 rounded-2xl">
                              <QrCode className="w-8 h-8 text-black" />
                            </div>
                          </div>
                        </div>

                        {/* Recent Info */}
                        <div className="space-y-4">
                          <div className="bg-secondary/20 border border-border p-6 rounded-[2rem]">
                            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-2">Letzter Besuch</p>
                            <p className="font-bold">Herrenschnitt & Bart</p>
                            <p className="text-sm text-muted-foreground">vor 12 Tagen bei Barberia</p>
                          </div>
                          <div className="flex gap-2">
                             <div className="h-1.5 flex-1 bg-primary/20 rounded-full overflow-hidden">
                               <div className="h-full bg-primary w-2/3"></div>
                             </div>
                             <span className="text-[10px] font-bold text-primary">82%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
            
            {/* Floating UI Cards */}
            <div className="absolute -left-6 top-1/4 bg-white/90 dark:bg-black/80 backdrop-blur-xl border border-white/20 p-5 rounded-[2rem] shadow-2xl hidden lg:flex items-center gap-4 animate-bounce [animation-duration:5s]">
              <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-tight">Live Netzwerk</p>
                <p className="text-base font-bold">120+ Partner Salons</p>
              </div>
            </div>

            <div className="absolute -right-6 bottom-1/4 bg-white/90 dark:bg-black/80 backdrop-blur-xl border border-white/20 p-5 rounded-[2rem] shadow-2xl hidden lg:flex items-center gap-4 animate-bounce [animation-duration:6s] [animation-delay:1s]">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-tight">Abo Vorteil</p>
                <p className="text-base font-bold">Bis zu 40% günstiger</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
