
"use client";

import React, { useState, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Layers, Play, Settings, Info, Box, ExternalLink, Activity, Workflow, CheckCircle2, Loader2, Sparkles, Cpu } from 'lucide-react';

const EXTERNAL_TOOLS = [
  { id: 'pagodo', name: 'Pagodo', status: 'READY', desc: 'Automated dorking via entire GHDB catalog against specific target domains.', lastRun: '2 days ago' },
  { id: 'dorksearch', name: 'DorkSearch', status: 'RUNNING', desc: 'Fast engine interface for executing and modifying complex Google hacking chains.', lastRun: 'Active' },
  { id: 'reconng', name: 'Recon-ng', status: 'IDLE', desc: 'Full-featured OSINT framework with specialized Google dorking modules.', lastRun: 'Never' },
  { id: 'cse-api', name: 'Google CSE API', status: 'READY', desc: 'Bypassing CAPTCHAs via Programmable Search Engines and official API keys.', lastRun: '1h ago' },
];

export default function PipelinePage() {
  const [activeWorkflow, setActiveWorkflow] = useState<string | null>(null);

  const startWorkflow = (id: string) => {
    setActiveWorkflow(id);
    setTimeout(() => setActiveWorkflow(null), 3000);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-8 flicker-entry pb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3">
              <Workflow className="w-8 h-8 text-primary" />
              Automated Recon Pipeline
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body">
              Autonomous orchestration of GHDB quirks and OSINT tools to bypass anti-bot protections and harvest authoritative data.
            </p>
          </div>
          <Button className="bg-primary text-background font-headline font-bold uppercase tracking-widest px-8 h-12">
            Deploy Orchestration Node
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXTERNAL_TOOLS.map((tool) => (
            <Card key={tool.id} className="bg-secondary/10 border-border/50 overflow-hidden group transition-all hover:border-primary/30">
              <CardHeader className="flex flex-row items-start justify-between pb-2 bg-secondary/20">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-background/50 border border-border">
                    <Box className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="font-headline text-lg">{tool.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${tool.status === 'RUNNING' || activeWorkflow === tool.id ? 'bg-primary animate-pulse' : 'bg-muted-foreground/30'}`} />
                      <span className="text-[10px] font-headline uppercase tracking-widest opacity-60">{activeWorkflow === tool.id ? 'ORCHESTRATING' : tool.status}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8 opacity-40 group-hover:opacity-100"><Settings className="w-4 h-4" /></Button>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-xs text-muted-foreground leading-relaxed mb-6 h-10">{tool.desc}</p>
                <div className="flex items-center justify-between border-t border-border/30 pt-4">
                  <div className="text-[10px] font-headline uppercase opacity-40 tracking-widest">Last Activity: {tool.lastRun}</div>
                  <Button 
                    size="sm" 
                    onClick={() => startWorkflow(tool.id)}
                    disabled={!!activeWorkflow}
                    className="h-8 bg-primary/20 text-primary border border-primary/30 font-headline font-bold uppercase text-[10px] tracking-widest hover:bg-primary hover:text-background transition-all"
                  >
                    {activeWorkflow === tool.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <>Execute Node <Play className="w-3 h-3 ml-2" /></>}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
           <Card className="lg:col-span-3 bg-background border border-primary/20 shadow-xl overflow-hidden flex flex-col">
            <div className="p-2 bg-primary/10 flex items-center justify-between border-b border-primary/20 px-4">
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-primary animate-pulse" />
                <span className="text-[9px] font-headline font-bold uppercase tracking-[0.3em] text-primary">Autonomous Terminal :: Central Orchestrator</span>
              </div>
              <Badge variant="outline" className="text-[8px] border-primary/30 text-primary">UPLINK: STABLE</Badge>
            </div>
            <CardContent className="p-0">
              <div className="h-64 overflow-auto bg-[#020202] p-4 font-code text-[11px] text-primary/80 space-y-1">
                <p className="text-muted-foreground/40 font-bold tracking-widest opacity-50">---------------------------------------------------</p>
                <p>[INFO] Rotating User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64)...</p>
                <p>[INFO] Initializing Socks5 Proxy Rotation across US-EAST-01 nodes...</p>
                <p className="text-accent">[ALERT] DorkSearch extracted 3 hidden PDF endpoints on example.com</p>
                <p>[INFO] Harvesting document metadata via ExifTool pipeline...</p>
                <p className="opacity-40">[DEBUG] CSE API start_index=11. Fetching secondary results...</p>
                <p className="opacity-40">[DEBUG] User-Agent randomization successful. Anti-bot triggered: FALSE.</p>
                <p>[INFO] Heartbeat detected from node 'cipherlens-remote-09'</p>
                <p className="text-primary font-bold">[TASK] AI Dork Oracle synchronized with pipeline output.</p>
                <p className="text-primary font-bold">[TASK] NZ Investigator initialized background sweep for target 'Wiremu Thompson'.</p>
                <p className="text-accent/80 font-bold">[ORCHESTRATOR] Chaining ExifTool result to Person Search Matrix...</p>
                <p>[INFO] Awaiting next autonomous instruction set...</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/10 border-border/50">
            <CardHeader className="py-4">
              <CardTitle className="text-sm font-headline uppercase tracking-widest flex items-center gap-2">
                <Cpu className="w-4 h-4 text-primary" />
                Workflow Logic
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded border border-primary/20 bg-primary/5 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                   <Sparkles className="w-3 h-3 text-primary" />
                   <span className="text-[10px] font-headline font-bold uppercase text-primary tracking-widest">Cross-Tool Chaining</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Autonomous agents automatically pipe GHDB findings into metadata forensic engines for infrastructure mapping.
                </p>
              </div>
              <div className="p-3 rounded border border-border bg-secondary/20">
                 <div className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-40 mb-1">Queue Priority</div>
                 <div className="space-y-1">
                    <div className="flex justify-between items-center text-[9px] font-code">
                       <span>Dork Extraction</span>
                       <span className="text-primary">HIGH</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-code">
                       <span>Metadata Parsing</span>
                       <span className="text-accent">MED</span>
                    </div>
                 </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
