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
	companieshouseEndpointSchemas,
	companieshouseEndpointsNested,
	companieshouseEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	CompaniesHouseEndpointInputs,
	CompaniesHouseEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { CompaniesHouseSchema } from './schema';

export type CompaniesHousePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** A Companies House REST API key from the Developer Hub. The key is the HTTP Basic username with an empty password. */
	key?: string;
	/** Use a Companies House sandbox key against its sandbox host. */
	sandbox?: boolean;
	hooks?: InternalCompaniesHousePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof companieshouseEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const companieshouseAuthConfig = {
	api_key: {},
} as const satisfies PluginAuthConfig;

export type CompaniesHouseContext = CorsairPluginContext<
	typeof CompaniesHouseSchema,
	CompaniesHousePluginOptions,
	undefined,
	typeof companieshouseAuthConfig
>;

export type CompaniesHouseKeyBuilderContext = KeyBuilderContext<
	CompaniesHousePluginOptions,
	typeof companieshouseAuthConfig
>;

export type CompaniesHouseBoundEndpoints = BindEndpoints<
	typeof companieshouseEndpointsNested
>;

export type CompaniesHouseEndpoints = {
	[Id in keyof CompaniesHouseEndpointOutputs]: CorsairEndpoint<
		CompaniesHouseContext,
		CompaniesHouseEndpointInputs[Id],
		CompaniesHouseEndpointOutputs[Id]
	>;
};

export { companieshouseEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const companieshouseEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof companieshouseEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseCompaniesHousePlugin<T extends CompaniesHousePluginOptions> =
	CorsairPlugin<
		'companieshouse',
		typeof CompaniesHouseSchema,
		typeof companieshouseEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof companieshouseAuthConfig
	>;

export type InternalCompaniesHousePlugin =
	BaseCompaniesHousePlugin<CompaniesHousePluginOptions>;

export type ExternalCompaniesHousePlugin<
	T extends CompaniesHousePluginOptions,
> = BaseCompaniesHousePlugin<T>;

export function companieshouse<const T extends CompaniesHousePluginOptions>(
	// Safe: every CompaniesHousePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: CompaniesHousePluginOptions &
		T = {} as CompaniesHousePluginOptions & T,
): ExternalCompaniesHousePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'companieshouse',
		schema: CompaniesHouseSchema,
		options: options,
		hooks: options.hooks,
		endpoints: companieshouseEndpointsNested,
		webhooks: {},
		authConfig: companieshouseAuthConfig,
		endpointMeta: companieshouseEndpointMeta,
		endpointSchemas: companieshouseEndpointSchemas,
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
		keyBuilder: async (ctx: CompaniesHouseKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (options.key) return options.key;

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('companieshouse', 'api_key');
			return storedKey;
		},
	} satisfies InternalCompaniesHousePlugin;
}

export {
	COMPANIESHOUSE_OPERATION_IDS,
	createCompaniesHouseOperation,
	getCompaniesHouseInputSchema,
	getCompaniesHouseOutputSchema,
} from './endpoints';
export type {
	CompaniesHouseEndpointInputs,
	CompaniesHouseEndpointOutputs,
	CompaniesHouseJsonValue,
	CompaniesHouseOperationId,
} from './endpoints/types';
export {
	CompaniesHouseEndpointInputSchemas,
	CompaniesHouseEndpointOutputSchemas,
} from './endpoints/types';
