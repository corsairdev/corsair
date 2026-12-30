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
import type { OdooAuthOptions } from './auth';
import { odooAccountFields, requestTarget, targetFor } from './auth';
import { tryGetStoredKey } from './client';
import {
	odooEndpointMeta as generatedEndpointMeta,
	odooEndpointSchemas,
	odooEndpointsNested,
} from './endpoints/catalog';
import type {
	OdooEndpointInputs,
	OdooEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { OdooSchema } from './schema';

export type OdooPluginOptions = OdooAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/**
	 * An Odoo API key (My Profile > Account Security > New API Key), valid for
	 * at most three months. Default tenant only.
	 */
	key?: string;
	hooks?: InternalOdooPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof odooEndpointsNested>;
};

/**
 * One API key per connected account, sent as `Authorization: bearer <key>`,
 * plus the account's Odoo address and (optionally) database name. Declaring
 * `account: ['url', 'database']` generates `ctx.keys.get_url()` and
 * `ctx.keys.get_database()`.
 */
export const odooAuthConfig = {
	api_key: { account: odooAccountFields },
} as const satisfies PluginAuthConfig;

export type OdooContext = CorsairPluginContext<
	typeof OdooSchema,
	OdooPluginOptions,
	undefined,
	typeof odooAuthConfig
>;

export type OdooKeyBuilderContext = KeyBuilderContext<
	OdooPluginOptions,
	typeof odooAuthConfig
>;

export type OdooBoundEndpoints = BindEndpoints<typeof odooEndpointsNested>;

export type OdooEndpoints = {
	[Id in keyof OdooEndpointOutputs]: CorsairEndpoint<
		OdooContext,
		OdooEndpointInputs[Id],
		OdooEndpointOutputs[Id]
	>;
};

export { odooEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const odooEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof odooEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseOdooPlugin<T extends OdooPluginOptions> = CorsairPlugin<
	'odoo',
	typeof OdooSchema,
	typeof odooEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof odooAuthConfig
>;

export type InternalOdooPlugin = BaseOdooPlugin<OdooPluginOptions>;

export type ExternalOdooPlugin<T extends OdooPluginOptions> = BaseOdooPlugin<T>;

export function odoo<const T extends OdooPluginOptions>(
	// Safe: every OdooPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: OdooPluginOptions & T = {} as OdooPluginOptions & T,
): ExternalOdooPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'odoo',
		schema: OdooSchema,
		options: options,
		hooks: options.hooks,
		endpoints: odooEndpointsNested,
		webhooks: {},
		authConfig: odooAuthConfig,
		endpointMeta: odooEndpointMeta,
		endpointSchemas: odooEndpointSchemas,
		pluginWebhookMatcher: () => false,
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
		keyBuilder: async (ctx: OdooKeyBuilderContext, source) => {
			// Odoo webhooks carry no signature or secret, so the plugin has none.
			if (source !== 'endpoint') return '';
			const optionKey = ctx.tenantId === 'default' ? options.key : undefined;
			const [target, storedKey] = await Promise.all([
				targetFor(ctx),
				optionKey ? undefined : tryGetStoredKey(() => ctx.keys?.get_api_key()),
			]);
			const key = optionKey ?? storedKey;
			// No key or address: AuthMissingError makes core ask the tenant to connect.
			if (!key || !target) throw new AuthMissingError('odoo', 'api_key');
			// Core copies this per-call context into the endpoint and any retry.
			Object.assign(ctx, { [requestTarget]: target });
			return key;
		},
	} satisfies InternalOdooPlugin;
}

export {
	createOdooOperation,
	getOdooInputSchema,
	getOdooOutputSchema,
	ODOO_OPERATION_IDS,
} from './endpoints';
export type {
	OdooEndpointInputs,
	OdooEndpointOutputs,
	OdooJsonValue,
	OdooOperationId,
} from './endpoints/types';
export {
	OdooEndpointInputSchemas,
	OdooEndpointOutputSchemas,
} from './endpoints/types';
