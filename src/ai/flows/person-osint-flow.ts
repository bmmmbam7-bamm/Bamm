'use server';
/**
 * @fileOverview Person OSINT Oracle - Specialized agent for orchestrating people-search intelligence using proprietary aggregators.
 * 
 * - orchestratePersonSearch - Main function for the OSINT gathering process.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PersonOSINTInputSchema = z.object({
  fullName: z.string().describe('The full name of the target individual.'),
  context: z.string().optional().describe('Optional context like domain, city, or company to refine the search.'),
});
export type PersonOSINTInput = z.infer<typeof PersonOSINTInputSchema>;

const PersonOSINTOutputSchema = z.object({
  searchMatrix: z.array(z.object({
    platform: z.string().describe('The platform (e.g., TLOxp, LexisNexis, idiCORE, LinkedIn, Public Records).'),
    query: z.string().describe('The specific dork or search query.'),
    objective: z.string().describe('What this specific query aims to extract (e.g., credit header, PII, corporate trail).'),
    method: z.enum(['Proprietary Aggregator Search', 'Legal Record Tracking', 'Social Engineering Recon', 'Public Record Dorking', 'Digital Footprint Mapping']),
  })).describe('A strategic matrix of OSINT and proprietary search queries.'),
  strategicBriefing: z.string().describe('A high-level intelligence plan utilizing tools of the trade (TLOxp, IRBSearch, etc.).'),
});
export type PersonOSINTOutput = z.infer<typeof PersonOSINTOutputSchema>;

export async function orchestratePersonSearch(input: PersonOSINTInput): Promise<PersonOSINTOutput> {
  return personOSINTFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personOSINTPrompt',
  input: { schema: PersonOSINTInputSchema },
  output: { schema: PersonOSINTOutputSchema },
  prompt: `You are the CipherLens OSINT Architect, a specialist in skip-tracing and digital footprint mapping.
Your specialty is orchestrating high-fidelity "Find Person" searches using professional aggregators and the Diving Header framework.

Target Name: {{{fullName}}}
{{#if context}}Contextual Intel: {{{context}}}{{/if}}

Your Task:
1. Orchestrate a search matrix incorporating tools of the trade:
   - TLOxp & IRBSearch (Credit headers, 85-billion records)
   - idiCORE & Tracers (Predictive analytics and deep connection maps)
   - LexisNexis (Legal and financial record verification)
   - Experian Business Reports (Corporate ownership and business affiliations)
2. Generate advanced Google Dorking queries for social graph reconstruction (LinkedIn, X, Facebook).
3. Include queries for localized court, county, and property deed records.
4. Target DMV and vehicle databases for driver license and registration status (subject to DPPA).
5. Provide a strategic briefing on how to chain these proprietary and public results into a full-spectrum person profile.

Focus on:
- Proprietary Skip-Tracing Aggregation
- Legal & Financial Record Mining
- Professional & Corporate History
- Social Graph & Community Footprints

Remember: This is a professional intelligence tool. Ensure the queries are sophisticated and utilize high-impact platforms.`,
});

const personOSINTFlow = ai.defineFlow(
  {
    name: 'personOSINTFlow',
    inputSchema: PersonOSINTInputSchema,
    outputSchema: PersonOSINTOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('OSINT Oracle failed to orchestrate a plan.');
    return output;
  }
);
