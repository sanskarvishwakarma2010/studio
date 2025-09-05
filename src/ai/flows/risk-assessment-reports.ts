// RiskAssessmentReports Story
'use server';

/**
 * @fileOverview Generates a risk assessment report for user investments.
 *
 * - generateRiskAssessmentReport - A function that generates the risk assessment report.
 * - RiskAssessmentInput - The input type for the generateRiskAssessmentReport function.
 * - RiskAssessmentOutput - The return type for the generateRiskAssessmentReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RiskAssessmentInputSchema = z.object({
  portfolioDescription: z
    .string()
    .describe('Description of the user investment portfolio.'),
});

export type RiskAssessmentInput = z.infer<typeof RiskAssessmentInputSchema>;

const RiskAssessmentOutputSchema = z.object({
  summary: z.string().describe('A summary of the risk assessment.'),
  vulnerabilities: z
    .array(z.string())
    .describe('List of potential vulnerabilities in the portfolio.'),
  impactAssessment: z
    .string()
    .describe('Assessment of the potential impact of the identified risks.'),
  recommendations: z
    .array(z.string())
    .describe('Recommendations to mitigate the identified risks.'),
});

export type RiskAssessmentOutput = z.infer<typeof RiskAssessmentOutputSchema>;

export async function generateRiskAssessmentReport(
  input: RiskAssessmentInput
): Promise<RiskAssessmentOutput> {
  return riskAssessmentFlow(input);
}

const riskAssessmentPrompt = ai.definePrompt({
  name: 'riskAssessmentPrompt',
  input: {schema: RiskAssessmentInputSchema},
  output: {schema: RiskAssessmentOutputSchema},
  prompt: `You are an AI assistant specializing in financial risk assessment.

  Based on the provided portfolio description, generate a risk assessment report.

  Portfolio Description: {{{portfolioDescription}}}

  Include the following sections in your report:
  - Summary: A brief overview of the risk assessment.
  - Vulnerabilities: A list of potential vulnerabilities in the portfolio.
  - Impact Assessment: An assessment of the potential impact of the identified risks.
  - Recommendations: Recommendations to mitigate the identified risks.

  Ensure the assessment is clear, concise, and actionable.
  `,
});

const riskAssessmentFlow = ai.defineFlow(
  {
    name: 'riskAssessmentFlow',
    inputSchema: RiskAssessmentInputSchema,
    outputSchema: RiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await riskAssessmentPrompt(input);
    return output!;
  }
);
