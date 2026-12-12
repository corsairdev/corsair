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
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { tryGetStoredKey } from './client';
import {
	surfeEndpointMeta as generatedEndpointMeta,
	surfeEndpointSchemas,
	surfeEndpointsNested,
} from './endpoints/catalog';
import type {
	SurfeEndpointInputs,
	SurfeEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { SurfeSchema } from './schema';
import {
	matchSurfeWebhook,
	surfeWebhookSchemas,
	surfeWebhooks,
} from './webhooks';

type SurfeEventHooks = NonNullable<
	NonNullable<InternalSurfePlugin['webhookHooks']>['events']
>;

export type SurfePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Generate an API key in Surfe’s API settings. */
	key?: string;
	/** Signing secret from Surfe's API settings. */
	webhookSecret?: string;
	webhookHooks?: {
		events?: {
			[Event in keyof SurfeEventHooks]?: Pick<
				NonNullable<SurfeEventHooks[Event]>,
				'after'
			>;
		};
	};
	hooks?: InternalSurfePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof surfeEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const surfeAuthConfig = {
	api_key: { account: ['webhook_signing_secret'] as const },
} as const satisfies PluginAuthConfig;

export type SurfeContext = CorsairPluginContext<
	typeof SurfeSchema,
	SurfePluginOptions,
	undefined,
	typeof surfeAuthConfig
>;

export type SurfeKeyBuilderContext = KeyBuilderContext<
	SurfePluginOptions,
	typeof surfeAuthConfig
>;

export type SurfeBoundEndpoints = BindEndpoints<typeof surfeEndpointsNested>;

export type SurfeEndpoints = {
	[Id in keyof SurfeEndpointOutputs]: CorsairEndpoint<
		SurfeContext,
		SurfeEndpointInputs[Id],
		SurfeEndpointOutputs[Id]
	>;
};

export { surfeEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const surfeEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof surfeEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseSurfePlugin<T extends SurfePluginOptions> = CorsairPlugin<
	'surfe',
	typeof SurfeSchema,
	typeof surfeEndpointsNested,
	typeof surfeWebhooks,
	T,
	typeof defaultAuthType,
	typeof surfeAuthConfig
>;

export type InternalSurfePlugin = BaseSurfePlugin<SurfePluginOptions>;

export type ExternalSurfePlugin<T extends SurfePluginOptions> =
	BaseSurfePlugin<T>;

export function surfe<const T extends SurfePluginOptions>(
	// Safe: every SurfePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: SurfePluginOptions & T = {} as SurfePluginOptions & T,
): ExternalSurfePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'surfe',
		schema: SurfeSchema,
		options: options,
		hooks: options.hooks,
		endpoints: surfeEndpointsNested,
		webhooks: surfeWebhooks,
		// The handler verifies the provider signature before running delivery hooks.
		webhookHooks: options.webhookHooks
			? {
					events: Object.fromEntries(
						Object.entries(options.webhookHooks.events ?? {}).map(
							([event, hooks]) => [event, { after: hooks?.after }],
						),
					),
				}
			: undefined,
		webhookSchemas: surfeWebhookSchemas,
		authConfig: surfeAuthConfig,
		endpointMeta: surfeEndpointMeta,
		endpointSchemas: surfeEndpointSchemas,
		pluginWebhookMatcher: matchSurfeWebhook,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...callerHandlers,
				...Object.fromEntries(
					Object.entries(specificDefaults).filter(
						([name]) => !Object.hasOwn(callerHandlers, name),
					),
				),
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: SurfeKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signing_secret?.(),
				);
				return stored || (defaultTenant ? options.webhookSecret : '') || '';
			}
			const fallback = defaultTenant ? options.key : undefined;
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key?.());
			const key = stored || fallback;
			if (!key?.trim()) throw new AuthMissingError('surfe', 'api_key');
			return key;
		},
	} satisfies InternalSurfePlugin;
}

export {
	createSurfeOperation,
	getSurfeInputSchema,
	getSurfeOutputSchema,
	SURFE_OPERATION_IDS,
} from './endpoints';
export type {
	SurfeEndpointInputs,
	SurfeEndpointOutputs,
	SurfeJsonValue,
	SurfeOperationId,
} from './endpoints/types';
export {
	SurfeEndpointInputSchemas,
	SurfeEndpointOutputSchemas,
} from './endpoints/types';
