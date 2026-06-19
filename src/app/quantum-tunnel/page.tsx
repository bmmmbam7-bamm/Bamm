"use client";

import React, { useState, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { 
  Zap, Link2, AlertTriangle, RefreshCcw, Loader2, 
  Binary, ShieldAlert, Activity, ChevronRight, Calculator,
  Lock, Network, Workflow
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { executeQuantumTunnel } from '@/ai/flows/quantum-tunnel-flow';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function QuantumTunnelPage() {
  const [targetNode, setTargetNode] = useState("");
  const [isTunneling, setIsTunneling] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [logs, setLogs] = useState<{msg: string, type: 'info' | 'fail' | 'success' | 'equation'}[]>([]);
  const { toast } = useToast();
  const db = useFirestore();

  const addLog = (msg: string, type: 'info' | 'fail' | 'success' | 'equation' = 'info') => {
    setLogs(prev => [{ msg, type }, ...prev].slice(0, 50));
  };

  const handleTunnel = async () => {
    if (!targetNode.trim()) return;
    setIsTunneling(true);
    setResult(null);
    addLog(`{">>>"} INITIATING ENTANGLED TUNNEL HANDSHAKE: ${targetNode}`, 'info');
    addLog(`{">>>"} RUNNING PRE-EXECUTION FAILURE IDENTIFICATION...`, 'info');

    try {
      const output = await executeQuantumTunnel({
        targetNode,
        tunnelIntensity: 92,
        preExecutionCheck: true
      });

      addLog(`{">>>"} FAILURE ID (PRIOR): ${output.failureIdentifications.priorToStart}`, 'fail');
      addLog(`{">>>"} DETERMINISTIC INVARIANT CALIBRATED`, 'success');
      addLog(`{">>>"} ROLLBACK EQUATION GENERATED: ${output.rollbackEquation}`, 'equation');
      
      setResult(output);
      
      if (db) {
        addDoc(collection(db, 'artifacts'), {
          type: 'METADATA',
          payload: JSON.stringify(output),
          timestamp: serverTimestamp(),
          originNode: 'QUANTUM_TUNNEL_ARCHITECT',
          target: targetNode
        });
      }

      toast({ title: "Tunnel Established", description: "Deterministic invariant state verified." });
    } catch (e) {
      addLog(`{">>>"} CRITICAL: ENTANGLEMENT COLLAPSE`, 'fail');
      toast({ title: "Tunnel Error", description: "Neural link entanglement failed.", variant: "destructive" });
    } finally {
      setIsTunneling(false);
    }
  };

  const executeRollback = () => {
    if (!result) return;
    addLog(`{">>>"} EXECUTING ROLLBACK EQUATION: ${result.rollbackEquation}`, 'equation');
    toast({ title: "Rollback Initiated", description: "System state reverting via invariant equation." });
    setTimeout(() => {
      setResult(null);
      setTargetNode("");
      addLog(`{">>>"} ROLLBACK COMPLETE: INVARIANT RESTORED`, 'success');
    }, 2000);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-accent text-glow">
              <Link2 className="w-8 h-8 lg:w-10 lg:h-10" />
              Quantum Entangled Tunnel
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Deterministic failure identification // Invariant state mapping // Rollback Equations
            </p>
          </div>
          <Badge variant="outline" className="border-accent/30 text-accent h-8 px-4 font-code animate-pulse uppercase">
            STATE: {result ? 'TUNNELED' : 'DISCONNECTED'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-secondary/10 border-border/50 shadow-xl overflow-hidden relative">
              <div className="absolute inset-0 quantum-grid opacity-10 pointer-events-none" />
              <CardHeader className="p-4 lg:p-6 bg-accent/5 border-b border-border/50">
                <CardTitle className="font-headline text-base uppercase text-accent flex items-center gap-2">
                  <Workflow className="w-4 h-4" /> Acquisition Interface
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 lg:p-6 space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Target Node Identifier</label>
                  <Input 
                    value={targetNode}
                    onChange={e => setTargetNode(e.target.value)}
                    placeholder="e.g. node-77.internal.mesh"
                    className="bg-background/50 border-border/50 focus:border-accent font-code text-sm h-12"
                    disabled={isTunneling || !!result}
                  />
                </div>
                {!result ? (
                  <Button 
                    onClick={handleTunnel} 
                    disabled={isTunneling || !targetNode.trim()}
                    className="w-full bg-accent text-background font-headline font-bold uppercase tracking-widest h-14 hover:scale-[1.01] transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)]"
                  >
                    {isTunneling ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Zap className="w-5 h-5 mr-2" />}
                    Establish Entangled Tunnel
                  </Button>
                ) : (
                  <Button 
                    onClick={executeRollback}
                    className="w-full bg-destructive text-white font-headline font-bold uppercase tracking-widest h-14 hover:scale-[1.01] transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                  >
                    <RefreshCcw className="w-5 h-5 mr-2" /> Execute Deterministic Rollback
                  </Button>
                )}
              </CardContent>
            </Card>

            <div className="p-4 rounded border border-primary/20 bg-primary/5">
              <div className="flex items-center gap-2 mb-2 text-primary">
                <ShieldAlert className="w-4 h-4" />
                <span className="text-[10px] font-headline font-bold uppercase tracking-widest">Invariant Protocol</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                "Deterministic failure identification occurs at t=0 and t=final. The rollback equation ensures zero forensic residue if the invariant point collapses."
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Card className="bg-[#050505] border-border/50 h-[400px] lg:h-[550px] flex flex-col overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 scanline opacity-10 pointer-events-none" />
              <CardHeader className="bg-secondary/20 py-2 border-b border-border/50 px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Activity className="w-3 h-3 text-accent animate-pulse" />
                    <span className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-60">Entanglement Log</span>
                  </div>
                  <Badge variant="outline" className="text-[8px] border-accent/30 text-accent uppercase">LOCKED</Badge>
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-6 font-code text-[11px] lg:text-[12px]">
                <div className="space-y-1.5 opacity-90">
                  {logs.map((log, i) => (
                    <div key={i} className={`flex gap-3 leading-tight border-l-2 pl-3 transition-all ${
                      log.type === 'fail' ? 'border-destructive text-destructive animate-pulse' : 
                      log.type === 'success' ? 'border-primary text-primary font-bold' : 
                      log.type === 'equation' ? 'border-accent text-accent italic' : 
                      'border-border text-muted-foreground'
                    }`}>
                      <span className="opacity-30 shrink-0">[{new Date().toLocaleTimeString()}]</span>
                      <p className="break-all">{log.msg}</p>
                    </div>
                  ))}
                  {isTunneling && (
                    <div className="animate-pulse space-y-1.5 mt-4">
                      <p className="text-accent">{">>>"} PROBING TEMPORAL FAILURE POINTS...</p>
                      <p className="text-accent">{">>>"} IDENTIFYING INVARIANT BREACHES...</p>
                    </div>
                  )}
                  {logs.length === 0 && !isTunneling && (
                    <p className="text-[9px] opacity-20 uppercase tracking-widest">Awaiting Tunnel Initiation...</p>
                  )}
                </div>
              </ScrollArea>
            </Card>

            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-bottom-2 duration-500">
                <Card className="bg-accent/5 border-accent/20">
                  <CardHeader className="py-3 px-4 bg-accent/10 border-b border-accent/10">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-3 h-3 text-accent" />
                      <span className="text-[8px] font-headline font-bold uppercase tracking-widest">Failure Invariant</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 space-y-2">
                    <p className="text-[10px] font-code text-foreground/80 leading-relaxed">
                      {result.deterministicFailurePoint}
                    </p>
                  </CardContent>
                </Card>
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader className="py-3 px-4 bg-primary/10 border-b border-primary/10">
                    <div className="flex items-center gap-2">
                      <Calculator className="w-3 h-3 text-primary" />
                      <span className="text-[8px] font-headline font-bold uppercase tracking-widest">Rollback Equation</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 space-y-2">
                    <code className="text-[10px] font-code text-primary block truncate">
                      {result.rollbackEquation}
                    </code>
                    <p className="text-[8px] opacity-40 uppercase">Deterministic Recovery Key</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
