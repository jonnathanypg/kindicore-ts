import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SaludNutricionPage() {
    return (
        <div className="space-y-6">
            <Card className="bg-card/50">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight font-headline">Salud y Nutrición</CardTitle>
                    <CardDescription className="text-lg">
                        Módulo de Salud y Nutrición. Próximamente.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    );
}
