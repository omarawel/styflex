
'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DateRangePicker } from "@/components/analytics/date-range-picker";
import { BarChart, LineChart, PieChart, Users, DollarSign, Calendar, TrendingUp } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart as RechartsBarChart, Line, LineChart as RechartsLineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Pie, PieChart as RechartsPieChart, Cell } from "recharts";

const lineChartData = [
  { date: 'Jan', revenue: 4000 },
  { date: 'Feb', revenue: 3000 },
  { date: 'Mar', revenue: 5000 },
  { date: 'Apr', revenue: 4500 },
  { date: 'May', revenue: 6000 },
  { date: 'Jun', revenue: 5500 },
];

const barChartData = [
  { service: 'Haarschnitt', bookings: 120 },
  { service: 'Färben', bookings: 80 },
  { service: 'Maniküre', bookings: 65 },
  { service: 'Styling', bookings: 95 },
  { service: 'Wellness', bookings: 40 },
];

const pieChartData = [
    { name: 'Neukunden', value: 400, fill: 'hsl(var(--chart-1))' },
    { name: 'Stammkunden', value: 300, fill: 'hsl(var(--chart-2))' },
];


export default function AnalyticsPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold">Analytics & Berichte</h1>
            <p className="text-muted-foreground">Einblicke in die Leistung Ihres Salons.</p>
        </div>
        <DateRangePicker />
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Gesamtumsatz</CardTitle>
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">€ 15.231,89</div>
                    <p className="text-xs text-muted-foreground">+20.1% zum Vormonat</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Buchungen</CardTitle>
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+128</div>
                    <p className="text-xs text-muted-foreground">+12.2% zum Vormonat</p>
                </CardContent>
            </Card>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Neukunden</CardTitle>
                    <Users className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+23</div>
                    <p className="text-xs text-muted-foreground">+5.4% zum Vormonat</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Auslastung</CardTitle>
                    <TrendingUp className="w-4 h-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">78%</div>
                    <p className="text-xs text-muted-foreground">+2% zum Vormonat</p>
                </CardContent>
            </Card>
       </div>
      
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Umsatzentwicklung</CardTitle>
                    <CardDescription>Ihr Umsatz der letzten 6 Monate.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-80 w-full">
                        <ResponsiveContainer>
                           <RechartsLineChart data={lineChartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip content={<ChartTooltipContent />} />
                                <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                            </RechartsLineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Beliebteste Dienstleistungen</CardTitle>
                    <CardDescription>Anzahl der Buchungen pro Service.</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="h-80 w-full">
                         <ResponsiveContainer>
                           <RechartsBarChart data={barChartData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="service" />
                                <YAxis />
                                <Tooltip content={<ChartTooltipContent />} />
                                <Bar dataKey="bookings" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </RechartsBarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
       </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-1">
                 <CardHeader>
                    <CardTitle>Kundenstamm</CardTitle>
                    <CardDescription>Verhältnis von Neu- zu Stammkunden.</CardDescription>
                </CardHeader>
                <CardContent>
                     <div className="h-64 w-full">
                        <ResponsiveContainer>
                           <RechartsPieChart>
                                <Pie data={pieChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                                     {pieChartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.fill} />
                                    ))}
                                </Pie>
                                 <Tooltip content={<ChartTooltipContent />} />
                            </RechartsPieChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
            <Card className="lg:col-span-2">
                 <CardHeader>
                    <CardTitle>Berichte</CardTitle>
                    <CardDescription>Laden Sie detaillierte Berichte herunter.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                            <p className="font-semibold">Monatlicher Umsatzbericht</p>
                            <p className="text-sm text-muted-foreground">Detaillierte Aufschlüsselung aller Einnahmen.</p>
                        </div>
                        <Button variant="outline">Herunterladen</Button>
                    </div>
                    <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                            <p className="font-semibold">Kundenliste</p>
                            <p className="text-sm text-muted-foreground">Alle Ihre Kunden mit Kontaktdaten.</p>
                        </div>
                        <Button variant="outline">Exportieren</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
