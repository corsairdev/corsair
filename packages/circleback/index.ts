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
	circlebackEndpointSchemas,
	circlebackEndpointsNested,
	circlebackEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CirclebackEndpointInputs,
	CirclebackEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CirclebackSchema } from './schema';
import {
	circlebackSignatureError,
	circlebackWebhookSchemas,
	circlebackWebhooks,
	matchesCircleback,
} from './webhooks';

export type CirclebackPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Circleback API key from Settings → API keys. */
	key?: string;
	/** The signing secret for the default tenant's Circleback automation. */
	webhookSecret?: string;
	/**
	 * Override the Circleback API base URL for the default tenant, for example to use a proxy.
	 */
	baseUrl?: string;
	hooks?: InternalCirclebackPlugin['hooks'];
	webhookHooks?: InternalCirclebackPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof circlebackEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const circlebackAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CirclebackContext = CorsairPluginContext<
	typeof CirclebackSchema,
	CirclebackPluginOptions,
	undefined,
	typeof circlebackAuthConfig
>;

export type CirclebackKeyBuilderContext = KeyBuilderContext<
	CirclebackPluginOptions,
	typeof circlebackAuthConfig
>;

export type CirclebackBoundEndpoints = BindEndpoints<
	typeof circlebackEndpointsNested
>;

export type CirclebackEndpoints = {
	[Id in keyof CirclebackEndpointOutputs]: CorsairEndpoint<
		CirclebackContext,
		CirclebackEndpointInputs[Id],
		CirclebackEndpointOutputs[Id]
	>;
};

export { circlebackEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const circlebackEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof circlebackEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCirclebackPlugin<T extends CirclebackPluginOptions> =
	CorsairPlugin<
		'circleback',
		typeof CirclebackSchema,
		typeof circlebackEndpointsNested,
		typeof circlebackWebhooks,
		T,
		typeof defaultAuthType,
		typeof circlebackAuthConfig
	>;

export type InternalCirclebackPlugin =
	BaseCirclebackPlugin<CirclebackPluginOptions>;

export type ExternalCirclebackPlugin<T extends CirclebackPluginOptions> =
	BaseCirclebackPlugin<T>;

export function circleback<const T extends CirclebackPluginOptions>(
	// Safe: every CirclebackPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CirclebackPluginOptions & T = {} as CirclebackPluginOptions &
		T,
): ExternalCirclebackPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const hooks = options.webhookHooks?.events?.meeting;
	const before = hooks?.before;
	return {
		id: 'circleback',
		schema: CirclebackSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: hooks && {
			events: {
				meeting: {
					...hooks,
					before:
						before &&
						((ctx, args) => {
							// Let the handler return 401 without exposing the event to user hooks.
							if (circlebackSignatureError(ctx.key, args)) {
								return { ctx, args, continue: true };
							}
							return before(ctx, args);
						}),
				},
			},
		},
		endpoints: circlebackEndpointsNested,
		webhooks: circlebackWebhooks,
		webhookSchemas: circlebackWebhookSchemas,
		authConfig: circlebackAuthConfig,
		endpointMeta: circlebackEndpointMeta,
		endpointSchemas: circlebackEndpointSchemas,
		pluginWebhookMatcher: matchesCircleback,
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
		keyBuilder: async (ctx: CirclebackKeyBuilderContext, source) => {
			const defaultTenant = (ctx.tenantId ?? 'default') === 'default';
			if (source === 'webhook') {
				const stored = await tryGetStoredKey(() =>
					ctx.keys?.get_webhook_signature(),
				);
				return (
					stored?.trim() ||
					(defaultTenant ? options.webhookSecret?.trim() : undefined) ||
					''
				);
			}
			const stored = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				stored?.trim() || (defaultTenant ? options.key?.trim() : undefined);
			if (!key) throw new AuthMissingError('circleback', 'api_key');
			return key;
		},
	} satisfies InternalCirclebackPlugin;
}

export {
	CIRCLEBACK_OPERATION_IDS,
	createCirclebackOperation,
	getCirclebackInputSchema,
	getCirclebackOutputSchema,
} from './endpoints';
export type {
	CirclebackEndpointInputs,
	CirclebackEndpointOutputs,
	CirclebackJsonValue,
	CirclebackOperationId,
} from './endpoints/types';
export {
	CirclebackEndpointInputSchemas,
	CirclebackEndpointOutputSchemas,
} from './endpoints/types';
