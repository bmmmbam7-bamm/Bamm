"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Cpu, Loader2, Copy, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { generateDorkQueries, type AIDorkArchitectOutput } from '@/ai/flows/ai-dork-architect-flow';
import { useToast } from "@/hooks/use-toast";

export default function DorkArchitectPage() {
  const [domain, setDomain] = useState("");
  const [tech, setTech] = useState("");
  const [vulns, setVulns] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIDorkArchitectOutput | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!domain) {
      toast({ title: "Error", description: "Domain is required for analysis.", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    try {
      const output = await generateDorkQueries({
        domain,
        knownTechnologies: tech.split(',').map(t => t.trim()).filter(Boolean),
        vulnerabilities: vulns.split(',').map(v => v.trim()).filter(Boolean),
      });
      setResult(output);
    } catch (error) {
      toast({ title: "Flow Error", description: "Failed to connect to GenAI matrix.", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copied", description: "Dork query saved to clipboard." });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-6xl mx-auto space-y-8 flicker-entry">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Cpu className="w-8 h-8" />
              AI Dork Architect
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Advanced neural dorking chain generator. Decides search operator sequences based on harvested reconnaissance fingerprints.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary">Model: Gemini 2.5 Pro Active</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-6">
            <Card className="bg-secondary/30 border-border/50 h-fit">
              <CardHeader>
                <CardTitle className="font-headline text-lg">Target Fingerprint</CardTitle>
                <CardDescription>Enter target infrastructure details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Target Domain</label>
                  <Input 
                    value={domain} 
                    onChange={e => setDomain(e.target.value)} 
                    placeholder="example.com" 
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Known Tech (comma separated)</label>
                  <Input 
                    value={tech} 
                    onChange={e => setTech(e.target.value)} 
                    placeholder="Apache, WordPress, AWS" 
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Detected Vulns</label>
                  <Input 
                    value={vulns} 
                    onChange={e => setVulns(e.target.value)} 
                    placeholder="CVE-2023-1234, SQLi" 
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-sm"
                  />
                </div>
                <Button 
                  onClick={handleGenerate} 
                  disabled={isLoading} 
                  className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest mt-4"
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <ShieldCheck className="w-4 h-4 mr-2" />}
                  Generate Matrix
                </Button>
              </CardContent>
            </Card>

            <div className="p-4 rounded border border-accent/20 bg-accent/5">
              <h5 className="text-[10px] font-headline font-bold text-accent uppercase tracking-widest mb-2">Architectural Logic</h5>
              <p className="text-xs text-muted-foreground leading-relaxed">
                The architect prioritizes misconfigured directory listings and exposed configuration files first, followed by administrative login endpoints.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            {result ? (
              <>
                <Card className="bg-secondary/20 border-primary/20">
                  <CardHeader className="bg-primary/5 border-b border-primary/10">
                    <CardTitle className="font-headline text-lg text-primary">Strategic Analysis</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <p className="text-sm leading-relaxed font-body opacity-90">{result.explanation}</p>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <h3 className="text-[10px] font-headline uppercase tracking-widest opacity-60">Generated Dork Chain</h3>
                  {result.dorkQueries.map((query, i) => (
                    <div key={i} className="flex flex-col gap-2 p-4 rounded bg-background border border-border group hover:border-primary/50 transition-all">
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="font-code text-[10px] opacity-40">QUERY #{String(i+1).padStart(2, '0')}</Badge>
                        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" onClick={() => copyToClipboard(query)}>
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-primary" onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank')}>
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <code className="text-sm font-code text-primary break-all terminal-glow leading-relaxed">{query}</code>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-border rounded-lg text-center opacity-30">
                <Cpu className="w-16 h-16 mb-4" />
                <h3 className="text-xl font-headline font-bold">Awaiting Target Parameters</h3>
                <p className="text-xs mt-2 font-code">CipherLens AI node is idle...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
