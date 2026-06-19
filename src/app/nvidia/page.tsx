"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Microchip, Gauge, Zap, Activity, Layers, Cpu, Server, Play, ShieldCheck, Download, Bot, Binary, Database } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const GPU_MATRIX = [
  { id: 'B200-GB200-01', type: 'Blackwell', vram: '192GB HBM3e', load: 15, temp: '28°C', tier: 'Ultra-Enterprise' },
  { id: 'H100-PRO-01', type: 'Tensor Core', vram: '80GB HBM3', load: 42, temp: '32°C', tier: 'Paid' },
  { id: 'A100-NODE-42', type: 'Ampere', vram: '40GB HBM2', load: 68, temp: '45°C', tier: 'Paid' },
  { id: 'RTX-6000-ADA', type: 'Workstation', vram: '48GB GDDR6', load: 12, temp: '28°C', tier: 'Free' },
  { id: 'L4-EDGE-09', type: 'Inference', vram: '24GB GDDR6', load: 85, temp: '52°C', tier: 'Free' }
];

export default function NvidiaPage() {
  const { toast } = useToast();
  const [activeGpu, setActiveGpu] = useState(GPU_MATRIX[0]);
  const [inferenceMode, setInferenceMode] = useState("tensorrt");

  const deployNIM = (id: string) => {
    toast({ 
      title: "NIM Deployed", 
      description: `NVIDIA Inference Microservice siphoned on ${id} using ${inferenceMode.toUpperCase()}.` 
    });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-secondary">
              <Microchip className="w-8 h-8 lg:w-10 lg:h-10" />
              NVIDIA GPU Orchestrator
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Distributed CUDA orchestration. Managing Blackwell and Hopper clusters for high-intensity reconnaissance.
            </p>
          </div>
          <div className="flex gap-4 w-full lg:w-auto">
             <Badge variant="outline" className="flex-1 lg:flex-none justify-center border-secondary/30 text-secondary bg-secondary/5 px-4 h-8 lg:h-10 font-code uppercase">
                UPLINK: CUDA-EXT-v2
             </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
           <Card className="lg:col-span-1 bg-secondary/10 border-border/50 h-fit">
              <CardHeader>
                 <CardTitle className="text-xs font-headline uppercase tracking-widest text-secondary">Cluster Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="space-y-2">
                    <label className="text-[10px] font-headline uppercase tracking-widest opacity-40">Inference Mode</label>
                    <Select value={inferenceMode} onValueChange={setInferenceMode}>
                       <SelectTrigger className="bg-background/50 border-border/50 text-xs font-code">
                          <SelectValue placeholder="Select Mode" />
                       </SelectTrigger>
                       <SelectContent className="bg-[#050505] border-border/50">
                          <SelectItem value="tensorrt" className="text-xs font-code">TensorRT-LLM</SelectItem>
                          <SelectItem value="triton" className="text-xs font-code">Triton Inference</SelectItem>
                          <SelectItem value="deepstream" className="text-xs font-code">DeepStream Vision</SelectItem>
                       </SelectContent>
                    </Select>
                 </div>
                 <div className="p-4 rounded border border-secondary/20 bg-secondary/5 space-y-3">
                    <div className="flex justify-between items-center text-[9px] font-headline uppercase opacity-40">
                       <span>CUDA Ver</span>
                       <span className="text-secondary">12.6 STABLE</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-headline uppercase opacity-40">
                       <span>Precision</span>
                       <span className="text-secondary">FP8 / BF16</span>
                    </div>
                 </div>
                 <Button className="w-full bg-secondary text-background font-headline font-bold uppercase tracking-widest h-12 text-[10px]">
                    Optimize Ingestion
                 </Button>
              </CardContent>
           </Card>

           <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {GPU_MATRIX.map(gpu => (
                <Card key={gpu.id} className="bg-secondary/5 border-border/50 group hover:border-secondary transition-all relative overflow-hidden">
                  <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-4 relative z-10">
                    <div className="flex items-start justify-between">
                       <div className="p-2 rounded bg-secondary/10 border border-secondary/20 text-secondary">
                          <Cpu className="w-4 h-4" />
                       </div>
                       <Badge variant="outline" className={`text-[7px] uppercase ${gpu.tier === 'Ultra-Enterprise' ? 'text-primary border-primary/30' : gpu.tier === 'Paid' ? 'text-accent border-accent/30' : 'opacity-40'}`}>
                          {gpu.tier}
                       </Badge>
                    </div>
                    <h3 className="mt-4 font-headline font-bold text-xs uppercase tracking-tight truncate">{gpu.id}</h3>
                    <p className="text-[8px] font-code opacity-40 uppercase mb-4 truncate">{gpu.type} • {gpu.vram}</p>
                    
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[8px] font-headline uppercase opacity-40">
                           <span>Utilization</span>
                           <span className="text-secondary">{gpu.load}%</span>
                        </div>
                        <Progress value={gpu.load} className="h-1 bg-muted" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                           <Activity className="w-3 h-3 text-secondary animate-pulse" />
                           <span className="text-[8px] font-code opacity-60">{gpu.temp}</span>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => deployNIM(gpu.id)} className="h-6 text-[7px] font-headline uppercase text-secondary hover:bg-secondary/20 p-1">
                           NIM
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
           <Card className="lg:col-span-2 bg-[#020202] border-border/50 h-[350px] lg:h-[450px] relative overflow-hidden flex flex-col nvidia-glow shadow-2xl">
              <div className="absolute inset-0 bg-secondary/5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, rgba(118, 185, 0, 0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
              <CardHeader className="bg-secondary/10 border-b border-secondary/20 py-3 shrink-0 px-4">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <Bot className="w-4 h-4 text-secondary" />
                       <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary">Live NIM Inference Streams</span>
                    </div>
                    <Badge className="bg-secondary text-background text-[8px] font-bold uppercase px-2">Live_PQ</Badge>
                 </div>
              </CardHeader>
              <CardContent className="flex-1 flex items-center justify-center relative p-6">
                 <div className="relative w-full h-full flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full opacity-20">
                       <circle cx="50%" cy="50%" r="30%" fill="none" stroke="currentColor" className="text-secondary" strokeWidth="1" strokeDasharray="10 10" />
                       <circle cx="50%" cy="50%" r="20%" fill="none" stroke="currentColor" className="text-secondary" strokeWidth="2" />
                       <line x1="10%" y1="10%" x2="90%" y2="90%" stroke="currentColor" className="text-secondary/20" strokeWidth="0.5" />
                       <line x1="90%" y1="10%" x2="10%" y2="90%" stroke="currentColor" className="text-secondary/20" strokeWidth="0.5" />
                    </svg>
                    <div className="relative z-10 flex flex-col items-center gap-4 text-center">
                       <div className="p-6 rounded-full bg-secondary/20 border border-secondary shadow-[0_0_30px_rgba(118,185,0,0.3)]">
                          <Layers className="w-12 h-12 text-secondary animate-pulse" />
                       </div>
                       <div>
                          <div className="text-2xl font-headline font-bold uppercase text-secondary">B200_GB200_CLUSTER</div>
                          <div className="text-[10px] font-code opacity-40 uppercase tracking-widest">NVIDIA Blackwell Architecture Active</div>
                       </div>
                    </div>
                 </div>
              </CardContent>
           </Card>

           <div className="space-y-6">
              <Card className="bg-[#050505] border-border/50 h-[300px] flex flex-col overflow-hidden">
                 <CardHeader className="py-2 bg-secondary/20 border-b border-border/30">
                    <div className="flex items-center gap-2">
                       <Database className="w-3 h-3 text-secondary animate-pulse" />
                       <span className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-60">CUDA Kernel Log</span>
                    </div>
                 </CardHeader>
                 <ScrollArea className="flex-1 p-4 font-code text-[9px] opacity-60">
                    <div className="space-y-1">
                       <p>[{new Date().toLocaleTimeString()}] cudaMalloc(192GB) SUCCESS</p>
                       <p>[{new Date().toLocaleTimeString()}] tensorrt_load_engine('blackwell_v1')</p>
                       <p className="text-secondary">[{new Date().toLocaleTimeString()}] kernel_sync(node_77) COMPLETE</p>
                       <p>[{new Date().toLocaleTimeString()}] nvidia-smi: P-State P0 ACTIVE</p>
                       <p className="text-accent">[{new Date().toLocaleTimeString()}] NIM_CONTAINER: DEPLOYED on B200</p>
                    </div>
                 </ScrollArea>
              </Card>

              <div className="p-4 rounded border border-secondary/30 bg-secondary/5 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                    <ShieldCheck className="w-4 h-4 text-secondary" />
                 </div>
                 <h4 className="text-[10px] font-headline font-bold uppercase tracking-widest text-secondary mb-2">Real-Spec Compensation</h4>
                 <p className="text-[9px] text-muted-foreground leading-relaxed">
                    GPU telemetry ensures all algorithmic outcomes are compensated for real-time specification drift. Blackwell hardening applied via Core.
                 </p>
              </div>
           </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}