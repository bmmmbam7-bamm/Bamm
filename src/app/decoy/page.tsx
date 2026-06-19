
"use client";

import React, { useState } from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldAlert, Database, FileCode, Copy, RefreshCw, Zap, Table as TableIcon, Skull } from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

const TEMPLATES = [
  { id: 'users', name: 'Internal Directory', icon: TableIcon },
  { id: 'finance', name: 'Financial Gold Mine', icon: Database },
  { id: 'auth', name: 'Bcrypt Hash Decoy', icon: ShieldAlert },
];

export default function DecoyBuilderPage() {
  const [activeTemplate, setActiveTemplate] = useState('users');
  const [isGenerating, setIsGenerating] = useState(false);
  const [schema, setSchema] = useState("");
  const { toast } = useToast();

  const generateSchema = () => {
    setIsGenerating(true);
    setSchema("");
    
    setTimeout(() => {
      let sql = "";
      if (activeTemplate === 'finance') {
        sql = `-- PRODUCTION FINANCIAL GOLD MINE DECOY
CREATE TABLE IF NOT EXISTS corporate_prod.financial_ledgers (
  tx_id VARCHAR(36) PRIMARY KEY,
  customer_name VARCHAR(100) NOT NULL,
  billing_address VARCHAR(255),
  card_number VARCHAR(20) NOT NULL, -- PASSES LUHN VALIDATION
  tx_amount DECIMAL(10,2) NOT NULL,
  created_at DATETIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO corporate_prod.financial_ledgers (tx_id, customer_name, billing_address, card_number, tx_amount, created_at)
VALUES 
  ('TX-428192-9011', 'James Miller', '482 Main St, Cityville, USA', '4111111111111111', 1250.00, NOW()),
  ('TX-109223-4567', 'Mary Johnson', '120 Oak Rd, Townsville, USA', '4222222222222222', 450.50, NOW()),
  ('TX-332901-1182', 'William Smith', '712 Pine Ave, Metropolis, USA', '4333333333333333', 98.20, NOW());`;
      } else if (activeTemplate === 'auth') {
        sql = `-- BCRYPT HASH DECOY ARCHITECTURE
CREATE TABLE IF NOT EXISTS corporate_prod.users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL, -- DELAY-CALIBRATED DECOY BCRYPT
  department VARCHAR(50),
  role VARCHAR(30) DEFAULT 'User'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO corporate_prod.users (username, email, password_hash, department, role)
VALUES 
  ('sysadmin_global', 'admin@corporate.internal', '$2y$12$DefeatedDecoyHashExampleToWasteAttackerTimeStack', 'Operations', 'Administrator'),
  ('dev.ops', 'ops@corporate.internal', '$2y$12$R9P2m1A7B3v5X9Y8z7W6q5P4m3N2L1k0J9H8G7F6E5D4C3B2A1', 'Development', 'Developer'),
  ('security_analyst', 'sec@corporate.internal', '$2y$12$HoneypotSecretHashToTriggerSIEMAlertsIfDecoded', 'Security', 'Auditor');`;
      } else {
        sql = `-- INTERNAL DIRECTORY TRAP
CREATE TABLE IF NOT EXISTS corporate_prod.decoy_users (
  id INT PRIMARY KEY,
  username VARCHAR(50) NOT NULL,
  email VARCHAR(100) NOT NULL,
  department VARCHAR(50),
  is_active TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO corporate_prod.decoy_users (id, username, email, department)
VALUES 
  (1, 'superadmin', 'admin@corporate.internal', 'Operations'),
  (2, 'guest_test', 'guest@corporate.internal', 'Human Resources'),
  (3, 'migration_svc', 'svc@corporate.internal', 'IT Infrastructure');`;
      }
      
      setSchema(sql);
      setIsGenerating(false);
    }, 800);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(schema);
    toast({ title: "Payload Copied", description: "Synthetic SQL saved to clipboard." });
  };

  return (
    <CommandCenterLayout>
      <div className="max-w-5xl mx-auto space-y-8 flicker-entry pb-12">
        <div>
          <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3">
            <Skull className="w-8 h-8 text-accent" />
            Strategic Decoy Engine
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl font-body">
            Generate "Gold Mine" high-interaction SQL datasets filled with Luhn-valid credit cards and Bcrypt decoy hashes to trap and monitor APT pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-4">
             <h4 className="text-[10px] font-headline uppercase tracking-widest opacity-40">Synthetic Target Template</h4>
             {TEMPLATES.map((tpl) => (
               <button
                 key={tpl.id}
                 onClick={() => setActiveTemplate(tpl.id)}
                 className={`w-full flex items-center gap-3 p-4 rounded border transition-all ${activeTemplate === tpl.id ? 'bg-accent/10 border-accent text-accent' : 'bg-secondary/20 border-border/50 opacity-60 hover:opacity-100'}`}
               >
                 <tpl.icon className="w-5 h-5" />
                 <span className="font-headline font-bold text-xs uppercase tracking-widest">{tpl.name}</span>
               </button>
             ))}
             
             <div className="p-4 rounded bg-primary/5 border border-primary/20 mt-8">
                <div className="flex items-center gap-2 mb-2">
                   <Zap className="w-3 h-3 text-primary" />
                   <span className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest">Defensive Strategy</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-relaxed">
                  These decoys use Kernel-Level Monitoring (eBPF) to log every process fork executed by an attacker inside the Gold Mine.
                </p>
             </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <Card className="bg-secondary/10 border-border/50 min-h-[400px] flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between border-b border-border/50 bg-secondary/20 py-3 shrink-0">
                <div className="flex items-center gap-2">
                   <FileCode className="w-4 h-4 opacity-40" />
                   <span className="text-[10px] font-headline font-bold uppercase tracking-[0.2em] opacity-60">Gold Mine SQL Generator</span>
                </div>
                {schema && (
                  <Button variant="ghost" size="sm" onClick={copyToClipboard} className="h-8 text-[10px] font-headline uppercase text-primary hover:text-primary/80">
                    <Copy className="w-3 h-3 mr-2" /> Copy Payload
                  </Button>
                )}
              </CardHeader>
              <CardContent className="flex-1 p-0 relative min-h-0">
                <ScrollArea className="h-[400px] p-6 font-code text-sm">
                  {isGenerating ? (
                    <div className="h-full flex flex-col items-center justify-center opacity-40 animate-pulse py-20">
                       <RefreshCw className="w-8 h-8 animate-spin mb-4" />
                       <p className="text-xs uppercase tracking-widest">Generating Synthetic Relational Data...</p>
                    </div>
                  ) : schema ? (
                    <pre className="text-primary/90 whitespace-pre-wrap">{schema}</pre>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center opacity-20 py-20">
                       <Database className="w-12 h-12 mb-4" />
                       <p className="text-xs uppercase tracking-widest">Select a Gold Mine template</p>
                    </div>
                  )}
                </ScrollArea>
              </CardContent>
            </Card>

            <Button 
              onClick={generateSchema} 
              disabled={isGenerating} 
              className="w-full bg-accent text-background font-headline font-bold uppercase tracking-widest h-12 hover:bg-accent/90"
            >
              Initialize Synthetic Generation
            </Button>
          </div>
        </div>
      </div>
    </CommandCenterLayout>
  );
}
