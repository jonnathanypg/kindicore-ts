"use client";

import { useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { handleIngestion, type IngestionState } from "@/lib/actions";
import Image from "next/image";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { FileText, CheckCircle, XCircle, UploadCloud } from "lucide-react";
import { Label } from "../ui/label";

const initialState: IngestionState = {
  message: null,
  errors: {},
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
       <UploadCloud className="mr-2 h-4 w-4" />
      {pending ? "Procesando..." : "Extraer Datos"}
    </Button>
  );
}

export function IngestionClient() {
  const [state, formAction] = useFormState(handleIngestion, initialState);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
        setPreview(null);
        setFileName(null);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <form action={formAction}>
        <Card>
          <CardHeader>
            <CardTitle>Subir Ficha de Visita</CardTitle>
            <CardDescription>
              Seleccione una imagen del formulario completado a mano.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="photo">Archivo de Imagen</Label>
                <Input id="photo" name="photo" type="file" accept="image/*" required onChange={handleFileChange} />
                <input type="hidden" name="photoDataUri" value={preview || ""} />
            </div>

            {preview && (
              <div className="mt-4">
                <p className="text-sm font-medium mb-2">Vista Previa:</p>
                <div className="relative aspect-video w-full rounded-md border border-dashed flex items-center justify-center">
                    <Image src={preview} alt="Vista previa del formulario" layout="fill" objectFit="contain" className="rounded-md" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">{fileName}</p>
              </div>
            )}
             {state?.errors?.photoDataUri && (
              <p className="text-sm font-medium text-destructive mt-2">
                {state.errors.photoDataUri[0]}
              </p>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
            <div>
            {state?.message && !state?.errors?.photoDataUri && (
                 <p className={`text-sm ${state.extractedText ? 'text-green-600' : 'text-destructive'}`}>
                    {state.message}
                 </p>
            )}
            </div>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>
      
      {state.extractedText && (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileText size={20}/> Datos Extraídos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <h3 className="font-semibold">Texto Reconocido:</h3>
                    <pre className="p-4 bg-muted rounded-md text-sm whitespace-pre-wrap font-body">{state.extractedText}</pre>
                </div>
                <div className="space-y-2">
                    <h3 className="font-semibold">Verificación de Firma:</h3>
                    {state.signatureDetected ? (
                        <Alert variant="default" className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
                           <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                           <AlertTitle className="text-green-800 dark:text-green-300">Firma Detectada</AlertTitle>
                           <AlertDescription className="text-green-700 dark:text-green-400">
                               Se ha encontrado una firma en el documento.
                           </AlertDescription>
                        </Alert>
                    ) : (
                        <Alert variant="destructive">
                           <XCircle className="h-4 w-4" />
                           <AlertTitle>Firma No Detectada</AlertTitle>
                           <AlertDescription>
                               No se ha podido encontrar una firma en el documento.
                           </AlertDescription>
                        </Alert>
                    )}
                </div>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
