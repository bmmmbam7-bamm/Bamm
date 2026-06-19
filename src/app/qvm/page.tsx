"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { 
  Code, Terminal, Play, Loader2, Bot, Cpu, Zap, ShieldCheck
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from '@/firebase';
import { collection, serverTimestamp, setDoc, doc } from 'firebase/firestore';

const STARTER_FILES = [
  { name: "quantum_circuit.js", content: "const circuit = new QuantumCircuit(256);\ncircuit.h(0);\ncircuit.cx(0, 1);\nconsole.log('ENTANGLEMENT_VERIFIED');", lang: "javascript" },
  { name: "wave_function.py", content: "import numpy as np\ndef psi(x, t):\n    return np.exp(1j * (k * x - omega * t))\nprint('IMMUNITY_STABLE')", lang: "python" },
  { name: "hardened_registry.ts", content: "export interface Artifact {\n  id: string;\n  entropy: number;\n  immunity: 'HARDENED' | 'EVOLVING';\n}", lang: "typescript" }
];

export default function QVMIDEPage() {
  const [activeFile, setActiveFile] = useState(STARTER_FILES[0]);
  const [code, setCode] = useState(STARTER_FILES[0].content);
  const [isExecuting, setIsExecuting] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<{msg: string, type: 'info' | 'error' | 'success'}[]>([]);
  const { toast } = useToast();
  const db = useFirestore();

  const addLog = (msg: string, type: 'info' | 'error' | 'success' = 'info') => {
    setTerminalLogs(prev => [...prev, { msg, type }]);
  };

  const handleRun = async () => {
    setIsExecuting(true);
    addLog(`{">>>"} INITIALIZING AUTHORITATIVE EXECUTION: ${activeFile.name}`, 'info');
    
    if (db) {
       const sessionRef = doc(collection(db, 'sessions'));
       setDoc(sessionRef, {
         sessionId: sessionRef.id,
         codeBuffer: code,
         coherenceLevel: 0.99,
         immunityStatus: 'HARDENED',
         timestamp: serverTimestamp(),
         origin: 'QVM_IDE_PhD_CORE'
       }).catch((err) => {
         console.error("Session sync failed:", err);
       });
    }

    setTimeout(() => {
      addLog(`{">>>"} QVM_CORE: RAM_LOCKED`, 'info');
      setTimeout(() => {
        addLog(`{">>>"} STDOUT: EXECUTION_SUCCESS_HARDENED`, 'success');
        setIsExecuting(false);
        toast({ title: "Build Authoritative", description: "Code siphoned, rinsed, and committed to registry." });
      }, 1500);
    }, 500);
  };

  return (
    <CommandCenterLayout>
      <div className="h-full flex flex-col gap-4 flicker-entry">
        <div className="flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary text-glow">
              <Code className="w-6 h-6" />
              Quantum VM IDE :: PhD ARCHITECT
            </h1>
            <Badge variant="outline" className="border-primary/30 text-primary font-code text-[8px] uppercase">
              ENV: AUTHORITATIVE
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={handleRun} disabled={isExecuting} className="bg-primary text-background font-headline font-bold uppercase text-[10px] tracking-widest px-6 h-10 shadow-[0_0_15_rgba(0,255,255,0.3)]">
              {isExecuting ? <Loader2 className="w-3 h-3 animate-spin mr-2" /> : <Play className="w-3 h-3 mr-2" />}
              Execute Hardened Build
            </Button>
          </div>
        </div>

        <div className="flex-1 min-h-0 grid grid-cols-12 gap-4">
          <div className="col-span-2 bg-secondary/10 border border-border/50 rounded-lg flex flex-col overflow-hidden">
            <div className="p-3 bg-secondary/20 border-b border-border/50 text-[9px] font-headline uppercase tracking-widest opacity-50 flex items-center gap-2">
              <Zap className="w-3 h-3" /> File Explorer
            </div>
            <ScrollArea className="flex-1">
              <div className="p-2 space-y-1">
                {STARTER_FILES.map(file => (
                  <button 
                    key={file.name}
                    onClick={() => { setActiveFile(file); setCode(file.content); }}
                    className={`w-full flex items-center gap-2 p-2 rounded text-[11px] font-code transition-all ${activeFile.name === file.name ? 'bg-primary/10 text-primary border border-primary/20' : 'opacity-60 hover:opacity-100'}`}
                  >
                    {file.name}
                  </button>
                ))}
              </div>
            </ScrollArea>
          </div>

          <div className="col-span-7 flex flex-col gap-4 min-h-0">
            <div className="flex-1 bg-[#020202] border border-border/50 rounded-lg flex flex-col overflow-hidden relative shadow-inner">
              <div className="absolute inset-0 scanline opacity-5 pointer-events-none" />
              <textarea 
                value={code}
                onChange={e => setCode(e.target.value)}
                className="flex-1 w-full bg-transparent p-6 font-code text-sm text-primary/90 outline-none resize-none scrollbar-hide selection:bg-primary/30"
                spellCheck={false}
              />
            </div>

            <div className="h-48 bg-[#050505] border border-border/50 rounded-lg flex flex-col overflow-hidden shadow-2xl">
              <div className="p-2 bg-secondary/10 border-b border-border/50 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3 h-3 text-primary" />
                  <span className="text-[9px] font-headline font-bold uppercase tracking-widest opacity-40">Hardened Terminal</span>
                </div>
                <span className="text-[8px] font-code opacity-30">TTY: /dev/qvm0</span>
              </div>
              <ScrollArea className="flex-1 p-3 font-code text-[10px]">
                <div className="space-y-1">
                  {terminalLogs.map((log, i) => (
                    <div key={i} className={`flex gap-2 ${log.type === 'error' ? 'text-destructive' : log.type === 'success' ? 'text-primary font-bold' : 'text-primary/60'}`}>
                      <span className="opacity-30 shrink-0">[{new Date().toLocaleTimeString()}]</span>
                      <span className="shrink-0">{">>>"}</span>
                      <span>{log.msg}</span>
                    </div>
                  ))}
                  {isExecuting && (
                    <div className="text-primary animate-pulse italic flex gap-2">
                      <span className="opacity-30 shrink-0">[{new Date().toLocaleTimeString()}]</span>
                      <span>{">>>"} COMPILING HARDENED VECTORS...</span>
                    </div>
                  )}
                  {terminalLogs.length === 0 && !isExecuting && (
                    <div className="opacity-20 text-[9px] italic">Awaiting instruction set...</div>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>

          <div className="col-span-3 space-y-4">
            <div className="bg-secondary/10 border-border/50 rounded-lg flex flex-col overflow-hidden h-fit">
              <div className="p-4 bg-primary/5 border-b border-border/50 flex items-center gap-2">
                  <Bot className="w-4 h-4 text-primary" />
                  <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary">PhD AI Architect</span>
              </div>
              <div className="p-4 font-body text-[11px] leading-relaxed">
                  <p className="italic text-foreground/80 border-l-2 border-primary/30 pl-3 mb-4">
                    "Operator, the current build is optimized for permanent immunity. All outcomes are authoritative and synced to the post-quantum mesh."
                  </p>
                  <div className="space-y-2 opacity-60">
                    <div className="flex justify-between">
                      <span>Coherence</span>
                      <span className="text-primary">99.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Lattice Depth</span>
                      <span className="text-primary">256_EXT</span>
                    </div>
                  </div>
              </div>
            </div>

            <div className="p-4 rounded border border-accent/20 bg-accent/5 space-y-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span className="text-[10px] font-headline font-bold text-accent uppercase">Immunity Active</span>
              </div>
              <p className="text-[9px] text-muted-foreground leading-relaxed">
                Kernel-level monitoring enforced. Any non-authoritative fork will trigger an immediate session wipe.
              </p>
            </div>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}