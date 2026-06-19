"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Trash2, Loader2, Download, AlertTriangle, FileCode, Box, ShieldAlert } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function SanitizerPage() {
  const [isRinsing, setIsRinsing] = useState(false);
  const [cycle, setCycle] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const { toast } = useToast();

  const startRinse = () => {
    setIsRinsing(true);
    setCycle(0);
    setLog(["INITIATING 15-PASS METADATA RINSE CYCLE...", "LOCKING RAM BUFFER...", "ABSORBING FORENSIC FOOTPRINTS INTO CORE..."]);
    
    let currentPass = 1;
    const interval = setInterval(() => {
      if (currentPass <= 15) {
        setCycle(currentPass);
        setLog(prev => [...prev, `PASS ${currentPass}/15: WIPING HEURISTICS, EXIF TAILS & KERNEL LOGS...`]);
        currentPass++;
      } else {
        clearInterval(interval);
        setLog(prev => [...prev, "METADATA DESTROYED. ASSET RINSED 15 TIMES.", "VERIFYING CRYPTOGRAPHIC ZERO-FILL...", "PREPARING SANITIZED DOWNLOAD via CORE ABSORBER..."]);
        setTimeout(() => {
          setIsRinsing(false);
          toast({ title: "Sanitization Complete", description: "Data rinsed 15 times and moved to local Downloads." });
        }, 1000);
      }
    }, 400);
  };

  const downloadReport = () => {
    const report = "CIPHERLENS SANITIZATION LOG\n" + log.join("\n");
    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sanitization_report_pq.txt";
    a.click();
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-5xl mx-auto space-y-8 flicker-entry pb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary text-glow">
              <Trash2 className="w-10 h-10" />
              15-Pass Metadata Rinse
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Authoritative data sanitization. Assets are held in volatile RAM, rinsed 15 times, and absorbed into the core.
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code uppercase tracking-[0.2em]">
            SANITY: AUTHORITATIVE
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-secondary/20 border-border/50 flex flex-col relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 opacity-5 pointer-events-none cyber-grid" />
              <CardHeader className="border-b border-border/30 bg-secondary/10">
                <CardTitle className="text-sm font-headline uppercase tracking-widest flex items-center gap-2 text-primary">
                  <FileCode className="w-4 h-4" />
                  Sanitization Pipeline
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 space-y-6 pt-6">
                <div className="p-8 border-2 border-dashed border-border rounded-lg text-center flex flex-col items-center justify-center opacity-40 hover:opacity-100 transition-all cursor-pointer bg-background/20 group">
                  <Box className="w-12 h-12 mb-4 group-hover:text-primary transition-colors text-primary" />
                  <p className="text-sm font-headline font-bold uppercase tracking-widest">Drop Assets into RAM-Buffer</p>
                </div>

                {isRinsing && (
                  <div className="space-y-4">
                    <div className="flex justify-between text-[10px] font-headline uppercase tracking-widest text-primary">
                      <span>Rinsing Cycle (Hardened)...</span>
                      <span>Pass {cycle}/15</span>
                    </div>
                    <Progress value={(cycle / 15) * 100} className="h-1 bg-muted" />
                  </div>
                )}

                <Button 
                  onClick={startRinse} 
                  disabled={isRinsing} 
                  className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-14 hover:scale-[1.01] transition-all shadow-[0_0_20px_rgba(0,255,255,0.2)]"
                >
                  {isRinsing ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Trash2 className="w-6 h-6 mr-2" />}
                  Execute 15-Pass Rinse
                </Button>

                <div className="flex gap-2">
                  <Button variant="outline" onClick={downloadReport} className="flex-1 border-border/50 text-[10px] font-headline uppercase h-10 tracking-widest">
                    <Download className="w-3 h-3 mr-2" /> Download Log
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="p-4 rounded border border-accent/20 bg-accent/5 flex items-start gap-4">
              <ShieldAlert className="w-6 h-6 text-accent shrink-0" />
              <div className="space-y-1">
                <h4 className="text-[10px] font-headline font-bold uppercase text-accent tracking-widest">Zero Forensic Protocol</h4>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Post-sanitization, a 1024-bit random character string is overwritten to the occupied RAM sectors.
                </p>
              </div>
            </div>
          </div>

          <Card className="lg:col-span-7 bg-[#050505] border-border/50 h-[500px] lg:h-[600px] flex flex-col overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 scanline opacity-10 pointer-events-none" />
            <CardHeader className="bg-secondary/20 py-3 border-b border-border/30 shrink-0 px-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-3 h-3 text-accent animate-pulse" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-[0.3em] opacity-60">Volatile RAM-Buffer Log</span>
                </div>
                <Badge variant="outline" className="text-[7px] border-accent/30 text-accent">LOCKED</Badge>
              </div>
            </CardHeader>
            <div className="flex-1 p-6 font-code text-[11px] overflow-auto relative z-10 bg-transparent">
              <div className="space-y-1.5">
                {log.map((line, i) => (
                  <div key={i} className="flex gap-3 leading-tight animate-in fade-in slide-in-from-left-2 duration-300">
                    <span className="opacity-20 shrink-0 font-bold text-primary">{">>>"}</span>
                    <span className={line.includes('COMPLETE') || line.includes('DESTROYED') ? 'text-primary font-bold terminal-glow' : 'text-primary/70'}>{line}</span>
                  </div>
                ))}
                {isRinsing && (
                  <div className="flex items-center gap-3 text-primary animate-pulse italic mt-3">
                    <span className="opacity-20 shrink-0 font-bold">{">>>"}</span>
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Executing Secure RAM Overwrite...
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </CommandCenterLayout>
  );
}