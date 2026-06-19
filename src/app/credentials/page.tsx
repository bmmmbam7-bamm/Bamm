
"use client";

import React from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Key, Database, Globe, Copy, Eye, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const MOCK_CREDENTIALS = [
  { id: "CRE-001", type: "API KEY", target: "firebase-prod-77", value: "AIzaSyB3...hX4p", strength: "High", time: "2h ago" },
  { id: "CRE-002", type: "INTERNAL IP", target: "vpn-exit-node", value: "192.168.1.104", strength: "Medium", time: "5h ago" },
  { id: "CRE-003", type: "PASSWORD", target: "admin_test", value: "********", strength: "Low", time: "1d ago" },
  { id: "CRE-004", type: "SSH KEY", target: "edge-infra-01", value: "ssh-rsa AAAAB3...", strength: "High", time: "3d ago" },
];

export default function CredentialsPage() {
  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-8 flicker-entry">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              Credential Repository
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              Centralized storage for all sensitive assets discovered via automated dorking pipelines.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="border-primary/20 text-primary uppercase font-headline font-bold text-xs tracking-widest">
              Export Matrix
            </Button>
            <Button className="bg-primary text-background uppercase font-headline font-bold text-xs tracking-widest">
              Secure Wipe
            </Button>
          </div>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
          <Input className="pl-12 h-14 bg-secondary/30 border-border/50 font-code text-lg" placeholder="Filter discovered credentials by target or type..." />
        </div>

        <Card className="bg-secondary/10 border-border/50">
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-secondary/20 border-b border-border/50">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="font-headline uppercase text-[10px] tracking-widest">Type</TableHead>
                  <TableHead className="font-headline uppercase text-[10px] tracking-widest">Target Asset</TableHead>
                  <TableHead className="font-headline uppercase text-[10px] tracking-widest">Data Dump</TableHead>
                  <TableHead className="font-headline uppercase text-[10px] tracking-widest">Significance</TableHead>
                  <TableHead className="font-headline uppercase text-[10px] tracking-widest">Timestamp</TableHead>
                  <TableHead className="text-right"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_CREDENTIALS.map((cred) => (
                  <TableRow key={cred.id} className="border-border/30 hover:bg-primary/5 transition-colors group">
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {cred.type === 'API KEY' || cred.type === 'SSH KEY' ? <Key className="w-3 h-3 text-accent" /> : <Globe className="w-3 h-3 text-primary" />}
                        <span className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-80">{cred.type}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-code text-sm">{cred.target}</TableCell>
                    <TableCell className="font-code text-sm opacity-60">{cred.value}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[9px] uppercase font-headline ${cred.strength === 'High' ? 'text-primary border-primary/40' : cred.strength === 'Medium' ? 'text-accent border-accent/40' : 'text-muted-foreground'}`}>
                        {cred.strength}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-[10px] opacity-40 font-code">{cred.time}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary"><Copy className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary"><Eye className="w-4 h-4" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60 grayscale hover:grayscale-0 transition-all">
          <div className="p-4 rounded border border-border bg-secondary/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-headline uppercase tracking-widest opacity-40">Encryption</div>
              <div className="text-sm font-bold font-headline">AES-GCM-256 Enabled</div>
            </div>
          </div>
          <div className="p-4 rounded border border-border bg-secondary/10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-headline uppercase tracking-widest opacity-40">Persistence</div>
              <div className="text-sm font-bold font-headline">Cloud Matrix Node-A</div>
            </div>
          </div>
          <div className="p-4 rounded border border-border bg-secondary/10 flex items-center gap-4 text-center justify-center md:justify-start">
             <span className="text-[10px] font-code opacity-50">NODE_VER_STABLE: 9.2.1-ARCH</span>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
