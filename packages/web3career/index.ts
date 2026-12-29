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
import { storedKey } from './client';
import {
	web3careerEndpointMeta as generatedEndpointMeta,
	web3careerEndpointSchemas,
	web3careerEndpointsNested,
} from './endpoints/catalog';
import type {
	Web3CareerEndpointInputs,
	Web3CareerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Web3CareerSchema } from './schema';
export type Web3CareerPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Web3 Career API credential for the default tenant. */
	key?: string;

	hooks?: InternalWeb3CareerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof web3careerEndpointsNested>;
};

export const web3careerAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type Web3CareerContext = CorsairPluginContext<
	typeof Web3CareerSchema,
	Web3CareerPluginOptions,
	undefined,
	typeof web3careerAuthConfig
>;

export type Web3CareerKeyBuilderContext = KeyBuilderContext<
	Web3CareerPluginOptions,
	typeof web3careerAuthConfig
>;

export type Web3CareerBoundEndpoints = BindEndpoints<
	typeof web3careerEndpointsNested
>;

export type Web3CareerEndpoints = {
	[Id in keyof Web3CareerEndpointOutputs]: CorsairEndpoint<
		Web3CareerContext,
		Web3CareerEndpointInputs[Id],
		Web3CareerEndpointOutputs[Id]
	>;
};

export { web3careerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const web3careerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof web3careerEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseWeb3CareerPlugin<T extends Web3CareerPluginOptions> =
	CorsairPlugin<
		'web3career',
		typeof Web3CareerSchema,
		typeof web3careerEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof web3careerAuthConfig
	>;

export type InternalWeb3CareerPlugin =
	BaseWeb3CareerPlugin<Web3CareerPluginOptions>;

export type ExternalWeb3CareerPlugin<T extends Web3CareerPluginOptions> =
	BaseWeb3CareerPlugin<T>;

export function web3career<const T extends Web3CareerPluginOptions>(
	// Safe: every Web3CareerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: Web3CareerPluginOptions & T = {} as Web3CareerPluginOptions &
		T,
): ExternalWeb3CareerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'web3career',
		schema: Web3CareerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: web3careerEndpointsNested,
		webhooks: {},
		authConfig: web3careerAuthConfig,
		endpointMeta: web3careerEndpointMeta,
		endpointSchemas: web3careerEndpointSchemas,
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
		keyBuilder: async (ctx: Web3CareerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const token =
				(await storedKey(() => ctx.keys?.get_api_key())) ?? local?.key;
			if (!token?.trim()) throw new AuthMissingError('web3career', 'api_key');
			return token.trim();
		},
	} satisfies InternalWeb3CareerPlugin;
}

export {
	createWeb3CareerOperation,
	getWeb3CareerInputSchema,
	getWeb3CareerOutputSchema,
	WEB3CAREER_OPERATION_IDS,
} from './endpoints';
export type {
	Web3CareerEndpointInputs,
	Web3CareerEndpointOutputs,
	Web3CareerJsonValue,
	Web3CareerOperationId,
} from './endpoints/types';
export {
	Web3CareerEndpointInputSchemas,
	Web3CareerEndpointOutputSchemas,
} from './endpoints/types';
