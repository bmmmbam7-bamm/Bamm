"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ShieldCheck, Loader2, Save, X, Cpu, Zap, Binary } from 'lucide-react';
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';

export default function NewArtifactPage() {
  const [type, setType] = useState<"TOKEN" | "METADATA" | "CREDENTIAL" | "S3_BUCKET" | "DORK_RESULT">("TOKEN");
  const [payload, setPayload] = useState("");
  const [originNode, setOriginNode] = useState("OPERATOR_TERMINAL");
  const [entropy, setEntropy] = useState("0.98");
  const [isSaving, setIsSaving] = useState(false);
  
  const db = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!payload.trim()) return;

    setIsSaving(true);
    try {
      // Authoritative Persistence Logic
      await addDoc(collection(db, 'artifacts'), {
        type,
        payload,
        originNode,
        entropyLevel: parseFloat(entropy) || 0,
        timestamp: serverTimestamp(),
      });

      toast({ title: "Artifact Serialized", description: "Intelligence successfully committed to the repository." });
      router.push('/');
    } catch (err) {
      console.error("Persistence error:", err);
      toast({ title: "Registry Failure", description: "Failed to commit artifact to the hardened mesh.", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-4xl mx-auto space-y-8 flicker-entry pb-12">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-headline font-bold tracking-tighter flex items-center gap-3 text-primary">
              <Zap className="w-8 h-8 text-primary" />
              Intelligence Ingestion Form
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body text-xs uppercase tracking-widest opacity-60">
              PhD level reconnaissance data committing :: HARDENED
            </p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="text-muted-foreground hover:text-primary">
            <X className="w-6 h-6" />
          </Button>
        </div>

        <Card className="bg-secondary/10 border-border/50 relative overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
          <CardHeader className="border-b border-border/50 bg-secondary/20">
            <CardTitle className="text-sm font-headline uppercase tracking-widest text-primary flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> Hardened Record Creation
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 lg:p-10 space-y-8">
            <form onSubmit={handleSave} className="space-y-8">
              <div className="space-y-4">
                <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Artifact Classification</Label>
                <RadioGroup 
                  value={type} 
                  onValueChange={(val: any) => setType(val)}
                  className="grid grid-cols-2 lg:grid-cols-5 gap-4"
                >
                  {["TOKEN", "METADATA", "CREDENTIAL", "S3_BUCKET", "DORK_RESULT"].map((t) => (
                    <div key={t} className="flex items-center space-x-2 border border-border/50 p-3 rounded bg-background/50 hover:border-primary/50 transition-all">
                      <RadioGroupItem value={t} id={t} className="border-primary text-primary" />
                      <Label htmlFor={t} className="text-[9px] font-headline uppercase cursor-pointer">{t.replace('_', ' ')}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Originating Node</Label>
                  <Input 
                    value={originNode}
                    onChange={e => setOriginNode(e.target.value)}
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-xs h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Entropy Level (0-1)</Label>
                  <Input 
                    type="number"
                    step="0.01"
                    value={entropy}
                    onChange={e => setEntropy(e.target.value)}
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-xs h-12"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Raw Intelligence Payload</Label>
                <textarea 
                  value={payload}
                  onChange={e => setPayload(e.target.value)}
                  className="w-full h-48 bg-background/50 border border-border/50 p-6 font-code text-xs text-primary focus:border-primary outline-none resize-none transition-all"
                  placeholder="Paste siphoned data, JWTs, or S3 bucket metadata..."
                  required
                />
              </div>

              <div className="flex gap-4">
                <Button 
                  type="submit" 
                  disabled={isSaving || !payload.trim()} 
                  className="flex-1 bg-primary text-background font-headline font-bold uppercase tracking-widest h-14 hover:scale-[1.01] transition-all"
                >
                  {isSaving ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Save className="w-5 h-5 mr-2" />}
                  Commit Authoritative Artifact
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="grid grid-cols-3 gap-6 opacity-30 grayscale">
          <div className="p-4 rounded border border-border bg-secondary/10 flex flex-col items-center gap-2">
            <Cpu className="w-5 h-5" />
            <span className="text-[8px] font-headline uppercase">Logic Processed</span>
          </div>
          <div className="p-4 rounded border border-border bg-secondary/10 flex flex-col items-center gap-2">
            <Binary className="w-5 h-5" />
            <span className="text-[8px] font-headline uppercase">Binary Verified</span>
          </div>
          <div className="p-4 rounded border border-border bg-secondary/10 flex flex-col items-center gap-2">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[8px] font-headline uppercase">Hardened Sync</span>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
