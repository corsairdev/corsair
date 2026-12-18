import type {
	BindEndpoints,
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
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { phones_find } from './endpoints';
import * as schemas from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CorsairPhoneSchema } from './schema';

export type CorsairPhonePluginOptions = {
	/**
	 * Corsair Phone is a Corsair product: every call runs on Corsair's own data accounts and is billed in Corsair
	 * credits, so `managed_pricing` is its only auth type and there is no key to pass.
	 */
	authType?: PickAuth<'managed_pricing'>;
	hooks?: InternalCorsairPhonePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof corsairPhoneEndpointsNested>;
};

export type CorsairPhoneContext = CorsairPluginContext<
	typeof CorsairPhoneSchema,
	CorsairPhonePluginOptions
>;

export type CorsairPhoneKeyBuilderContext =
	KeyBuilderContext<CorsairPhonePluginOptions>;

const corsairPhoneEndpointsNested = {
	phones: {
		find: phones_find,
	},
} as const;

export type CorsairPhoneBoundEndpoints = BindEndpoints<
	typeof corsairPhoneEndpointsNested
>;

export const corsairPhoneEndpointSchemas = {
	'phones.find': {
		input: schemas.phonesFindInput,
		output: schemas.phonesFindOutput,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof corsairPhoneEndpointsNested
>;

// A lookup spends credits only on a number found and changes nothing, so it is a metered `read` (R8).
const corsairPhoneEndpointMeta = {
	'phones.find': {
		riskLevel: 'read',
		description:
			"A person's mobile and direct phone numbers from their LinkedIn URL, with do-not-call flags where checked",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof corsairPhoneEndpointsNested
>;

export const corsairPhoneAuthConfig = {
	managed_pricing: {},
} as const satisfies PluginAuthConfig;

// Short-lived keys Hub mints for Corsair's account, one per metered operation, cached until they expire.
const corsairPhoneManagedPricingCache = createManagedPricingCredentialCache();

const defaultAuthType = 'managed_pricing' as const;

export type BaseCorsairPhonePlugin<T extends CorsairPhonePluginOptions> =
	CorsairPlugin<
		'corsairphone',
		typeof CorsairPhoneSchema,
		typeof corsairPhoneEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType,
		typeof corsairPhoneAuthConfig
	>;

export type InternalCorsairPhonePlugin =
	BaseCorsairPhonePlugin<CorsairPhonePluginOptions>;

export type ExternalCorsairPhonePlugin<T extends CorsairPhonePluginOptions> =
	BaseCorsairPhonePlugin<T>;

export function corsairphone<const T extends CorsairPhonePluginOptions>(
	// Safe: every CorsairPhonePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CorsairPhonePluginOptions &
		T = {} as CorsairPhonePluginOptions & T,
): ExternalCorsairPhonePlugin<T> {
	const options = { ...incomingOptions, authType: defaultAuthType };
	const { DEFAULT, ...specificHandlers } = {
		...errorHandlers,
		...options.errorHandlers,
	};
	return {
		id: 'corsairphone',
		authConfig: corsairPhoneAuthConfig,
		schema: CorsairPhoneSchema,
		options,
		hooks: options.hooks,
		endpoints: corsairPhoneEndpointsNested,
		webhooks: {},
		endpointMeta: corsairPhoneEndpointMeta,
		endpointSchemas: corsairPhoneEndpointSchemas,
		webhookSchemas: {},
		pluginWebhookMatcher: () => false,
		// DEFAULT matches everything, so it goes last, after any handler a caller adds.
		errorHandlers: { ...specificHandlers, DEFAULT },
		keyBuilder: async (ctx: CorsairPhoneKeyBuilderContext, source) => {
			// The plugin has no webhooks.
			if (source !== 'endpoint') return '';
			return resolveManagedPricingApiKey(ctx, {
				plugin: 'corsairphone',
				cache: corsairPhoneManagedPricingCache,
				operation: ctx.meteredOperationId,
			});
		},
	} satisfies InternalCorsairPhonePlugin;
}

export * from './endpoints/types';
