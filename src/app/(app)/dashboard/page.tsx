
"use client";

import { Button } from "@/components/ui/button";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentAdmissions } from "@/components/dashboard/recent-admissions";
import { DevelopmentChart } from "@/components/dashboard/development-chart";
import { useRole } from "@/hooks/use-role";
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Download } from "lucide-react";

export default function DashboardPage() {
    const { role, center } = useRole();

    const getTitle = () => {
        if (role === 'admin') {
            return "Torre de Control General";
        }
        return `Torre de Control: ${center}`;
    }

    const getDescription = () => {
        if (role === 'admin') {
            return "Vista general consolidada del estado de todos los centros.";
        }
        return `Vista general del estado del ${center} en tiempo real.`;
    }

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">
                        {getTitle()}
                    </h1>
                    <p className="text-muted-foreground">
                        {getDescription()}
                    </p>
                </div>
                 <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <Button variant="outline" size="icon">
                                <Download className="h-4 w-4" />
                                <span className="sr-only">Generar Reporte Mensual</span>
                            </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>Generar Reporte Mensual</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>

            <StatsCards />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
                <RecentAdmissions />
                <DevelopmentChart />
            </div>
        </div>
    );
}
