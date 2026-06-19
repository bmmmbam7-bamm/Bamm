
"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { ShieldCheck, Loader2, Save, X, Cpu, Zap, Binary, Box, Boxes } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useFirestore } from '@/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useToast } from "@/hooks/use-toast";
import { useRouter } from 'next/navigation';

export default function NewRegistryAssetPage() {
  const [type, setType] = useState<"QUANTUM_HARDWARE" | "VIRTUAL_ALGORITHM">("VIRTUAL_ALGORITHM");
  const [name, setName] = useState("");
  const [author, setAuthor] = useState("");
  const [version, setVersion] = useState("v1.0.0");
  const [isSaving, setIsSaving] = useState(false);
  
  const db = useFirestore();
  const { toast } = useToast();
  const router = useRouter();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    setIsSaving(true);
    try {
      await addDoc(collection(db, 'registry'), {
        name,
        type,
        author,
        version: type === 'VIRTUAL_ALGORITHM' ? version : null,
        timestamp: serverTimestamp(),
        assetId: `AST-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
        coherence: 0.99
      });

      toast({ title: "Asset Hardened", description: "Discovery successfully committed to registry." });
      router.push('/');
    } catch (err) {
      toast({ title: "Registry Failure", description: "Uplink severed.", variant: "destructive" });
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
              <Boxes className="w-8 h-8 text-primary" />
              Registry Asset Ingestion
            </h1>
            <p className="text-muted-foreground mt-2 text-xs uppercase tracking-widest opacity-60">
              PhD level asset classification :: AUTHORITATIVE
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
                <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Asset Inheritance Logic</Label>
                <RadioGroup 
                  value={type} 
                  onValueChange={(val: any) => setType(val)}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-4"
                >
                  <div className="flex items-center space-x-2 border border-border/50 p-4 rounded bg-background/50 hover:border-primary/50 transition-all">
                    <RadioGroupItem value="VIRTUAL_ALGORITHM" id="virt" className="border-primary text-primary" />
                    <Label htmlFor="virt" className="text-[10px] font-headline uppercase cursor-pointer">Virtual Algorithm (Software)</Label>
                  </div>
                  <div className="flex items-center space-x-2 border border-border/50 p-4 rounded bg-background/50 hover:border-primary/50 transition-all">
                    <RadioGroupItem value="QUANTUM_HARDWARE" id="hard" className="border-primary text-primary" />
                    <Label htmlFor="hard" className="text-[10px] font-headline uppercase cursor-pointer">Quantum Hardware (Physical)</Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Asset Name</Label>
                  <Input 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-xs h-12"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">
                    {type === 'QUANTUM_HARDWARE' ? 'Manufacturer' : 'Lead Developer'}
                  </Label>
                  <Input 
                    value={author}
                    onChange={e => setAuthor(e.target.value)}
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-xs h-12"
                  />
                </div>
              </div>

              {type === 'VIRTUAL_ALGORITHM' && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                  <Label className="text-[10px] font-headline uppercase tracking-widest opacity-50">Siphoned Version</Label>
                  <Input 
                    value={version}
                    onChange={e => setVersion(e.target.value)}
                    className="bg-background/50 border-border/50 focus:border-primary font-code text-xs h-12"
                  />
                </div>
              )}

              <Button 
                type="submit" 
                disabled={isSaving || !name.trim()} 
                className="w-full bg-primary text-background font-headline font-bold uppercase tracking-widest h-14 hover:scale-[1.01] transition-all"
              >
                {isSaving ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Save className="w-5 h-5 mr-2" />}
                Commit Authoritative Asset
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </CommandCenterLayout>
  );
}
