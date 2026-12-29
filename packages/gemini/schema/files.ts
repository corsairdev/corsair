import { z } from 'zod';

/** `files/abc` or `abc`. */
export const FileNameSchema = z
	.string()
	.regex(/^(files\/)?[\w-]+$/, { message: 'A file name such as files/abc-123' })
	.describe('The file name, for example files/abc-123');

export const GeminiFileSchema = z
	.object({
		name: z.string(),
		displayName: z.string().optional(),
		mimeType: z.string().optional(),
		sizeBytes: z.string().optional(),
		uri: z
			.string()
			.optional()
			.describe('What generateContent and videos.generateVideos take'),
		state: z
			.string()
			.optional()
			.describe('PROCESSING, ACTIVE (ready to use) or FAILED'),
		createTime: z.string().optional(),
		updateTime: z.string().optional(),
		expirationTime: z.string().optional(),
	})
	.catchall(z.unknown());
export type GeminiFile = z.infer<typeof GeminiFileSchema>;
