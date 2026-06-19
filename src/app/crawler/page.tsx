"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Radar, Globe, Zap, Network, Loader2, Play, Search, MapPin } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const MOCK_NODES = [
  { id: 1, label: "Main Domain", x: 200, y: 150, type: 'core' },
  { id: 2, label: "S3 Buckets", x: 100, y: 50, type: 'asset' },
  { id: 3, label: "API Endpoints", x: 300, y: 50, type: 'asset' },
  { id: 4, label: "Employee Portals", x: 100, y: 250, type: 'asset' },
  { id: 5, label: "Internal Git", x: 300, y: 250, type: 'asset' },
];

export default function ReconCrawlerPage() {
  const [isCrawling, setIsCrawling] = useState(false);

  const toggleCrawl = () => {
    setIsCrawling(!isCrawling);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-8 flicker-entry">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3">
              <Radar className="w-8 h-8 text-primary" />
              Automated Recon Crawler
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body">
              Scheduled dorking sweeps that visualize and map the expanding digital attack surface of your target infrastructure.
            </p>
          </div>
          <Button onClick={toggleCrawl} className={`${isCrawling ? 'bg-destructive/20 text-destructive border-destructive/50' : 'bg-primary text-background'} font-headline font-bold uppercase tracking-widest px-8`}>
            {isCrawling ? <><Loader2 className="w-4 h-4 animate-spin mr-2" /> Stop Sweep</> : <><Play className="w-4 h-4 mr-2" /> Start Sweep</>}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card className="bg-[#050505] border-border/50 h-[600px] relative overflow-hidden cyber-grid flex items-center justify-center">
              <div className="absolute inset-0 flex items-center justify-center">
                {isCrawling && <div className="absolute w-[500px] h-[500px] rounded-full border border-primary/20 animate-ping opacity-20" />}
                <div className="absolute w-[400px] h-[400px] rounded-full border border-primary/10 animate-pulse" />
                <div className="absolute w-[200px] h-[200px] rounded-full border border-primary/30" />
                
                <svg className="w-full h-full absolute top-0 left-0 pointer-events-none opacity-40">
                   {MOCK_NODES.slice(1).map((node, i) => (
                     <line key={i} x1="50%" y1="50%" x2={`${(node.x / 400) * 100}%`} y2={`${(node.y / 300) * 100}%`} stroke="currentColor" className="text-primary/20" strokeWidth="1" strokeDasharray="4 4" />
                   ))}
                </svg>

                {MOCK_NODES.map((node) => (
                  <div key={node.id} 
                    className={`absolute flex flex-col items-center gap-2 transition-all duration-1000 ${isCrawling ? 'scale-110' : 'scale-100 opacity-60'}`}
                    style={{ left: `${(node.x / 400) * 100}%`, top: `${(node.y / 300) * 100}%`, transform: 'translate(-50%, -50%)' }}
                  >
                    <div className={`p-3 rounded-full border-2 ${node.type === 'core' ? 'bg-primary/20 border-primary text-primary' : 'bg-secondary border-border/50 text-muted-foreground'} shadow-lg hover:border-primary cursor-pointer transition-colors`}>
                      {node.type === 'core' ? <Globe className="w-6 h-6" /> : <Zap className="w-4 h-4" />}
                    </div>
                    <span className="text-[9px] font-headline font-bold uppercase tracking-widest whitespace-nowrap bg-background/80 px-2 py-0.5 rounded border border-border/50">{node.label}</span>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-6 left-6 flex flex-col gap-2">
                 <Badge variant="outline" className="bg-background/80 border-primary/30 text-primary font-code uppercase">STATUS: {isCrawling ? 'SCANNING' : 'IDLE'}</Badge>
                 <Badge variant="outline" className="bg-background/80 border-border/50 opacity-40 font-code uppercase text-[8px]">NODES: 42 FOUND</Badge>
              </div>

              <div className="absolute top-6 right-6 flex flex-col gap-2 text-right">
                 <div className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary mb-1">Live Feed</div>
                 <div className="space-y-1">
                    <p className="text-[9px] font-code text-primary opacity-60">found: staging.example.com</p>
                    <p className="text-[9px] font-code text-primary opacity-80">found: dev-s3-backup-01</p>
                    <p className="text-[9px] font-code text-accent animate-pulse font-bold">leak: .env exposed on /debug</p>
                 </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-secondary/20 border-border/50">
              <CardHeader>
                <CardTitle className="font-headline text-lg">Sweep Params</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                   <label className="text-[10px] font-headline uppercase tracking-widest opacity-40">Target Scope</label>
                   <div className="flex gap-2">
                      <Input defaultValue="*.example.com" className="h-8 bg-background border-border/50 font-code text-xs" />
                      <Button size="icon" className="h-8 w-8 bg-primary"><Search className="w-3 h-3" /></Button>
                   </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-headline uppercase tracking-widest opacity-40">Update Freq</label>
                   <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="h-7 text-[10px] font-headline uppercase border-border/50">Hourly</Button>
                      <Button variant="outline" size="sm" className="h-7 text-[10px] font-headline uppercase bg-primary/20 text-primary border-primary/30">Daily</Button>
                   </div>
                </div>
              </CardContent>
            </Card>

            <div className="p-4 rounded border border-border bg-secondary/10">
               <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest">Geo-Recon Active</span>
               </div>
               <p className="text-[10px] text-muted-foreground opacity-70 leading-relaxed">
                  Nodes mapped against core target infrastructure. High alert for any assets related to centralized control modules.
               </p>
            </div>

            <div className="space-y-2">
               <h4 className="text-[10px] font-headline uppercase tracking-widest opacity-40">Recent Discoveries</h4>
               <div className="space-y-1">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="p-2 rounded bg-background border border-border/30 flex items-center justify-between group cursor-pointer hover:border-primary/50 transition-all">
                       <span className="text-[10px] font-code opacity-80">asset-node-{i}.io</span>
                       <Network className="w-3 h-3 opacity-20 group-hover:text-primary transition-all" />
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
