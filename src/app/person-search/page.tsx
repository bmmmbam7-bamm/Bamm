"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { UserSearch, Send, Loader2, Search, Fingerprint, Network, FileText, Globe, Copy, ExternalLink, Shield, Database, Briefcase } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { orchestratePersonSearch, type PersonOSINTOutput } from '@/ai/flows/person-osint-flow';

export default function PersonSearchPage() {
  const [name, setName] = useState("");
  const [context, setContext] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<PersonOSINTOutput | null>(null);
  const { toast } = useToast();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsLoading(true);
    setResult(null);
    try {
      const output = await orchestratePersonSearch({ fullName: name, context });
      setResult(output);
      toast({ title: "Extraction Complete", description: "Proprietary and OSINT matrices generated." });
    } catch (error) {
      toast({ title: "Intelligence Failure", description: "Failed to connect to OSINT nodes.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const copyQuery = (query: string) => {
    navigator.clipboard.writeText(query);
    toast({ title: "Captured", description: "Intelligence query saved to buffer." });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-6xl mx-auto space-y-8 flicker-entry pb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <UserSearch className="w-10 h-10" />
              Person Intelligence Oracle
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body">
              Deep skip-tracing & OSINT layer. Orchestrates searches across TLOxp, Tracers, idiCORE, and LexisNexis to map target connectivity.
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code uppercase tracking-widest animate-pulse">
            SKIP-TRACE: ACTIVE
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-secondary/30 border-border/50">
              <CardHeader>
                <CardTitle className="font-headline text-lg text-primary">Target Acquisition</CardTitle>
                <CardDescription className="text-[10px] uppercase font-code">Proprietary Node Uplink</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSearch} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Full Legal Name</label>
                    <Input 
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="e.g. Wiremu Thompson"
                      className="bg-background/50 border-border/50 focus:border-primary font-code text-sm"
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Context/Region</label>
                    <Input 
                      value={context}
                      onChange={e => setContext(e.target.value)}
                      placeholder="e.g. Auckland, Auckland Transport"
                      className="bg-background/50 border-border/50 focus:border-primary font-code text-sm"
                      disabled={isLoading}
                    />
                  </div>
                  <Button type="submit" disabled={isLoading || !name.trim()} className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-12">
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Search className="w-4 h-4 mr-2" />}
                    Orchestrate Sweep
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="p-4 rounded border border-accent/20 bg-accent/5">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-headline font-bold text-accent uppercase tracking-widest">Aggregator Matrix</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Utilizing idiCORE and TLOxp algorithms to reconstruct asset trails and connectivity maps across 85+ billion records.
              </p>
            </div>
            
            <div className="p-4 rounded border border-border bg-secondary/10 opacity-60">
               <h5 className="text-[10px] font-headline font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
                 <Briefcase className="w-3 h-3" /> Tools of the Trade
               </h5>
               <ul className="space-y-1.5">
                  <li className="text-[9px] font-code uppercase">• TLOxp Credit Headers</li>
                  <li className="text-[9px] font-code uppercase">• Tracers Adult Registry</li>
                  <li className="text-[9px] font-code uppercase">• idiCORE Predictive Analytics</li>
                  <li className="text-[9px] font-code uppercase">• LexisNexis Legal Matrix</li>
               </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            {isLoading ? (
              <div className="h-[500px] flex flex-col items-center justify-center space-y-6 border-2 border-dashed border-primary/20 rounded-lg">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-primary/10 border-t-primary animate-spin" />
                  <Fingerprint className="absolute inset-0 m-auto w-8 h-8 text-primary animate-pulse" />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="font-headline font-bold text-xl uppercase tracking-tighter text-primary">Deep Scanning Aggregators...</h3>
                  <p className="text-[10px] font-code text-muted-foreground uppercase animate-pulse">TLOxp // LexisNexis // idiCORE // Tracers</p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <Card className="bg-secondary/20 border-primary/20">
                  <CardHeader className="bg-primary/5 border-b border-primary/10 py-4">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4 text-primary" />
                      <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary">Strategic OSINT Briefing</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-sm leading-relaxed font-body text-foreground/90 italic">"{result.strategicBriefing}"</p>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-headline uppercase tracking-widest opacity-60">Intelligence Search Matrix</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.searchMatrix.map((item, i) => (
                      <div key={i} className="group p-5 rounded bg-background border border-border/50 hover:border-primary/40 transition-all flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <div className="flex gap-2">
                            <Badge variant="outline" className={`text-[9px] uppercase font-bold ${item.method === 'Proprietary Aggregator Search' ? 'text-accent border-accent/40 bg-accent/5' : 'bg-primary/5 text-primary border-primary/20'}`}>{item.platform}</Badge>
                            <Badge variant="outline" className="text-[9px] uppercase font-bold opacity-60">{item.method}</Badge>
                          </div>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-primary" onClick={() => copyQuery(item.query)}>
                              <Copy className="w-3.5 h-3.5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-7 w-7 text-primary" onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(item.query)}`, '_blank')}>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>
                        <code className="text-primary text-xs break-all terminal-glow bg-primary/5 p-3 rounded border border-primary/10 block leading-relaxed">
                          {item.query}
                        </code>
                        <div className="flex items-start gap-2 pt-2 border-t border-border/30">
                          <Network className="w-3.5 h-3.5 mt-0.5 opacity-40 shrink-0" />
                          <div className="flex-1">
                            <span className="font-bold uppercase text-[9px] block mb-1 opacity-60">Extraction Objective</span>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                              {item.objective}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-[500px] flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg opacity-20 text-center">
                <Fingerprint className="w-16 h-16 mb-4" />
                <h3 className="text-2xl font-headline font-bold">Awaiting Target Uplink</h3>
                <p className="text-xs font-code mt-2">Skip-Tracing Node 2026-DH-P Ready for Authorization</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
