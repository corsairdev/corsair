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
	humaansEndpointMeta as generatedEndpointMeta,
	humaansEndpointSchemas,
	humaansEndpointsNested,
} from './endpoints/catalog';
import type {
	HumaansEndpointInputs,
	HumaansEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { HumaansSchema } from './schema';
import {
	authorizeHumaansWebhook,
	humaansTenantMatcher,
	humaansWebhookMatcher,
	humaansWebhookSchemas,
	humaansWebhooks,
} from './webhooks';

export type HumaansPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Humaans API access token from Settings. */
	key?: string;
	/** Humaans signing secret for the default tenant. */
	webhookSecret?: string;
	/** Client ID in the default tenant's webhook callback URL. */
	webhookClientId?: string;
	webhookHooks?: InternalHumaansPlugin['webhookHooks'];
	hooks?: InternalHumaansPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof humaansEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const humaansAuthConfig = {
	api_key: { account: ['webhook_secret', 'webhook_client_id'] },
} as const satisfies PluginAuthConfig;

export type HumaansContext = CorsairPluginContext<
	typeof HumaansSchema,
	HumaansPluginOptions,
	undefined,
	typeof humaansAuthConfig
>;

export type HumaansKeyBuilderContext = KeyBuilderContext<
	HumaansPluginOptions,
	typeof humaansAuthConfig
>;

export type HumaansBoundEndpoints = BindEndpoints<
	typeof humaansEndpointsNested
>;

export type HumaansEndpoints = {
	[Id in keyof HumaansEndpointOutputs]: CorsairEndpoint<
		HumaansContext,
		HumaansEndpointInputs[Id],
		HumaansEndpointOutputs[Id]
	>;
};

export { humaansEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const humaansEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof humaansEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseHumaansPlugin<T extends HumaansPluginOptions> = CorsairPlugin<
	'humaans',
	typeof HumaansSchema,
	typeof humaansEndpointsNested,
	typeof humaansWebhooks,
	T,
	typeof defaultAuthType,
	typeof humaansAuthConfig
>;

export type InternalHumaansPlugin = BaseHumaansPlugin<HumaansPluginOptions>;

export type ExternalHumaansPlugin<T extends HumaansPluginOptions> =
	BaseHumaansPlugin<T>;

function authenticatedHooks(hooks: InternalHumaansPlugin['webhookHooks']) {
	if (!hooks) return hooks;
	type Hook = NonNullable<NonNullable<typeof hooks.person>['created']>;
	return Object.fromEntries(
		Object.entries(hooks).map(([group, actions]) => [
			group,
			Object.fromEntries(
				Object.entries(actions ?? {}).map(([name, value]) => {
					const hook = value as Hook;
					const before = hook.before;
					return [
						name,
						before
							? {
									...hook,
									before: async (
										...args: Parameters<NonNullable<Hook['before']>>
									) => {
										const [context, request] = args;
										if (await authorizeHumaansWebhook(context, request))
											return before(...args);
										return { ctx: context, args: request, continue: true };
									},
								}
							: hook,
					];
				}),
			),
		]),
	) as InternalHumaansPlugin['webhookHooks'];
}

export function humaans<const T extends HumaansPluginOptions>(
	// Safe: every HumaansPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: HumaansPluginOptions & T = {} as HumaansPluginOptions & T,
): ExternalHumaansPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'humaans',
		schema: HumaansSchema,
		options: options,
		hooks: options.hooks,
		endpoints: humaansEndpointsNested,
		webhooks: humaansWebhooks,
		webhookSchemas: humaansWebhookSchemas,
		webhookHooks: authenticatedHooks(options.webhookHooks),
		authConfig: humaansAuthConfig,
		endpointMeta: humaansEndpointMeta,
		endpointSchemas: humaansEndpointSchemas,
		pluginWebhookMatcher: humaansWebhookMatcher,
		pluginTenantWebhookMatcher: humaansTenantMatcher,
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
		keyBuilder: async (ctx: HumaansKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const key =
				storedKey ?? (ctx.tenantId === 'default' ? options.key : undefined);
			if (!key) throw new AuthMissingError('humaans', 'api_key');
			return key;
		},
	} satisfies InternalHumaansPlugin;
}

export {
	createHumaansOperation,
	getHumaansInputSchema,
	getHumaansOutputSchema,
	HUMAANS_OPERATION_IDS,
} from './endpoints';
export type {
	HumaansEndpointInputs,
	HumaansEndpointOutputs,
	HumaansJsonValue,
	HumaansOperationId,
} from './endpoints/types';
export {
	HumaansEndpointInputSchemas,
	HumaansEndpointOutputSchemas,
} from './endpoints/types';
