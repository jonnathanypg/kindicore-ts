import { IngestionClient } from "@/components/ingestion/ingestion-client";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function IngestionPage() {
    return (
        <div className="space-y-6">
             <Card className="bg-card/10 backdrop-blur-lg border-border/20">
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight font-headline">Ingesta Inteligente de Datos</CardTitle>
                    <CardDescription className="text-lg text-foreground/80">
                        Suba una foto de la &quot;Ficha de Visita Técnica&quot; y el Agente de Ingesta extraerá la información automáticamente usando IA.
                    </CardDescription>
                </CardHeader>
            </Card>
            <IngestionClient />
        </div>
    );
}
