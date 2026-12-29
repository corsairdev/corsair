import { z } from 'zod';

export const GeneratedImageSchema = z.object({
	mimeType: z.string(),
	contentBase64: z.string().describe('Base64-encoded image bytes'),
});
export type GeneratedImage = z.infer<typeof GeneratedImageSchema>;
