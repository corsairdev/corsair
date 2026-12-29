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
import { storedKey } from './client';
import {
	everyinfraEndpointSchemas,
	everyinfraEndpointsNested,
	everyinfraEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import { PUBLIC_OPERATIONS } from './endpoints/operations';
import type {
	EveryinfraEndpointInputs,
	EveryinfraEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { EveryinfraSchema } from './schema';
import {
	authorizeEveryinfraWebhook,
	everyinfraTenantMatcher,
	everyinfraWebhookMatcher,
	everyinfraWebhookSchemas,
	everyinfraWebhooks,
	preserveEveryinfraDeliveryTime,
} from './webhooks';
export type EveryinfraPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** EveryInfra API credential for the default tenant. */
	key?: string;
	webhookAccountId?: string;
	webhookSecret?: string;
	webhookHooks?: InternalEveryinfraPlugin['webhookHooks'];

	hooks?: InternalEveryinfraPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof everyinfraEndpointsNested>;
};

export const everyinfraAuthConfig = {
	api_key: {
		account: ['webhook_account_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type EveryinfraContext = CorsairPluginContext<
	typeof EveryinfraSchema,
	EveryinfraPluginOptions,
	undefined,
	typeof everyinfraAuthConfig
>;

export type EveryinfraKeyBuilderContext = KeyBuilderContext<
	EveryinfraPluginOptions,
	typeof everyinfraAuthConfig
>;

export type EveryinfraBoundEndpoints = BindEndpoints<
	typeof everyinfraEndpointsNested
>;

export type EveryinfraEndpoints = {
	[Id in keyof EveryinfraEndpointOutputs]: CorsairEndpoint<
		EveryinfraContext,
		EveryinfraEndpointInputs[Id],
		EveryinfraEndpointOutputs[Id]
	>;
};

export { everyinfraEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const everyinfraEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof everyinfraEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseEveryinfraPlugin<T extends EveryinfraPluginOptions> =
	CorsairPlugin<
		'everyinfra',
		typeof EveryinfraSchema,
		typeof everyinfraEndpointsNested,
		typeof everyinfraWebhooks,
		T,
		typeof defaultAuthType,
		typeof everyinfraAuthConfig
	>;

export type InternalEveryinfraPlugin =
	BaseEveryinfraPlugin<EveryinfraPluginOptions>;

export type ExternalEveryinfraPlugin<T extends EveryinfraPluginOptions> =
	BaseEveryinfraPlugin<T>;

type WebhookHooks = NonNullable<InternalEveryinfraPlugin['webhookHooks']>;
type Hook = NonNullable<WebhookHooks['jobs']>['finished'];
function guardHook(hook: Hook): Hook {
	const before = hook?.before;
	if (!before) return hook;
	return {
		...hook,
		before: async (ctx, args) => {
			const receivedAt = Date.now();
			if (!(await authorizeEveryinfraWebhook(ctx, args)))
				return { ctx, args, continue: true };
			const result = await before(ctx, args);
			if (result.continue !== false)
				preserveEveryinfraDeliveryTime(result.args, receivedAt);
			return result;
		},
	};
}

export function everyinfra<const T extends EveryinfraPluginOptions>(
	// Safe: every EveryinfraPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: EveryinfraPluginOptions & T = {} as EveryinfraPluginOptions &
		T,
): ExternalEveryinfraPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'everyinfra',
		schema: EveryinfraSchema,
		options: options,
		hooks: options.hooks,
		endpoints: everyinfraEndpointsNested,
		webhooks: everyinfraWebhooks,
		webhookSchemas: everyinfraWebhookSchemas,
		webhookHooks: options.webhookHooks && {
			balance: { low: guardHook(options.webhookHooks.balance?.low) },
			jobs: { finished: guardHook(options.webhookHooks.jobs?.finished) },
			deliveries: {
				tested: guardHook(options.webhookHooks.deliveries?.tested),
			},
		},
		authConfig: everyinfraAuthConfig,
		endpointMeta: everyinfraEndpointMeta,
		endpointSchemas: everyinfraEndpointSchemas,
		pluginWebhookMatcher: everyinfraWebhookMatcher,
		pluginTenantWebhookMatcher: everyinfraTenantMatcher,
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
		keyBuilder: async (ctx: EveryinfraKeyBuilderContext, source) => {
			if (
				source !== 'endpoint' ||
				PUBLIC_OPERATIONS.has(ctx.meteredOperationId ?? '')
			)
				return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const key =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			return key?.trim() ?? '';
		},
	} satisfies InternalEveryinfraPlugin;
}

export {
	createEveryinfraOperation,
	EVERYINFRA_OPERATION_IDS,
	getEveryinfraInputSchema,
	getEveryinfraOutputSchema,
} from './endpoints';
export type {
	EveryinfraEndpointInputs,
	EveryinfraEndpointOutputs,
	EveryinfraJsonValue,
	EveryinfraOperationId,
} from './endpoints/types';
export {
	EveryinfraEndpointInputSchemas,
	EveryinfraEndpointOutputSchemas,
} from './endpoints/types';
