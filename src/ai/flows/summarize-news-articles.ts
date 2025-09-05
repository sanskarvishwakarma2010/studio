// Summarize News Articles
'use server';

/**
 * @fileOverview Summarizes news articles related to market trends and risk management.
 *
 * - summarizeNewsArticles - A function that summarizes news articles.
 * - SummarizeNewsArticlesInput - The input type for the summarizeNewsArticles function.
 * - SummarizeNewsArticlesOutput - The return type for the summarizeNewsArticles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNewsArticlesInputSchema = z.object({
  articles: z
    .array(z.string())
    .describe('An array of news article contents to summarize.'),
});
export type SummarizeNewsArticlesInput = z.infer<
  typeof SummarizeNewsArticlesInputSchema
>;

const SummarizeNewsArticlesOutputSchema = z.object({
  summary: z.string().describe('A summary of the news articles.'),
});
export type SummarizeNewsArticlesOutput = z.infer<
  typeof SummarizeNewsArticlesOutputSchema
>;

export async function summarizeNewsArticles(
  input: SummarizeNewsArticlesInput
): Promise<SummarizeNewsArticlesOutput> {
  return summarizeNewsArticlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeNewsArticlesPrompt',
  input: {schema: SummarizeNewsArticlesInputSchema},
  output: {schema: SummarizeNewsArticlesOutputSchema},
  prompt: `You are an AI assistant that summarizes news articles related to market trends and risk management.

  Please provide a concise summary of the following news articles:

  {{#each articles}}
  Article {{@index}}:
  {{this}}
  {{/each}}
  `,
});

const summarizeNewsArticlesFlow = ai.defineFlow(
  {
    name: 'summarizeNewsArticlesFlow',
    inputSchema: SummarizeNewsArticlesInputSchema,
    outputSchema: SummarizeNewsArticlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
