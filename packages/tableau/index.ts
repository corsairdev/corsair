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
import type { TableauAuthOptions } from './auth';
import {
	checkTableauStoredPairing,
	resolveTableauConnection,
	tableauAccountFields,
	tableauTenantOptions,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	tableauEndpointMeta as generatedEndpointMeta,
	tableauEndpointSchemas,
	tableauEndpointsNested,
} from './endpoints/catalog';
import type {
	TableauEndpointInputs,
	TableauEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TableauSchema } from './schema';

export type TableauPluginOptions = TableauAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** The personal access token secret from Tableau My Account Settings. */
	key?: string;
	hooks?: InternalTableauPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof tableauEndpointsNested>;
};

/**
 * The personal access token secret is scoped to the connected site and instance.
 */
export const tableauAuthConfig = {
	api_key: {
		account: tableauAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type TableauContext = CorsairPluginContext<
	typeof TableauSchema,
	TableauPluginOptions,
	undefined,
	typeof tableauAuthConfig
>;

export type TableauKeyBuilderContext = KeyBuilderContext<
	TableauPluginOptions,
	typeof tableauAuthConfig
>;

export type TableauBoundEndpoints = BindEndpoints<
	typeof tableauEndpointsNested
>;

export type TableauEndpoints = {
	[Id in keyof TableauEndpointOutputs]: CorsairEndpoint<
		TableauContext,
		TableauEndpointInputs[Id],
		TableauEndpointOutputs[Id]
	>;
};

export { tableauEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const tableauEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof tableauEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTableauPlugin<T extends TableauPluginOptions> = CorsairPlugin<
	'tableau',
	typeof TableauSchema,
	typeof tableauEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof tableauAuthConfig
>;

export type InternalTableauPlugin = BaseTableauPlugin<TableauPluginOptions>;

export type ExternalTableauPlugin<T extends TableauPluginOptions> =
	BaseTableauPlugin<T>;

export function tableau<const T extends TableauPluginOptions>(
	// Safe: every TableauPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TableauPluginOptions & T = {} as TableauPluginOptions & T,
): ExternalTableauPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'tableau',
		schema: TableauSchema,
		options: options,
		hooks: options.hooks,
		endpoints: tableauEndpointsNested,
		webhooks: {},
		authConfig: tableauAuthConfig,
		endpointMeta: tableauEndpointMeta,
		endpointSchemas: tableauEndpointSchemas,
		pluginWebhookMatcher: () => false,
		errorHandlers: (() => {
			// Core uses the first handler whose matcher accepts the error, and
			// DEFAULT matches everything, so DEFAULT always goes last; otherwise
			// it would shadow a handler a caller adds through options.
			const { DEFAULT: builtInDefault, ...specificDefaults } = errorHandlers;
			const { DEFAULT: callerDefault, ...callerHandlers } =
				options.errorHandlers || {};
			return {
				...specificDefaults,
				...callerHandlers,
				DEFAULT: callerDefault || builtInDefault,
			};
		})(),
		keyBuilder: async (ctx: TableauKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const tenantOptions = tableauTenantOptions({
				options,
				tenantId: ctx.tenantId,
			});
			if (options.key && tenantOptions === options) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveTableauConnection({ options });
				return options.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('tableau', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkTableauStoredPairing(tenantOptions, ctx.keys);
			await resolveTableauConnection({
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalTableauPlugin;
}

export {
	createTableauOperation,
	getTableauInputSchema,
	getTableauOutputSchema,
	TABLEAU_OPERATION_IDS,
} from './endpoints';
export type {
	TableauEndpointInputs,
	TableauEndpointOutputs,
	TableauJsonValue,
	TableauOperationId,
} from './endpoints/types';
export {
	TableauEndpointInputSchemas,
	TableauEndpointOutputSchemas,
} from './endpoints/types';
