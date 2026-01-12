'use server';

/**
 * @fileOverview Implements the AI-Powered Data Analysis flow for KindiCoreAI.
 *
 * This flow enables CMCI staff to ask complex analytical questions about child
 * development and nutrition, generating visualizations and insights using
 * LangChain SQL Tool.
 *
 * @module ai-powered-data-analysis
 * @interface AiPoweredDataAnalysisInput
 * @interface AiPoweredDataAnalysisOutput
 * @function aiPoweredDataAnalysis
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { developmentChartData } from '@/lib/data';

const AiPoweredDataAnalysisInputSchema = z.object({
  question: z
    .string()
    .describe(
      'The analytical question about child development and nutrition to be answered.'
    ),
});

export type AiPoweredDataAnalysisInput = z.infer<
  typeof AiPoweredDataAnalysisInputSchema
>;

const AiPoweredDataAnalysisOutputSchema = z.object({
  answer: z.string().describe('The answer to the analytical question.'),
  visualization: z
    .string()
    .optional()
    .describe('A visualization of the data, if applicable. This could be a chart type or a descriptive string.'),
});

export type AiPoweredDataAnalysisOutput = z.infer<
  typeof AiPoweredDataAnalysisOutputSchema
>;

export async function aiPoweredDataAnalysis(
  input: AiPoweredDataAnalysisInput
): Promise<AiPoweredDataAnalysisOutput> {
  return aiPoweredDataAnalysisFlow(input);
}

// Mock database query tool
const dataQueryTool = ai.defineTool({
    name: 'childDevelopmentDataQuery',
    description: 'Queries the child development and nutrition database. Use this to answer questions about statistics, trends, and comparisons between centers.',
    inputSchema: z.object({
        query: z.string().describe("A keyword-based query. Use terms like 'comparative development', 'nutrition status', or 'attendance trends'.")
    }),
    outputSchema: z.string(),
}, async ({ query }) => {
    // This is a mock implementation. In a real scenario, this would query a database.
    if (query.includes('comparative development')) {
        return JSON.stringify(developmentChartData);
    }
    return JSON.stringify({ error: "No data found for this query." });
});


const prompt = ai.definePrompt({
    name: 'aiPoweredDataAnalysisPrompt',
    system: `You are an expert data analyst for KindiCoreAI, a child development center management system. Your task is to answer questions from staff about child development, nutrition, and operational data.
    1. Use the 'childDevelopmentDataQuery' tool to get data.
    2. Analyze the data provided by the tool.
    3. Formulate a concise, insightful answer in Spanish.
    4. If the data is suitable for a bar chart (e.g., comparisons across categories), set the 'visualization' output field to 'bar_chart'. Otherwise, leave it empty.
    `,
    tools: [dataQueryTool],
    input: { schema: AiPoweredDataAnalysisInputSchema },
    output: { schema: AiPoweredDataAnalysisOutputSchema },
});


const aiPoweredDataAnalysisFlow = ai.defineFlow(
  {
    name: 'aiPoweredDataAnalysisFlow',
    inputSchema: AiPoweredDataAnalysisInputSchema,
    outputSchema: AiPoweredDataAnalysisOutputSchema,
  },
  async (input) => {
    const llmResponse = await ai.generate({
        prompt: prompt,
        input: input,
        history: [
            { role: 'user', content: [{ text: input.question }] },
        ],
    });

    const output = llmResponse.output();

    if (!output) {
        return {
            answer: 'No se pudo generar una respuesta. Por favor, intente de nuevo.',
        };
    }
    
    // If the model just returns text without structured output (e.g., error), use it as the answer.
    if (typeof output === 'string') {
        return { answer: output };
    }

    return {
        answer: output.answer,
        visualization: output.visualization,
    };
  }
);
