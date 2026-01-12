
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { monitoringKpis } from "@/lib/data";

const statusColorMap = {
    success: "bg-green-500",
    warning: "bg-yellow-500",
    danger: "bg-red-500",
};

export function MonitoringClient() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {monitoringKpis.map((kpi) => (
        <Card key={kpi.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
            <kpi.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpi.value}</div>
            <p className="text-xs text-muted-foreground">
              Objetivo: {kpi.target}
            </p>
            <Progress 
              value={parseInt(kpi.value)} 
              className="mt-4 h-2"
              indicatorClassName={statusColorMap[kpi.status as keyof typeof statusColorMap]}
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
// This is a temporary fix for the progress indicator color, will be removed later.
declare module "@/components/ui/progress" {
    interface ProgressProps {
        indicatorClassName?: string;
    }
}
