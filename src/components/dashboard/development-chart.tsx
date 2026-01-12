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
import { useRole } from "@/hooks/use-role"


export function DevelopmentChart({ className }: { className?: string }) {
  const { role, center } = useRole();

  const description = role === 'admin' 
    ? "Enero - Mayo 2024 (Comparativo entre centros)"
    : `Enero - Mayo 2024 (${center})`;

  return (
    <Card className={cn("lg:col-span-3", className)}>
      <CardHeader>
        <CardTitle>Desarrollo Comparativo</CardTitle>
        <CardDescription>{description}</CardDescription>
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
            { (role === 'admin' || center === 'Centro Bahía') && <Bar dataKey="Centro Bahía" fill="var(--color-Centro Bahía)" radius={4} /> }
            { (role === 'admin' || center === 'Centro Guasmo') && <Bar dataKey="Centro Guasmo" fill="var(--color-Centro Guasmo)" radius={4} /> }
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
