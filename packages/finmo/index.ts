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
	finmoEndpointSchemas,
	finmoEndpointsNested,
	finmoEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	FinmoEndpointInputs,
	FinmoEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { FinmoSchema } from './schema';
import {
	finmoTenantMatcher,
	finmoWebhookMatcher,
	finmoWebhookSchemas,
	finmoWebhooks,
} from './webhooks';
import { guardFinmoHooks } from './webhooks/guard-hooks';

export type FinmoPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Finmo access key. Supply the paired secret key as well. */
	key?: string;
	/** Finmo secret paired with the access key. */
	secret?: string;
	/** Finmo organization ID for webhook delivery to the default tenant. */
	webhookOrgId?: string;
	/** Value of the default tenant's x-security-token header. */
	webhookToken?: string;
	webhookHooks?: InternalFinmoPlugin['webhookHooks'];
	hooks?: InternalFinmoPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof finmoEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const finmoAuthConfig = {
	api_key: { account: ['api_secret', 'webhook_org_id', 'webhook_token'] },
} as const satisfies PluginAuthConfig;

export type FinmoContext = CorsairPluginContext<
	typeof FinmoSchema,
	FinmoPluginOptions,
	undefined,
	typeof finmoAuthConfig
>;

export type FinmoKeyBuilderContext = KeyBuilderContext<
	FinmoPluginOptions,
	typeof finmoAuthConfig
>;

export type FinmoBoundEndpoints = BindEndpoints<typeof finmoEndpointsNested>;

export type FinmoEndpoints = {
	[Id in keyof FinmoEndpointOutputs]: CorsairEndpoint<
		FinmoContext,
		FinmoEndpointInputs[Id],
		FinmoEndpointOutputs[Id]
	>;
};

export { finmoEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const finmoEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof finmoEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseFinmoPlugin<T extends FinmoPluginOptions> = CorsairPlugin<
	'finmo',
	typeof FinmoSchema,
	typeof finmoEndpointsNested,
	typeof finmoWebhooks,
	T,
	typeof defaultAuthType,
	typeof finmoAuthConfig
>;

export type InternalFinmoPlugin = BaseFinmoPlugin<FinmoPluginOptions>;

export type ExternalFinmoPlugin<T extends FinmoPluginOptions> =
	BaseFinmoPlugin<T>;

export function finmo<const T extends FinmoPluginOptions>(
	// Safe: every FinmoPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: FinmoPluginOptions & T = {} as FinmoPluginOptions & T,
): ExternalFinmoPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'finmo',
		schema: FinmoSchema,
		options: options,
		hooks: options.hooks,
		endpoints: finmoEndpointsNested,
		webhooks: finmoWebhooks,
		webhookSchemas: finmoWebhookSchemas,
		webhookHooks: guardFinmoHooks(options.webhookHooks),
		authConfig: finmoAuthConfig,
		endpointMeta: finmoEndpointMeta,
		endpointSchemas: finmoEndpointSchemas,
		pluginWebhookMatcher: finmoWebhookMatcher,
		pluginTenantWebhookMatcher: finmoTenantMatcher,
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
		keyBuilder: async (ctx: FinmoKeyBuilderContext, source) => {
			const isDefault = ctx.tenantId === 'default';
			if (source === 'webhook') {
				return (
					(await tryGetStoredKey(() => ctx.keys?.get_webhook_token?.())) ??
					(isDefault ? options.webhookToken : undefined) ??
					''
				);
			}
			const access =
				(await tryGetStoredKey(() => ctx.keys?.get_api_key?.())) ??
				(isDefault ? options.key : undefined);
			const secret =
				(await tryGetStoredKey(() => ctx.keys?.get_api_secret?.())) ??
				(isDefault ? options.secret : undefined);
			if (!access || !secret || access.includes(':'))
				throw new AuthMissingError('finmo', 'api_key');
			return Buffer.from(`${access}:${secret}`).toString('base64');
		},
	} satisfies InternalFinmoPlugin;
}

export {
	createFinmoOperation,
	FINMO_OPERATION_IDS,
	getFinmoInputSchema,
	getFinmoOutputSchema,
} from './endpoints';
export type {
	FinmoEndpointInputs,
	FinmoEndpointOutputs,
	FinmoJsonValue,
	FinmoOperationId,
} from './endpoints/types';
export {
	FinmoEndpointInputSchemas,
	FinmoEndpointOutputSchemas,
} from './endpoints/types';
