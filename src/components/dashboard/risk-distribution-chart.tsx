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
import { ChartTooltipContent } from "@/components/ui/chart";

const chartData = [
  { name: "Tech", value: 45, fill: "hsl(var(--chart-1))" },
  { name: "Health", value: 25, fill: "hsl(var(--chart-2))" },
  { name: "Finance", value: 15, fill: "hsl(var(--chart-3))" },
  { name: "Energy", value: 10, fill: "hsl(var(--chart-4))" },
  { name: "Other", value: 5, fill: "hsl(var(--chart-5))" },
];

export function RiskDistributionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Risk Distribution</CardTitle>
        <CardDescription>Portfolio risk by sector</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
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
                    formatter={(value, name) => `${value}%`}
                  />
                }
              />
              <Legend
                iconSize={10}
                layout="vertical"
                verticalAlign="middle"
                align="right"
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
