
"use client";

import React, { useState, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Binary, Zap, Cpu, Activity, RefreshCw, Loader2, Database, Layers, Workflow, ShieldCheck, Gauge } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

const QUANTUM_CHIPS = [
  { id: 'IBM-CONDOR', qubits: 1121, coherence: 99.4, temp: '15mK', status: 'Active' },
  { id: 'IBM-OSPREY', qubits: 433, coherence: 98.2, temp: '14mK', status: 'Active' },
  { id: 'IBM-EAGLE', qubits: 127, coherence: 97.8, temp: '12mK', status: 'Standby' }
];

export default function QuantumPage() {
  const [activeChip, setActiveChip] = useState(QUANTUM_CHIPS[0]);
  const [isComputing, setIsComputing] = useState(false);
  const [coherence, setCoherence] = useState(99.4);
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      setCoherence(prev => {
        const next = prev + (Math.random() - 0.5) * 0.1;
        return Math.min(Math.max(next, 95), 100);
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const runQuantumSimulation = () => {
    setIsComputing(true);
    setTimeout(() => {
      setIsComputing(false);
      toast({ title: "Circuit Executed", description: "IBM Quantum outcome siphoned into Absorber Core." });
    }, 3000);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-accent">
              <Binary className="w-8 h-8 lg:w-10 lg:h-10" />
              IBM Quantum Bridge
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Coherence bridge for IBM processors. Executing Qiskit-based algorithmic hardening.
            </p>
          </div>
          <Badge variant="outline" className="border-accent/30 text-accent px-6 h-8 animate-pulse font-code uppercase">
            STATUS: ENTANGLED
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {QUANTUM_CHIPS.map(chip => (
            <Card key={chip.id} 
              onClick={() => setActiveChip(chip)}
              className={`cursor-pointer transition-all border-accent/20 hover:border-accent ${activeChip.id === chip.id ? 'bg-accent/10 border-accent shadow-[0_0_15px_rgba(168,85,247,0.2)]' : 'bg-secondary/5 opacity-60'}`}
            >
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center justify-between mb-4">
                  <Cpu className={`w-5 h-5 lg:w-6 lg:h-6 ${activeChip.id === chip.id ? 'text-accent' : 'text-muted-foreground'}`} />
                  <Badge variant="outline" className="text-[7px] lg:text-[8px] uppercase">{chip.status}</Badge>
                </div>
                <h3 className="font-headline font-bold text-sm lg:text-lg uppercase tracking-tight">{chip.id}</h3>
                <div className="mt-4 grid grid-cols-2 gap-2 text-[9px] lg:text-[10px] font-code">
                  <div className="opacity-40 uppercase">Qubits:</div>
                  <div className="text-accent">{chip.qubits}</div>
                  <div className="opacity-40 uppercase">Temp:</div>
                  <div className="text-accent">{chip.temp}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8">
            <Card className="bg-[#020202] border-border/50 relative overflow-hidden h-[400px] lg:h-[500px] flex items-center justify-center shadow-2xl">
              <div className="absolute inset-0 bg-accent/5 pointer-events-none quantum-grid" />
              <div className="relative z-10 flex flex-col items-center gap-6 lg:gap-8 text-center p-4">
                 <div className="relative">
                    <div className="w-48 h-48 lg:w-64 lg:h-64 rounded-full border-2 border-accent/20 animate-spin" style={{ animationDuration: '10s' }} />
                    <div className="absolute inset-0 w-48 h-48 lg:w-64 lg:h-64 rounded-full border-2 border-accent/40 animate-ping" style={{ animationDuration: '4s' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                       <Workflow className="w-12 h-12 lg:w-16 lg:h-16 text-accent animate-pulse" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <h3 className="text-lg lg:text-2xl font-headline font-bold text-accent uppercase tracking-tighter">Live Coherence Matrix</h3>
                    <p className="text-[10px] font-code opacity-40 uppercase tracking-widest">Bridging Chip: {activeChip.id}</p>
                 </div>
                 <Button onClick={runQuantumSimulation} disabled={isComputing} className="bg-accent text-background font-headline font-bold uppercase tracking-widest px-8 lg:px-12 h-12 lg:h-14 w-full max-w-xs">
                    {isComputing ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <RefreshCw className="w-5 h-5 mr-2" />}
                    Initialize Circuit Trace
                 </Button>
              </div>
              
              <div className="absolute bottom-4 left-4 lg:bottom-6 lg:left-6 space-y-1">
                 <div className="text-[8px] lg:text-[10px] font-headline uppercase opacity-30">Circuit Depth</div>
                 <div className="text-sm lg:text-lg font-code text-accent">256_LATTICE</div>
              </div>
              <div className="absolute bottom-4 right-4 lg:bottom-6 lg:right-6 text-right space-y-1">
                 <div className="text-[8px] lg:text-[10px] font-headline uppercase opacity-30">Gate Coherence</div>
                 <div className="text-sm lg:text-lg font-code text-accent">{coherence.toFixed(4)}%</div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:space-y-8">
            <Card className="bg-secondary/5 border-border/50">
              <CardHeader className="p-4 lg:p-6">
                <CardTitle className="font-headline text-base lg:text-lg flex items-center gap-2">
                   <Gauge className="w-5 h-5 text-accent" /> Bridge Telemetry
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-4 lg:p-6 pt-0">
                 <div className="p-4 rounded border border-border bg-background/50 space-y-4">
                    <div className="flex justify-between items-center text-[9px] lg:text-[10px] font-headline uppercase opacity-40">
                       <span>Uptime</span>
                       <span className="font-code">1,248h : 12m</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] lg:text-[10px] font-headline uppercase opacity-40">
                       <span>Entanglement</span>
                       <span className="font-code text-accent">ENABLED</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] lg:text-[10px] font-headline uppercase opacity-40">
                       <span>Error Correction</span>
                       <Badge className="bg-primary/20 text-primary border-primary/30 text-[7px] lg:text-[8px] uppercase">LDPC_ACTIVE</Badge>
                    </div>
                 </div>

                 <div className="p-4 rounded border border-accent/20 bg-accent/5">
                    <div className="flex items-center gap-2 mb-2 text-accent">
                       <ShieldCheck className="w-4 h-4" />
                       <span className="text-[9px] lg:text-[10px] font-headline font-bold uppercase">Hardened Layer</span>
                    </div>
                    <p className="text-[9px] text-muted-foreground leading-relaxed">
                       IBM Quantum Condor processing utilized for high-entropy key generation. All data handled via Qiskit-Aer simulator before authoritative hardening.
                    </p>
                 </div>
              </CardContent>
            </Card>

            <div className="p-6 rounded border border-border bg-muted/10">
               <h5 className="text-[9px] lg:text-[10px] font-headline font-bold opacity-30 uppercase tracking-[0.3em] mb-4 text-center">Outcome Siphon Status</h5>
               <div className="space-y-2">
                  <div className="flex justify-between text-[8px] lg:text-[9px] font-code">
                     <span>Serialized Results</span>
                     <span className="text-primary">42</span>
                  </div>
                  <div className="flex justify-between text-[8px] lg:text-[9px] font-code">
                     <span>Absorbed Segments</span>
                     <span className="text-primary">128</span>
                  </div>
                  <Progress value={85} className="h-1 bg-muted" />
               </div>
            </div>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
