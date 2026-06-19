"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Copy, Database, Loader2, Play, Search, ShieldCheck, Download, Trash2, HardDrive, Network, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { executeStorageClone, type StorageCloneOutput } from '@/ai/flows/storage-clone-flow';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function StorageClonePage() {
  const [targetUrl, setTargetUrl] = useState("");
  const [isCloning, setIsCloning] = useState(false);
  const [result, setResult] = useState<StorageCloneOutput | null>(null);
  const [logs, setLogs] = useState<{msg: string, time: string}[]>([]);
  const { toast } = useToast();
  const db = useFirestore();

  const addLog = (msg: string) => {
    setLogs(prev => [{ msg, time: new Date().toLocaleTimeString() }, ...prev]);
  };

  const handleClone = async () => {
    if (!targetUrl.trim()) return;
    setIsCloning(true);
    setResult(null);
    setLogs([]);
    
    addLog(`INITIATING AUTHORITATIVE STORAGE SIPHON: ${targetUrl}`);
    addLog(`PENETRATING BUCKET HEADERS...`);

    try {
      const output = await executeStorageClone({ 
        targetStorageUrl: targetUrl, 
        cloningDepth: 'RECURSIVE-SIPHON' 
      });
      
      // Authoritative Persistence
      if (db) {
        addDoc(collection(db, 'artifacts'), {
          type: 'S3_BUCKET',
          payload: JSON.stringify(output),
          timestamp: serverTimestamp(),
          originNode: 'STORAGE_CLONE_ENGINE',
          url: targetUrl
        });
      }

      addLog(`SIPHON COMPLETE: ARTIFACTS SERIALIZED.`);
      setResult(output);
      toast({ title: "Storage Siphoned", description: "Matrix successfully serialized and rinsed." });
    } catch (e) {
      addLog(`CRITICAL ERROR: UPLINK HARDENED`);
      toast({ title: "Siphon Failure", description: "Target storage impenetrable.", variant: "destructive" });
    } finally {
      setIsCloning(false);
    }
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <HardDrive className="w-8 h-8 lg:w-10 lg:h-10" />
              Storage Clone Engine
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Authoritative siphoning & replication of adversarial repositories.
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code animate-pulse uppercase">
            STATUS: ACTIVE
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-4 space-y-6">
            <Card className="bg-secondary/30 border-border/50 shadow-xl">
              <CardHeader className="p-4 border-b border-border/30">
                <CardTitle className="font-headline text-base text-primary uppercase tracking-widest flex items-center gap-2">
                  <Globe className="w-4 h-4" /> Acquisition
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Target Identifier (gs:// or URL)</label>
                  <Input 
                    value={targetUrl}
                    onChange={e => setTargetUrl(e.target.value)}
                    placeholder="gs://adversary-prod"
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-xs"
                    disabled={isCloning}
                  />
                </div>
                <Button 
                  onClick={handleClone} 
                  disabled={isCloning || !targetUrl.trim()} 
                  className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-12 text-[10px]"
                >
                  {isCloning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  Execute Authoritative Clone
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-[#050505] border-border/50 h-[300px] lg:h-[400px] flex flex-col overflow-hidden">
              <CardHeader className="bg-secondary/20 py-2 px-4 border-b border-border/30">
                <div className="flex items-center gap-2">
                  <Network className="w-3 h-3 text-primary animate-pulse" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-60">Siphon Log</span>
                </div>
              </CardHeader>
              <ScrollArea className="flex-1 p-4 font-code text-[10px] lg:text-[11px]">
                <div className="space-y-1">
                  {logs.map((log, i) => (
                    <div key={i} className="flex gap-2 leading-tight">
                      <span className="opacity-30 shrink-0">[{log.time}]</span>
                      <span className="text-primary/70">{log.msg}</span>
                    </div>
                  ))}
                  {isCloning && (
                    <div className="flex items-center gap-2 text-primary animate-pulse italic mt-2">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      Infiltrating Mesh...
                    </div>
                  )}
                </div>
              </ScrollArea>
            </Card>
          </div>

          <div className="lg:col-span-8">
            {result ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4">
                <div className="p-4 rounded bg-primary/10 border border-primary/20">
                   <p className="text-sm font-body italic text-foreground/90">"{result.siphonBriefing}"</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.clonedStructure.map((item, i) => (
                      <Card key={i} className="bg-background border border-border/50 p-4 flex flex-col gap-2">
                        <div className="flex justify-between items-center">
                          <Badge variant="outline" className="text-[8px] uppercase font-bold text-primary">{item.type}</Badge>
                          <span className="text-[10px] font-code opacity-40">{item.size}</span>
                        </div>
                        <code className="text-[10px] font-code text-primary truncate bg-primary/5 p-2 rounded">
                          {item.path}
                        </code>
                      </Card>
                    ))}
                </div>
              </div>
            ) : (
              <div className="h-full min-h-[300px] lg:min-h-[600px] flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg text-center opacity-20">
                <Database className="w-16 h-16 lg:w-24 lg:h-24 mb-6 text-primary animate-pulse" />
                <h3 className="text-xl lg:text-2xl font-headline font-bold uppercase tracking-widest text-primary">Awaiting Uplink</h3>
                <p className="text-[10px] lg:text-xs font-code mt-3 max-w-sm uppercase">Standing by for authoritative storage acquisition.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
