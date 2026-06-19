"use client";

import React from 'react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarFooter, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarGroup, SidebarGroupLabel, SidebarGroupContent, SidebarTrigger, SidebarRail } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import { 
  Radar, Activity, LogOut, ShieldAlert, Sparkles, Fingerprint, 
  Microchip, Workflow, Shield, Trash2, Binary, Server, HardDrive, FileSearch, Key, Code, Wifi, Boxes, Microscope, Cpu, Layers, Link2
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function CommandCenterLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full quantum-grid overflow-hidden relative">
        <div className="scanline" />
        
        <Sidebar variant="sidebar" collapsible="icon" className="border-r border-border/50 bg-[#020202]">
          <SidebarHeader className="border-b border-border/50 p-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary/20 p-2 rounded-sm border border-primary/50 shadow-[0_0_15_rgba(0,255,255,0.2)]">
                <Radar className="w-5 h-5 text-primary" />
              </div>
              <div className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
                <span className="font-headline font-bold text-lg lg:text-xl tracking-tighter text-primary uppercase terminal-glow truncate">CipherLens</span>
                <span className="text-[7px] font-code opacity-50 uppercase tracking-[0.4em]">v15.0-HARDENED</span>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="scrollbar-hide px-2">
            <SidebarGroup>
              <SidebarGroupLabel className="font-headline tracking-widest text-[9px] opacity-40 uppercase py-2">Mission Control</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/'} tooltip="Omni-Dashboard">
                      <Link href="/">
                        <Activity className="w-4 h-4" />
                        <span>Dashboard</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/orchestrator'} tooltip="Unified Orchestrator">
                      <Link href="/orchestrator">
                        <Workflow className="w-4 h-4 text-accent" />
                        <span>Unified Orchestrator</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/researcher'} tooltip="Researcher AI">
                      <Link href="/researcher">
                        <Microscope className="w-4 h-4 text-primary" />
                        <span>Researcher AI</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="font-headline tracking-widest text-[9px] opacity-40 uppercase py-2 text-accent">Adaptive Defense</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/adaptive-defense'} tooltip="Immunity Engine">
                      <Link href="/adaptive-defense">
                        <ShieldAlert className="w-4 h-4 text-accent" />
                        <span>AGI Immunity</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/device-mesh'} tooltip="Device Mesh">
                      <Link href="/device-mesh">
                        <Wifi className="w-4 h-4 text-secondary" />
                        <span>Device Mesh</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/privacy-layer'} tooltip="Privacy Layer">
                      <Link href="/privacy-layer">
                        <Shield className="w-4 h-4 text-accent" />
                        <span>Privacy Layer</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="font-headline tracking-widest text-[9px] opacity-40 uppercase py-2 text-secondary">Tactical Recon</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/ai-terminal'} tooltip="Dork Oracle">
                      <Link href="/ai-terminal">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span>Dork Oracle</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/dork-architect'} tooltip="Dork Architect">
                      <Link href="/dork-architect">
                        <Cpu className="w-4 h-4 text-primary" />
                        <span>Dork Architect</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/investigator'} tooltip="NZ Investigator">
                      <Link href="/investigator">
                        <Fingerprint className="w-4 h-4 text-primary" />
                        <span>NZ Investigator</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="font-headline tracking-widest text-[9px] opacity-40 uppercase py-2">Forensics & Siphon</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/token-matrix'} tooltip="Token Matrix">
                      <Link href="/token-matrix">
                        <Key className="w-4 h-4 text-primary" />
                        <span>Token Matrix</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/storage-clone'} tooltip="Storage Clone">
                      <Link href="/storage-clone">
                        <HardDrive className="w-4 h-4 text-primary" />
                        <span>Storage Clone</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/host-clone'} tooltip="Host Clone">
                      <Link href="/host-clone">
                        <Server className="w-4 h-4 text-primary" />
                        <span>Host Clone</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/metadata'} tooltip="Forensic Inspector">
                      <Link href="/metadata">
                        <FileSearch className="w-4 h-4 text-primary" />
                        <span>Metadata Inspector</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/sanitizer'} tooltip="15-Pass Sanitizer">
                      <Link href="/sanitizer">
                        <Trash2 className="w-4 h-4 text-primary" />
                        <span>Sanitizer</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel className="font-headline tracking-widest text-[9px] opacity-40 uppercase py-2 text-accent">Quantum Systems</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/quantum-tunnel'} tooltip="Entangled Tunnel">
                      <Link href="/quantum-tunnel">
                        <Link2 className="w-4 h-4 text-accent" />
                        <span>Quantum Tunnel</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/qvm'} tooltip="QVM IDE">
                      <Link href="/qvm">
                        <Code className="w-4 h-4 text-primary" />
                        <span>QVM IDE</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/quantum'} tooltip="Quantum Bridge">
                      <Link href="/quantum">
                        <Binary className="w-4 h-4 text-accent" />
                        <span>Quantum Bridge</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild isActive={pathname === '/hardware-bridge'} tooltip="Hardware Bridge">
                      <Link href="/hardware-bridge">
                        <Microchip className="w-4 h-4 text-primary" />
                        <span>Hardware Bridge</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-border/50 p-4 bg-secondary/5">
            <div className="space-y-4 group-data-[collapsible=icon]:hidden">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[8px] font-headline uppercase tracking-widest opacity-40">
                  <span>SYSTEM EVOLUTION</span>
                  <span className="text-accent animate-pulse">ACTIVE</span>
                </div>
                <div className="h-1 w-full bg-muted">
                  <div className="h-full bg-accent animate-pulse w-[85%]" />
                </div>
              </div>
              <button className="flex items-center gap-3 w-full text-muted-foreground hover:text-destructive transition-all text-[10px] font-headline uppercase tracking-widest px-2 py-2 border border-transparent hover:border-destructive/30 rounded-sm">
                <LogOut className="w-4 h-4" />
                <span>Kill Session</span>
              </button>
            </div>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <main className="flex-1 flex flex-col h-screen overflow-hidden bg-[#020202]">
          <header className="h-14 lg:h-16 border-b border-border/50 flex items-center justify-between px-4 lg:px-8 bg-background/50 backdrop-blur-xl shrink-0 z-50">
            <div className="flex items-center gap-3 lg:gap-6">
              <SidebarTrigger className="lg:hidden" />
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
                <span className="text-[8px] lg:text-[10px] font-code uppercase tracking-[0.2em] opacity-80 terminal-glow truncate max-w-[120px] lg:max-w-none">Uplink: AUTHORITATIVE</span>
              </div>
            </div>
            
            <div className="flex items-center gap-2 lg:gap-6">
              <div className="hidden sm:flex items-center gap-3">
                <Badge variant="outline" className="border-accent/30 text-accent bg-accent/5 font-code text-[8px] uppercase">UPGRADE_PULSE_SYNC</Badge>
                <Badge variant="outline" className="border-secondary/30 text-secondary bg-secondary/5 font-code text-[8px] uppercase">FULL-AUTONOMY</Badge>
              </div>
              <div className="h-4 w-px bg-border/50 hidden lg:block" />
              <div className="text-right flex flex-col items-end">
                <span className="text-[7px] font-headline opacity-30 uppercase tracking-widest">Phase</span>
                <span className="text-[9px] font-code text-primary uppercase tracking-tighter truncate max-w-[100px]">EVOLUTION_V15</span>
              </div>
            </div>
          </header>
          
          <div className="flex-1 overflow-auto p-4 lg:p-8 scrollbar-hide relative">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
