
"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Box, Play, Loader2, Sparkles, Copy, Download, Save, ListTodo, Activity, ShieldCheck } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { orchestrateTasks } from '@/ai/flows/task-orchestrator-flow';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function BeamSyncPage() {
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [tasks, setTasks] = useState<any[]>([]);
  const [briefing, setBriefing] = useState("");
  const { toast } = useToast();
  const db = useFirestore();

  const handleOrchestrate = async () => {
    if (!input.trim()) return;
    setIsProcessing(true);
    
    try {
      const result = await orchestrateTasks({ content: input });
      setTasks(result.tasks);
      setBriefing(result.strategicBriefing);
      toast({ title: "Orchestration Complete", description: "AI has extracted authoritative tasks from the provided content." });
    } catch (e) {
      toast({ title: "Neural Link Error", description: "Orchestration node failed to synchronize.", variant: "destructive" });
    } finally {
      setIsProcessing(false);
    }
  };

  const syncTasksToRegistry = async () => {
    if (!tasks.length || !db) return;
    
    try {
      const promises = tasks.map(task => 
        addDoc(collection(db, 'tasks'), {
          ...task,
          extractedFrom: input.substring(0, 100) + '...',
          timestamp: serverTimestamp(),
        })
      );
      
      await Promise.all(promises);
      toast({ title: "Registry Synced", description: "Mission tasks committed to stateful persistence." });
    } catch (e) {
      toast({ title: "Sync Failure", description: "Hardened registry rejected the commitment.", variant: "destructive" });
    }
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-8 flicker-entry pb-12 px-4 lg:px-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-accent">
              <Box className="w-10 h-10" />
              Quantum Task Orchestra
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              PhD AI engine that analyzes files and code blocks to automatically create, categorize, and track authoritative mission tasks.
            </p>
          </div>
          <Badge variant="outline" className="border-accent/30 text-accent animate-pulse px-4 py-1 h-8 uppercase tracking-widest font-code">
            ORCHESTRATOR: ACTIVE
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-secondary/10 border-border/50 flex flex-col h-[400px] lg:h-[600px]">
            <CardHeader className="bg-accent/5 border-b border-border/30 py-4">
              <CardTitle className="text-sm font-headline uppercase tracking-[0.2em] text-accent flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Content Ingestion
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-0 flex flex-col">
              <Textarea 
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Paste code blocks, requirements, or meeting logs for AI analysis..."
                className="flex-1 bg-transparent border-none p-6 font-code text-sm text-foreground/80 outline-none resize-none focus-visible:ring-0"
              />
              <div className="p-4 border-t border-border/30 bg-background/50">
                <Button 
                  onClick={handleOrchestrate} 
                  disabled={isProcessing || !input.trim()} 
                  className="w-full bg-accent text-background font-headline font-bold uppercase tracking-widest h-12 hover:scale-[1.01] transition-all shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                >
                  {isProcessing ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                  Beam Orchestra Analyze
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#050505] border-border/50 h-[500px] lg:h-[600px] flex flex-col overflow-hidden relative shadow-2xl">
            <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
            <CardHeader className="bg-secondary/20 py-4 px-6 border-b border-border/30 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ListTodo className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary">Extracted Mission Tasks</span>
                </div>
                <Badge variant="outline" className="text-[8px] border-primary/30 text-primary">COUNT: {tasks.length}</Badge>
              </div>
            </CardHeader>
            <ScrollArea className="flex-1 p-4 relative z-10">
              <div className="space-y-4">
                {briefing && (
                  <div className="p-4 rounded border border-primary/20 bg-primary/5 text-[11px] leading-relaxed text-primary/80 italic mb-6">
                    "{briefing}"
                  </div>
                )}
                {tasks.map((task, i) => (
                  <div key={i} className="p-4 rounded border border-border/50 bg-background/80 hover:border-primary/40 transition-all group">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <h4 className="font-headline font-bold text-sm group-hover:text-primary transition-colors">{task.title}</h4>
                        <div className="flex gap-2">
                          <Badge variant="outline" className="text-[8px] border-accent/30 text-accent uppercase font-code">{task.priority}</Badge>
                          <Badge variant="outline" className="text-[8px] border-primary/30 text-primary uppercase font-code">{task.category}</Badge>
                        </div>
                      </div>
                      <Badge className="bg-secondary/20 text-secondary border-secondary/30 text-[8px] uppercase">{task.status}</Badge>
                    </div>
                  </div>
                ))}
                {tasks.length === 0 && !isProcessing && (
                  <div className="h-full flex flex-col items-center justify-center opacity-20 py-40 text-center">
                    <Activity className="w-12 h-12 mb-4" />
                    <p className="text-xs uppercase tracking-[0.2em] font-headline">Awaiting Orchestration Ingest</p>
                  </div>
                )}
                {isProcessing && (
                  <div className="h-full flex flex-col items-center justify-center space-y-4 py-40">
                    <Loader2 className="w-8 h-8 animate-spin text-accent" />
                    <p className="text-[10px] font-code uppercase animate-pulse">Analyzing quantum entropy patterns...</p>
                  </div>
                )}
              </div>
            </ScrollArea>
            <div className="p-4 border-t border-border/30 bg-secondary/5 relative z-10 flex gap-2">
              <Button 
                variant="outline" 
                onClick={syncTasksToRegistry}
                disabled={!tasks.length}
                className="flex-1 border-primary/30 text-primary uppercase font-headline font-bold text-[9px] h-10 hover:bg-primary/10"
              >
                <Save className="w-3 h-3 mr-2" /> Sync to Tracker
              </Button>
              <Button 
                variant="outline" 
                className="flex-1 border-accent/30 text-accent uppercase font-headline font-bold text-[9px] h-10 hover:bg-accent/10"
              >
                <Download className="w-3 h-3 mr-2" /> Export JSON
              </Button>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-30 grayscale hover:grayscale-0 transition-all pt-8">
          <div className="p-4 rounded border border-border bg-secondary/10 flex flex-col items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="text-[8px] font-headline uppercase">Task Binary Verified</span>
          </div>
          <div className="p-4 rounded border border-border bg-secondary/10 flex flex-col items-center gap-2 text-center">
            <Activity className="w-5 h-5 text-accent" />
            <span className="text-[8px] font-headline uppercase">Orchestra Node: QUANTUM-SYN</span>
          </div>
          <div className="p-4 rounded border border-border bg-secondary/10 flex flex-col items-center gap-2">
            <Box className="w-5 h-5 text-primary" />
            <span className="text-[8px] font-headline uppercase">Authoritative Sync Active</span>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
