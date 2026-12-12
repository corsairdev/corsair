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
import { createTokenResolver, storedKey } from './client';
import {
	jibbleEndpointMeta as generatedEndpointMeta,
	jibbleEndpointSchemas,
	jibbleEndpointsNested,
} from './endpoints/catalog';
import type {
	JibbleEndpointInputs,
	JibbleEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { JibbleSchema } from './schema';
export type JibblePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** Client credentials issued under Jibble Organization Settings. */
	clientId?: string;
	clientSecret?: string;
	hooks?: InternalJibblePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof jibbleEndpointsNested>;
};

export const jibbleAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret'] as const,
	},
} as const satisfies PluginAuthConfig;

export type JibbleContext = CorsairPluginContext<
	typeof JibbleSchema,
	JibblePluginOptions,
	undefined,
	typeof jibbleAuthConfig
>;

export type JibbleKeyBuilderContext = KeyBuilderContext<
	JibblePluginOptions,
	typeof jibbleAuthConfig
>;

export type JibbleBoundEndpoints = BindEndpoints<typeof jibbleEndpointsNested>;

export type JibbleEndpoints = {
	[Id in keyof JibbleEndpointOutputs]: CorsairEndpoint<
		JibbleContext,
		JibbleEndpointInputs[Id],
		JibbleEndpointOutputs[Id]
	>;
};

export { jibbleEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const jibbleEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof jibbleEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseJibblePlugin<T extends JibblePluginOptions> = CorsairPlugin<
	'jibble',
	typeof JibbleSchema,
	typeof jibbleEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof jibbleAuthConfig
>;

export type InternalJibblePlugin = BaseJibblePlugin<JibblePluginOptions>;

export type ExternalJibblePlugin<T extends JibblePluginOptions> =
	BaseJibblePlugin<T>;

export function jibble<const T extends JibblePluginOptions>(
	// Safe: every JibblePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: JibblePluginOptions & T = {} as JibblePluginOptions & T,
): ExternalJibblePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createTokenResolver();
	return {
		id: 'jibble',
		schema: JibbleSchema,
		options: options,
		hooks: options.hooks,
		endpoints: jibbleEndpointsNested,
		webhooks: {},
		authConfig: jibbleAuthConfig,
		endpointMeta: jibbleEndpointMeta,
		endpointSchemas: jibbleEndpointSchemas,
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
		keyBuilder: async (ctx: JibbleKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const [savedClientId, savedClientSecret] = await Promise.all([
				storedKey(() => ctx.keys?.get_client_id()),
				storedKey(() => ctx.keys?.get_client_secret()),
			]);
			const clientId = savedClientId ?? local?.clientId?.trim();
			const clientSecret = savedClientSecret ?? local?.clientSecret;
			if (!clientId || !clientSecret)
				throw new AuthMissingError('jibble', 'api_key');
			const credentials = { clientId, clientSecret };
			const token = await resolveToken(ctx.tenantId, credentials);
			const refreshable = ctx as JibbleKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
			};
			refreshable._refreshAuth = () =>
				resolveToken(ctx.tenantId, credentials, token);
			return token;
		},
	} satisfies InternalJibblePlugin;
}

export {
	createJibbleOperation,
	getJibbleInputSchema,
	getJibbleOutputSchema,
	JIBBLE_OPERATION_IDS,
} from './endpoints';
export type {
	JibbleEndpointInputs,
	JibbleEndpointOutputs,
	JibbleJsonValue,
	JibbleOperationId,
} from './endpoints/types';
export {
	JibbleEndpointInputSchemas,
	JibbleEndpointOutputSchemas,
} from './endpoints/types';
