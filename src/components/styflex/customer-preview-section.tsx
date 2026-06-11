'use client';

import React from 'react';
import { useLanguage } from "@/context/language-context";
import { 
  Bell, 
  Home, 
  Calendar, 
  User, 
  CreditCard,
  Star,
  Award,
  Clock,
  QrCode,
  Heart,
  LayoutGrid
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function CustomerPreviewSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('customerPreviewTitle')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('customerPreviewSubtitle')}
          </p>
        </div>

        {/* Browser Mockup */}
        <div className="relative max-w-5xl mx-auto">
          {/* Decorative background glows */}
          <div className="absolute top-1/4 -right-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-1/4 -left-10 w-72 h-72 bg-accent/20 rounded-full blur-[100px] animate-pulse"></div>
          
          {/* Main Container */}
          <div className="relative bg-white dark:bg-[#0A0A0A] rounded-[2.5rem] border border-border shadow-[0_32px_64px_-12px_rgba(0,0,0,0.14)] overflow-hidden flex flex-col md:flex-row min-h-[650px]">
            
            {/* Sidebar (Desktop) */}
            <aside className="w-64 border-r border-border p-6 bg-secondary/5 hidden md:flex flex-col gap-8">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-destructive/40"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/40"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/40"></div>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-2xl font-bold">
                  <Home className="w-5 h-5" />
                  <span>Dashboard</span>
                </div>
                {[
                  { icon: Calendar, label: t('bookings') },
                  { icon: LayoutGrid, label: 'Salons' },
                  { icon: Heart, label: t('favorites') },
                  { icon: User, label: t('customerDashboardMembership') },
                  { icon: CreditCard, label: t('customerDashboardAccount') }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary rounded-2xl transition-all cursor-pointer group">
                    <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              {/* Reward Progress */}
              <div className="mt-auto p-5 bg-card border border-border rounded-3xl shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Level: Gold</span>
                  <Award className="w-4 h-4 text-primary" />
                </div>
                <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[82%] rounded-full"></div>
                </div>
                <p className="text-[9px] mt-2 text-muted-foreground text-center">820 / 1000 Punkte bis Platin</p>
              </div>
            </aside>

            {/* Content Area */}
            <div className="flex-1 flex flex-col">
              {/* Fake Nav Bar */}
              <header className="h-16 border-b border-border flex items-center justify-between px-8 bg-background/30 backdrop-blur-md">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] hidden sm:block">
                  Member Portal
                </div>
                <div className="flex items-center gap-5">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div className="flex items-center gap-3 bg-secondary/50 px-3 py-1.5 rounded-2xl border border-border">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[10px] font-bold">AM</div>
                    <span className="text-xs font-semibold">Alex Müller</span>
                  </div>
                </div>
              </header>

              <div className="p-8 space-y-8 flex-1 overflow-y-auto">
                {/* Highlights Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: t('customerDashboardBookings'), value: '14', icon: Calendar, bg: 'bg-blue-500/10', text: 'text-blue-600' },
                    { label: t('customerDashboardRemaining'), value: '3', icon: Star, bg: 'bg-yellow-500/10', text: 'text-yellow-600' },
                    { label: t('customerDashboardPoints'), value: '820', icon: Award, bg: 'bg-primary/10', text: 'text-primary' },
                    { label: t('customerDashboardNext'), value: '10:00', icon: Clock, bg: 'bg-green-500/10', text: 'text-green-600' }
                  ].map((stat, i) => (
                    <div key={i} className="bg-card border border-border p-5 rounded-[2rem] hover:border-primary/50 transition-colors">
                      <div className={`${stat.bg} ${stat.text} w-8 h-8 rounded-xl flex items-center justify-center mb-3`}>
                        <stat.icon className="w-4 h-4" />
                      </div>
                      <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
                      <div className="text-2xl font-bold">{stat.value}</div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Left: Next Visit & Favorites */}
                  <div className="space-y-6">
                    <div className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 p-6 rounded-[2rem] relative overflow-hidden group">
                      <div className="relative z-10">
                        <h4 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Anstehender Termin</h4>
                        <div className="flex gap-4 items-center">
                          <div className="bg-background border border-border rounded-2xl p-3 text-center min-w-[70px]">
                            <div className="text-xs font-bold text-primary uppercase">Mär</div>
                            <div className="text-2xl font-black">15</div>
                          </div>
                          <div>
                            <p className="font-bold text-lg leading-none">Herrenschnitt & Bart</p>
                            <p className="text-sm text-muted-foreground mt-1">Barberia Pempelfort</p>
                            <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full">
                              <Clock className="w-3 h-3" />
                              10:00 Uhr
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-card border border-border rounded-[2rem]">
                      <h4 className="text-xs font-bold uppercase tracking-widest mb-4">{t('favorites')}</h4>
                      <div className="flex gap-3">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="w-12 h-12 rounded-2xl bg-secondary overflow-hidden border border-border hover:scale-110 transition-transform cursor-pointer">
                            <img src={`https://picsum.photos/seed/fav${i}/64/64`} alt="Salon" className="w-full h-full object-cover" />
                          </div>
                        ))}
                        <div className="w-12 h-12 rounded-2xl border-2 border-dashed border-border flex items-center justify-center text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer">
                          <Star className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right: The Digital Pass */}
                  <div className="bg-primary p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-white flex flex-col justify-between group h-[300px]">
                    {/* Glassmorphism overlays */}
                    <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
                    
                    <div className="relative z-10 flex justify-between items-start">
                      <div>
                        <div className="bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] mb-3 w-fit">
                          StyFlex Premium Member
                        </div>
                        <h5 className="text-3xl font-black tracking-tight leading-none">Alex Müller</h5>
                        <p className="text-sm opacity-60 font-medium mt-2">Düsseldorf / ID: 884-219</p>
                      </div>
                      <div className="bg-white p-3 rounded-3xl shadow-[0_8px_16px_rgba(0,0,0,0.1)]">
                        <QrCode className="w-14 h-12 text-black" />
                      </div>
                    </div>

                    <div className="relative z-10 flex justify-between items-end">
                      <div>
                        <p className="text-[10px] font-bold opacity-60 uppercase mb-1 tracking-widest">Gültig bis</p>
                        <p className="text-lg font-bold">12 / 2025</p>
                      </div>
                      <div className="flex gap-2">
                        <div className="w-10 h-6 bg-white/20 rounded-md backdrop-blur-sm border border-white/20"></div>
                        <div className="w-10 h-6 bg-accent/40 rounded-md backdrop-blur-sm border border-white/20"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
