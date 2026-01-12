import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotificacionesPage() {
    return (
        <div className="space-y-6">
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight font-headline">Notificaciones</CardTitle>
                    <CardDescription className="text-lg">
                        Módulo de Notificaciones. Próximamente.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
