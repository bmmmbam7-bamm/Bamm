"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FileSearch, Upload, FileText, Database, ShieldAlert, CheckCircle2, Network, UserSquare2 } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const MOCK_FILES = [
  { name: "config_backup.zip", size: "2.4MB", type: "Archive", status: "Extracted" },
  { name: "Infra_Plan_V1.pdf", size: "3.1MB", type: "Forensic PDF", status: "Analyzed" },
  { name: "internal_policy.pdf", size: "840KB", type: "PDF", status: "Analyzed" },
  { name: "employee_list.xlsx", size: "120KB", type: "Spreadsheet", status: "Processing" },
];

export default function MetadataInspectorPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);

  const startScan = () => {
    setIsScanning(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setIsScanning(false);
      }
    }, 300);
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-8 flicker-entry">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3">
              <FileSearch className="w-8 h-8 text-primary" />
              Metadata Forensic Inspector
            </h1>
            <p className="text-muted-foreground mt-2 max-w-2xl font-body">
              Extract corporate infrastructure leaks (Usernames, Internal Shares, OS Versions) from harvested document archives.
            </p>
          </div>
          <Button onClick={startScan} disabled={isScanning} className="bg-primary text-background font-headline font-bold uppercase tracking-widest px-8">
            {isScanning ? "Processing..." : "Batch Forensic Analysis"}
          </Button>
        </div>

        {isScanning && (
          <div className="space-y-2 bg-secondary/20 p-6 rounded border border-primary/30">
            <div className="flex justify-between text-[10px] font-headline uppercase tracking-widest text-primary">
              <span>Extracting Directory Structures...</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-1 bg-muted" />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-secondary/10 border-border/50">
            <CardHeader>
              <CardTitle className="font-headline text-lg">Harvested Artifacts</CardTitle>
              <CardDescription>Files captured during the latest "Diving Header" dorking sweep.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {MOCK_FILES.map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded bg-background/50 border border-border/30 hover:border-primary/20 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded bg-muted/50">
                        <FileText className="w-5 h-5 opacity-40 group-hover:text-primary transition-colors" />
                      </div>
                      <div>
                        <div className="text-sm font-code">{file.name}</div>
                        <div className="text-[10px] opacity-40 uppercase tracking-tighter">{file.size} • {file.type}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className={`font-code text-[9px] ${file.status === 'Extracted' || file.status === 'Analyzed' ? 'text-primary' : 'opacity-50'}`}>
                        {file.status}
                      </Badge>
                      <Button variant="ghost" size="sm" className="h-8 w-8 text-primary">
                        <Database className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-12 border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center text-center opacity-30 hover:opacity-100 transition-opacity cursor-pointer">
                <Upload className="w-10 h-10 mb-2" />
                <p className="text-xs font-headline font-bold uppercase tracking-widest">Drop external OSINT assets for extraction</p>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-secondary/20 border-accent/30">
              <CardHeader>
                <CardTitle className="font-headline text-lg text-accent">Structural Leak Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 rounded bg-accent/10 border border-accent/20">
                  <div className="flex items-center gap-2 mb-1">
                    <Network className="w-4 h-4 text-accent" />
                    <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-accent">Network Share Leak</span>
                  </div>
                  <p className="text-xs font-code opacity-80 break-all text-accent-foreground">\\10.10.45.12\HR_Private\Migration_Root</p>
                </div>
                <div className="p-3 rounded bg-primary/10 border border-primary/20">
                  <div className="flex items-center gap-2 mb-1">
                    <UserSquare2 className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-headline font-bold uppercase tracking-widest text-primary">Internal Username</span>
                  </div>
                  <p className="text-xs font-code opacity-80 text-primary-foreground">jdoe (Windows NT 10.0)</p>
                </div>
                <div className="p-3 rounded bg-secondary/30 border border-border/50">
                   <div className="text-[10px] font-headline font-bold uppercase tracking-widest opacity-50 mb-1">Software Signature</div>
                   <p className="text-xs font-code opacity-80">Acrobat Distiller 11.0 (Vulnerable Build)</p>
                </div>
              </CardContent>
            </Card>

            <div className="p-6 rounded border border-border/50 bg-secondary/10">
              <h5 className="text-[10px] font-headline font-bold opacity-50 uppercase tracking-[0.2em] mb-4">ExifTool Logic Pipeline</h5>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Mapping Patch Levels and System Configurations without touching the target network directly. Extracting Corporate User Lists for password spraying.
              </p>
            </div>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
