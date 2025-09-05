import { StatsCard } from '@/components/dashboard/stats-card';
import { MarketTrendsChart } from '@/components/dashboard/market-trends-chart';
import { RiskDistributionChart } from '@/components/dashboard/risk-distribution-chart';
import { RecentNews } from '@/components/dashboard/recent-news';
import { TrendReport } from '@/components/dashboard/trend-report';
import { RiskAssessment } from '@/components/dashboard/risk-assessment';
import { Activity, CreditCard, DollarSign, ShieldAlert } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
       <h1 className="text-2xl font-semibold md:text-3xl font-headline">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Market Volume"
          value="$12.8B"
          change="+5.2% since last month"
          icon={<DollarSign />}
        />
        <StatsCard
          title="Active Trends"
          value="23"
          change="+2 since last week"
          icon={<Activity />}
        />
        <StatsCard
          title="Portfolio Value"
          value="$250,789"
          change="-1.8% today"
          icon={<CreditCard />}
        />
        <StatsCard
          title="Risk Alert Level"
          value="High"
          change="New geopolitical event"
          icon={<ShieldAlert />}
          iconColor="text-destructive"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <MarketTrendsChart />
        </div>
        <div className="lg:col-span-2">
          <RiskDistributionChart />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RecentNews />
        <div className="flex flex-col gap-6">
          <TrendReport />
          <RiskAssessment />
        </div>
      </div>
    </div>
  );
}
