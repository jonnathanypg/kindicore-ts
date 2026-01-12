import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wrench } from "lucide-react";

export default function OperacionesPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <div className="p-8 border border-dashed rounded-lg bg-card/50">
                <Wrench className="w-16 h-16 mx-auto text-primary" />
                <CardHeader>
                    <CardTitle className="text-3xl font-bold tracking-tight font-headline">Operaciones</CardTitle>
                    <CardDescription className="text-lg max-w-md mx-auto mt-2">
                        Este módulo para la gestión de operaciones está actualmente en construcción.
                    </CardDescription>
                </CardHeader>
            </div>
        </div>
    );
}
