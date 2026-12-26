import type {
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
import { Memory } from './endpoints';
import type {
	MnemoverseEndpointInputs,
	MnemoverseEndpointOutputs,
} from './endpoints/types';
import {
	MnemoverseEndpointInputSchemas,
	MnemoverseEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { MnemoverseSchema } from './schema';

export type MnemoversePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** API key from console.mnemoverse.com, starting with `mk_live_`. */
	key?: string;
	hooks?: InternalMnemoversePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof mnemoverseEndpointsNested>;
};

/** One API key per connected account, sent in the `X-Api-Key` header. */
export const mnemoverseAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type MnemoverseContext = CorsairPluginContext<
	typeof MnemoverseSchema,
	MnemoversePluginOptions,
	undefined,
	typeof mnemoverseAuthConfig
>;

export type MnemoverseKeyBuilderContext = KeyBuilderContext<
	MnemoversePluginOptions,
	typeof mnemoverseAuthConfig
>;

export type MnemoverseBoundEndpoints = BindEndpoints<
	typeof mnemoverseEndpointsNested
>;

type MnemoverseEndpoint<K extends keyof MnemoverseEndpointOutputs> =
	CorsairEndpoint<
		MnemoverseContext,
		MnemoverseEndpointInputs[K],
		MnemoverseEndpointOutputs[K]
	>;

export type MnemoverseEndpoints = {
	memoryWrite: MnemoverseEndpoint<'memoryWrite'>;
	memoryWriteBatch: MnemoverseEndpoint<'memoryWriteBatch'>;
	memoryRead: MnemoverseEndpoint<'memoryRead'>;
	memoryRecent: MnemoverseEndpoint<'memoryRecent'>;
	memoryFeedback: MnemoverseEndpoint<'memoryFeedback'>;
	memoryStats: MnemoverseEndpoint<'memoryStats'>;
};

const mnemoverseEndpointsNested = {
	memory: {
		write: Memory.write,
		writeBatch: Memory.writeBatch,
		read: Memory.read,
		recent: Memory.recent,
		feedback: Memory.feedback,
		stats: Memory.stats,
	},
} as const;

export const mnemoverseEndpointSchemas = {
	'memory.write': {
		input: MnemoverseEndpointInputSchemas.memoryWrite,
		output: MnemoverseEndpointOutputSchemas.memoryWrite,
	},
	'memory.writeBatch': {
		input: MnemoverseEndpointInputSchemas.memoryWriteBatch,
		output: MnemoverseEndpointOutputSchemas.memoryWriteBatch,
	},
	'memory.read': {
		input: MnemoverseEndpointInputSchemas.memoryRead,
		output: MnemoverseEndpointOutputSchemas.memoryRead,
	},
	'memory.recent': {
		input: MnemoverseEndpointInputSchemas.memoryRecent,
		output: MnemoverseEndpointOutputSchemas.memoryRecent,
	},
	'memory.feedback': {
		input: MnemoverseEndpointInputSchemas.memoryFeedback,
		output: MnemoverseEndpointOutputSchemas.memoryFeedback,
	},
	'memory.stats': {
		input: MnemoverseEndpointInputSchemas.memoryStats,
		output: MnemoverseEndpointOutputSchemas.memoryStats,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof mnemoverseEndpointsNested
>;

// Reads count against the plan's daily quota, which keeps them `read`
// (a metered read). Writes and ratings change what later reads return.
const mnemoverseEndpointMeta = {
	'memory.write': {
		riskLevel: 'write',
		description:
			'Store one memory. With `supersedes`, it records a correction of earlier memories, which stay readable.',
	},
	'memory.writeBatch': {
		riskLevel: 'write',
		description:
			'Store up to 500 memories in one call; pass `idempotency_key` to make a retry safe.',
	},
	'memory.read': {
		riskLevel: 'read',
		description:
			'Search memories by meaning, expanded through learned concept associations.',
	},
	'memory.recent': {
		riskLevel: 'read',
		description: 'List memories newest first, with no search, paged by cursor.',
	},
	'memory.feedback': {
		riskLevel: 'write',
		description:
			'Rate recalled memories as helpful or misleading, which re-ranks later reads.',
	},
	'memory.stats': {
		riskLevel: 'read',
		description:
			'Count stored memories and list domains. Does not use the daily quota.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof mnemoverseEndpointsNested
>;

const defaultAuthType = 'api_key' as const;

export type BaseMnemoversePlugin<T extends MnemoversePluginOptions> =
	CorsairPlugin<
		'mnemoverse',
		typeof MnemoverseSchema,
		typeof mnemoverseEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof mnemoverseAuthConfig
	>;

export type InternalMnemoversePlugin =
	BaseMnemoversePlugin<MnemoversePluginOptions>;

export type ExternalMnemoversePlugin<T extends MnemoversePluginOptions> =
	BaseMnemoversePlugin<T>;

export function mnemoverse<const T extends MnemoversePluginOptions>(
	// Safe: every MnemoversePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: MnemoversePluginOptions & T = {} as MnemoversePluginOptions &
		T,
): ExternalMnemoversePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'mnemoverse',
		schema: MnemoverseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: mnemoverseEndpointsNested,
		webhooks: {},
		authConfig: mnemoverseAuthConfig,
		endpointMeta: mnemoverseEndpointMeta,
		endpointSchemas: mnemoverseEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first named handler whose matcher accepts the error and
			// falls back to DEFAULT, so a caller's handlers go first and a caller's
			// DEFAULT replaces the built-in one.
			const { DEFAULT: builtInDefault, ...builtIn } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(builtIn).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: MnemoverseKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// A key passed in code serves the default tenant only, so one
			// tenant's key is never sent for another.
			if (ctx.tenantId === 'default' && options.key) return options.key;

			// No key stored: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await ctx.keys.get_api_key();
			if (!storedKey) throw new AuthMissingError('mnemoverse', 'api_key');
			return storedKey;
		},
	} satisfies InternalMnemoversePlugin;
}

export type {
	MemoryFeedbackInput,
	MemoryFeedbackResponse,
	MemoryReadInput,
	MemoryReadResponse,
	MemoryRecentInput,
	MemoryRecentResponse,
	MemoryStatsInput,
	MemoryStatsResponse,
	MemoryWriteBatchInput,
	MemoryWriteBatchResponse,
	MemoryWriteInput,
	MemoryWriteResponse,
	MnemoverseEndpointInputs,
	MnemoverseEndpointOutputs,
} from './endpoints/types';
export {
	MnemoverseEndpointInputSchemas,
	MnemoverseEndpointOutputSchemas,
} from './endpoints/types';
