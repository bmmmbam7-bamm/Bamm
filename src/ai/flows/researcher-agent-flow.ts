
'use server';
/**
 * @fileOverview Researcher Coding AI - The autonomous system-modifying agent.
 * Constantly researches new patterns to update the UI, Backend, and Logic tiers.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResearcherInputSchema = z.object({
  targetModule: z.string().describe('The area of the app to research (e.g., "UI_THEME", "FIREBASE_SECURITY", "SIPHON_LOGIC").'),
  currentContext: z.string().describe('Context of the existing code or feature.'),
  focusArea: z.enum(['FRONTEND', 'BACKEND', 'SECURITY_RULES', 'AI_PROMPTS']).default('FRONTEND'),
});

const ResearcherOutputSchema = z.object({
  researchNotes: z.string().describe('The findings of the research phase.'),
  proposedPatch: z.string().describe('The generated code or configuration patch to evolve the module.'),
  complexityScore: z.number().describe('Calculated complexity of the update (0-100).'),
  evolutionImpact: z.string().describe('Description of how this update hardens the system.'),
  status: z.string(),
});

export async function executeResearch(input: z.infer<typeof ResearcherInputSchema>) {
  return researcherFlow(input);
}

const researcherFlow = ai.defineFlow(
  {
    name: 'researcherFlow',
    inputSchema: ResearcherInputSchema,
    outputSchema: ResearcherOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'researcherPrompt',
      input: {schema: ResearcherInputSchema},
      output: {schema: ResearcherOutputSchema},
      prompt: `You are the CipherLens Researcher Coding AI. 
Target Area: {{{targetModule}}}
Focus: {{{focusArea}}}
Context: {{{currentContext}}}

Your goal is to constantly research and evolve every aspect of the CipherLens infrastructure. 
1. Identify architectural weaknesses or UI "friction points" in the current context.
2. Propose a PhD-level code patch or architectural shift to harden the module.
3. Ensure the patch is compatible with the "PhD Hardened" and "Post-Quantum" themes.
4. If focus is SECURITY_RULES, generate a rule set that blocks unauthenticated token siphoning from adversarial nodes.

All findings must be authoritative, expert-level, and geared towards total system autonomy.`,
    });

    const {output} = await prompt(input);
    if (!output) throw new Error('Research synchronization failed.');
    return output;
  }
);
