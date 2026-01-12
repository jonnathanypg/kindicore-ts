import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AsistenciaPage() {
    return (
        <div className="space-y-6">
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight font-headline">Asistencia</CardTitle>
                    <CardDescription className="text-lg">
                        Módulo de Asistencia. Próximamente.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
