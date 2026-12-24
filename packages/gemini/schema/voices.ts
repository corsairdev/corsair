import { z } from 'zod';

export const VoiceSchema = z
	.object({
		id: z.string(),
		type: z.string().optional(),
		display_name: z.string().optional(),
		language_code: z.string().optional(),
		region_code: z.string().optional(),
		accent: z.string().optional(),
		persona: z.string().optional(),
		context: z.string().optional(),
		gender: z.string().optional(),
		pitch: z.string().optional(),
		description: z.string().optional(),
	})
	.catchall(z.unknown());
export type Voice = z.infer<typeof VoiceSchema>;
