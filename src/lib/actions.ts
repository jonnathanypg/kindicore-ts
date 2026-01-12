"use server";

import { z } from "zod";
import { aiPoweredDataAnalysis } from "@/ai/flows/ai-powered-data-analysis";
import { intelligentDataIngestion } from "@/ai/flows/intelligent-data-ingestion";
import { revalidatePath } from "next/cache";

// Schema for AI-Powered Data Analysis
const analysisSchema = z.object({
  question: z.string().min(10, { message: "La pregunta debe tener al menos 10 caracteres." }),
});

export type AnalysisState = {
  answer?: string;
  visualization?: string;
  errors?: {
    question?: string[];
  };
  message?: string | null;
};

export async function handleAnalysisQuery(
  prevState: AnalysisState,
  formData: FormData
): Promise<AnalysisState> {
  const validatedFields = analysisSchema.safeParse({
    question: formData.get("question"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Error de validación. Por favor, revise la pregunta.",
    };
  }

  try {
    const result = await aiPoweredDataAnalysis({ question: validatedFields.data.question });
    revalidatePath("/analysis");
    return {
      answer: result.answer,
      visualization: result.visualization,
      message: "Análisis completado.",
    };
  } catch (error) {
    console.error("Error during AI analysis:", error);
    return {
      message: "Ocurrió un error al procesar su solicitud. Por favor, intente de nuevo.",
    };
  }
}

// Schema for Intelligent Data Ingestion
const ingestionSchema = z.object({
    photoDataUri: z.string().min(1, { message: "Por favor, seleccione una imagen." }),
});

export type IngestionState = {
    extractedText?: string;
    signatureDetected?: boolean;
    errors?: {
        photoDataUri?: string[];
    };
    message?: string | null;
}

export async function handleIngestion(
    prevState: IngestionState,
    formData: FormData
): Promise<IngestionState> {
    const validatedFields = ingestionSchema.safeParse({
        photoDataUri: formData.get("photoDataUri"),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Error de validación. Asegúrese de subir una imagen.",
        };
    }

    try {
        const result = await intelligentDataIngestion({ photoDataUri: validatedFields.data.photoDataUri });
        revalidatePath("/ingestion");
        return {
            extractedText: result.extractedText,
            signatureDetected: result.signatureDetected,
            message: "Extracción de datos completada.",
        };
    } catch (error) {
        console.error("Error during intelligent ingestion:", error);
        return {
            message: "Ocurrió un error al procesar la imagen. Por favor, intente de nuevo.",
        };
    }
}
