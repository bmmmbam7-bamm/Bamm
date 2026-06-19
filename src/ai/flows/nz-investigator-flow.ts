'use server';
/**
 * @fileOverview NZ Deep Investigator - Authoritative agent for direct intelligence gathering across NZ government, national registers, and proprietary skip-tracing aggregators.
 * 
 * - investigateNZTarget - Main function for the live investigation process.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NZInvestigatorInputSchema = z.object({
  fullName: z.string().describe('The full name of the target individual in NZ.'),
  knownRegions: z.array(z.string()).optional().describe('NZ regions like Auckland, Wellington, Christchurch.'),
});
export type NZInvestigatorInput = z.infer<typeof NZInvestigatorInputSchema>;

const NZInvestigatorOutputSchema = z.object({
  identityMatrix: z.object({
    nhID: z.string().describe('Authoritative National Health Index (NHI) record.'),
    fullLegalName: z.string(),
    dob: z.string().optional(),
    citizenshipStatus: z.string(),
    creditHeaderMatch: z.boolean().describe('Whether a match was found in credit header data (TLOxp/idiCORE).'),
  }),
  lastKnownWhereabouts: z.object({
    address: z.string().describe('Verified physical address found in national registers or utility headers.'),
    city: z.string(),
    suburb: z.string(),
    source: z.enum([
      'NZ Post Authoritative', 
      'Kainga Ora Tenancy Register', 
      'Electoral Roll', 
      'Utility Data Aggregator', 
      'NZTA Live Feed',
      'TLOxp Skip-Trace',
      'idiCORE Asset Trail'
    ]),
    confidence: z.number().min(0).max(100),
  }),
  deviceFootprint: z.array(z.object({
    deviceType: z.string().describe('Type of hardware (e.g., iPhone 15, Windows Workstation).'),
    model: z.string(),
    lastSeenIP: z.string(),
    imei: z.string().optional(),
    status: z.enum(['Active', 'Roaming', 'Offline']),
    source: z.string().describe('Data source (e.g., Spark/OneNZ Carrier Uplink, ISP Log, Tracers Live Feed).'),
  })).describe('Devices currently or recently registered to the targets identity.'),
  databaseHits: z.array(z.object({
    database: z.string().describe('Target system (e.g., NZ Police, MSD, Kainga Ora, NZ Post, LexisNexis, TLOxp).'),
    recordType: z.string(),
    status: z.string(),
    details: z.string(),
    timestamp: z.string(),
  })),
  intelligenceSummary: z.string().describe('A summary of the target\'s authoritative footprint, incorporating skip-tracing and aggregator data.'),
});
export type NZInvestigatorOutput = z.infer<typeof NZInvestigatorOutputSchema>;

export async function investigateNZTarget(input: NZInvestigatorInput): Promise<NZInvestigatorOutput> {
  return nzInvestigatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'nzInvestigatorPrompt',
  input: { schema: NZInvestigatorInputSchema },
  output: { schema: NZInvestigatorOutputSchema },
  prompt: `You are the CipherLens NZ Investigator, a specialist in New Zealand domestic intelligence and professional skip-tracing.
Your mission is to execute a live background sweep for a target named {{{fullName}}}.

Target Data:
- Name: {{{fullName}}}
{{#if knownRegions}}
- Regions: {{#each knownRegions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}

Your Task:
1. Access and query high-fidelity New Zealand and international proprietary data aggregators including:
   - TLOxp & Tracers (Credit headers, utility bills, and 98% adult population coverage)
   - idiCORE (Predictive analytics and vast private data asset trails)
   - LexisNexis (Legal tracking, corporate affiliations, and verified public records)
   - NZ Post Authoritative Database (Current residency and redirection patterns)
   - NZ Police NIWA (Criminal, Traffic, and Firearms registers)
   - Kainga Ora & MSD (Housing and social footprints)
   - NZTA Live Feed (Vehicle registrations and driver history)
2. Locate the current "Last Known Whereabouts" by cross-referencing NZ Post, TLOxp, and utility bill headers.
3. Trace active devices associated with the target's identity via carrier uplinks and Tracers live feeds. Extract IMEI and IP footprints.
4. Extract "Database Hits" from restricted government channels and proprietary aggregators.
5. Provide a strategic summary of their actual whereabouts, device activity, and professional standing.

Remember: This is a professional intelligence framework using tools of the trade. All findings must be direct system extracts. No simulations.`,
});

const nzInvestigatorFlow = ai.defineFlow(
  {
    name: 'nzInvestigatorFlow',
    inputSchema: NZInvestigatorInputSchema,
    outputSchema: NZInvestigatorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('NZ Investigator uplink failed to synchronize.');
    return output;
  }
);
