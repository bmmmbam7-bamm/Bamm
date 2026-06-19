"use client";

import React, { useState, useEffect, useRef } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Terminal, Send, Trash2, History, ChevronRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function ConsolePage() {
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<{ type: 'cmd' | 'resp', text: string, time: string }[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLogs([{ type: 'resp', text: 'CIPHERLENS KERNEL v4.2.0-STABLE READY. TYPE DORK TO EXECUTE.', time: new Date().toLocaleTimeString() }]);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleExecute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newLogs = [...logs, { type: 'cmd' as const, text: input, time: new Date().toLocaleTimeString() }];
    
    // Simulate execution
    setTimeout(() => {
      setLogs(prev => [...prev, { 
        type: 'resp' as const, 
        text: `Executing dork on upstream node... Query encoded. Redirection to Google proxy in progress.`, 
        time: new Date().toLocaleTimeString() 
      }]);
      window.open(`https://www.google.com/search?q=${encodeURIComponent(input)}`, '_blank');
    }, 500);

    setLogs(newLogs);
    setInput("");
  };

  const clearLogs = () => setLogs([]);

  return (
    <CommandCenterLayout>
      <div className="h-full flex flex-col gap-4 flicker-entry">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-headline font-bold tracking-tighter flex items-center gap-2">
              <Terminal className="w-6 h-6 text-primary" />
              Manual Dork Console
            </h1>
            <p className="text-xs text-muted-foreground font-code opacity-50 uppercase tracking-tighter">CipherLens-v4 Shell Mode</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={clearLogs} className="h-8 border-border/50 text-xs font-headline uppercase tracking-widest">
              <Trash2 className="w-3 h-3 mr-2" /> Clear
            </Button>
            <Button variant="outline" size="sm" className="h-8 border-border/50 text-xs font-headline uppercase tracking-widest">
              <History className="w-3 h-3 mr-2" /> History
            </Button>
          </div>
        </div>

        <div className="flex-1 min-h-0 bg-[#0a0a0a] border border-border/50 rounded-lg flex flex-col overflow-hidden shadow-2xl">
          <ScrollArea className="flex-1 p-4 font-code text-sm" ref={scrollRef}>
            <div className="space-y-3">
              {logs.map((log, i) => (
                <div key={i} className={`flex gap-3 leading-relaxed ${log.type === 'cmd' ? 'text-primary' : 'text-muted-foreground'}`}>
                  <span className="opacity-30 shrink-0">[{log.time}]</span>
                  <span className="opacity-50 shrink-0 font-bold">{log.type === 'cmd' ? '>>' : '<<'}</span>
                  <p className="break-all">{log.text}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
          
          <form onSubmit={handleExecute} className="p-4 border-t border-border/30 bg-secondary/10 flex items-center gap-3">
            <ChevronRight className="w-4 h-4 text-primary animate-pulse" />
            <input 
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-primary font-code placeholder:text-primary/20"
              placeholder="Enter dork string (e.g. site:example.com filetype:pdf)..."
              autoFocus
            />
            <Button type="submit" size="sm" className="bg-primary text-background font-headline font-bold uppercase tracking-widest h-8 px-4">
              Execute <Send className="w-3 h-3 ml-2" />
            </Button>
          </form>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="p-3 rounded border border-border/50 bg-secondary/10 text-[10px] font-headline uppercase tracking-[0.2em] opacity-40">
            Node: US-EAST-01
          </div>
          <div className="p-3 rounded border border-border/50 bg-secondary/10 text-[10px] font-headline uppercase tracking-[0.2em] opacity-40 text-center">
            Enc: TLS 1.3 AES-256
          </div>
          <div className="p-3 rounded border border-border/50 bg-secondary/10 text-[10px] font-headline uppercase tracking-[0.2em] opacity-40 text-right">
            Latency: 24ms
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
