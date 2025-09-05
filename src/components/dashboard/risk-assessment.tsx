"use client";

import { useEffect, useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  generateRiskAssessmentReport,
  type RiskAssessmentInput,
  type RiskAssessmentOutput,
} from '@/ai/flows/risk-assessment-reports';
import { Loader2, ShieldQuestion } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';

export function RiskAssessment() {
  const [isLoading, setIsLoading] = useState(false);
  const [assessment, setAssessment] = useState<RiskAssessmentOutput | null>(
    null
  );
  const [error, setError] = useState('');
  const [portfolio, setPortfolio] = useState(
    '60% in large-cap tech stocks (AAPL, MSFT), 20% in an S&P 500 ETF, 10% in bonds, and 10% in emerging market funds.'
  );
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setAssessment(null);
    setError('');
    const input: RiskAssessmentInput = { portfolioDescription: portfolio };
    try {
      const result = await generateRiskAssessmentReport(input);
      setAssessment(result);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate risk assessment.',
      });
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <ShieldQuestion />
          AI Risk Assessment
        </CardTitle>
        <CardDescription>
          Get an AI-powered risk analysis for your portfolio.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isClient ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea
              placeholder="Describe your investment portfolio..."
              value={portfolio}
              onChange={(e) => setPortfolio(e.target.value)}
              rows={3}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Assess Risk
            </Button>
          </form>
        ) : null}
        {(isLoading || assessment || error) && (
          <div className="mt-4 rounded-md border">
            {isLoading && (
              <p className="p-4 text-sm text-muted-foreground">
                Assessing risk...
              </p>
            )}
            {error && (
              <p className="p-4 text-sm text-destructive">{error}</p>
            )}
            {assessment && (
              <Accordion
                type="single"
                collapsible
                className="w-full"
                defaultValue="summary"
              >
                <AccordionItem value="summary">
                  <AccordionTrigger className="px-4">Summary</AccordionTrigger>
                  <AccordionContent className="px-4 text-muted-foreground">
                    {assessment.summary}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="vulnerabilities">
                  <AccordionTrigger className="px-4">
                    Vulnerabilities
                  </AccordionTrigger>
                  <AccordionContent className="px-4 text-muted-foreground">
                    <ul className="list-disc space-y-1 pl-5">
                      {assessment.vulnerabilities.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="impact">
                  <AccordionTrigger className="px-4">
                    Impact Assessment
                  </AccordionTrigger>
                  <AccordionContent className="px-4 text-muted-foreground">
                    {assessment.impactAssessment}
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="recommendations" className="border-b-0">
                  <AccordionTrigger className="px-4">
                    Recommendations
                  </AccordionTrigger>
                  <AccordionContent className="px-4 text-muted-foreground">
                    <ul className="list-disc space-y-1 pl-5">
                      {assessment.recommendations.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
