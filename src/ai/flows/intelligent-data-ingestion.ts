'use server';
/**
 * @fileOverview Implements the Intelligent Data Ingestion flow using Gemini Vision to extract text and signatures from uploaded photos of technical visit forms.
 *
 * - intelligentDataIngestion - A function that handles the data ingestion process from images.
 * - IntelligentDataIngestionInput - The input type for the intelligentDataIngestion function.
 * - IntelligentDataIngestionOutput - The return type for the intelligentDataIngestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentDataIngestionInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a handwritten visit form, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IntelligentDataIngestionInput = z.infer<typeof IntelligentDataIngestionInputSchema>;

const IntelligentDataIngestionOutputSchema = z.object({
  extractedText: z
    .string()
    .describe('The extracted text from the handwritten visit form.'),
  signatureDetected: z
    .boolean()
    .describe('Whether a signature was detected in the image.'),
});
export type IntelligentDataIngestionOutput = z.infer<typeof IntelligentDataIngestionOutputSchema>;

export async function intelligentDataIngestion(
  input: IntelligentDataIngestionInput
): Promise<IntelligentDataIngestionOutput> {
  return intelligentDataIngestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentDataIngestionPrompt',
  input: {schema: IntelligentDataIngestionInputSchema},
  output: {schema: IntelligentDataIngestionOutputSchema},
  prompt: `You are an AI assistant specialized in extracting information from handwritten forms.

You will receive an image of a technical visit form and your task is to extract all the handwritten text from the form and determine if a signature is present.

Here is the image of the form: {{media url=photoDataUri}}

Ensure that the extracted text is accurate and complete. Indicate whether a signature was detected in the 'signatureDetected' field.
`,
});

const intelligentDataIngestionFlow = ai.defineFlow(
  {
    name: 'intelligentDataIngestionFlow',
    inputSchema: IntelligentDataIngestionInputSchema,
    outputSchema: IntelligentDataIngestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
