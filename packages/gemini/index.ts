import type {
	AuthTypes,
	BindEndpoints,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import {
	Audio,
	Content,
	Decisions,
	Files,
	Images,
	Interactions,
	Models,
	Videos,
} from './endpoints';
import type {
	GeminiEndpointInputs,
	GeminiEndpointOutputs,
} from './endpoints/types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GeminiSchema } from './schema';

export type GeminiPluginOptions = {
	/**
	 * `api_key` (the default) runs on your own Gemini key. `managed_pricing` runs
	 * decisions, images and new videos on Corsair's key, billed in Corsair credits.
	 */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Optional: pass the API key directly (bypasses key manager) */
	key?: string;
	/** Optional: lifecycle hooks for endpoints */
	hooks?: InternalGeminiPlugin['hooks'];
	/** Optional: custom error handlers (merged with defaults) */
	errorHandlers?: CorsairErrorHandler;
	/** Permission configuration for the Gemini plugin. */
	permissions?: PluginPermissionsConfig<typeof geminiEndpointsNested>;
};

export type GeminiContext = CorsairPluginContext<
	typeof GeminiSchema,
	GeminiPluginOptions
>;

export type GeminiKeyBuilderContext = KeyBuilderContext<GeminiPluginOptions>;

export type GeminiBoundEndpoints = BindEndpoints<typeof geminiEndpointsNested>;

type GeminiEndpoint<K extends keyof GeminiEndpointOutputs> = CorsairEndpoint<
	GeminiContext,
	GeminiEndpointInputs[K],
	GeminiEndpointOutputs[K]
>;

export type GeminiEndpoints = {
	[K in keyof GeminiEndpointOutputs]: GeminiEndpoint<K>;
};

const geminiEndpointsNested = {
	content: Content,
	decisions: Decisions,
	interactions: Interactions,
	images: Images,
	audio: Audio,
	videos: Videos,
	files: Files,
	models: Models,
} as const;

// Gemini is a pull-based API — no webhooks to route.
const geminiWebhooksNested = {} as const;

export const geminiEndpointSchemas = {
	'content.countTokens': {
		input: GeminiEndpointInputSchemas.countTokens,
		output: GeminiEndpointOutputSchemas.countTokens,
	},
	'content.embedContent': {
		input: GeminiEndpointInputSchemas.embedContent,
		output: GeminiEndpointOutputSchemas.embedContent,
	},
	'content.batchEmbedContents': {
		input: GeminiEndpointInputSchemas.batchEmbedContents,
		output: GeminiEndpointOutputSchemas.batchEmbedContents,
	},
	'content.generateContent': {
		input: GeminiEndpointInputSchemas.generateContent,
		output: GeminiEndpointOutputSchemas.generateContent,
	},
	'decisions.create': {
		input: GeminiEndpointInputSchemas.createDecision,
		output: GeminiEndpointOutputSchemas.createDecision,
	},
	'interactions.create': {
		input: GeminiEndpointInputSchemas.createInteraction,
		output: GeminiEndpointOutputSchemas.createInteraction,
	},
	'interactions.get': {
		input: GeminiEndpointInputSchemas.getInteraction,
		output: GeminiEndpointOutputSchemas.getInteraction,
	},
	'interactions.cancel': {
		input: GeminiEndpointInputSchemas.cancelInteraction,
		output: GeminiEndpointOutputSchemas.cancelInteraction,
	},
	'interactions.delete': {
		input: GeminiEndpointInputSchemas.deleteInteraction,
		output: GeminiEndpointOutputSchemas.deleteInteraction,
	},
	'images.generateImage': {
		input: GeminiEndpointInputSchemas.generateImage,
		output: GeminiEndpointOutputSchemas.generateImage,
	},
	'audio.generateSpeech': {
		input: GeminiEndpointInputSchemas.generateSpeech,
		output: GeminiEndpointOutputSchemas.generateSpeech,
	},
	'audio.listVoices': {
		input: GeminiEndpointInputSchemas.listVoices,
		output: GeminiEndpointOutputSchemas.listVoices,
	},
	'videos.generateVideos': {
		input: GeminiEndpointInputSchemas.generateVideos,
		output: GeminiEndpointOutputSchemas.generateVideos,
	},
	'videos.getVideosOperation': {
		input: GeminiEndpointInputSchemas.getVideosOperation,
		output: GeminiEndpointOutputSchemas.getVideosOperation,
	},
	'videos.waitForVideo': {
		input: GeminiEndpointInputSchemas.waitForVideo,
		output: GeminiEndpointOutputSchemas.waitForVideo,
	},
	'files.upload': {
		input: GeminiEndpointInputSchemas.uploadFile,
		output: GeminiEndpointOutputSchemas.uploadFile,
	},
	'files.list': {
		input: GeminiEndpointInputSchemas.listFiles,
		output: GeminiEndpointOutputSchemas.listFiles,
	},
	'files.get': {
		input: GeminiEndpointInputSchemas.getFile,
		output: GeminiEndpointOutputSchemas.getFile,
	},
	'files.delete': {
		input: GeminiEndpointInputSchemas.deleteFile,
		output: GeminiEndpointOutputSchemas.deleteFile,
	},
	'models.listModels': {
		input: GeminiEndpointInputSchemas.listModels,
		output: GeminiEndpointOutputSchemas.listModels,
	},
	'models.getModel': {
		input: GeminiEndpointInputSchemas.getModel,
		output: GeminiEndpointOutputSchemas.getModel,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof geminiEndpointsNested
>;

const geminiManagedPricingCache = createManagedPricingCredentialCache();

const defaultAuthType: AuthTypes = 'api_key' as const;

// A video renders after generateVideos returns. Its read answers a derived
// `state` (endpoints/types.ts VIDEO_OPERATION_STATES), so a job never succeeds
// without a video; jobs.test.ts keeps the two in step.
const VIDEO_JOB = {
	idPath: 'interactionId',
	status: {
		op: 'videos.getVideosOperation',
		idArg: 'interactionId',
		statusPath: 'state',
		done: ['SUCCEEDED'],
		failed: ['FAILED'],
	},
	cancel: { op: 'interactions.cancel', idArg: 'id' },
} as const;

const geminiEndpointMeta = {
	'content.countTokens': {
		riskLevel: 'read',
		description:
			'Count the tokens a request would use, for cost estimates and input limits. Free',
	},
	'content.embedContent': {
		riskLevel: 'read',
		description: 'Turn text into a vector, for semantic search and similarity',
	},
	'content.batchEmbedContents': {
		riskLevel: 'read',
		description: 'Turn several texts into vectors in one call, one vector each',
	},
	'content.generateContent': {
		riskLevel: 'read',
		description:
			'Generate text, JSON or a function call from a prompt, images, audio, video or PDFs, with Google Search, URL reading or code execution when asked',
	},
	'decisions.create': {
		riskLevel: 'read',
		description:
			'Judge text, an image, audio, video or a PDF against yes/no, multiple-choice or rating questions, many at once. Returns a probability for each answer instead of written text, to route, filter, check or rank',
	},
	'interactions.create': {
		riskLevel: 'write',
		description:
			"Run a model or an agent, such as Deep Research, with Google's Interactions API. Pass background true for long work and read it with interactions.get",
	},
	'interactions.get': {
		riskLevel: 'read',
		description:
			'Read a stored interaction: its status and, once completed, its answer',
	},
	'interactions.cancel': {
		riskLevel: 'write',
		description: 'Stop an interaction running in the background',
	},
	'interactions.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a stored interaction. It can no longer be read or continued',
		irreversible: true,
	},
	'images.generateImage': {
		riskLevel: 'write',
		description:
			'Generate or edit an image from a prompt and optional reference images, using a Nano Banana model. Takes a reference as a public link or base64; on Corsair, pass a Files id',
	},
	'audio.generateSpeech': {
		riskLevel: 'write',
		description: 'Read text or a dialogue aloud and return the audio file',
	},
	'audio.listVoices': {
		riskLevel: 'read',
		description:
			'Find voices for audio.generateSpeech by language, gender, pitch or a search word. Free',
	},
	'videos.generateVideos': {
		riskLevel: 'write',
		description:
			'Start a video of 3 to 15 seconds with sound, from a prompt and optional images, or edit or extend an earlier one, using Gemini Omni. Returns an interactionId at once. Takes an image as a public link or base64; on Corsair, pass a Files id',
		job: VIDEO_JOB,
	},
	'videos.getVideosOperation': {
		riskLevel: 'read',
		description:
			'Where a video generation stands: state RUNNING, SUCCEEDED or FAILED. videos.waitForVideo waits for it and returns the file',
	},
	'videos.waitForVideo': {
		riskLevel: 'write',
		description:
			'Wait for a video generation to end and return the video. On Corsair up to about 700 KB comes back inline and a larger video comes back as fileId, a Files id; without a host that keeps files the video comes back inline up to 100 MB, or contentOmitted.',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload a file to Gemini for prompts to use, up to 100 MB. Google deletes it after 48 hours. Takes a public link or base64; on Corsair, pass a Files id',
	},
	'files.list': {
		riskLevel: 'read',
		description: 'List the files uploaded to Gemini',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			"Read a file's details, such as whether it is ready to use (state ACTIVE)",
	},
	'files.delete': {
		riskLevel: 'destructive',
		description: 'Delete an uploaded file',
		irreversible: true,
	},
	'models.listModels': {
		riskLevel: 'read',
		description: 'List the models this key can use, with their limits',
	},
	'models.getModel': {
		riskLevel: 'read',
		description: "Read one model's details and limits",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof geminiEndpointsNested>;

export const geminiAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseGeminiPlugin<T extends GeminiPluginOptions> = CorsairPlugin<
	'gemini',
	typeof GeminiSchema,
	typeof geminiEndpointsNested,
	typeof geminiWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalGeminiPlugin = BaseGeminiPlugin<GeminiPluginOptions>;

export type ExternalGeminiPlugin<T extends GeminiPluginOptions> =
	BaseGeminiPlugin<T>;

export function gemini<const T extends GeminiPluginOptions>(
	// Type assertion required to provide a default empty options object while
	// satisfying the generic `T extends GeminiPluginOptions` constraint —
	// TypeScript cannot verify `{}` matches `T` for an arbitrary caller-supplied T.
	incomingOptions: GeminiPluginOptions & T = {} as GeminiPluginOptions & T,
): ExternalGeminiPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	if (options.authType === 'managed_pricing' && options.key) {
		throw new Error(
			"gemini: `key` can't be used with authType 'managed_pricing', which runs on Corsair's Gemini key. Drop `key`, or use authType 'api_key' to call Gemini with your own key.",
		);
	}
	return {
		id: 'gemini',
		authConfig: geminiAuthConfig,
		schema: GeminiSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: geminiEndpointsNested,
		webhooks: geminiWebhooksNested,
		endpointMeta: geminiEndpointMeta,
		endpointSchemas: geminiEndpointSchemas,
		pluginWebhookMatcher: undefined,
		errorHandlers: (() => {
			// DEFAULT matches everything (`() => true`), so it must always be last.
			const { DEFAULT: defaultHandler, ...specificDefaults } = errorHandlers;
			return {
				...specificDefaults,
				...(options.errorHandlers || {}),
				DEFAULT: options.errorHandlers?.DEFAULT || defaultHandler,
			};
		})(),
		keyBuilder: async (ctx: GeminiKeyBuilderContext, source) => {
			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'managed_pricing') {
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'gemini',
					cache: geminiManagedPricingCache,
					operation: ctx.meteredOperationId,
				});
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (!res) {
					throw new AuthMissingError('gemini', 'api_key');
				}
				return res;
			}

			throw new AuthMissingError('gemini', 'api_key');
		},
	} satisfies InternalGeminiPlugin;
}

export type {
	GeminiEndpointInputs,
	GeminiEndpointOutputs,
} from './endpoints/types';
