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
import { Account, Files, Models, Videos } from './endpoints';
import type {
	LooplingEndpointInputs,
	LooplingEndpointOutputs,
} from './endpoints/types';
import {
	LooplingEndpointInputSchemas,
	LooplingEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { LooplingSchema } from './schema';

export type LooplingPluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	hooks?: InternalLooplingPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof looplingEndpointsNested>;
};

export type LooplingContext = CorsairPluginContext<
	typeof LooplingSchema,
	LooplingPluginOptions
>;

export type LooplingKeyBuilderContext =
	KeyBuilderContext<LooplingPluginOptions>;

export type LooplingBoundEndpoints = BindEndpoints<
	typeof looplingEndpointsNested
>;

export type LooplingEndpoints = {
	[K in keyof LooplingEndpointOutputs]: CorsairEndpoint<
		LooplingContext,
		LooplingEndpointInputs[K],
		LooplingEndpointOutputs[K]
	>;
};

const looplingEndpointsNested = {
	account: {
		get: Account.get,
	},
	files: {
		upload: Files.upload,
	},
	models: {
		list: Models.list,
	},
	videos: {
		create: Videos.create,
		get: Videos.get,
		cancel: Videos.cancel,
	},
} as const;

// No webhooks: a video is followed by polling videos.get.
const looplingWebhooksNested = {} as const;

export const looplingEndpointSchemas = {
	'account.get': {
		input: LooplingEndpointInputSchemas.accountGet,
		output: LooplingEndpointOutputSchemas.accountGet,
	},
	'files.upload': {
		input: LooplingEndpointInputSchemas.filesUpload,
		output: LooplingEndpointOutputSchemas.filesUpload,
	},
	'models.list': {
		input: LooplingEndpointInputSchemas.modelsList,
		output: LooplingEndpointOutputSchemas.modelsList,
	},
	'videos.create': {
		input: LooplingEndpointInputSchemas.videosCreate,
		output: LooplingEndpointOutputSchemas.videosCreate,
	},
	'videos.get': {
		input: LooplingEndpointInputSchemas.videosGet,
		output: LooplingEndpointOutputSchemas.videosGet,
	},
	'videos.cancel': {
		input: LooplingEndpointInputSchemas.videosCancel,
		output: LooplingEndpointOutputSchemas.videosCancel,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof looplingEndpointsNested
>;

const defaultAuthType: AuthTypes = 'api_key' as const;

const looplingEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description: 'Get the balance of the account the API key belongs to',
	},
	'files.upload': {
		riskLevel: 'write',
		description:
			'Upload an image to use as a first or last frame; returns its file id',
	},
	'models.list': {
		riskLevel: 'read',
		description:
			'List the video models on sale with their resolutions, lengths, frame support and price per second',
	},
	'videos.create': {
		riskLevel: 'destructive',
		description:
			'Start a video from text or from an image as its first frame, for at most max_price_usd; returns its id. Charged when the video succeeds',
		job: {
			idPath: 'id',
			status: {
				op: 'videos.get',
				idArg: 'id',
				statusPath: 'status',
				done: ['succeeded'],
				failed: ['failed', 'cancelled'],
			},
			cancel: { op: 'videos.cancel', idArg: 'id' },
		},
	},
	'videos.get': {
		riskLevel: 'read',
		description:
			'Get a video: its status, progress and, once it has succeeded, a download link and what it cost',
	},
	'videos.cancel': {
		riskLevel: 'write',
		description:
			'Cancel a video that has not started rendering; refused once it has',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof looplingEndpointsNested>;

export const looplingAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type BaseLooplingPlugin<T extends LooplingPluginOptions> = CorsairPlugin<
	'loopling',
	typeof LooplingSchema,
	typeof looplingEndpointsNested,
	typeof looplingWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalLooplingPlugin = BaseLooplingPlugin<LooplingPluginOptions>;

export type ExternalLooplingPlugin<T extends LooplingPluginOptions> =
	BaseLooplingPlugin<T>;

export function loopling<const T extends LooplingPluginOptions>(
	incomingOptions: LooplingPluginOptions & T = {} as LooplingPluginOptions & T,
): ExternalLooplingPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'loopling',
		authConfig: looplingAuthConfig,
		schema: LooplingSchema,
		options: options,
		hooks: options.hooks,
		endpoints: looplingEndpointsNested,
		webhooks: looplingWebhooksNested,
		endpointMeta: looplingEndpointMeta,
		endpointSchemas: looplingEndpointSchemas,
		webhookSchemas: {},
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: LooplingKeyBuilderContext) => {
			const key = options.key || (await ctx.keys.get_api_key());
			if (!key) throw new AuthMissingError('loopling', 'api_key');
			return key;
		},
	} satisfies InternalLooplingPlugin;
}

export type {
	LooplingEndpointInputs,
	LooplingEndpointOutputs,
} from './endpoints/types';
export {
	LooplingEndpointInputSchemas,
	LooplingEndpointOutputSchemas,
} from './endpoints/types';
