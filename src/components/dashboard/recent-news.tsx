"use client";

import { useEffect, useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  summarizeNewsArticles,
  type SummarizeNewsArticlesInput,
} from '@/ai/flows/summarize-news-articles';
import { Loader2, Newspaper } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const mockArticles = [
  {
    title: 'Global Tech Stocks Rally on Positive Inflation Data',
    source: 'Financial Times',
    content:
      'Major technology stocks saw a significant surge today after the latest consumer price index report showed inflation cooling faster than expected. Investors are hopeful this may lead to a pause in interest rate hikes.',
  },
  {
    title: 'Federal Reserve Hints at Cautious Approach for Q4',
    source: 'Wall Street Journal',
    content:
      'In a recent speech, the Federal Reserve chair indicated a data-dependent and cautious approach for the final quarter, suggesting that future policy decisions will hinge on upcoming employment and inflation figures.',
  },
  {
    title: 'Renewable Energy Sector Faces Headwinds Amidst Supply Chain Issues',
    source: 'Reuters',
    content:
      'Despite growing demand, the renewable energy sector is struggling with persistent supply chain disruptions and rising material costs, impacting project timelines and profitability for major players.',
  },
  {
    title: 'Emerging Markets Show Resilience Despite Strong Dollar',
    source: 'Bloomberg',
    content:
      'Several emerging economies have demonstrated surprising economic resilience, managing to attract foreign investment even as the US dollar remains strong, though analysts warn of underlying risks.',
  },
];

export function RecentNews() {
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const handleSummarize = async () => {
    setIsLoading(true);
    setSummary('');
    const input: SummarizeNewsArticlesInput = {
      articles: mockArticles.map((a) => `${a.title}: ${a.content}`),
    };
    try {
      const result = await summarizeNewsArticles(input);
      setSummary(result.summary);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to generate news summary.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Newspaper /> Recent News
        </CardTitle>
        <CardDescription>
          Latest market-moving headlines.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ScrollArea className="h-72">
          <div className="space-y-4 pr-4">
            {mockArticles.map((article, index) => (
              <div key={index}>
                <h3 className="font-semibold">{article.title}</h3>
                <p className="text-sm text-muted-foreground">{article.source}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
        {summary && (
          <div className="mt-4 rounded-lg bg-secondary p-4">
            <h4 className="mb-2 font-semibold">AI Summary</h4>
            <p className="text-sm text-muted-foreground">{summary}</p>
          </div>
        )}
      </CardContent>
      <CardFooter>
      {isClient ? (
        <Button onClick={handleSummarize} disabled={isLoading} className="w-full">
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isLoading ? 'Summarizing...' : 'Generate AI Summary'}
        </Button>
      ) : null}
      </CardFooter>
    </Card>
  );
}
