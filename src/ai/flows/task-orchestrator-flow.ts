
'use server';
/**
 * @fileOverview Quantum Task Orchestra Flow.
 * Extracts mission-critical tasks from code, documentation, or meeting logs.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskOrchestratorInputSchema = z.object({
  content: z.string().describe('The content to analyze for task extraction.'),
});

const TaskOrchestratorOutputSchema = z.object({
  tasks: z.array(z.object({
    title: z.string(),
    priority: z.enum(['Low', 'Medium', 'High', 'Critical']),
    category: z.string(),
    status: z.enum(['To Do', 'In Progress', 'Done']),
  })),
  strategicBriefing: z.string(),
});

export async function orchestrateTasks(input: z.infer<typeof TaskOrchestratorInputSchema>) {
  return taskOrchestratorFlow(input);
}

const taskOrchestratorFlow = ai.defineFlow(
  {
    name: 'taskOrchestratorFlow',
    inputSchema: TaskOrchestratorInputSchema,
    outputSchema: TaskOrchestratorOutputSchema,
  },
  async (input) => {
    const prompt = ai.definePrompt({
      name: 'taskOrchestratorPrompt',
      input: {schema: TaskOrchestratorInputSchema},
      output: {schema: TaskOrchestratorOutputSchema},
      prompt: `You are the CipherLens Task Orchestra AGI.
Analyze the provided content: {{{content}}}

Extract authoritative mission tasks. Look for TODOs, FIXMEs, security vulnerabilities mentioned, or procedural requirements.
Categorize them logically (e.g., "Security", "Infrastructure", "Algorithm").
Set priorities based on the urgency of the mission.

Generate a strategic briefing explaining the importance of these tasks to the overall mission success.`,
    });

    const {output} = await prompt(input);
    if (!output) throw new Error('Task Orchestration synchronization failed.');
    return output;
  }
);
