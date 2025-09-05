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
import { Input } from '@/components/ui/input';
import {
  generateMarketTrendReport,
  type MarketTrendReportInput,
} from '@/ai/flows/market-trend-reports';
import { Loader2, Wand2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

export function TrendReport() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState('');
  const [query, setQuery] = useState('tech stocks Q3 2024');
  const { toast } = useToast();
    const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setReport('');
    const input: MarketTrendReportInput = { query };
    try {
      const result = await generateMarketTrendReport(input);
      setReport(result.report);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate trend report.',
      });
      setReport('');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Wand2 />
          Generate Trend Report
        </CardTitle>
        <CardDescription>
          Use AI to get a market trend report on any topic.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isClient ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              placeholder="e.g., renewable energy stocks"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Generate Report
            </Button>
          </form>
        ): null}
        {(isLoading || report) && (
          <ScrollArea className="mt-4 h-32 rounded-md border p-4">
            {isLoading && (
              <p className="text-sm text-muted-foreground">Generating...</p>
            )}
            {report && (
              <p className="whitespace-pre-wrap text-sm">{report}</p>
            )}
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
