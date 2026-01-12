import { MonitoringClient } from "@/components/monitoreo/monitoring-client";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function MonitoreoPage() {
    return (
        <div className="space-y-6">
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight font-headline">Monitoreo de Centros</CardTitle>
                    <CardDescription className="text-lg">
                        Supervise los indicadores clave de rendimiento (KPIs) de los centros en tiempo real.
                    </CardDescription>
                </CardHeader>
            </Card>
            <MonitoringClient />
        </div>
    );
}
