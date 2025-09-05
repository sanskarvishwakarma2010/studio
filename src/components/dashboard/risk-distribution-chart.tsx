"use client";

import {
  RadialBar,
  RadialBarChart,
  Legend,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartTooltipContent,
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  { name: "Tech", value: 45, fill: "var(--color-tech)" },
  { name: "Health", value: 25, fill: "var(--color-health)" },
  { name: "Finance", value: 15, fill: "var(--color-finance)" },
  { name: "Energy", value: 10, fill: "var(--color-energy)" },
  { name: "Other", value: 5, fill: "var(--color-other)" },
];

const chartConfig = {
  value: {
    label: "Value",
  },
  tech: {
    label: "Tech",
    color: "hsl(var(--chart-1))",
  },
  health: {
    label: "Health",
    color: "hsl(var(--chart-2))",
  },
  finance: {
    label: "Finance",
    color: "hsl(var(--chart-3))",
  },
  energy: {
    label: "Energy",
    color: "hsl(var(--chart-4))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--chart-5))",
  },
} satisfies ChartConfig;

export function RiskDistributionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Risk Distribution</CardTitle>
        <CardDescription>Portfolio risk by sector</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ChartContainer config={chartConfig} className="w-full h-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="50%"
                innerRadius="30%"
                outerRadius="90%"
                barSize={10}
                data={chartData}
                startAngle={90}
                endAngle={-270}
              >
                <RadialBar minAngle={15} background clockWise dataKey="value" />
                <Tooltip
                  content={
                    <ChartTooltipContent
                      formatter={(value) => `${value}%`}
                      nameKey="name"
                    />
                  }
                />
                <Legend
                  iconSize={10}
                  layout="vertical"
                  verticalAlign="middle"
                  align="right"
                  content={({ payload }: any) => {
                    return (
                      <ul className="flex flex-col space-y-2">
                        {payload.map((entry: any, index: number) => {
                          const { name, color } = chartData[index];
                          return (
                            <li
                              key={`item-${index}`}
                              className="flex items-center space-x-2"
                            >
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: color }}
                              />
                              <span className="text-sm text-muted-foreground">
                                {name}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    );
                  }}
                />
              </RadialBarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
