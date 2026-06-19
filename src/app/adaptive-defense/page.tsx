
"use client";

import React, { useState, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { ShieldAlert, Zap, Activity, Loader2, Gauge, Brain, ShieldCheck, RefreshCw, Cpu, Layers, Lock, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { executeAdaptiveDefense } from '@/ai/flows/adaptive-defense-flow';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function AdaptiveDefensePage() {
  const [threatVector, setThreatVector] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [immunityScore, setImmunityScore] = useState(94);
  const [logs, setLogs] = useState<{msg: string, type: 'threat' | 'defense' | 'system' | 'immunity'}[]>([]);
  const { toast } = useToast();
  const db = useFirestore();

  const addLog = (msg: string, type: 'threat' | 'defense' | 'system' | 'immunity') => {
    setLogs(prev => [{ msg, type }, ...prev].slice(0, 50));
  };

  useEffect(() => {
    addLog("HARDENED IMMUNITY ENGINE: OPERATIONAL", "system");
    addLog("MONITORING FIREBASE ADVERSARIAL PATTERNS...", "immunity");
    addLog("ANTI-POISON PROTOCOLS: ACTIVE", "system");
  }, []);

  const handleExecuteDefense = async () => {
    if (!threatVector.trim()) return;
    setIsAnalyzing(true);
    addLog(`DETECTED THREAT: ${threatVector.toUpperCase()}`, 'threat');
    addLog(`EVOLVING IMMUNITY SYNC...`, 'immunity');

    try {
      const result = await executeAdaptiveDefense({
        threatVector,
        sourceOrigin: "FIREBASE_SECURITY_LAYER",
        complexity: "AGI-LEVEL"
      });

      setImmunityScore(result.immunityLevel);
      addLog(`NEUTRALIZATION STRATEGY EVOLVED: ${result.neutralizationStrategy}`, 'defense');
      
      // Authoritative Persistence of Defense Outcome
      if (db) {
        addDoc(collection(db, 'artifacts'), {
          type: 'METADATA',
          payload: JSON.stringify(result),
          timestamp: serverTimestamp(),
          originNode: 'IMMUNITY_ENGINE',
          threat: threatVector
        });
      }

      toast({ title: "Immunity Hardened", description: "System has evolved to neutralize the threat." });
      setThreatVector("");
    } catch (e) {
      addLog(`CRITICAL ERROR: NEURAL LINK SEVERED`, 'threat');
      toast({ title: "Evolution Error", description: "Neural blockage encountered.", variant: "destructive" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-accent">
              <ShieldAlert className="w-8 h-8 lg:w-10 lg:h-10" />
              Adaptive Defense AGI
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Hardened "Immunity" engine. Permanent automated defense evolution.
            </p>
          </div>
          <Badge variant="outline" className="border-accent/30 text-accent h-8 px-4 font-code animate-pulse uppercase">
            STATUS: EVOLVING
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8 space-y-6">
            <Card className="bg-accent/5 border-accent/20 overflow-hidden relative">
              <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
              <CardHeader className="p-4 lg:p-6">
                <CardTitle className="font-headline text-base lg:text-xl flex items-center gap-2 text-accent">
                  <Brain className="w-5 h-5" /> Threat Ingestion
                </CardTitle>
                <CardDescription className="text-[10px] lg:text-xs uppercase tracking-widest opacity-60">Ingest adversarial behavior for automated neutralization.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 p-4 lg:p-6 pt-0">
                <textarea 
                  value={threatVector}
                  onChange={e => setThreatVector(e.target.value)}
                  className="w-full h-32 lg:h-48 bg-background border border-border/50 p-4 font-code text-[11px] lg:text-sm text-accent focus:border-accent outline-none resize-none transition-all placeholder:opacity-20"
                  placeholder="Paste threat signature or Firebase security violation..."
                  disabled={isAnalyzing}
                />
                <Button 
                  onClick={handleExecuteDefense} 
                  disabled={isAnalyzing || !threatVector.trim()}
                  className="w-full bg-accent text-background font-headline font-bold uppercase tracking-widest h-14 hover:scale-[1.01] transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                >
                  {isAnalyzing ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <ShieldCheck className="w-6 h-6 mr-2" />}
                  Execute Automated Adaptation
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-[#050505] border-border/50 h-[350px] lg:h-[450px] flex flex-col overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
              <CardHeader className="bg-accent/10 py-2 border-b border-accent/20 px-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-3 h-3 text-accent animate-pulse" />
                  <span className="text-[9px] font-headline font-bold uppercase tracking-widest opacity-60">Neural Immunity Log</span>
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-3 lg:p-4 font-code text-[10px] lg:text-[11px]">
                <div className="space-y-2">
                  {logs.map((log, i) => (
                    <div key={i} className="flex gap-2 leading-tight border-l-2 border-transparent pl-2 hover:border-accent/30 transition-all">
                      <span className="opacity-30 shrink-0">[{new Date().toLocaleTimeString()}]</span>
                      <span className={`
                        ${log.type === 'threat' ? 'text-destructive font-bold' : ''}
                        ${log.type === 'defense' ? 'text-primary font-bold italic' : ''}
                        ${log.type === 'immunity' ? 'text-accent font-bold underline' : 'text-accent/70'}
                      `}>
                        {log.msg}
                      </span>
                    </div>
                  ))}
                  {isAnalyzing && (
                    <div className="flex items-center gap-2 text-accent animate-pulse italic">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Neutralizing Vectors...
                    </div>
                  )}
                </div>
              </ScrollArea>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:space-y-8">
            <Card className="bg-secondary/5 border-border/50 nvidia-glow">
              <CardHeader className="p-4 lg:p-6">
                <CardTitle className="font-headline text-base lg:text-lg flex items-center gap-2 text-primary">
                  <Gauge className="w-5 h-5" /> Immunity Telemetry
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-4 lg:p-6 pt-0">
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-headline uppercase opacity-40">
                    <span>Immunity Score</span>
                    <span className="text-primary">{immunityScore}%</span>
                  </div>
                  <Progress value={immunityScore} className="h-1 bg-muted" />
                </div>
                
                <div className="p-4 rounded border border-accent/20 bg-accent/5">
                  <div className="flex items-center gap-2 mb-2 text-accent">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-[10px] font-headline font-bold uppercase">Persistence Logic</span>
                  </div>
                  <p className="text-[9px] text-muted-foreground leading-relaxed">
                    Hardened Post-Quantum encryption ensures defense persistence across all mission nodes. Zero forensic residue protocols enforced.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
