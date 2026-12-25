import { z } from 'zod';

/** One piece of content: text, inline bytes, an uploaded file, or a tool call and its result. */
export const PartSchema = z
	.object({
		text: z.string().optional(),
		thought: z
			.boolean()
			.optional()
			.describe('Reasoning part excluded from the convenience text field'),
		thoughtSignature: z
			.string()
			.optional()
			.describe(
				'Opaque. Send it back unchanged with the part it came on when continuing a conversation, function calls above all',
			),
		inlineData: z
			.object({
				mimeType: z.string(),
				data: z.string().describe('Base64-encoded bytes'),
			})
			.optional(),
		fileData: z
			.object({
				mimeType: z.string().optional(),
				fileUri: z.string().describe('The uri files.upload returned'),
			})
			.optional(),
		functionCall: z
			.object({
				id: z.string().optional(),
				name: z.string(),
				args: z.record(z.string(), z.unknown()).optional(),
			})
			.catchall(z.unknown())
			.optional(),
		functionResponse: z
			.object({
				id: z.string().optional(),
				name: z.string(),
				response: z.record(z.string(), z.unknown()),
			})
			.catchall(z.unknown())
			.optional(),
	})
	// Google adds part kinds (executableCode, codeExecutionResult, videoMetadata)
	// independently of this plugin; dropping one would break a conversation.
	.catchall(z.unknown());
export type Part = z.infer<typeof PartSchema>;

export const ContentSchema = z.object({
	role: z.enum(['user', 'model']).optional(),
	parts: z.array(PartSchema),
});
export type Content = z.infer<typeof ContentSchema>;

export const SafetySettingSchema = z.object({
	// Google occasionally adds new harm categories/thresholds; keep these as
	// free-form strings rather than a rigid enum that would need updating.
	category: z.string(),
	threshold: z.string(),
});
export type SafetySetting = z.infer<typeof SafetySettingSchema>;

export const GenerationConfigSchema = z
	.object({
		temperature: z
			.number()
			.optional()
			.describe('Ignored, like topP and topK, from gemini-3.6-flash on'),
		topP: z.number().optional(),
		topK: z.number().optional(),
		candidateCount: z.number().optional(),
		maxOutputTokens: z
			.number()
			.optional()
			.describe('Thinking counts towards it, so a low limit can leave no text'),
		stopSequences: z.array(z.string()).optional(),
		seed: z.number().optional(),
		responseModalities: z.array(z.enum(['TEXT', 'IMAGE', 'AUDIO'])).optional(),
		responseMimeType: z
			.string()
			.optional()
			.describe('application/json for structured output'),
		responseJsonSchema: z
			.record(z.string(), z.unknown())
			.optional()
			.describe(
				'JSON Schema the answer must match; set responseMimeType to application/json with it',
			),
		thinkingConfig: z
			.object({
				includeThoughts: z.boolean().optional(),
				thinkingLevel: z
					.enum(['MINIMAL', 'LOW', 'MEDIUM', 'HIGH', 'XHIGH'])
					.optional()
					.describe('Gemini 3 and later; each model takes some of these'),
				thinkingBudget: z
					.number()
					.optional()
					.describe('Token budget, for Gemini 2.5 models'),
			})
			.optional(),
		imageConfig: z
			.object({
				aspectRatio: z
					.string()
					.optional()
					.describe('For example 1:1, 16:9, 9:16, 4:3, 21:9'),
				imageSize: z
					.string()
					.optional()
					.describe('1K (default), 2K or 4K; some models also take 512 or 8K'),
				background: z.enum(['AUTO', 'TRANSPARENT', 'OPAQUE']).optional(),
			})
			.catchall(z.unknown())
			.optional()
			.describe('For image models'),
	})
	// Forward-compat: Google adds new generationConfig fields independently of
	// this plugin; unmodeled fields pass through untouched.
	.catchall(z.unknown());
export type GenerationConfig = z.infer<typeof GenerationConfigSchema>;

/**
 * Tools Google runs itself, and function declarations, which come back as a
 * functionCall for the caller to run. mcpServers and computerUse act on other
 * systems, which a `read` operation can't offer; interactions.create takes them.
 */
export const ToolSchema = z
	.strictObject({
		functionDeclarations: z
			.array(
				z
					.object({
						name: z.string(),
						description: z.string().optional(),
						parameters: z.record(z.string(), z.unknown()).optional(),
						parametersJsonSchema: z.record(z.string(), z.unknown()).optional(),
					})
					.catchall(z.unknown()),
			)
			.optional(),
		googleSearch: z.record(z.string(), z.unknown()).optional(),
		googleMaps: z.record(z.string(), z.unknown()).optional(),
		urlContext: z.record(z.string(), z.unknown()).optional(),
		codeExecution: z.record(z.string(), z.unknown()).optional(),
		fileSearch: z.record(z.string(), z.unknown()).optional(),
	})
	.describe('One tool, for example { googleSearch: {} } or { urlContext: {} }');

const ModalityTokenCountsSchema = z
	.array(
		z
			.object({
				modality: z.string().optional(),
				tokenCount: z.number().optional(),
			})
			.catchall(z.unknown()),
	)
	.optional();

export const UsageMetadataSchema = z
	.object({
		promptTokenCount: z.number().optional(),
		candidatesTokenCount: z.number().optional(),
		thoughtsTokenCount: z
			.number()
			.optional()
			.describe('Billed at the output price'),
		toolUsePromptTokenCount: z.number().optional(),
		totalTokenCount: z.number().optional(),
		cachedContentTokenCount: z.number().optional(),
		promptTokensDetails: ModalityTokenCountsSchema,
		candidatesTokensDetails: ModalityTokenCountsSchema,
	})
	// Forward-compat: Google adds new usage counters over time.
	.catchall(z.unknown());
export type UsageMetadata = z.infer<typeof UsageMetadataSchema>;

export const CandidateSchema = z
	.object({
		content: z
			.object({
				role: z.string().optional(),
				// Missing when the answer holds nothing: thinking used up
				// maxOutputTokens, or a safety filter stopped it.
				parts: z.array(PartSchema).optional(),
			})
			.optional(),
		finishReason: z.string().optional(),
		finishMessage: z.string().optional(),
		index: z.number().optional(),
		// Raw safety-rating objects vary by category/model and aren't worth
		// fully modeling for this plugin's purposes.
		safetyRatings: z.array(z.unknown()).optional(),
	})
	.catchall(z.unknown());
export type Candidate = z.infer<typeof CandidateSchema>;
