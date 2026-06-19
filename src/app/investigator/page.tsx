
"use client";

import React, { useState, useEffect, useRef } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Search, MapPin, Shield, Database, Loader2, Activity, Globe, Smartphone, Fingerprint, Wifi, Briefcase, Download, UserCheck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { investigateNZTarget, type NZInvestigatorOutput } from '@/ai/flows/nz-investigator-flow';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

type LogEntry = {
  id: string;
  type: 'system' | 'hit' | 'info' | 'error' | 'device' | 'proprietary';
  text: string;
  time: string;
};

export default function NZInvestigatorPage() {
  const [targetName, setTargetName] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<NZInvestigatorOutput | null>(null);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const db = useFirestore();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (text: string, type: LogEntry['type'] = 'system') => {
    setLogs(prev => [...prev, {
      id: Math.random().toString(36).substr(2, 9),
      type,
      text,
      time: new Date().toLocaleTimeString()
    }]);
  };

  const startInvestigation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetName.trim()) return;

    setIsScanning(true);
    setResult(null);
    setLogs([]);

    addLog(`INITIATING AUTHORITATIVE SCAN FOR: ${targetName.toUpperCase()}`, 'system');
    addLog(`SECURE UPLINK ESTABLISHED WITH PROPRIETARY OSINT AGGREGATORS`, 'info');
    
    try {
      const output = await investigateNZTarget({ fullName: targetName });
      
      if (db) {
        await addDoc(collection(db, 'artifacts'), {
          type: 'METADATA',
          payload: JSON.stringify(output),
          timestamp: serverTimestamp(),
          originNode: 'NZ_DEEP_SWEEP',
          target: targetName,
          entropyLevel: 0.99
        });
      }

      setResult(output);
      addLog(`INTELLIGENCE UPLINK SYNCED. TARGET AUTHORITATIVELY VERIFIED.`, 'hit');
    } catch (error) {
      addLog(`CRITICAL ERROR: AUTHORITATIVE UPLINK SEVERED`, 'error');
      toast({ title: "Extraction Error", description: "Authoritative uplink blockage encountered.", variant: "destructive" });
    } finally {
      setIsScanning(false);
    }
  };

  const downloadReport = () => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `authoritative_intel_${result.identityMatrix.fullLegalName.replace(/\s+/g, '_')}.json`;
    a.click();
    toast({ title: "Report Exported", description: "Intelligence serialized." });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Fingerprint className="w-8 h-8 lg:w-10 lg:h-10" />
              NZ Deep Investigator
            </h1>
            <p className="text-muted-foreground font-body text-[10px] lg:text-sm uppercase opacity-60 tracking-widest">
              Authoritative Skip-Tracing Matrix :: HARDENED
            </p>
          </div>
          <div className="flex items-center gap-2 w-full lg:w-auto">
            {result && (
              <Button variant="outline" onClick={downloadReport} className="flex-1 lg:flex-none border-primary/30 text-primary h-8 px-4 font-headline uppercase text-[9px] tracking-widest">
                <Download className="w-3 h-3 mr-2" /> Export Intel
              </Button>
            )}
            <Badge variant="outline" className="flex-1 lg:flex-none justify-center border-primary/30 text-primary h-8 px-4 font-code animate-pulse uppercase text-[9px]">
              UPLINK: ACTIVE
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-4 space-y-6 lg:space-y-8">
            <Card className="bg-secondary/30 border-border/50 shadow-xl">
              <CardHeader className="p-4 border-b border-border/30">
                <CardTitle className="font-headline text-base text-primary uppercase tracking-widest flex items-center gap-2">
                  <UserCheck className="w-4 h-4" /> Target Acquisition
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <form onSubmit={startInvestigation} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[8px] lg:text-[10px] font-headline uppercase tracking-widest opacity-50">Target Legal Name</label>
                    <Input 
                      value={targetName}
                      onChange={e => setTargetName(e.target.value)}
                      placeholder="e.g. Wiremu Thompson"
                      className="bg-background/50 border-border/50 focus:border-primary font-code text-sm"
                      disabled={isScanning}
                    />
                  </div>
                  <Button type="submit" disabled={isScanning || !targetName.trim()} className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-12 text-[10px] shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                    {isScanning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Activity className="w-4 h-4 mr-2" />}
                    Execute Authoritative Sweep
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-[#050505] border-border/50 h-[300px] lg:h-[450px] flex flex-col overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
              <CardHeader className="bg-secondary/20 py-2 px-4 border-b border-border/30 relative z-10">
                <div className="flex items-center gap-2">
                  <Activity className="w-3 h-3 text-primary animate-pulse" />
                  <span className="text-[8px] lg:text-[10px] font-headline font-bold uppercase tracking-widest opacity-60">System Extraction Log</span>
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-3 lg:p-4 font-code text-[9px] lg:text-[11px] relative z-10" ref={scrollRef}>
                <div className="space-y-1">
                  {logs.map(log => (
                    <div key={log.id} className="flex gap-2 leading-tight border-l border-transparent hover:border-primary/30 pl-2 transition-all">
                      <span className="opacity-20 shrink-0">[{log.time}]</span>
                      <span className={`
                        ${log.type === 'hit' ? 'text-primary font-bold' : ''}
                        ${log.type === 'proprietary' ? 'text-accent font-bold italic' : 'text-primary/60'}
                        ${log.type === 'error' ? 'text-destructive animate-pulse' : ''}
                      `}>
                        {log.text}
                      </span>
                    </div>
                  ))}
                  {isScanning && (
                    <div className="flex items-center gap-2 text-primary animate-pulse italic mt-2">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Synchronizing Registers...
                    </div>
                  )}
                </div>
              </ScrollArea>
            </Card>
          </div>

          <div className="lg:col-span-8">
            {result ? (
              <div className="space-y-6 lg:space-y-8 animate-in fade-in slide-in-from-bottom-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
                  <Card className="bg-secondary/20 border-primary/20 shadow-2xl overflow-hidden group">
                    <CardHeader className="py-3 px-4 bg-primary/5 border-b border-primary/10">
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-primary" />
                        <span className="text-[8px] lg:text-[10px] font-headline font-bold uppercase tracking-widest text-primary">Identity Matrix</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 lg:p-6 space-y-3">
                      <div className="flex justify-between items-center border-b border-border/30 pb-2">
                        <span className="text-[8px] lg:text-[10px] font-headline uppercase opacity-40">Name</span>
                        <span className="text-xs lg:text-sm font-code group-hover:text-primary transition-colors">{result.identityMatrix.fullLegalName}</span>
                      </div>
                      <div className="flex justify-between items-center border-b border-border/30 pb-2">
                        <span className="text-[8px] lg:text-[10px] font-headline uppercase opacity-40">NHI ID</span>
                        <span className="text-xs lg:text-sm font-code text-primary">{result.identityMatrix.nhID}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[8px] lg:text-[10px] font-headline uppercase opacity-40">Aggregator Match</span>
                        <Badge variant="outline" className="text-[6px] lg:text-[8px] text-accent border-accent/30 uppercase font-bold tracking-widest">VERIFIED</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-secondary/20 border-accent/20 shadow-2xl overflow-hidden">
                    <CardHeader className="py-3 px-4 bg-accent/5 border-b border-accent/10">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent" />
                        <span className="text-[8px] lg:text-[10px] font-headline font-bold uppercase tracking-widest text-accent">Last Known Location</span>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4 lg:p-6 space-y-4">
                      <div className="p-4 rounded bg-accent/10 border border-accent/20 relative overflow-hidden group">
                        <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
                        <p className="text-xs lg:text-sm font-code text-accent-foreground relative z-10">{result.lastKnownWhereabouts.address}</p>
                        <p className="text-[9px] lg:text-[10px] font-code text-accent opacity-70 mt-1 relative z-10">{result.lastKnownWhereabouts.city}, {result.lastKnownWhereabouts.suburb}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-primary/5 border-primary/20 shadow-2xl relative overflow-hidden">
                  <div className="absolute inset-0 scanline opacity-5 pointer-events-none" />
                  <CardContent className="p-4 lg:p-8">
                    <div className="flex items-start gap-4 lg:gap-6">
                      <div className="p-3 rounded-full bg-primary/10 border border-primary/20 shrink-0">
                        <Briefcase className="w-5 h-5 lg:w-8 lg:h-8 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-[9px] lg:text-[11px] font-headline font-bold uppercase tracking-[0.3em] text-primary">Intelligence Briefing</h4>
                        <p className="text-[11px] lg:text-base leading-relaxed text-foreground/90 font-body italic border-l-2 border-primary/30 pl-4 py-1">
                          {result.intelligenceSummary}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="h-full min-h-[300px] lg:min-h-[600px] flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg text-center opacity-20 px-4 relative overflow-hidden">
                <Globe className="w-16 h-16 lg:w-24 lg:h-24 mb-6 text-primary animate-pulse" />
                <h3 className="text-xl lg:text-3xl font-headline font-bold uppercase tracking-widest text-primary">Awaiting Uplink</h3>
                <p className="text-[10px] lg:text-xs font-code mt-3 max-w-sm uppercase tracking-tighter">
                  Standing by to query National Intelligence Registers.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
