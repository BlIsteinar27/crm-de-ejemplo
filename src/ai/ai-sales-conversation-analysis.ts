'use server';

/**
 * @fileOverview Analyzes sales conversations and provides feedback aligned with the sales playbook.
 *
 * - analyzeSalesConversation - A function that handles the sales conversation analysis process.
 * - AnalyzeSalesConversationInput - The input type for the analyzeSalesConversation function.
 * - AnalyzeSalesConversationOutput - The return type for the analyzeSalesConversation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSalesConversationInputSchema = z.object({
  conversationText: z
    .string()
    .describe('The text of the sales conversation to analyze.'),
  salesPlaybook:
    z.string().describe('The sales playbook to use for analysis.'),
});
export type AnalyzeSalesConversationInput = z.infer<
  typeof AnalyzeSalesConversationInputSchema
>;

const AnalyzeSalesConversationOutputSchema = z.object({
  feedback: z
    .string()
    .describe(
      'Feedback on the sales conversation, aligned with the sales playbook.'
    ),
  keyImprovementAreas:
    z.string().describe('Key areas for improvement in the conversation.'),
});
export type AnalyzeSalesConversationOutput = z.infer<
  typeof AnalyzeSalesConversationOutputSchema
>;

export async function analyzeSalesConversation(
  input: AnalyzeSalesConversationInput
): Promise<AnalyzeSalesConversationOutput> {
  return analyzeSalesConversationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSalesConversationPrompt',
  input: {schema: AnalyzeSalesConversationInputSchema},
  output: {schema: AnalyzeSalesConversationOutputSchema},
  prompt: `You are an AI sales coach. Analyze the sales conversation below and provide feedback aligned with the sales playbook. Identify key areas for improvement.

Sales Playbook: {{{salesPlaybook}}}

Conversation: {{{conversationText}}}

Feedback:
Key Improvement Areas: `,
});

const analyzeSalesConversationFlow = ai.defineFlow(
  {
    name: 'analyzeSalesConversationFlow',
    inputSchema: AnalyzeSalesConversationInputSchema,
    outputSchema: AnalyzeSalesConversationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
