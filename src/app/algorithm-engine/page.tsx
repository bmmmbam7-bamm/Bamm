"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Server, Download, ShieldCheck, Zap, Binary, Activity, Loader2, Package, Gauge, Layers } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { absorbData } from '@/ai/flows/core-absorber-flow';
import { AUTHORITATIVE_ASSETS } from '@/app/lib/recon-logic';

export default function AlgorithmEnginePage() {
  const [isAbsorbing, setIsAbsorbing] = useState(false);
  const [inputData, setInputData] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const { toast } = useToast();

  const handleAbsorb = async () => {
    if (!inputData.trim()) return;
    setIsAbsorbing(true);
    
    try {
      const result = await absorbData({
        payload: inputData,
        source: "AUTHORITATIVE_TERMINAL",
        securityLevel: "AGI-ENCRYPTED"
      });
      
      setHistory(prev => [result, ...prev]);
      setInputData("");
      toast({ title: "Siphon Complete", description: "Outcome serialized and hardened via Post-Quantum Mesh." });
    } catch (e) {
      toast({ title: "Core Error", description: "Algorithm Engine synchronization failure.", variant: "destructive" });
    } finally {
      setIsAbsorbing(false);
    }
  };

  const downloadOutcome = (assetDisplayText: string, id: string) => {
    const blob = new Blob([assetDisplayText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cipherlens_asset_${id}.txt`;
    a.click();
    toast({ title: "Asset Downloaded", description: "Inherited asset data serialized." });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Server className="w-8 h-8 lg:w-10 lg:h-10" />
              Absorber Core :: Siphon Engine
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Post-quantum brain. Siphoning raw intelligence for high-entropy inheritance serialization.
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code animate-pulse uppercase">
            ENGINE: V15-ABSORBER-PQ
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8 space-y-6 lg:space-y-8">
            <Card className="bg-secondary/5 border-border/50 overflow-hidden relative">
              <div className="absolute inset-0 quantum-grid opacity-5 pointer-events-none" />
              <CardHeader className="p-4 lg:p-6">
                <CardTitle className="font-headline text-base lg:text-xl text-primary flex items-center gap-2">
                  <Binary className="w-5 h-5" /> Intelligence Siphon
                </CardTitle>
                <CardDescription className="text-xs uppercase tracking-widest opacity-60">Enter raw data for 15-pass metadata rinsing and core absorption.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 p-4 lg:p-6 pt-0">
                <textarea 
                  value={inputData}
                  onChange={e => setInputData(e.target.value)}
                  className="w-full h-32 lg:h-48 bg-background border border-border/50 p-4 font-code text-[11px] lg:text-sm text-primary focus:border-primary outline-none resize-none transition-all"
                  placeholder="Paste siphoned payload (e.g. .env, DB dumps, carrier logs)..."
                />
                <Button 
                  onClick={handleAbsorb} 
                  disabled={isAbsorbing || !inputData.trim()}
                  className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-14 hover:scale-[1.01] transition-all shadow-[0_0_20px_rgba(0,255,255,0.2)]"
                >
                  {isAbsorbing ? <Loader2 className="w-6 h-6 animate-spin mr-2" /> : <Zap className="w-6 h-6 mr-2" />}
                  Execute Hardened Siphon
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              <h3 className="text-[10px] font-headline uppercase tracking-[0.3em] opacity-50 flex items-center gap-2">
                <Activity className="w-3 h-3" /> Authoritative Inheritance Matrix (PQ-Hardened)
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {AUTHORITATIVE_ASSETS.map((asset, i) => (
                  <Card key={i} className="bg-background border border-border/50 hover:border-primary/30 transition-all group overflow-hidden">
                    <CardContent className="pt-4 lg:pt-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded bg-primary/10 border border-primary/20">
                          <Package className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] lg:text-xs font-headline font-bold text-foreground/90 uppercase">
                            {asset.getDisplayText(' :: ')}
                          </p>
                          <Badge variant="outline" className={`text-[6px] lg:text-[8px] border-primary/20 text-primary mt-1 ${asset.isValid ? 'border-primary' : 'border-destructive'}`}>
                            {asset.isValid ? 'STATUS: VALIDATED' : 'STATUS: MALFORMED'}
                          </Badge>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => downloadOutcome(asset.getDisplayText(' | '), asset.code)} className="text-primary opacity-0 group-hover:opacity-100 transition-all">
                        <Download className="w-4 h-4" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:space-y-8">
            <Card className="bg-primary/5 border-primary/20 nvidia-glow">
              <CardHeader className="p-4 lg:p-6">
                <CardTitle className="font-headline text-base lg:text-lg flex items-center gap-2 text-primary">
                  <Gauge className="w-5 h-5" /> PQ Telemetry
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-4 lg:p-6 pt-0">
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-headline uppercase opacity-40">
                    <span>Lattice Load</span>
                    <span className="text-primary">{isAbsorbing ? '92%' : '8%'}</span>
                  </div>
                  <Progress value={isAbsorbing ? 92 : 8} className="h-1 bg-muted" />
                </div>
                <div className="p-4 rounded border border-border bg-[#020202] text-[9px] font-code leading-relaxed opacity-60">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <ShieldCheck className="w-3 h-3" />
                    <span className="font-headline font-bold uppercase tracking-widest">Inheritance Hardening</span>
                  </div>
                  Utilizing strict abstract class validation. All outcomes are authoritatively verified against the base ReconAsset schema.
                </div>
              </CardContent>
            </Card>

            <Card className="bg-[#050505] border-border/50 h-[300px] lg:h-[400px] flex flex-col overflow-hidden shadow-2xl relative">
              <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
              <CardHeader className="py-2 bg-secondary/10 border-b border-secondary/20 px-4">
                <div className="flex items-center gap-2">
                  <Layers className="w-3 h-3 text-secondary" />
                  <span className="text-[9px] font-headline font-bold uppercase tracking-widest opacity-60">Siphon Log :: AGENTIC</span>
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-3 lg:p-4 font-code text-[9px] lg:text-[10px]">
                <div className="space-y-1 text-secondary/80">
                  <p className="opacity-40">[{new Date().toLocaleTimeString()}] ABSORBER_CORE_ONLINE: v15.0</p>
                  <p className="opacity-40">[{new Date().toLocaleTimeString()}] INHERITANCE_VERIFIED: STABLE</p>
                  <p className="opacity-40">------------------------------------</p>
                  {isAbsorbing && (
                    <div className="animate-pulse space-y-1">
                      <p className="text-primary">>>> APPLYING 15-PASS RAM RINSE...</p>
                      <p className="text-primary">>>> LATTICE-ENCRYPTING PAYLOAD...</p>
                      <p className="text-primary">>>> SERIALIZING ASSET...</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </Card>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
