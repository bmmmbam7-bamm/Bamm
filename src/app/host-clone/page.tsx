
"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Server, Download, Copy, Play, Loader2, ShieldCheck, Database, Globe, Network, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function HostClonePage() {
  const [targetHost, setTargetHost] = useState("");
  const [isCloning, setIsCloning] = useState(false);
  const [logs, setLogs] = useState<{msg: string, time: string}[]>([]);
  const { toast } = useToast();
  const db = useFirestore();

  const addLog = (msg: string) => {
    setLogs(prev => [{ msg, time: new Date().toLocaleTimeString() }, ...prev]);
  };

  const handleClone = async () => {
    if (!targetHost.trim()) return;
    setIsCloning(true);
    addLog(`INITIATING HOST METADATA SIPHON: ${targetHost}`);
    
    setTimeout(async () => {
      addLog(`EXTRACTING KERNEL SIGNATURES...`);
      addLog(`MAPPING INTERNAL NETWORK SHARES...`);
      
      const result = {
        hostname: targetHost,
        os: "Ubuntu 22.04 LTS (Hardened)",
        kernel: "5.15.0-71-generic",
        shares: ["/mnt/backup_vault", "/var/log/audit"],
        status: "CLONED"
      };

      if (db) {
        await addDoc(collection(db, 'artifacts'), {
          type: 'HOST_CLONE',
          payload: JSON.stringify(result),
          timestamp: serverTimestamp(),
          originNode: 'HOST_CLONE_ENGINE',
          hostname: targetHost
        });
      }

      addLog(`CLONE COMPLETE: ASSET SERIALIZED TO REPOSITORY.`);
      setIsCloning(false);
      toast({ title: "Host Cloned", description: "Metadata siphoned and committed to repository." });
    }, 2000);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry">
        <div>
          <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
            <Server className="w-10 h-10" />
            Host Clone Engine
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl text-xs uppercase tracking-widest opacity-60">
            Authoritative siphoning & replication of host metadata clusters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <Card className="bg-secondary/20 border-border/50">
              <CardHeader>
                <CardTitle className="text-sm font-headline uppercase text-primary">Target Acquisition</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input 
                  value={targetHost}
                  onChange={e => setTargetHost(e.target.value)}
                  placeholder="IP or Hostname (e.g. 10.10.42.1)"
                  className="bg-background/50 border-border/50 font-code text-sm"
                />
                <Button 
                  onClick={handleClone} 
                  disabled={isCloning || !targetHost.trim()}
                  className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-12"
                >
                  {isCloning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  Initialize Host Siphon
                </Button>
              </CardContent>
            </Card>

            <div className="p-4 rounded border border-accent/20 bg-accent/5">
              <h4 className="text-[10px] font-headline font-bold uppercase text-accent mb-2">Cloning Protocol</h4>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Utilizing passive fingerprinting to reconstruct host environment without triggering SIEM alerts. Zero-noise tolerance enforced.
              </p>
            </div>
          </div>

          <Card className="lg:col-span-7 bg-[#050505] border-border/50 h-[500px] flex flex-col overflow-hidden">
            <CardHeader className="bg-secondary/10 border-b border-border/30">
              <div className="flex items-center gap-2">
                <Activity className="w-3 h-3 text-primary animate-pulse" />
                <span className="text-[10px] font-headline font-bold uppercase opacity-60 tracking-widest">Clone Log</span>
              </div>
            </CardHeader>
            <ScrollArea className="flex-1 p-4 font-code text-[11px]">
              <div className="space-y-1">
                {logs.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="opacity-30 shrink-0">[{log.time}]</span>
                    <span className="text-primary/80">{log.msg}</span>
                  </div>
                ))}
                {isCloning && (
                   <div className="text-primary animate-pulse italic mt-2">>>> PENETRATING HOST MESH...</div>
                )}
              </div>
            </ScrollArea>
          </Card>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
