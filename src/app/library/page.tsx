import React from 'react';
import { CommandCenterLayout } from "@/components/CommandCenterLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Library, Search, ExternalLink, ShieldAlert, FileCode, Lock, Database, SearchCode } from 'lucide-react';
import { Badge } from "@/components/ui/badge";

const PRESET_CATEGORIES = [
  { 
    id: "admin", 
    name: "Login Portals", 
    icon: Lock,
    dorks: [
      { q: 'intitle:"admin login" inurl:admin', desc: "Standard administrative entry points" },
      { q: 'inurl:wp-admin intitle:"Log In"', desc: "WordPress admin console detection" },
      { q: 'intitle:"index of" "admin"', desc: "Directory listing of admin folders" },
      { q: 'inurl:/admin/dashboard.php intitle:"Index of"', desc: "Unauthenticated dashboards" }
    ]
  },
  { 
    id: "config", 
    name: "Juicy Info", 
    icon: FileCode,
    dorks: [
      { q: 'filetype:env "DB_PASSWORD" -github -stackoverflow', desc: "Environment variables with DB credentials" },
      { q: 'filetype:sql "INSERT INTO" (password|passwd)', desc: "Exposed SQL database dumps" },
      { q: 'filetype:json "firebase" "apiKey"', desc: "Exposed Firebase configuration" },
      { q: 'intitle:"index of" (ext:ini OR ext:env OR ext:bak)', desc: "Configuration file leaks via OR chaining" }
    ]
  },
  { 
    id: "vulns", 
    name: "Vulnerable Servers", 
    icon: ShieldAlert,
    dorks: [
      { q: 'intext:"warning: mysql_fetch_array()"', desc: "PHP MySQL vulnerability detection" },
      { q: 'intext:"SQL syntax error"', desc: "SQL injection potential discovery" },
      { q: 'intitle:"index of" "server-status"', desc: "Apache server status exposure" }
    ]
  },
  { 
    id: "recon", 
    name: "Advanced Chaining", 
    icon: SearchCode,
    dorks: [
      { q: 'site:example.com (ext:sql OR ext:ini OR ext:env OR ext:bak)', desc: "Full stack configuration sweep" },
      { q: 'cache:example.com/config.json', desc: "Google Cache exploitation for deleted assets" },
      { q: 'site:example.com -www -shop -blog', desc: "Subdomain discovery by exclusion" }
    ]
  }
];

export default function LibraryPage() {
  return (
    <CommandCenterLayout>
      <div className="max-w-7xl mx-auto space-y-8 flicker-entry">
        <div>
          <h1 className="text-4xl font-headline font-bold tracking-tighter flex items-center gap-3">
            <Library className="w-8 h-8 text-primary" />
            GHDB Intelligence Matrix
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            The absolute standard database for Google hacking, maintained by OffSec and curated for high-impact reconnaissance.
          </p>
        </div>

        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 opacity-40" />
          <Input className="pl-10 h-12 bg-secondary/30 border-border/50 font-code" placeholder="Filter OffSec GHDB repositories..." />
        </div>

        <Tabs defaultValue="admin" className="space-y-6">
          <TabsList className="bg-secondary/40 border border-border/50 h-auto p-1 flex-wrap justify-start">
            {PRESET_CATEGORIES.map(cat => (
              <TabsTrigger key={cat.id} value={cat.id} className="data-[state=active]:bg-primary data-[state=active]:text-background font-headline text-xs px-6 py-2 uppercase tracking-widest">
                <cat.icon className="w-4 h-4 mr-2" />
                {cat.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {PRESET_CATEGORIES.map(cat => (
            <TabsContent key={cat.id} value={cat.id}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cat.dorks.map((dork, i) => (
                  <Card key={i} className="bg-secondary/10 border-border/50 hover:border-primary/30 transition-all group">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="outline" className="text-[9px] font-code opacity-50 uppercase">{cat.id}::{i + 1}</Badge>
                        <a 
                          href={`https://www.google.com/search?q=${encodeURIComponent(dork.q)}`} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-primary opacity-0 group-hover:opacity-100 transition-all flex items-center gap-1 text-[10px] font-headline font-bold uppercase"
                        >
                          Execute Query <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                      <code className="text-sm font-code text-primary terminal-glow block leading-relaxed mb-4">
                        {dork.q}
                      </code>
                    </CardHeader>
                    <CardContent>
                      <p className="text-xs text-muted-foreground font-body leading-relaxed">{dork.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </CommandCenterLayout>
  );
}
