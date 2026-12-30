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
import { companySchema, storedKey } from './client';
import {
	namelyEndpointMeta as generatedEndpointMeta,
	namelyEndpointSchemas,
	namelyEndpointsNested,
} from './endpoints/catalog';
import type {
	NamelyEndpointInputs,
	NamelyEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { NamelySchema } from './schema';
export type NamelyPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Personal access token for the default tenant. */
	key?: string;
	/** Company subdomain of namely.com for the default tenant. */
	company?: string;
	hooks?: InternalNamelyPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof namelyEndpointsNested>;
};

export const namelyAuthConfig = {
	api_key: {
		account: ['company'] as const,
	},
} as const satisfies PluginAuthConfig;

export type NamelyContext = CorsairPluginContext<
	typeof NamelySchema,
	NamelyPluginOptions,
	undefined,
	typeof namelyAuthConfig
>;

export type NamelyKeyBuilderContext = KeyBuilderContext<
	NamelyPluginOptions,
	typeof namelyAuthConfig
>;

export type NamelyBoundEndpoints = BindEndpoints<typeof namelyEndpointsNested>;

export type NamelyEndpoints = {
	[Id in keyof NamelyEndpointOutputs]: CorsairEndpoint<
		NamelyContext,
		NamelyEndpointInputs[Id],
		NamelyEndpointOutputs[Id]
	>;
};

export { namelyEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const namelyEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof namelyEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseNamelyPlugin<T extends NamelyPluginOptions> = CorsairPlugin<
	'namely',
	typeof NamelySchema,
	typeof namelyEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof namelyAuthConfig
>;

export type InternalNamelyPlugin = BaseNamelyPlugin<NamelyPluginOptions>;

export type ExternalNamelyPlugin<T extends NamelyPluginOptions> =
	BaseNamelyPlugin<T>;

export function namely<const T extends NamelyPluginOptions>(
	// Safe: every NamelyPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: NamelyPluginOptions & T = {} as NamelyPluginOptions & T,
): ExternalNamelyPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'namely',
		schema: NamelySchema,
		options: options,
		hooks: options.hooks,
		endpoints: namelyEndpointsNested,
		webhooks: {},
		authConfig: namelyAuthConfig,
		endpointMeta: namelyEndpointMeta,
		endpointSchemas: namelyEndpointSchemas,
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
		keyBuilder: async (ctx: NamelyKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [savedToken, savedCompany] = await Promise.all([
				storedKey(() => ctx.keys?.get_api_key()),
				storedKey(() => ctx.keys?.get_company()),
			]);
			const token = savedToken ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('namely', 'api_key');
			const company = companySchema.safeParse(savedCompany ?? local?.company);
			if (!company.success)
				throw new Error('Set the Namely company subdomain on this connection');
			return JSON.stringify([company.data, token.trim()]);
		},
	} satisfies InternalNamelyPlugin;
}

export {
	createNamelyOperation,
	getNamelyInputSchema,
	getNamelyOutputSchema,
	NAMELY_OPERATION_IDS,
} from './endpoints';
export type {
	NamelyEndpointInputs,
	NamelyEndpointOutputs,
	NamelyJsonValue,
	NamelyOperationId,
} from './endpoints/types';
export {
	NamelyEndpointInputSchemas,
	NamelyEndpointOutputSchemas,
} from './endpoints/types';
