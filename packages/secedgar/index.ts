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
	secedgarEndpointMeta,
	secedgarEndpointSchemas,
	secedgarEndpoints,
} from './endpoints';
import { errorHandlers } from './error-handlers';
import { SecEdgarSchema } from './schema';

export { secedgarEndpointMeta, secedgarEndpointSchemas };
export type {
	SecEdgarEndpointInputs,
	SecEdgarEndpointOutputs,
} from './endpoints';
export {
	secedgarEndpointInputSchemas,
	secedgarEndpointOutputSchemas,
} from './endpoints/types';

const managedCache = createManagedPricingCredentialCache();

export const secedgarAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;
export type SecEdgarPluginOptions = {
	/** `managed_pricing` runs calls on Corsair's SEC EDGAR contact, in Corsair Cloud. */
	authType?: PickAuth<'api_key' | 'managed_pricing'>;
	/** Your company or name and your email address, such as Example Research admin@example.com. The SEC wants both in the User-Agent of each call. */
	key?: string;
	hooks?: SecEdgarPlugin<SecEdgarPluginOptions>['hooks'];
	permissions?: PluginPermissionsConfig<typeof secedgarEndpoints>;
	errorHandlers?: CorsairErrorHandler;
};
export type SecEdgarContext = CorsairPluginContext<
	typeof SecEdgarSchema,
	SecEdgarPluginOptions,
	undefined,
	typeof secedgarAuthConfig
>;
export type SecEdgarBoundEndpoints = BindEndpoints<typeof secedgarEndpoints>;
export type SecEdgarPlugin<T extends SecEdgarPluginOptions> = CorsairPlugin<
	'secedgar',
	typeof SecEdgarSchema,
	typeof secedgarEndpoints,
	{},
	T,
	'api_key',
	typeof secedgarAuthConfig
>;

export function secedgar<const T extends SecEdgarPluginOptions>(
	incoming: SecEdgarPluginOptions & T = {} as SecEdgarPluginOptions & T,
): SecEdgarPlugin<T> {
	const options = { ...incoming, authType: incoming.authType ?? 'api_key' };
	// managed_pricing runs on Corsair's SEC EDGAR contact, which core gets from Hub without
	// asking the keyBuilder, so an explicit key would be dropped silently.
	if (options.authType === 'managed_pricing' && options.key)
		throw new Error(
			"secedgar: `key` can't be used with authType 'managed_pricing', which runs on Corsair's SEC EDGAR contact. Drop `key`, or use authType 'api_key' to send your own contact.",
		);
	const { DEFAULT, ...specific } = errorHandlers;
	const { DEFAULT: callerDefault, ...caller } = options.errorHandlers ?? {};
	return {
		id: 'secedgar',
		authConfig: secedgarAuthConfig,
		keyBuilder: async (
			ctx: KeyBuilderContext<SecEdgarPluginOptions, typeof secedgarAuthConfig>,
			source,
		) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'managed_pricing')
				return resolveManagedPricingApiKey(ctx, {
					plugin: 'secedgar',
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
			// It becomes a header, so only a plain name and address get through.
			if (!contact || !isContact(contact))
				throw new AuthMissingError(
					'secedgar',
					'api_key',
					'The SEC asks every caller for a company or name and an email address. None is saved, or the text is not valid. Add your own to this connection, in the form: Example Research admin@example.com. Use plain letters without accents. An address at example.com is not accepted.',
				);
			return contact;
		},
		schema: SecEdgarSchema,
		options,
		hooks: options.hooks,
		endpoints: secedgarEndpoints,
		webhooks: {},
		endpointSchemas: secedgarEndpointSchemas,
		endpointMeta: secedgarEndpointMeta satisfies RequiredPluginEndpointMeta<
			typeof secedgarEndpoints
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
