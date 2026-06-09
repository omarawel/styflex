
'use client';

import React from 'react';
import { useLanguage } from "@/context/language-context";
import { 
  Bell, 
  Search, 
  LayoutDashboard, 
  Calendar, 
  ShoppingBag, 
  MessageSquare,
  TrendingUp
} from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';

const chartData = [
  { day: 'Mon', value: 30 },
  { day: 'Tue', value: 45 },
  { day: 'Wed', value: 35 },
  { day: 'Thu', value: 60 },
  { day: 'Fri', value: 50 },
  { day: 'Sat', value: 75 },
  { day: 'Sun', value: 85 },
];

export function DashboardPreviewSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900/30 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            {t('dashboardPreviewTitle')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('dashboardPreviewSubtitle')}
          </p>
        </div>

        {/* Dashboard Window Wrapper */}
        <div className="relative max-w-6xl mx-auto">
          {/* Decorative Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[2rem] blur-xl opacity-50"></div>
          
          {/* The Window */}
          <div className="relative bg-white dark:bg-[#0A0A0A] rounded-[1.5rem] border border-gray-200 dark:border-gray-800 shadow-2xl flex flex-col md:flex-row min-h-[500px] overflow-hidden">
            
            {/* Sidebar */}
            <div className="w-full md:w-64 border-r border-gray-100 dark:border-gray-800 p-6 flex flex-col gap-8 bg-white dark:bg-transparent">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 rounded-full bg-red-400"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                <div className="w-3 h-3 rounded-full bg-green-400"></div>
              </div>
              
              <nav className="flex flex-col gap-2">
                <div className="flex items-center gap-3 px-4 py-3 bg-primary/10 rounded-xl text-primary font-semibold">
                  <LayoutDashboard className="w-5 h-5" />
                  <span>{t('dashboardOverview')}</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors">
                  <Calendar className="w-5 h-5" />
                  <span>{t('dashboardOrders')}</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors">
                  <ShoppingBag className="w-5 h-5" />
                  <span>{t('dashboardInventory')}</span>
                </div>
                <div className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl transition-colors">
                  <MessageSquare className="w-5 h-5" />
                  <span>{t('dashboardMessages')}</span>
                </div>
              </nav>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="h-16 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between px-8 bg-white dark:bg-transparent">
                <div className="text-xs text-muted-foreground hidden sm:block">
                  dashboard.styflex.de
                </div>
                <div className="flex items-center gap-4">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-white dark:border-gray-800"></div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-8 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: t('dashboardRevenue'), value: '€12.4k', growth: '+12%' },
                    { label: t('dashboardOrdersCount'), value: '184', growth: '+8%' },
                    { label: t('dashboardAvgValue'), value: '€68', growth: '+3%' },
                    { label: t('dashboardInquiries'), value: '29', growth: '+15%' }
                  ].map((stat, i) => (
                    <div key={i} className="p-5 rounded-2xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-white/5">
                      <div className="text-[10px] font-bold text-muted-foreground tracking-wider mb-1 uppercase">{stat.label}</div>
                      <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                      <div className="text-[10px] text-primary flex items-center gap-1 font-bold">
                        <TrendingUp className="w-3 h-3" />
                        {stat.growth}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Chart Area */}
                <div className="relative h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'rgba(0,0,0,0.8)', 
                          border: 'none', 
                          borderRadius: '8px',
                          color: '#fff',
                          fontSize: '12px'
                        }}
                        itemStyle={{ color: '#fff' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="hsl(var(--primary))" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorValue)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
