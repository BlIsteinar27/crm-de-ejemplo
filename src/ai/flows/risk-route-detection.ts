'use server';

/**
 * @fileOverview A flow for detecting conversations with high commercial risk.
 *
 * - detectRiskRoute - A function that analyzes conversations and identifies those with high commercial risk.
 * - DetectRiskRouteInput - The input type for the detectRiskRoute function.
 * - DetectRiskRouteOutput - The return type for the detectRiskRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectRiskRouteInputSchema = z.object({
  conversationText: z
    .string()
    .describe('The complete text of the sales conversation.'),
  salesManual: z
    .string()
    .describe('The company sales manual including steps and best practices.'),
});
export type DetectRiskRouteInput = z.infer<typeof DetectRiskRouteInputSchema>;

const DetectRiskRouteOutputSchema = z.object({
  isHighRisk: z.boolean().describe('Whether the conversation is high risk.'),
  riskReasons: z
    .array(z.string())
    .describe('Reasons why the conversation is considered high risk.'),
  suggestedActions: z
    .array(z.string())
    .describe('Suggested actions to mitigate the identified risks.'),
});
export type DetectRiskRouteOutput = z.infer<typeof DetectRiskRouteOutputSchema>;

export async function detectRiskRoute(
  input: DetectRiskRouteInput
): Promise<DetectRiskRouteOutput> {
  return detectRiskRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectRiskRoutePrompt',
  input: {schema: DetectRiskRouteInputSchema},
  output: {schema: DetectRiskRouteOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing sales conversations to identify potential commercial risks.

  Analyze the following conversation, taking into account the provided sales manual, to determine if it presents a high commercial risk. Provide specific reasons for your assessment and suggest actions to mitigate these risks.

  Sales Manual:
  {{salesManual}}

  Conversation:
  {{conversationText}}

  Based on your analysis, determine if the conversation presents a high commercial risk (isHighRisk: boolean). Provide a list of specific reasons for the identified risks (riskReasons: string[]). Finally, suggest a list of concrete actions to mitigate these risks (suggestedActions: string[]). The output must follow the schema description for DetectRiskRouteOutputSchema.`,
});

const detectRiskRouteFlow = ai.defineFlow(
  {
    name: 'detectRiskRouteFlow',
    inputSchema: DetectRiskRouteInputSchema,
    outputSchema: DetectRiskRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
