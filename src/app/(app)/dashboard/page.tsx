import { Button } from "@/components/ui/button";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { RecentAdmissions } from "@/components/dashboard/recent-admissions";
import { DevelopmentChart } from "@/components/dashboard/development-chart";

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">
                        Torre de Control
                    </h1>
                    <p className="text-muted-foreground">
                        Vista general del estado de los centros en tiempo real.
                    </p>
                </div>
                <Button>Generar Reporte Mensual</Button>
            </div>

            <StatsCards />

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
                <RecentAdmissions />
                <DevelopmentChart />
            </div>
        </div>
    );
}
