
"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { 
  Key, ShieldAlert, Zap, Search, Loader2, Database, 
  Network, Copy, ExternalLink, RefreshCw, Activity, Layers,
  Fingerprint, Smartphone, Globe, ShieldCheck
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

const MOCK_TOKENS = [
  { id: "TOK-77", type: "Firebase Auth", value: "eyJhbGciOiJSUzI1NiIs...", target: "prod-cluster-01", status: "Active", strength: "Hardened" },
  { id: "TOK-99", type: "AWS Session", value: "ASIA6P2M...", target: "s3-backup-node", status: "Revoked", strength: "Weak" },
  { id: "TOK-104", type: "GitHub PAT", value: "ghp_m1a7b3v5x9...", target: "source-repo-alpha", status: "Active", strength: "Medium" },
  { id: "TOK-221", type: "Custom JWT", value: "eyJzZWN1cmUiOnR...", target: "internal-api-v2", status: "Active", strength: "High" }
];

export default function TokenMatrixPage() {
  const [isSiphoning, setIsSiphoning] = useState(false);
  const [filter, setFilter] = useState("");
  const { toast } = useToast();

  const handleSiphon = () => {
    setIsSiphoning(true);
    setTimeout(() => {
      setIsSiphoning(false);
      toast({ title: "Token Captured", description: "Authorization header siphoned and sychronized with Core." });
    }, 2000);
  };

  const copyToClipboard = (val: string) => {
    navigator.clipboard.writeText(val);
    toast({ title: "Captured", description: "Token buffer saved to clipboard." });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-6 lg:space-y-8 flicker-entry pb-12">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Key className="w-8 h-8 lg:w-10 lg:h-10" />
              Token Siphon Matrix
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-[10px] lg:text-sm uppercase tracking-widest opacity-60">
              Authoritative Token Analysis & Lifecycle Management. Hook, Siphon, and Verify adversarial session artifacts.
            </p>
          </div>
          <Badge variant="outline" className="border-primary/30 text-primary h-8 px-4 font-code animate-pulse uppercase">
            MATRIX: SYNCHRONIZED
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-4 space-y-6">
            <Card className="bg-secondary/30 border-border/50 shadow-xl">
              <CardHeader className="p-4 border-b border-border/30">
                <CardTitle className="font-headline text-base text-primary uppercase tracking-widest flex items-center gap-2">
                  <Fingerprint className="w-4 h-4" /> Identity Hook
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Authorization Header / JWT</label>
                  <textarea 
                    placeholder="Paste siphoned bearer token or cookie header..."
                    className="w-full h-32 bg-background/50 border border-border/50 p-3 font-code text-xs text-primary focus:border-primary outline-none resize-none"
                  />
                </div>
                <Button 
                  onClick={handleSiphon} 
                  disabled={isSiphoning}
                  className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-12 text-[10px]"
                >
                  {isSiphoning ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Zap className="w-4 h-4 mr-2" />}
                  Siphon Artifact
                </Button>
              </CardContent>
            </Card>

            <div className="p-4 rounded border border-accent/20 bg-accent/5">
              <div className="flex items-center gap-2 mb-2 text-accent">
                <ShieldAlert className="w-4 h-4" />
                <span className="text-[10px] font-headline font-bold uppercase tracking-widest">Bypass Service Hooks</span>
              </div>
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Automatically identifies and bypasses token verification hooks in common microservices by spoofing internal node signatures.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
              <Input 
                value={filter}
                onChange={e => setFilter(e.target.value)}
                className="pl-12 h-12 bg-secondary/10 border-border/50 font-code" 
                placeholder="Filter siphoned matrix..." 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_TOKENS.map((tok) => (
                <Card key={tok.id} className="bg-background border border-border/50 hover:border-primary/40 transition-all group overflow-hidden">
                  <CardHeader className="p-4 bg-secondary/5 border-b border-border/30">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Key className="w-3 h-3 text-primary" />
                        <span className="text-[10px] font-headline font-bold uppercase tracking-widest">{tok.type}</span>
                      </div>
                      <Badge variant="outline" className={`text-[7px] uppercase ${tok.status === 'Active' ? 'text-primary border-primary/30' : 'opacity-40'}`}>
                        {tok.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    <div className="space-y-1">
                      <span className="text-[8px] font-headline uppercase opacity-30">Target Asset</span>
                      <div className="text-xs font-code text-foreground/90">{tok.target}</div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[8px] font-headline uppercase opacity-30">Payload Buffer</span>
                      <code className="block text-[10px] font-code text-primary bg-primary/5 p-2 rounded border border-primary/10 truncate">
                        {tok.value}
                      </code>
                    </div>
                    <div className="pt-2 flex items-center justify-between">
                      <Badge variant="outline" className={`text-[7px] uppercase ${tok.strength === 'Hardened' || tok.strength === 'High' ? 'text-accent border-accent/40' : 'opacity-40'}`}>
                        Strength: {tok.strength}
                      </Badge>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-all">
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-primary" onClick={() => copyToClipboard(tok.value)}>
                          <Copy className="w-3.5 h-3.5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7 text-primary">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
