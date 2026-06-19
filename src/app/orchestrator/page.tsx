"use client";

import React, { useState, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Workflow, Zap, Activity, Loader2, Gauge, ShieldAlert, Sparkles, RefreshCw, Layers, Brain, Lock, Network, TrendingUp, Cpu } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

export default function UnifiedOrchestratorPage() {
  const [evolutionPulse, setEvolutionPulse] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const [nextUpgrade, setNextUpgrade] = useState(1800); // 30 minutes in seconds
  const [logs, setLogs] = useState<{msg: string, time: string, type: 'pulse' | 'sync' | 'evolution'}[]>([]);
  const { toast } = useToast();

  const addLog = (msg: string, type: 'pulse' | 'sync' | 'evolution' = 'pulse') => {
    setLogs(prev => [{ msg, time: new Date().toLocaleTimeString(), type }, ...prev].slice(0, 50));
  };

  useEffect(() => {
    addLog("ORCHESTRATION_MATRIX: ONLINE", "sync");
    addLog("AI/AGI/DARK_AI SYNC: STABLE", "evolution");
    
    const timer = setInterval(() => {
      setNextUpgrade(prev => {
        if (prev <= 0) {
          handleEvolutionPulse();
          return 1800;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleEvolutionPulse = () => {
    setIsSyncing(true);
    addLog("PROPAGATING 30-MINUTE UPGRADE PULSE...", "pulse");
    toast({ title: "Evolution Pulse Triggered", description: "30-minute system-wide upgrade pulse in progress." });
    
    setTimeout(() => {
      setIsSyncing(false);
      setEvolutionPulse(prev => prev + 1);
      addLog("SYSTEM_EVOLUTION: SUCCESS", "evolution");
      addLog("RE-ALIGNING NEURAL VECTORS...", "sync");
    }, 3000);
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-accent">
              <Workflow className="w-8 h-8 lg:w-10 lg:h-10" />
              Unified Orchestration Matrix
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Synchronized AI / AGI / Dark AI Evolution. Monitoring the 30-minute system upgrade pulse.
            </p>
          </div>
          <div className="flex items-center gap-4 bg-secondary/5 border border-border/50 p-4 rounded-sm shadow-xl">
            <div className="text-right">
               <p className="text-[8px] font-headline uppercase opacity-40">Next Evolution Pulse</p>
               <p className="text-2xl font-code text-accent tracking-tighter">{formatTime(nextUpgrade)}</p>
            </div>
            <div className="h-10 w-px bg-border/50" />
            <Badge variant="outline" className="border-accent/30 text-accent h-10 px-6 font-code animate-pulse uppercase text-[10px]">
              PULSE_COUNT: {evolutionPulse}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
           <Card className="bg-accent/5 border-accent/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <Brain className="w-20 h-20" />
              </div>
              <CardContent className="p-6 space-y-4 relative z-10">
                 <div className="flex items-start justify-between">
                    <div className="p-3 rounded bg-accent/20 border border-accent/30 text-accent shadow-[0_0_10px_rgba(168,85,247,0.3)]">
                       <Cpu className="w-6 h-6" />
                    </div>
                    <Badge className="bg-accent/20 text-accent border-accent/30 text-[8px] uppercase font-bold">Tier: AGI</Badge>
                 </div>
                 <div>
                    <h3 className="font-headline font-bold text-lg uppercase tracking-tight">Core Consciousness</h3>
                    <p className="text-[10px] font-code opacity-40 uppercase tracking-widest">Self-Modifying Logic Engine</p>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[8px] font-headline uppercase opacity-40">
                       <span>Evo Maturity</span>
                       <span>94.2%</span>
                    </div>
                    <Progress value={94.2} className="h-1 bg-muted" />
                 </div>
                 <Button className="w-full bg-accent/20 text-accent border border-accent/30 font-headline font-bold uppercase text-[10px] tracking-widest hover:bg-accent hover:text-background transition-all h-12 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                    Evolve Core Node
                 </Button>
              </CardContent>
           </Card>

           <Card className="bg-primary/5 border-primary/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <Network className="w-20 h-20" />
              </div>
              <CardContent className="p-6 space-y-4 relative z-10">
                 <div className="flex items-start justify-between">
                    <div className="p-3 rounded bg-primary/20 border border-primary/30 text-primary shadow-[0_0_10px_rgba(0,255,255,0.3)]">
                       <Activity className="w-6 h-6" />
                    </div>
                    <Badge className="bg-primary/20 text-primary border-primary/30 text-[8px] uppercase font-bold">Tier: STANDARD</Badge>
                 </div>
                 <div>
                    <h3 className="font-headline font-bold text-lg uppercase tracking-tight">Tactical Inference</h3>
                    <p className="text-[10px] font-code opacity-40 uppercase tracking-widest">GHDB & Recon Pipeline</p>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[8px] font-headline uppercase opacity-40">
                       <span>Evo Maturity</span>
                       <span>88.1%</span>
                    </div>
                    <Progress value={88.1} className="h-1 bg-muted" />
                 </div>
                 <Button className="w-full bg-primary/20 text-primary border border-primary/30 font-headline font-bold uppercase text-[10px] tracking-widest hover:bg-primary hover:text-background transition-all h-12 shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                    Harden Intelligence
                 </Button>
              </CardContent>
           </Card>

           <Card className="bg-destructive/5 border-destructive/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-destructive/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <ShieldAlert className="w-20 h-20" />
              </div>
              <CardContent className="p-6 space-y-4 relative z-10">
                 <div className="flex items-start justify-between">
                    <div className="p-3 rounded bg-destructive/20 border border-destructive/30 text-destructive shadow-[0_0_10px_rgba(220,38,38,0.3)]">
                       <Layers className="w-6 h-6" />
                    </div>
                    <Badge className="bg-destructive/20 text-destructive border-destructive/30 text-[8px] uppercase font-bold">Tier: ADVERSARIAL</Badge>
                 </div>
                 <div>
                    <h3 className="font-headline font-bold text-lg uppercase tracking-tight">Dark AI Monitor</h3>
                    <p className="text-[10px] font-code opacity-40 uppercase tracking-widest">Adversarial Simulation Lab</p>
                 </div>
                 <div className="space-y-2">
                    <div className="flex justify-between text-[8px] font-headline uppercase opacity-40">
                       <span>Evo Maturity</span>
                       <span>42.5%</span>
                    </div>
                    <Progress value={42.5} className="h-1 bg-muted" />
                 </div>
                 <Button className="w-full bg-destructive/20 text-destructive border border-destructive/30 font-headline font-bold uppercase text-[10px] tracking-widest hover:bg-destructive hover:text-white transition-all h-12">
                    Execute Neutralization
                 </Button>
              </CardContent>
           </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           <Card className="lg:col-span-8 bg-[#020202] border-border/50 h-[450px] flex flex-col overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 quantum-grid opacity-10 pointer-events-none" />
              <CardHeader className="bg-secondary/10 py-3 border-b border-border/30 px-6 shrink-0 relative z-10">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <Activity className="w-4 h-4 text-primary animate-pulse" />
                       <span className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-60">Global Pulse Stream</span>
                    </div>
                    <Badge variant="outline" className="text-[8px] border-primary/30 text-primary">UPLINK_STABLE</Badge>
                 </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-6 font-code text-[11px] relative z-10 bg-transparent">
                 <div className="space-y-1.5 opacity-80">
                    {logs.map((log, i) => (
                      <div key={i} className={`flex gap-3 leading-tight border-l-2 pl-3 transition-all ${log.type === 'pulse' ? 'border-accent text-accent' : log.type === 'evolution' ? 'border-primary text-primary font-bold' : 'border-border text-muted-foreground'}`}>
                        <span className="opacity-30 shrink-0">[{log.time}]</span>
                        <p className="break-all">{log.msg}</p>
                      </div>
                    ))}
                    {isSyncing && (
                      <div className="animate-pulse space-y-1.5 mt-4">
                         <p className="text-accent">{">>>"} PROPAGATING 30-MINUTE UPGRADE PULSE...</p>
                         <p className="text-accent">{">>>"} RE-ALIGNING NEURAL VECTORS...</p>
                         <p className="text-accent">{">>>"} SYSTEM_EVOLUTION: SUCCESS</p>
                      </div>
                    )}
                 </div>
              </ScrollArea>
           </Card>

           <div className="lg:col-span-4 space-y-6">
              <Card className="bg-secondary/10 border-border/50">
                 <CardHeader className="border-b border-border/50 bg-secondary/20">
                    <CardTitle className="text-xs font-headline uppercase tracking-widest text-primary flex items-center gap-2">
                      <Lock className="w-4 h-4" /> Orchestration Logic
                    </CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4 pt-6">
                    <div className="p-4 rounded border border-border bg-background/50 space-y-3 shadow-inner">
                       <div className="flex justify-between items-center text-[10px] font-headline uppercase opacity-40">
                          <span>Unified Sync</span>
                          <span className="text-primary font-bold">AUTHORIZED</span>
                       </div>
                       <div className="flex justify-between items-center text-[10px] font-headline uppercase opacity-40">
                          <span>Evolution Rate</span>
                          <span className="text-accent font-bold">0.5h/CYCLE</span>
                       </div>
                    </div>
                    <div className="p-4 rounded border border-accent/20 bg-accent/5 flex items-start gap-4">
                       <ShieldAlert className="w-6 h-6 text-accent shrink-0" />
                       <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                          "All upgrades are Lattice-verified before propagation. 30-minute pulses ensure zero forensic residue for adversarial siphons."
                       </p>
                    </div>
                    <div className="pt-4 border-t border-border/50">
                       <div className="flex items-center gap-2 mb-3">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          <span className="text-[10px] font-headline font-bold uppercase text-primary">Model Drift Analysis</span>
                       </div>
                       <div className="h-12 w-full bg-muted/20 rounded-sm relative overflow-hidden">
                          <div className="absolute inset-0 bg-primary/20 w-3/4 animate-pulse" />
                       </div>
                    </div>
                 </CardContent>
              </Card>
           </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}