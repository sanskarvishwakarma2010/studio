'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating market trend reports using the Gemini API.
 *
 * - generateMarketTrendReport - A function that generates a market trend report based on a given query.
 * - MarketTrendReportInput - The input type for the generateMarketTrendReport function.
 * - MarketTrendReportOutput - The return type for the generateMarketTrendReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MarketTrendReportInputSchema = z.object({
  query: z.string().describe('The query to use to generate the market trend report.'),
});
export type MarketTrendReportInput = z.infer<typeof MarketTrendReportInputSchema>;

const MarketTrendReportOutputSchema = z.object({
  report: z.string().describe('The generated market trend report.'),
});
export type MarketTrendReportOutput = z.infer<typeof MarketTrendReportOutputSchema>;

export async function generateMarketTrendReport(input: MarketTrendReportInput): Promise<MarketTrendReportOutput> {
  return marketTrendReportFlow(input);
}

const marketTrendReportPrompt = ai.definePrompt({
  name: 'marketTrendReportPrompt',
  input: {schema: MarketTrendReportInputSchema},
  output: {schema: MarketTrendReportOutputSchema},
  prompt: `You are an expert market analyst. Generate a market trend report based on the following query: {{{query}}}`,
});

const marketTrendReportFlow = ai.defineFlow(
  {
    name: 'marketTrendReportFlow',
    inputSchema: MarketTrendReportInputSchema,
    outputSchema: MarketTrendReportOutputSchema,
  },
  async input => {
    const {output} = await marketTrendReportPrompt(input);
    return output!;
  }
);
