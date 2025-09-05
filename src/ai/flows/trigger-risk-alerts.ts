'use server';

/**
 * @fileOverview An AI agent that triggers risk alerts based on market analysis.
 *
 * - triggerRiskAlerts - A function that triggers risk alerts based on market analysis.
 * - TriggerRiskAlertsInput - The input type for the triggerRiskAlerts function.
 * - TriggerRiskAlertsOutput - The return type for the triggerRiskAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TriggerRiskAlertsInputSchema = z.object({
  marketData: z
    .string()
    .describe('The latest market data to analyze.'),
  newsHeadlines: z
    .string()
    .describe('The latest news headlines related to the market.'),
});
export type TriggerRiskAlertsInput = z.infer<typeof TriggerRiskAlertsInputSchema>;

const TriggerRiskAlertsOutputSchema = z.object({
  shouldAlert: z
    .boolean()
    .describe('Whether a risk alert should be triggered.'),
  alertMessage: z
    .string()
    .describe('The message to display in the risk alert.'),
});
export type TriggerRiskAlertsOutput = z.infer<typeof TriggerRiskAlertsOutputSchema>;

export async function triggerRiskAlerts(input: TriggerRiskAlertsInput): Promise<TriggerRiskAlertsOutput> {
  return triggerRiskAlertsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'triggerRiskAlertsPrompt',
  input: {schema: TriggerRiskAlertsInputSchema},
  output: {schema: TriggerRiskAlertsOutputSchema},
  prompt: `You are an AI assistant specializing in financial risk assessment. Analyze the provided market data and news headlines to determine if a risk alert should be triggered.

Market Data: {{{marketData}}}
News Headlines: {{{newsHeadlines}}}

Based on your analysis, determine if a risk alert should be triggered and provide a message explaining the reason for the alert. Consider factors such as market volatility, negative news sentiment, and potential economic impacts.`,
});

const triggerRiskAlertsFlow = ai.defineFlow(
  {
    name: 'triggerRiskAlertsFlow',
    inputSchema: TriggerRiskAlertsInputSchema,
    outputSchema: TriggerRiskAlertsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
