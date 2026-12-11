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
	zeplinEndpointMeta as generatedEndpointMeta,
	zeplinEndpointSchemas,
	zeplinEndpointsNested,
} from './endpoints/catalog';
import type {
	ZeplinEndpointInputs,
	ZeplinEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ZeplinSchema } from './schema';
import {
	matchZeplinTenant,
	matchZeplinWebhook,
	webhookCredential,
	zeplinWebhookSchemas,
	zeplinWebhooks,
} from './webhooks';

type ZeplinEventHooks = NonNullable<
	NonNullable<InternalZeplinPlugin['webhookHooks']>['events']
>;

export type ZeplinPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Zeplin personal access token. */
	key?: string;
	/** Signing secret for the default Zeplin connection. */
	webhookSecret?: string;
	/** Runs after the provider callback is authenticated. */
	webhookHooks?: {
		events?: {
			[Name in keyof ZeplinEventHooks]?: Pick<
				NonNullable<ZeplinEventHooks[Name]>,
				'after'
			>;
		};
	};
	hooks?: InternalZeplinPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof zeplinEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const zeplinAuthConfig = {
	api_key: { account: ['webhook_id', 'webhook_signatures'] as const },
} as const satisfies PluginAuthConfig;

export type ZeplinContext = CorsairPluginContext<
	typeof ZeplinSchema,
	ZeplinPluginOptions,
	undefined,
	typeof zeplinAuthConfig
>;

export type ZeplinKeyBuilderContext = KeyBuilderContext<
	ZeplinPluginOptions,
	typeof zeplinAuthConfig
>;

export type ZeplinBoundEndpoints = BindEndpoints<typeof zeplinEndpointsNested>;

export type ZeplinEndpoints = {
	[Id in keyof ZeplinEndpointOutputs]: CorsairEndpoint<
		ZeplinContext,
		ZeplinEndpointInputs[Id],
		ZeplinEndpointOutputs[Id]
	>;
};

export { zeplinEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const zeplinEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof zeplinEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseZeplinPlugin<T extends ZeplinPluginOptions> = CorsairPlugin<
	'zeplin',
	typeof ZeplinSchema,
	typeof zeplinEndpointsNested,
	typeof zeplinWebhooks,
	T,
	typeof defaultAuthType,
	typeof zeplinAuthConfig
>;

export type InternalZeplinPlugin = BaseZeplinPlugin<ZeplinPluginOptions>;

export type ExternalZeplinPlugin<T extends ZeplinPluginOptions> =
	BaseZeplinPlugin<T>;

export function zeplin<const T extends ZeplinPluginOptions>(
	// Safe: every ZeplinPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ZeplinPluginOptions & T = {} as ZeplinPluginOptions & T,
): ExternalZeplinPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'zeplin',
		schema: ZeplinSchema,
		options: options,
		hooks: options.hooks,
		endpoints: zeplinEndpointsNested,
		webhooks: zeplinWebhooks,
		webhookSchemas: zeplinWebhookSchemas,
		webhookHooks: {
			events: Object.fromEntries(
				Object.entries(options.webhookHooks?.events ?? {}).map(
					([name, hooks]) => [name, { after: hooks?.after }],
				),
			),
		},
		authConfig: zeplinAuthConfig,
		endpointMeta: zeplinEndpointMeta,
		endpointSchemas: zeplinEndpointSchemas,
		pluginWebhookMatcher: matchZeplinWebhook,
		pluginTenantWebhookMatcher: matchZeplinTenant,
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
		keyBuilder: async (ctx: ZeplinKeyBuilderContext, source) => {
			if (source === 'webhook') return webhookCredential(ctx);
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('zeplin', 'api_key');
			return key;
		},
	} satisfies InternalZeplinPlugin;
}

export {
	createZeplinOperation,
	getZeplinInputSchema,
	getZeplinOutputSchema,
	ZEPLIN_OPERATION_IDS,
} from './endpoints';
export type {
	ZeplinEndpointInputs,
	ZeplinEndpointOutputs,
	ZeplinJsonValue,
	ZeplinOperationId,
} from './endpoints/types';
export {
	ZeplinEndpointInputSchemas,
	ZeplinEndpointOutputSchemas,
} from './endpoints/types';
