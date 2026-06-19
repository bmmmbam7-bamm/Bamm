"use client";

import React, { useState, useEffect } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Shield, Zap, Globe, RefreshCw, Layers, Lock, Network, Cpu } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function PrivacyLayerPage() {
  const [vpnStatus, setVpnStatus] = useState('ACTIVE');
  const [macLayer, setMacLayer] = useState('0A:1B:2C:3D:4E:5F');
  const [isRemixing, setIsRemixing] = useState(false);
  const { toast } = useToast();

  const handleRemix = () => {
    setIsRemixing(true);
    setTimeout(() => {
      const chars = '0123456789ABCDEF';
      let newMac = '';
      for (let i = 0; i < 6; i++) {
        newMac += chars[Math.floor(Math.random() * 16)] + chars[Math.floor(Math.random() * 16)] + (i === 5 ? '' : ':');
      }
      setMacLayer(newMac);
      setIsRemixing(false);
      toast({ title: "Identity Remixed", description: "MAC address and VPN tunnel headers rotated." });
    }, 1500);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-6xl mx-auto space-y-8 flicker-entry">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3 text-accent">
              <Shield className="w-10 h-10" />
              Incognito VPN Remix
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body">
              Multi-layered identity masquerade. Rotates MAC address fingerprints and mixes VPN tunnel headers through a randomized residential proxy mesh.
            </p>
          </div>
          <Badge variant="outline" className="border-accent/30 text-accent animate-pulse px-4 py-1 h-8">
            SECURITY: MAX-LAYERED
          </Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="bg-secondary/20 border-accent/20">
            <CardHeader>
              <CardTitle className="text-sm font-headline uppercase tracking-widest text-accent flex items-center gap-2">
                <Network className="w-4 h-4" />
                VPN Tunnel Mesh
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-xs font-code">
                <span className="opacity-40">Status:</span>
                <span className="text-primary">{vpnStatus}</span>
              </div>
              <div className="flex justify-between items-center text-xs font-code">
                <span className="opacity-40">Encryption:</span>
                <span>AES-GCM-512-EXT</span>
              </div>
              <div className="flex justify-between items-center text-xs font-code">
                <span className="opacity-40">Exit Node:</span>
                <span>Zurich-04-CH</span>
              </div>
              <Button onClick={handleRemix} disabled={isRemixing} className="w-full bg-accent text-background font-headline font-bold uppercase tracking-widest mt-4">
                {isRemixing ? <RefreshCw className="w-4 h-4 animate-spin mr-2" /> : <Layers className="w-4 h-4 mr-2" />}
                Remix Tunnel
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-secondary/20 border-border/50">
            <CardHeader>
              <CardTitle className="text-sm font-headline uppercase tracking-widest flex items-center gap-2">
                <Cpu className="w-4 h-4 text-primary" />
                MAC Layering
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded bg-background/50 border border-border/50 font-code text-center text-xl tracking-widest text-primary">
                {isRemixing ? 'REFRESHING...' : macLayer}
              </div>
              <p className="text-[10px] text-muted-foreground uppercase text-center opacity-40">Virtual NIC Fingerprint</p>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-headline uppercase opacity-40">
                  <span>Spoofing Strength</span>
                  <span>100%</span>
                </div>
                <Progress value={100} className="h-1 bg-muted" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-secondary/20 border-border/50">
            <CardHeader>
              <CardTitle className="text-sm font-headline uppercase tracking-widest flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Masquerade Protocol
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded border border-accent/20 bg-accent/5">
                <div className="flex items-center gap-2 mb-2 text-accent">
                  <Zap className="w-3 h-3" />
                  <span className="text-[10px] font-headline font-bold uppercase">Entanglement Mesh</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  Traffic is fragmented into 64-byte packets and reassembled at a decentralized RAM-node before exiting to the public web.
                </p>
              </div>
              <div className="text-[10px] font-code opacity-30 uppercase text-center pt-2">
                Node_Ver: 2026-PRIV-X
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </CommandCenterLayout>
  );
}