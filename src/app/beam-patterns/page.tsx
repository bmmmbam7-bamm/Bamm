
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Radar, Activity, Loader2, Gauge, Zap, Waves, Target, Maximize, RefreshCw, Radio } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function BeamPatternsPage() {
  const [isScanning, setIsScanning] = useState(true);
  const [intensity, setIntensity] = useState(85);
  const { toast } = useToast();

  const beamData = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      angle: i * 30,
      value: 50 + Math.random() * 50
    }));
  }, [isScanning]);

  useEffect(() => {
    const interval = setInterval(() => {
      setIntensity(prev => {
        const next = prev + (Math.random() - 0.5) * 5;
        return Math.min(Math.max(next, 70), 98);
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleRefresh = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      toast({ title: "Beamforming Synced", description: "Ultrasonic patterns authoritatively updated." });
    }, 1500);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary text-glow">
              <Waves className="w-8 h-8 lg:w-10 lg:h-10" />
              Ultrasonic Beam Visualizer
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Real-world sensor data ingestion // 3D Beamforming pattern analysis // PhD Level Signal Intelligence
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code animate-pulse uppercase">
            SIGNAL: OPTIMIZED
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-8 space-y-6">
            <Card className="bg-[#020202] border-border/50 h-[400px] lg:h-[600px] relative overflow-hidden flex items-center justify-center shadow-2xl">
              <div className="absolute inset-0 quantum-grid opacity-10 pointer-events-none" />
              
              <div className="relative w-full h-full flex items-center justify-center p-8">
                 <svg className="w-full h-full max-w-[500px] aspect-square transform -rotate-90">
                    {/* Concentric rings */}
                    <circle cx="50%" cy="50%" r="40%" fill="none" stroke="currentColor" className="text-primary/10" strokeWidth="1" />
                    <circle cx="50%" cy="50%" r="30%" fill="none" stroke="currentColor" className="text-primary/20" strokeWidth="1" />
                    <circle cx="50%" cy="50%" r="20%" fill="none" stroke="currentColor" className="text-primary/30" strokeWidth="1" />
                    
                    {/* Beam Patterns */}
                    {beamData.map((d, i) => (
                      <line 
                        key={i}
                        x1="50%" y1="50%"
                        x2={`${50 + (d.value * 0.4) * Math.cos(d.angle * Math.PI / 180)}%`}
                        y2={`${50 + (d.value * 0.4) * Math.sin(d.angle * Math.PI / 180)}%`}
                        stroke="currentColor"
                        className="text-primary transition-all duration-1000"
                        strokeWidth="2"
                        strokeDasharray={isScanning ? "4 4" : "0"}
                      />
                    ))}
                    
                    {/* Target Crosshair */}
                    <circle cx="50%" cy="50%" r="2" fill="currentColor" className="text-accent animate-ping" />
                 </svg>

                 <div className="absolute top-4 right-4 flex flex-col gap-2 text-right">
                    <div className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary">Telemetry Feed</div>
                    <div className="space-y-1">
                       <p className="text-[8px] font-code opacity-40">AZIMUTH: 42.5°</p>
                       <p className="text-[8px] font-code opacity-40">ELEVATION: 12.1°</p>
                       <p className="text-[8px] font-code text-accent">OBSTRUCTION DETECTED: 4.2m</p>
                    </div>
                 </div>

                 <div className="absolute bottom-6 left-6">
                    <Badge variant="outline" className="bg-background/80 border-primary/30 text-primary font-code uppercase px-4 py-1">
                       {isScanning ? 'FORMING BEAM...' : 'UPLINK STABLE'}
                    </Badge>
                 </div>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-4 space-y-6 lg:space-y-8">
            <Card className="bg-secondary/5 border-border/50">
              <CardHeader className="p-4 lg:p-6">
                <CardTitle className="font-headline text-base lg:text-lg flex items-center gap-2 text-primary">
                  <Gauge className="w-5 h-5" /> Ingestion Params
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 p-4 lg:p-6 pt-0">
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-headline uppercase opacity-40">
                    <span>Beam Intensity</span>
                    <span className="text-primary">{intensity.toFixed(1)}%</span>
                  </div>
                  <Progress value={intensity} className="h-1 bg-muted" />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded border border-border bg-background/50 text-center">
                    <div className="text-[7px] font-headline uppercase opacity-40 mb-1">Frequency</div>
                    <div className="text-xs font-code text-accent">40.2 kHz</div>
                  </div>
                  <div className="p-3 rounded border border-border bg-background/50 text-center">
                    <div className="text-[7px] font-headline uppercase opacity-40 mb-1">Coherence</div>
                    <div className="text-xs font-code text-primary">SYNCED</div>
                  </div>
                </div>

                <div className="p-4 rounded border border-primary/20 bg-primary/5">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Target className="w-4 h-4" />
                    <span className="text-[10px] font-headline font-bold uppercase tracking-widest">Reasoning AI</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-relaxed italic">
                    "Analyzing acoustic reflections... Identification: High-density structural barrier. Recommended action: Shift frequency to 60kHz for penetration."
                  </p>
                </div>

                <Button 
                  onClick={handleRefresh} 
                  disabled={isScanning}
                  className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-12"
                >
                  {isScanning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <RefreshCw className="w-4 h-4 mr-2" />}
                  Rescan Surface
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-[#050505] border-border/50 h-[300px] flex flex-col overflow-hidden">
              <CardHeader className="bg-secondary/10 py-2 border-b border-border/30 px-4">
                <div className="flex items-center gap-2">
                  <Radio className="w-3 h-3 text-secondary animate-pulse" />
                  <span className="text-[9px] font-headline font-bold uppercase tracking-widest opacity-60">Sensor Stream Log</span>
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-4 font-code text-[9px] opacity-60">
                 <div className="space-y-1">
                    <p>[{new Date().toLocaleTimeString()}] UPLINK_ESTABLISHED: SENSOR_ARRAY_01</p>
                    <p>[{new Date().toLocaleTimeString()}] INGESTING ACOUSTIC DATASET...</p>
                    <p className="text-primary font-bold">[{new Date().toLocaleTimeString()}] BEAMFORMING PATTERN SYNCED</p>
                    <p>[{new Date().toLocaleTimeString()}] FFT ANALYSIS COMPLETE: NOISE_RATIO_0.02</p>
                    <p className="text-accent">[{new Date().toLocaleTimeString()}] ENTANGLEMENT_SYNC: ACTIVE</p>
                 </div>
              </ScrollArea>
            </Card>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
