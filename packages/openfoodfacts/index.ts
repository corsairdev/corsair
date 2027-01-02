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
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	createManagedPricingCredentialCache,
	resolveManagedPricingApiKey,
} from 'corsair/hub';
import { isContact } from './client';
import {
	openfoodfactsEndpointMeta,
	openfoodfactsEndpointSchemas,
	openfoodfactsEndpoints,
} from './endpoints';
import { cloudRateLimit, errorHandlers } from './error-handlers';
import { OpenFoodFactsSchema } from './schema';

export { openfoodfactsEndpointMeta, openfoodfactsEndpointSchemas };
export type {
	OpenFoodFactsEndpointInputs,
	OpenFoodFactsEndpointOutputs,
} from './endpoints';
export {
	openfoodfactsEndpointInputSchemas,
	openfoodfactsEndpointOutputSchemas,
} from './endpoints/types';

const managedCache = createManagedPricingCredentialCache();

export const openfoodfactsAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type OpenFoodFactsPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's contact, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Your email address. Open Food Facts asks every caller for one, so it goes into the User-Agent of each call. */
	key?: string;
	hooks?: OpenFoodFactsPlugin<OpenFoodFactsPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof openfoodfactsEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type OpenFoodFactsContext = CorsairPluginContext<
	typeof OpenFoodFactsSchema,
	OpenFoodFactsPluginOptions,
	undefined,
	typeof openfoodfactsAuthConfig
>;
export type OpenFoodFactsBoundEndpoints = BindEndpoints<
	typeof openfoodfactsEndpoints
>;
export type OpenFoodFactsPlugin<T extends OpenFoodFactsPluginOptions> =
	CorsairPlugin<
		'openfoodfacts',
		typeof OpenFoodFactsSchema,
		typeof openfoodfactsEndpoints,
		{},
		T,
		'api_key',
		typeof openfoodfactsAuthConfig
	>;

export function openfoodfacts<const T extends OpenFoodFactsPluginOptions>(
	incoming: OpenFoodFactsPluginOptions & T = {} as OpenFoodFactsPluginOptions &
		T,
): OpenFoodFactsPlugin<T> {
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	const managed = options.authType === 'managed_pricing';
	// managed_pricing runs on Corsair's contact, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently.
	if (managed && options.key)
		throw new Error(
			"openfoodfacts: `key` can't be used with authType 'managed_pricing', which runs on Corsair's contact. Drop `key`, or use authType 'api_key' to send your own email address.",
		);
	const { DEFAULT, ...specific } = {
		...errorHandlers,
		...(managed ? { RATE_LIMIT_ERROR: cloudRateLimit } : {}),
	};
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'openfoodfacts',
		authConfig: openfoodfactsAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				OpenFoodFactsPluginOptions,
				typeof openfoodfactsAuthConfig
			>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed_pricing')
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'openfoodfacts',
					cache: managedCache,
					operation: ctx.meteredOperationId,
				});
			let saved: string | null | undefined;
			try {
				saved = await ctx.keys?.get_api_key?.();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			// The option is for the default account only. A named account never borrows it.
			const isDefault =
				ctx.tenantId === 'default' &&
				'hasExplicitAccount' in ctx &&
				ctx.hasExplicitAccount === false;
			const key = saved ?? (isDefault ? options.key : undefined);
			const contact = key?.trim();
			// It becomes a header, so only a plain address gets through.
			if (!contact || !isContact(contact))
				throw new AuthMissingError(
					'openfoodfacts',
					'api_key',
					'Open Food Facts asks every caller for an email address and none is saved, or it is not valid. Add your own email address to this connection. An address at example.com is not accepted.',
				);
			return contact;
		},
		schema: OpenFoodFactsSchema,
		options,
		hooks: options.hooks,
		endpoints: openfoodfactsEndpoints,
		webhooks: {},
		endpointSchemas: openfoodfactsEndpointSchemas,
		endpointMeta:
			openfoodfactsEndpointMeta satisfies RequiredPluginEndpointMeta<
				typeof openfoodfactsEndpoints
			>,
		errorHandlers: {
			...caller,
			...Object.fromEntries(
				Object.entries(specific).filter(([id]) => !Object.hasOwn(caller, id)),
			),
			DEFAULT: callerDefault ?? DEFAULT,
		},
	};
}
