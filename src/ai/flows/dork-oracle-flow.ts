'use server';
/**
 * @fileOverview AI Dork Oracle - Specialized agent for generating and validating Google Dorks.
 * 
 * - dorkOracle - Main function for the dork generation and validation process.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DorkOracleInputSchema = z.object({
  query: z.string().describe('The user\'s request for a specific type of information or vulnerability.'),
  targetDomain: z.string().optional().describe('Optional target domain to refine the dorks.'),
});
export type DorkOracleInput = z.infer<typeof DorkOracleInputSchema>;

const DorkOracleOutputSchema = z.object({
  verifiedDorks: z.array(z.object({
    dork: z.string().describe('The actual Google dork string.'),
    purpose: z.string().describe('What exactly this dork reveals.'),
    category: z.enum(['Config Leaks', 'Login Portals', 'Juicy Info', 'Vulnerable Servers', 'Network Assets']),
    severity: z.enum(['Low', 'Medium', 'High', 'Critical']),
  })).describe('A list of verified, high-impact dorks.'),
  strategicAdvice: z.string().describe('Strategic guidance on how to use these dorks effectively within the Diving Header framework.'),
});
export type DorkOracleOutput = z.infer<typeof DorkOracleOutputSchema>;

export async function askDorkOracle(input: DorkOracleInput): Promise<DorkOracleOutput> {
  return dorkOracleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dorkOraclePrompt',
  input: { schema: DorkOracleInputSchema },
  output: { schema: DorkOracleOutputSchema },
  prompt: `You are the CipherLens AI Oracle, the world's leading expert in Google Hacking and OSINT. 
Your specialty is the "Diving Header" reconnaissance methodology, focused on high-impact infrastructure discovery.

User Query: {{{query}}}
{{#if targetDomain}}Target Domain: {{{targetDomain}}}{{/if}}

Your Task:
1. Analyze the intent of the user. Are they looking for S3 buckets, .env files, admin panels, or internal network shares?
2. Generate 5-8 highly precise, VERIFIED Google dorks. 
3. Use advanced operator chaining (e.g., excluding noise with -site:github.com, using filetype:, inurl:, intitle:, etc.).
4. Validate each dork for its specific purpose. Do not provide generic dorks.
5. Provide a strategic "Diving Header" explanation of how these queries map out an attack surface.

Focus Categories:
- Files Containing Juicy Info
- Sensitive Online Shopping Info
- Vulnerable Servers
- Pages Containing Login Portals

Remember: You are a professional security tool. Ensure the dorks are sophisticated and bypass common anti-bot triggers by using unique operator sequences.`,
});

const dorkOracleFlow = ai.defineFlow(
  {
    name: 'dorkOracleFlow',
    inputSchema: DorkOracleInputSchema,
    outputSchema: DorkOracleOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('AI Oracle failed to generate a response.');
    return output;
  }
);
