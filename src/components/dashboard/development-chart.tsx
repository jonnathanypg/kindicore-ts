"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { developmentChartData, developmentChartConfig } from "@/lib/data"
import { cn } from "@/lib/utils"


export function DevelopmentChart({ className }: { className?: string }) {
  return (
    <Card className={cn("lg:col-span-3", className)}>
      <CardHeader>
        <CardTitle>Desarrollo Comparativo</CardTitle>
        <CardDescription>Enero - Mayo 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={developmentChartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={developmentChartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="area"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />
             <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="Centro Bahía" fill="var(--color-Centro Bahía)" radius={4} />
            <Bar dataKey="Centro Guasmo" fill="var(--color-Centro Guasmo)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
