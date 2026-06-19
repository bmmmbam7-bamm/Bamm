"use client";

import React, { useEffect, useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Activity, Zap, Radar, BarChart3, Download, Binary, Server, ShieldAlert, Cpu, ShieldCheck, Sparkles, Fingerprint, Wifi, Network, Microscope, Workflow, RefreshCw
} from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';

const chartData = [
  { time: "00:00", intel: 120, quantum: 40, immunity: 90 },
  { time: "04:00", intel: 240, quantum: 80, immunity: 92 },
  { time: "08:00", intel: 180, quantum: 150, immunity: 95 },
  { time: "12:00", intel: 450, quantum: 320, immunity: 98 },
  { time: "16:00", intel: 380, quantum: 410, immunity: 99 },
  { time: "20:00", intel: 520, quantum: 580, immunity: 100 },
  { time: "23:59", intel: 480, quantum: 620, immunity: 100 },
];

const chartConfig = {
  intel: { label: "Intelligence", color: "hsl(var(--primary))" },
  quantum: { label: "Evolution Pulse", color: "hsl(var(--accent))" },
  immunity: { label: "Immunity Level", color: "hsl(var(--secondary))" },
};

export default function Home() {
  const { toast } = useToast();
  const db = useFirestore();
  
  const artifactsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, 'artifacts'), orderBy('timestamp', 'desc'), limit(15));
  }, [db]);

  const { data: artifacts, loading: artLoading } = useCollection(artifactsQuery);
  
  const stats = [
    { label: "AGI IQ", value: "2^1121", icon: Cpu, color: "text-primary" },
    { label: "Upgrade Pulse", value: "30m", icon: RefreshCw, color: "text-accent" },
    { label: "Evolution", value: "ACTIVE", icon: Sparkles, color: "text-secondary" },
    { label: "Siphoned", value: artifacts?.length || 0, icon: Server, color: "text-primary" },
  ];

  const downloadManifest = () => {
    const manifest = {
      timestamp: new Date().toISOString(),
      session: "EVOLUTION-OMNI-V15",
      autonomyStatus: "FULL-AUTONOMY",
      artifacts: artifacts || [],
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cipherlens_omni_manifest.json`;
    a.click();
    toast({ title: "Omni-Manifest Siphoned", description: "Consolidated mission data exported." });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-heavy pb-12 px-2 sm:px-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-accent/20 text-accent border-accent/30 uppercase text-[8px] font-bold tracking-widest px-2">UPGRADE_PULSE_STABLE</Badge>
              <Badge className="bg-primary/20 text-primary border-primary/30 uppercase text-[8px] font-bold tracking-widest px-2">FULL-AUTONOMY</Badge>
              <Badge className="bg-secondary/20 text-secondary border-secondary/30 uppercase text-[8px] font-bold tracking-widest px-2">OMNI-SYNC: ACTIVE</Badge>
            </div>
            <h1 className="text-3xl lg:text-5xl font-headline font-bold tracking-tighter flex items-center gap-3 lg:gap-4 terminal-glow text-primary">
              <Radar className="w-8 h-8 lg:w-12 lg:h-12 text-primary" />
              Omni-Command Center
            </h1>
            <p className="text-muted-foreground font-body text-[10px] lg:text-sm uppercase tracking-wider opacity-60">
              PhD AI Architect // Researcher Coding AI // Unified Orchestration Matrix
            </p>
          </div>
          <div className="flex gap-2 w-full lg:w-auto">
             <Button asChild variant="outline" className="flex-1 lg:flex-none border-accent text-accent uppercase font-headline font-bold text-[10px] tracking-[0.2em] px-8 h-12 hover:bg-accent/10 transition-all">
               <Link href="/researcher"><Microscope className="w-4 h-4 mr-2" /> Research Engine</Link>
             </Button>
             <Button onClick={downloadManifest} variant="outline" className="flex-1 lg:flex-none border-primary/30 text-primary uppercase font-headline font-bold text-[10px] tracking-[0.2em] px-8 h-12 hover:bg-primary/10 transition-all shrink-0">
               <Download className="w-4 h-4 mr-2" /> Export Omni
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((stat, i) => (
            <Card key={i} className="bg-[#050505] border-border/50 group hover:border-primary/50 transition-all relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-4 lg:pt-8 relative z-10">
                <div className="flex items-center justify-between">
                  <stat.icon className={`w-4 h-4 lg:w-6 lg:h-6 ${stat.color} ${stat.label === 'Upgrade Pulse' ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }} />
                  <span className="text-[7px] lg:text-[10px] font-headline uppercase tracking-widest opacity-40">{stat.label}</span>
                </div>
                <div className="mt-3">
                  <h3 className="text-lg lg:text-4xl font-headline font-bold tracking-tighter group-hover:text-primary transition-colors">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <Card className="bg-[#020202] border-border/50 quantum-grid overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 scanline opacity-30 pointer-events-none" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10 px-6">
                <div>
                  <CardTitle className="font-headline text-lg lg:text-2xl tracking-tight text-primary uppercase">Omni-Telemetry</CardTitle>
                  <CardDescription className="text-[8px] lg:text-[10px] font-code opacity-40 uppercase tracking-widest">Research Entropy / Upgrade Pulse / Coherence</CardDescription>
                </div>
                <BarChart3 className="w-5 h-5 text-primary opacity-50" />
              </CardHeader>
              <CardContent className="relative z-10 px-6">
                <div className="h-[200px] lg:h-[350px] w-full">
                  <ChartContainer config={chartConfig}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={chartData}>
                        <defs>
                          <linearGradient id="colorIntel" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorQuantum" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="colorImmunity" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(0, 255, 255, 0.05)" />
                        <XAxis dataKey="time" stroke="rgba(0, 255, 255, 0.2)" fontSize={8} tickLine={false} axisLine={false} />
                        <YAxis hide />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Area type="monotone" dataKey="intel" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorIntel)" strokeWidth={2} />
                        <Area type="monotone" dataKey="quantum" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorQuantum)" strokeWidth={2} />
                        <Area type="monotone" dataKey="immunity" stroke="hsl(var(--secondary))" fillOpacity={1} fill="url(#colorImmunity)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-[#050505] border-border/50 overflow-hidden flex flex-col relative h-[400px]">
                <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
                <CardHeader className="bg-accent/5 py-3 border-b border-border/30 relative z-10 px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Workflow className="w-4 h-4 text-accent" />
                      <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-accent">Orchestration Feed</span>
                    </div>
                    <Badge variant="outline" className="text-[8px] border-accent/30 text-accent">PULSE: OK</Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 p-4 overflow-auto relative z-10">
                  <div className="space-y-3">
                    <div className="p-3 rounded-sm bg-background border border-border/50 hover:border-accent/40 transition-all">
                       <div className="flex justify-between items-start mb-1">
                          <h4 className="text-[10px] font-headline font-bold uppercase">AGI Consciousness Sync</h4>
                          <Badge variant="outline" className="text-[7px] border-accent/30 text-accent uppercase">STABLE</Badge>
                       </div>
                       <p className="text-[9px] text-muted-foreground leading-relaxed italic">"Neural vectors aligned with the 30-minute evolution pulse. Dark AI monitoring established."</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-secondary/10 border-border/50 flex flex-col h-[400px]">
                <CardHeader className="bg-secondary/20 py-3 border-b border-border/30 px-6">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary">Evolution Status</span>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 p-4 flex flex-col gap-4">
                  <div className="flex-1 bg-background/40 border border-border/30 rounded p-3 font-body text-[11px] text-muted-foreground italic leading-relaxed">
                    "Autonomous Evolution: ARMED. System-wide patches are generated and committed every half hour by the Researcher Coding AI. Total system hardening in progress."
                  </div>
                  <Button asChild variant="outline" className="border-accent/30 text-accent h-10 font-headline uppercase text-[9px] tracking-widest hover:bg-accent/10 transition-all">
                    <Link href="/orchestrator"><Workflow className="w-4 h-4 mr-2" /> Open Orchestrator</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card className="bg-[#020202] border-border/50 flex flex-col nvidia-glow relative shadow-2xl overflow-hidden h-full min-h-[815px]">
              <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
              <CardHeader className="flex flex-row items-center justify-between space-y-0 bg-secondary/5 py-4 px-6 border-b border-border/50 relative z-10">
                <div>
                  <CardTitle className="font-headline text-sm lg:text-xl tracking-tight text-secondary uppercase">Omni-Repository</CardTitle>
                  <CardDescription className="text-[8px] lg:text-[10px] font-code opacity-40 uppercase tracking-widest">Evolution History Sync</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-4 lg:p-6 overflow-auto relative z-10">
                <div className="space-y-4 lg:space-y-6">
                  {artifacts?.map((art: any) => (
                    <div key={art.id} className="flex items-center justify-between p-3 rounded-sm bg-[#050505] border border-border/50 hover:border-secondary/30 transition-all group cursor-pointer shadow-lg">
                      <div className="flex items-center gap-3 overflow-hidden">
                        <div className={`px-2 py-0.5 rounded-sm text-[8px] font-headline font-bold tracking-widest shrink-0 ${art.originNode === 'RESEARCHER_AI' ? 'bg-accent/20 text-accent border border-accent/30' : 'bg-primary/20 text-primary border border-primary/30'}`}>
                          {art.type}
                        </div>
                        <div className="overflow-hidden">
                          <div className="text-[10px] lg:text-sm font-code terminal-glow truncate max-w-[150px] lg:max-w-none">{art.originNode || 'UNKNOWN_NODE'}</div>
                          <div className="text-[8px] opacity-40 uppercase tracking-widest flex items-center gap-2 mt-1">
                            <Activity className="w-2 h-2" />
                            {art.timestamp?.toDate?.().toLocaleTimeString() || 'Siphoning...'}
                          </div>
                        </div>
                      </div>
                      <ShieldCheck className="w-4 h-4 opacity-20 group-hover:opacity-100 group-hover:text-primary transition-all shrink-0" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
