'use server';
/**
 * @fileOverview An AI agent that generates sophisticated Google dork queries based on target reconnaissance data.
 *
 * - generateDorkQueries - A function that handles the generation of Google dork queries.
 * - AIDorkArchitectInput - The input type for the generateDorkQueries function.
 * - AIDorkArchitectOutput - The return type for the generateDorkQueries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIDorkArchitectInputSchema = z.object({
  domain: z.string().describe('The target domain (e.g., "example.com").'),
  knownTechnologies: z
    .array(z.string())
    .optional()
    .describe(
      'A list of known technologies used by the target (e.g., ["WordPress", "Apache", "MySQL"]).'
    ),
  vulnerabilities: z
    .array(z.string())
    .optional()
    .describe(
      'A list of known vulnerabilities or CVEs associated with the target (e.g., ["CVE-2023-1234", "SQL Injection"]).'
    ),
});
export type AIDorkArchitectInput = z.infer<typeof AIDorkArchitectInputSchema>;

const AIDorkArchitectOutputSchema = z.object({
  dorkQueries: z
    .array(z.string())
    .describe('A list of generated Google dork queries.'),
  explanation: z
    .string()
    .describe('An explanation of the generated dorks and their purpose.'),
});
export type AIDorkArchitectOutput = z.infer<
  typeof AIDorkArchitectOutputSchema
>;

export async function generateDorkQueries(
  input: AIDorkArchitectInput
): Promise<AIDorkArchitectOutput> {
  return aiDorkArchitectFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiDorkArchitectPrompt',
  input: {schema: AIDorkArchitectInputSchema},
  output: {schema: AIDorkArchitectOutputSchema},
  prompt: `You are an expert security researcher and Google dorking specialist. Your task is to generate highly effective Google dork queries for a given target, utilizing the "Diving Header" reconnaissance methodology.

Advanced Operator Chaining Logic:
- Excluding Common Noise: Use the minus (-) operator aggressively to strip out noise (e.g., -github -stackoverflow -medium).
- Exploiting URL Paths: Combine inurl: with intitle: to find unauthenticated control panels.
- Chaining Extensions: Use logical OR (e.g., (ext:sql OR ext:ini OR ext:env OR ext:bak)) to sweep for configuration leaks.
- Google Cache Pivoting: Leverage cache: operator for targets that may have recently removed sensitive files.

Prioritize dorks that find:
1. Misconfigured directory listings (intitle:"index of").
2. Exposed configuration files (.env, .ini, .bak, .sql).
3. Administrative interfaces or unauthenticated dashboards.
4. Internal network share paths or printer names leaked in metadata.

Target Domain: {{{domain}}}

{{#if knownTechnologies}}
Known Technologies:
{{#each knownTechnologies}}
- {{{this}}}
{{/each}}
{{/if}}

{{#if vulnerabilities}}
Known Vulnerabilities:
{{#each vulnerabilities}}
- {{{this}}}
{{/each}}
{{/if}}

Generate a list of 7 to 12 unique and sophisticated Google dork queries. Provide a strategic explanation for why these queries are effective against this specific target stack.`,
});

const aiDorkArchitectFlow = ai.defineFlow(
  {
    name: 'aiDorkArchitectFlow',
    inputSchema: AIDorkArchitectInputSchema,
    outputSchema: AIDorkArchitectOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('No output received from the prompt.');
    }
    return output;
  }
);
