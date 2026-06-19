"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Cpu, HardDrive, Network, Activity, Boxes, Zap, ShieldCheck, Loader2, Gauge, Microchip, Layers, Radio, Thermometer, ShieldAlert, Binary } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const HARDWARE_SPECS = [
  { id: "CPU-01", name: "Neural Core Processor", specs: "128-Core @ 5.4GHz (Entangled)", load: 42, temp: "32°C", icon: Cpu },
  { id: "MEM-01", name: "Quantum RAM Bridge", specs: "2TB LPDDR6x (98% Coherence)", load: 68, temp: "28°C", icon: Boxes },
  { id: "HSM-01", name: "Post-Quantum HSM", specs: "Lattice-Hardened Crypto Node", load: 15, temp: "22°C", icon: ShieldCheck },
  { id: "NET-01", name: "Sub-Space Uplink", specs: "100 Pbps AES-GCM-Ext", load: 12, temp: "45°C", icon: Network },
  { id: "ONL-01", name: "Optical Neural Link", specs: "Photonic Data Bus v4", load: 24, temp: "18°C", icon: Zap },
  { id: "STO-01", name: "Solid State Matrix", specs: "40PB Petabyte Array", load: 85, temp: "38°C", icon: HardDrive },
];

export default function HardwareBridgePage() {
  const [isSyncing, setIsSyncing] = useState(true);
  const [logs, setLogs] = useState<{msg: string, time: string}[]>([]);
  const [activeTab, setActiveTab] = useState("matrix");

  useEffect(() => {
    const timer = setTimeout(() => setIsSyncing(false), 2000);
    const messages = [
      "INITIALIZING HARDWARE-TO-APP VM BRIDGE...",
      "ESTABLISHING ENTANGLED COMPONENT HANDSHAKE...",
      "OVERLAYING EXTENSIONED METRICS...",
      "QUANTUM COHERENCE VERIFIED AT 98.4%",
      "BRIDGE UPLINK: STABLE",
      "SYNCING 20x20 ENTANGLEMENT GRID...",
    ];
    messages.forEach((m, i) => {
      setTimeout(() => {
        setLogs(prev => [...prev, { msg: m, time: new Date().toLocaleTimeString() }]);
      }, i * 400);
    });
    return () => clearTimeout(timer);
  }, []);

  const matrixGrid = useMemo(() => {
    const grid = [];
    for (let i = 0; i < 400; i++) {
      grid.push({
        id: i,
        active: Math.random() > 0.8,
        intensity: Math.floor(Math.random() * 100),
      });
    }
    return grid;
  }, []);

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Microchip className="w-8 h-8 lg:w-10 lg:h-10" />
              Hardware Bridge VM :: AUTHORITATIVE
            </h1>
            <p className="text-muted-foreground max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Real-time hardware-to-app virtualization. Monitoring 20x20 component entanglement across physical node clusters.
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code animate-pulse uppercase">
            VM-STATUS: SYNCED
          </Badge>
        </div>

        <Tabs defaultValue="matrix" className="space-y-6">
          <TabsList className="bg-secondary/10 border border-border/50 p-1 h-auto flex-wrap gap-1">
            <TabsTrigger value="matrix" className="data-[state=active]:bg-primary data-[state=active]:text-background font-headline text-[10px] uppercase tracking-widest px-6 py-2">Entanglement Matrix</TabsTrigger>
            <TabsTrigger value="components" className="data-[state=active]:bg-primary data-[state=active]:text-background font-headline text-[10px] uppercase tracking-widest px-6 py-2">Component Specs</TabsTrigger>
            <TabsTrigger value="telemetry" className="data-[state=active]:bg-primary data-[state=active]:text-background font-headline text-[10px] uppercase tracking-widest px-6 py-2">Uplink Telemetry</TabsTrigger>
          </TabsList>

          <TabsContent value="matrix" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-8 bg-[#020202] border-border/50 overflow-hidden relative nvidia-glow">
                <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
                <CardHeader className="bg-secondary/10 border-b border-border/30 py-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Binary className="w-4 h-4 text-primary animate-pulse" />
                      <span className="text-[10px] font-headline font-bold uppercase tracking-[0.3em] opacity-80">20x20 Tactical Entanglement Grid</span>
                    </div>
                    <Badge variant="outline" className="text-[7px] border-primary/30 text-primary uppercase">Oppo-A40 Optimized</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4 lg:p-8 relative z-10 flex items-center justify-center min-h-[450px]">
                  <div className="grid grid-cols-20 gap-[2px] w-full aspect-square max-w-[500px]">
                    {matrixGrid.map((cell) => (
                      <div 
                        key={cell.id} 
                        className={`w-full h-full border-[0.5px] border-primary/10 transition-all duration-1000 ${cell.active ? 'bg-primary/40 shadow-[0_0_8px_rgba(0,255,255,0.4)]' : 'bg-transparent'}`}
                        style={{ opacity: cell.intensity / 100 }}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              <div className="lg:col-span-4 space-y-6">
                <Card className="bg-secondary/20 border-border/50">
                  <CardHeader>
                    <CardTitle className="text-sm font-headline uppercase tracking-widest text-primary flex items-center gap-2">
                      <Gauge className="w-4 h-4" /> Entanglement Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 rounded border border-border bg-background/50 space-y-3">
                       <div className="flex justify-between items-center text-[10px] font-headline uppercase opacity-40">
                          <span>Active Qubits</span>
                          <span className="text-xs font-code text-primary">400_MATRIX</span>
                       </div>
                       <div className="flex justify-between items-center text-[10px] font-headline uppercase opacity-40">
                          <span>Sync Coherence</span>
                          <span className="text-xs font-code text-accent">98.4%</span>
                       </div>
                       <div className="flex justify-between items-center text-[10px] font-headline uppercase opacity-40">
                          <span>Sync Frequency</span>
                          <span className="text-xs font-code">2.4 THz</span>
                       </div>
                    </div>
                    <div className="p-4 rounded border border-accent/20 bg-accent/5">
                       <div className="flex items-center gap-2 mb-2 text-accent">
                          <ShieldAlert className="w-4 h-4" />
                          <span className="text-[10px] font-headline font-bold uppercase tracking-widest">Hardware Trust Layer</span>
                       </div>
                       <p className="text-[10px] text-muted-foreground leading-relaxed">
                          All components in the 20x20 matrix are verified for real-spec compensation and secure telemetry handover.
                       </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#050505] border-border/50 h-[280px] flex flex-col overflow-hidden shadow-2xl">
                  <CardHeader className="bg-secondary/20 py-2 border-b border-border/30">
                    <div className="flex items-center gap-2">
                      <Activity className="w-3 h-3 text-primary animate-pulse" />
                      <span className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-60">Bridge Lifecycle Log</span>
                    </div>
                  </CardHeader>
                  <ScrollArea className="flex-1 p-4 font-code text-[10px]">
                    <div className="space-y-1">
                      {logs.map((log, i) => (
                        <div key={i} className="flex gap-2 leading-tight">
                          <span className="opacity-30 shrink-0">[{log.time}]</span>
                          <span className="text-primary/80">{log.msg}</span>
                        </div>
                      ))}
                      {isSyncing && (
                        <div className="flex items-center gap-2 text-primary animate-pulse italic mt-2">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          Synchronizing Hardware Matrix...
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="components">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {HARDWARE_SPECS.map((hw) => (
                <Card key={hw.id} className="bg-secondary/20 border-border/50 group hover:border-primary/40 transition-all overflow-hidden relative">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="pt-6 relative z-10">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded bg-primary/10 border border-primary/20 text-primary">
                          <hw.icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="font-headline font-bold text-sm uppercase tracking-tight">{hw.name}</h3>
                          <p className="text-[9px] font-code opacity-50">{hw.specs}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-[7px] border-primary/30 text-primary uppercase">{hw.id}</Badge>
                    </div>
                    
                    <div className="mt-6 space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[9px] font-headline uppercase tracking-widest opacity-40">
                          <span>Usage Load</span>
                          <span className="text-primary">{hw.load}%</span>
                        </div>
                        <Progress value={hw.load} className="h-1 bg-muted" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Thermometer className="w-3 h-3 text-accent" />
                          <span className="text-[9px] font-code opacity-60">TEMP: {hw.temp}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                          <span className="text-[8px] font-headline uppercase text-primary">Active</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="telemetry">
             <Card className="bg-secondary/20 border-border/50 h-[500px] flex items-center justify-center">
                <div className="text-center space-y-4">
                   <Radio className="w-16 h-16 text-primary animate-pulse mx-auto" />
                   <h3 className="text-xl font-headline font-bold uppercase tracking-[0.5em] text-primary">Sub-Space Uplink: ACTIVE</h3>
                   <p className="text-[10px] font-code opacity-40 uppercase">Encrypted Handshake: AES-GCM-PQ-512</p>
                </div>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </CommandCenterLayout>
  );
}