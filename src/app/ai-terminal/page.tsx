"use client";

import React, { useState, useRef, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Sparkles, Send, Bot, ShieldAlert, Copy, ExternalLink, Loader2, Info } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { askDorkOracle, type DorkOracleOutput } from '@/ai/flows/dork-oracle-flow';
import { useToast } from "@/hooks/use-toast";

type Message = {
  role: 'user' | 'assistant';
  content?: string;
  data?: DorkOracleOutput;
  timestamp: string;
};

export default function AITerminalPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "CIPHERLENS ORACLE ONLINE. I am proficient in the GHDB and Diving Header recon frameworks. Ask me to find specific assets, vulnerabilities, or configuration leaks.",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { 
      role: 'user', 
      content: input, 
      timestamp: new Date().toLocaleTimeString() 
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const result = await askDorkOracle({ query: input });
      const assistantMsg: Message = {
        role: 'assistant',
        data: result,
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (error) {
      toast({ title: "Neural Link Error", description: "Failed to reach the AI Oracle matrix.", variant: "destructive" });
    } finally {
      setIsTyping(false);
    }
  };

  const copyDork = (dork: string) => {
    navigator.clipboard.writeText(dork);
    toast({ title: "Captured", description: "Dork saved to clipboard buffer." });
  };

  return (
    <CommandCenterLayout>
      <div className="h-full flex flex-col gap-4 max-w-5xl mx-auto flicker-entry">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Sparkles className="w-8 h-8" />
              AI Dork Oracle
            </h1>
            <p className="text-xs text-muted-foreground font-code uppercase tracking-widest opacity-60">Verified GHDB Intelligence Node</p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary animate-pulse">
            MODEL: GEMINI-PRO-ACTIVE
          </Badge>
        </div>

        <div className="flex-1 min-h-0 bg-[#050505] border border-border/50 rounded-lg flex flex-col overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
          
          <ScrollArea className="flex-1 p-6 font-code text-sm" ref={scrollRef}>
            <div className="space-y-8 relative z-10">
              {messages.map((msg, i) => (
                <div key={i} className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className="flex items-center gap-2 opacity-40 text-[10px] uppercase tracking-widest">
                    {msg.role === 'assistant' && <Bot className="w-3 h-3" />}
                    <span>{msg.role === 'user' ? 'OPERATOR' : 'ORACLE'}</span>
                    <span>[{msg.timestamp}]</span>
                  </div>
                  
                  {msg.content && (
                    <div className={`max-w-[80%] p-4 rounded-lg border ${msg.role === 'user' ? 'bg-primary/10 border-primary/30 text-primary' : 'bg-secondary/20 border-border/50 text-muted-foreground'}`}>
                      {msg.content}
                    </div>
                  )}

                  {msg.data && (
                    <div className="w-full space-y-4">
                      <div className="p-4 rounded border border-primary/20 bg-primary/5 text-sm leading-relaxed text-primary/90">
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="w-4 h-4" />
                          <span className="font-headline font-bold uppercase tracking-widest text-xs">Strategic Context</span>
                        </div>
                        {msg.data.strategicAdvice}
                      </div>
                      
                      <div className="grid grid-cols-1 gap-3">
                        {msg.data.verifiedDorks.map((d, di) => (
                          <div key={di} className="group p-4 rounded bg-background border border-border/50 hover:border-primary/40 transition-all flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                              <div className="flex gap-2">
                                <Badge variant="outline" className="text-[9px] uppercase font-bold">{d.category}</Badge>
                                <Badge variant="outline" className={`text-[9px] uppercase font-bold ${d.severity === 'Critical' || d.severity === 'High' ? 'text-accent border-accent/40' : 'opacity-40'}`}>
                                  {d.severity}
                                </Badge>
                              </div>
                              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-primary" onClick={() => copyDork(d.dork)}>
                                  <Copy className="w-3.5 h-3.5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-primary" onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(d.dork)}`, '_blank')}>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </div>
                            <code className="text-primary text-xs break-all terminal-glow bg-primary/5 p-2 rounded border border-primary/10">
                              {d.dork}
                            </code>
                            <p className="text-[11px] text-muted-foreground italic">
                              Purpose: {d.purpose}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex flex-col gap-2 items-start animate-pulse">
                  <div className="flex items-center gap-2 opacity-40 text-[10px] uppercase tracking-widest">
                    <Bot className="w-3 h-3" />
                    <span>ORACLE</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded bg-secondary/20 border border-border/50 text-xs text-muted-foreground italic">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    Analyzing Google Hacking Database...
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          
          <form onSubmit={handleSend} className="p-4 border-t border-border/30 bg-secondary/10 flex items-center gap-3 relative z-10">
            <Input 
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 bg-background/50 border-border/50 font-code text-sm"
              placeholder="Ask for dorks (e.g. 'Show me validated S3 buckets leaks')..."
              autoFocus
              disabled={isTyping}
            />
            <Button type="submit" disabled={isTyping || !input.trim()} className="bg-primary text-background font-headline font-bold uppercase tracking-widest px-6 h-10">
              {isTyping ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Query <Send className="w-4 h-4 ml-2" /></>}
            </Button>
          </form>
        </div>

        <div className="flex items-center justify-between text-[10px] font-headline uppercase tracking-[0.2em] opacity-30 px-2">
          <span>Neural Link: ESTABLISHED</span>
          <span>Diving Header Protocol: ACTIVE</span>
          <span>Security Layer: AES-256-GCM</span>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
