"use client";

import React, { useState, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Wifi, Bluetooth, ShieldAlert, Loader2, Activity, RefreshCw, ShieldX, Zap, Radio, Signal, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const INITIAL_DEVICES = [
  { id: 'DEV-01', name: 'Oppo A40', type: 'Bluetooth', status: 'Vulnerable', mac: '0A:4B:2C:99:EE:12', rssi: -42 },
  { id: 'DEV-02', name: 'TP-LINK_AP_77', type: 'WiFi', status: 'Connected', mac: 'FF:12:33:44:00:AA', rssi: -68 },
  { id: 'DEV-03', name: 'iPhone 15 Pro', type: 'Bluetooth', status: 'Secured', mac: '88:DE:21:00:55:BC', rssi: -35 },
];

export default function DeviceMeshPage() {
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [isScanning, setIsScanning] = useState(false);
  const [isPurging, setIsPurging] = useState(false);
  const [malfunctionProgress, setMalfunctionProgress] = useState(0);
  const [activePurgeId, setActivePurgeId] = useState<string | null>(null);
  const { toast } = useToast();
  const db = useFirestore();

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      toast({ title: "Scan Complete", description: "Wireless mesh authoritatively mapped." });
    }, 2000);
  };

  const triggerMalfunction = async (id: string) => {
    setActivePurgeId(id);
    setMalfunctionProgress(0);
    
    const device = devices.find(d => d.id === id);
    
    const interval = setInterval(() => {
      setMalfunctionProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setActivePurgeId(null);
          setDevices(prevDevs => prevDevs.filter(d => d.id !== id));
          
          if (db && device) {
             addDoc(collection(db, 'artifacts'), {
               type: 'DEVICE_MESH',
               payload: JSON.stringify({ ...device, action: 'MALFUNCTION' }),
               timestamp: serverTimestamp(),
               originNode: 'DEVICE_MESH_CONTROLLER'
             });
          }

          toast({ title: "Purge Complete", description: `Device ${id} neutralized and siphoned.` });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const purgeAll = () => {
    setIsPurging(true);
    toast({ title: "Total Purge Initiated", description: "All connected devices siphoned and neutralized." });
    
    setTimeout(() => {
      if (db) {
         addDoc(collection(db, 'artifacts'), {
           type: 'DEVICE_MESH',
           payload: JSON.stringify({ devices, action: 'TOTAL_PURGE' }),
           timestamp: serverTimestamp(),
           originNode: 'DEVICE_MESH_CONTROLLER'
         });
      }
      setDevices([]);
      setIsPurging(false);
      toast({ title: "Purge Complete", description: "Wireless mesh is empty. Zero forensic footprint." });
    }, 3000);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-secondary">
              <Wifi className="w-8 h-8 lg:w-10 lg:h-10" />
              Wireless Device Mesh
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Siphoning WiFi & Bluetooth signals. Mapping unauthenticated nodes for instant tactical malfunction.
            </p>
          </div>
          <div className="flex gap-2 w-full lg:w-auto">
            <Button onClick={startScan} disabled={isScanning || isPurging} variant="outline" className="flex-1 lg:flex-none border-secondary text-secondary h-12 px-6 font-headline uppercase text-[10px] tracking-widest hover:bg-secondary/10">
              {isScanning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <RefreshCw className="w-4 h-4 mr-2" />}
              Refresh Mesh
            </Button>
            <Button onClick={purgeAll} disabled={isScanning || isPurging || devices.length === 0} className="flex-1 lg:flex-none bg-destructive text-white h-12 px-6 font-headline uppercase text-[10px] tracking-widest shadow-[0_0_20px_rgba(220,38,38,0.3)] hover:scale-105 transition-all">
              {isPurging ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Trash2 className="w-4 h-4 mr-2" />}
              Purge All Nodes
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((dev) => (
            <Card key={dev.id} className="bg-[#050505] border-border/50 group hover:border-secondary transition-all relative overflow-hidden shadow-xl">
              <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
              <CardContent className="p-6 space-y-4 relative z-10">
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-sm bg-secondary/20 border border-secondary/30 text-secondary shadow-[0_0_10px_rgba(34,197,94,0.2)]">
                    {dev.type === 'WiFi' ? <Wifi className="w-6 h-6" /> : <Bluetooth className="w-6 h-6" />}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant="outline" className={`text-[9px] uppercase font-bold tracking-widest ${dev.status === 'Vulnerable' ? 'text-accent border-accent/40 animate-pulse bg-accent/5' : 'opacity-40'}`}>
                      {dev.status}
                    </Badge>
                    <span className="text-[8px] font-code opacity-40">RSSI: {dev.rssi}dBm</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-headline font-bold text-lg uppercase tracking-tight text-foreground/90">{dev.name}</h3>
                  <code className="text-[10px] font-code text-secondary/70 tracking-widest uppercase">{dev.mac}</code>
                </div>
                
                <div className="pt-4 space-y-3">
                  {activePurgeId === dev.id && (
                    <div className="space-y-1.5">
                       <div className="flex justify-between text-[8px] font-headline uppercase text-accent font-bold tracking-widest">
                          <span>Siphoning Heuristics...</span>
                          <span>{malfunctionProgress}%</span>
                       </div>
                       <Progress value={malfunctionProgress} className="h-1 bg-muted" />
                    </div>
                  )}
                  <Button 
                    onClick={() => triggerMalfunction(dev.id)}
                    disabled={activePurgeId !== null || isPurging}
                    className="w-full bg-accent/10 text-accent border border-accent/30 font-headline font-bold uppercase text-[10px] tracking-[0.2em] h-10 hover:bg-accent hover:text-background transition-all"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 mr-2" /> Inject Malfunction
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {devices.length === 0 && !isPurging && (
            <div className="col-span-full h-64 flex flex-col items-center justify-center border-2 border-dashed border-border/50 rounded-lg opacity-30 text-center">
               <Activity className="w-12 h-12 mb-4" />
               <h4 className="font-headline uppercase tracking-widest text-lg">Mesh Cleared</h4>
               <p className="text-xs font-code uppercase">Zero forensic residue detected in 2.4/5GHz spectrum.</p>
            </div>
          )}
        </div>

        <div className="p-8 rounded border border-border bg-[#050505] relative overflow-hidden shadow-2xl">
           <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />
           <div className="relative z-10 flex flex-col items-center gap-6 text-center">
              <div className="relative">
                <Radio className="w-16 h-16 text-secondary animate-pulse" />
                <div className="absolute inset-0 w-16 h-16 rounded-full border border-secondary animate-ping opacity-20" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-headline font-bold uppercase tracking-[0.3em] text-secondary text-glow">Mesh Uplink: STABLE</h3>
                <p className="text-[10px] font-code opacity-40 max-w-2xl uppercase tracking-widest leading-relaxed">
                  Real-time spectrum monitoring active. Authoritative node identification utilizing PHY-layer fingerprinting. All detected artifacts are Rinse-Locked and prepared for core inheritance via post-quantum bridge.
                </p>
              </div>
              <div className="flex gap-8 opacity-40">
                <div className="flex items-center gap-2">
                  <Signal className="w-4 h-4" />
                  <span className="text-[9px] font-headline uppercase tracking-widest">Spectrum: 2.4 / 5.0 GHz</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span className="text-[9px] font-headline uppercase tracking-widest">Inference: CUDA-EXT</span>
                </div>
              </div>
           </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}