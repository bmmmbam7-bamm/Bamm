"use client";

import React, { useState, useEffect, useRef } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Terminal, Code, Loader2, RefreshCw, Zap, Save, Search, Cpu, Microscope, Database, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { executeResearch } from '@/ai/flows/researcher-agent-flow';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function ResearcherPage() {
  const [isResearching, setIsResearching] = useState(false);
  const [logs, setLogs] = useState<{msg: string, type: 'info' | 'code' | 'success'}[]>([]);
  const [proposedCode, setProposedCode] = useState("");
  const [target, setTarget] = useState("UI_COHERENCE_ENGINE");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const db = useFirestore();

  const addLog = (msg: string, type: 'info' | 'code' | 'success' = 'info') => {
    setLogs(prev => [...prev, { msg, type }]);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, isResearching]);

  const runResearchCycle = async () => {
    setIsResearching(true);
    setProposedCode("");
    addLog(`{">>>"} INITIALIZING RESEARCH CYCLE ON: ${target}`, 'info');
    addLog(`{">>>"} SCANNING SYSTEM FOR ARCHITECTURAL DRIFT...`, 'info');

    try {
      const result = await executeResearch({
        targetModule: target,
        currentContext: "V15-HARDENED-POST-QUANTUM",
        focusArea: "FRONTEND"
      });

      addLog(`{">>>"} RESEARCH COMPLETE: ${result.researchNotes.substring(0, 100)}...`, 'success');
      addLog(`{">>>"} GENERATING PATCH SEGMENT...`, 'info');
      setProposedCode(result.proposedPatch);
      
      if (db) {
        addDoc(collection(db, 'artifacts'), {
          type: 'METADATA',
          payload: JSON.stringify(result),
          timestamp: serverTimestamp(),
          originNode: 'RESEARCHER_AI',
          focus: target
        });
      }

      toast({ title: "Evolution Generated", description: "Researcher AI has proposed a new system patch." });
    } catch (e) {
      addLog(`{">>>"} CRITICAL ERROR: NEURAL LINK SEVERED`, 'info');
      toast({ title: "Research Failure", description: "Node rejected the research uplink.", variant: "destructive" });
    } finally {
      setIsResearching(false);
    }
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Microscope className="w-8 h-8 lg:w-10 lg:h-10" />
              Researcher Coding AI
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Autonomous PhD-level research node. Constantly evolving the CipherLens code-base and UI matrix.
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code animate-pulse uppercase">
            STATUS: {isResearching ? 'RESEARCHING' : 'IDLE'}
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8 space-y-6">
            <Card className="bg-[#020202] border-border/50 h-[500px] lg:h-[650px] flex flex-col overflow-hidden relative shadow-2xl">
              <div className="absolute inset-0 scanline opacity-5 pointer-events-none" />
              <CardHeader className="bg-secondary/10 py-3 border-b border-border/30 px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-60">Evolution Terminal</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <select 
                      value={target}
                      onChange={e => setTarget(e.target.value)}
                      className="bg-background/50 border border-border/50 text-[9px] font-code px-3 py-1.5 outline-none text-primary focus:border-primary transition-all"
                    >
                      <option value="UI_COHERENCE_ENGINE">UI_COHERENCE_ENGINE</option>
                      <option value="FIREBASE_SIPHON">FIREBASE_SIPHON</option>
                      <option value="QUANTUM_HSM_LAYER">QUANTUM_HSM_LAYER</option>
                      <option value="ADVERSARIAL_TRAPS">ADVERSARIAL_TRAPS</option>
                    </select>
                    <Button 
                      onClick={runResearchCycle} 
                      disabled={isResearching} 
                      size="sm" 
                      className="h-8 text-[9px] bg-primary text-background font-headline font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_15px_rgba(0,255,255,0.3)]"
                    >
                       <Zap className="w-3 h-3 mr-2" /> Trigger Siphon
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-6 font-code text-[11px] lg:text-[13px]" ref={scrollRef}>
                <div className="space-y-2">
                  {logs.map((log, i) => (
                    <div key={i} className={`flex gap-3 leading-tight animate-in fade-in slide-in-from-left-2 duration-300 ${log.type === 'success' ? 'text-primary font-bold' : log.type === 'code' ? 'text-accent' : 'text-primary/70'}`}>
                      <span className="opacity-20 shrink-0 font-bold">{log.type === 'success' ? '[COMPLETED]' : '[RESEARCH]'}</span>
                      <p className="break-all">{log.msg}</p>
                    </div>
                  ))}
                  {isResearching && (
                    <div className="flex items-center gap-2 text-primary animate-pulse italic mt-4">
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Exploring Neural State-Space...
                    </div>
                  )}
                  {proposedCode && (
                    <div className="mt-8 p-4 rounded bg-accent/5 border border-accent/20 space-y-4 animate-in zoom-in-95 duration-500">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Code className="w-4 h-4 text-accent" />
                          <span className="text-[10px] font-headline font-bold uppercase text-accent tracking-widest">Proposed Evolution Patch</span>
                        </div>
                        <Button variant="ghost" size="sm" className="h-7 text-[8px] text-accent uppercase hover:bg-accent/20 border border-accent/20" onClick={() => {
                          navigator.clipboard.writeText(proposedCode);
                          toast({ title: "Patch Copied", description: "Evolution logic saved to buffer." });
                        }}>
                          <Save className="w-3 h-3 mr-2" /> Commit to Buffer
                        </Button>
                      </div>
                      <pre className="text-accent/90 whitespace-pre-wrap font-code text-[11px] leading-relaxed bg-[#050505] p-5 rounded border border-accent/10 shadow-inner">
                        {proposedCode}
                      </pre>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card className="bg-secondary/10 border-border/50">
              <CardHeader className="border-b border-border/50 bg-secondary/20">
                <CardTitle className="text-sm font-headline uppercase tracking-widest text-primary flex items-center gap-2">
                  <Cpu className="w-4 h-4" /> Agent Objectives
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="p-4 rounded border border-primary/20 bg-primary/5 space-y-3 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex items-center gap-2 mb-2 relative z-10">
                    <Search className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-headline font-bold uppercase text-primary">Constant Reconnaissance</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed relative z-10 italic">
                    "Researcher AI is permanently tasked with analyzing adversarial siphoning patterns on firebase.google.com and injecting counter-measures into the CipherLens core every 30 minutes."
                  </p>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-40">System Hardening Status</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[9px] font-code">
                      <span className="opacity-60">UI_COHERENCE</span>
                      <span className="text-primary">98.4%</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-code">
                      <span className="opacity-60">FIREBASE_SIPHON</span>
                      <span className="text-accent">SYNCHRONIZED</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-code">
                      <span className="opacity-60">DARK_AI_TRAPS</span>
                      <span className="text-secondary">ARMED</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-destructive/5 border-destructive/20 opacity-60">
              <CardContent className="p-4 flex items-start gap-4">
                <ShieldCheck className="w-5 h-5 text-destructive shrink-0" />
                <div className="space-y-1">
                   <h5 className="text-[10px] font-headline font-bold uppercase text-destructive">Anti-Siphon Protocol</h5>
                   <p className="text-[9px] text-muted-foreground leading-tight">
                     Any detected architectural drift outside of Researcher AI's evolution pulse triggers an immediate RAM-wipe and session termination.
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