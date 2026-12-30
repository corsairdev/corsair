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
import { createTokenResolver } from './auth';
import type { ModMedEnvironment } from './client';
import { environmentSchema, firmSchema, storedKey } from './client';
import {
	modmedEndpointMeta as generatedEndpointMeta,
	modmedEndpointSchemas,
	modmedEndpointsNested,
} from './endpoints/catalog';
import type {
	ModMedEndpointInputs,
	ModMedEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ModMedSchema } from './schema';

export type ModMedPluginOptions = {
	authType?: PickAuth<'api_key'>;
	clientId?: string;
	clientSecret?: string;
	environment?: ModMedEnvironment;
	firm?: string;
	/** ModMed API key for the default tenant. */
	key?: string;
	hooks?: InternalModMedPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof modmedEndpointsNested>;
};

export const modmedAuthConfig = {
	api_key: {
		account: ['client_id', 'client_secret', 'environment', 'firm'] as const,
	},
} as const satisfies PluginAuthConfig;

export type ModMedContext = CorsairPluginContext<
	typeof ModMedSchema,
	ModMedPluginOptions,
	undefined,
	typeof modmedAuthConfig
>;

export type ModMedKeyBuilderContext = KeyBuilderContext<
	ModMedPluginOptions,
	typeof modmedAuthConfig
>;

export type ModMedBoundEndpoints = BindEndpoints<typeof modmedEndpointsNested>;

export type ModMedEndpoints = {
	[Id in keyof ModMedEndpointOutputs]: CorsairEndpoint<
		ModMedContext,
		ModMedEndpointInputs[Id],
		ModMedEndpointOutputs[Id]
	>;
};

export { modmedEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const modmedEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof modmedEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseModMedPlugin<T extends ModMedPluginOptions> = CorsairPlugin<
	'modmed',
	typeof ModMedSchema,
	typeof modmedEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof modmedAuthConfig
>;

export type InternalModMedPlugin = BaseModMedPlugin<ModMedPluginOptions>;

export type ExternalModMedPlugin<T extends ModMedPluginOptions> =
	BaseModMedPlugin<T>;

export function modmed<const T extends ModMedPluginOptions>(
	// Safe: every ModMedPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ModMedPluginOptions & T = {} as ModMedPluginOptions & T,
): ExternalModMedPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	const resolveToken = createTokenResolver();
	return {
		id: 'modmed',
		schema: ModMedSchema,
		options: options,
		hooks: options.hooks,
		endpoints: modmedEndpointsNested,
		webhooks: {},
		authConfig: modmedAuthConfig,
		endpointMeta: modmedEndpointMeta,
		endpointSchemas: modmedEndpointSchemas,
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
		keyBuilder: async (ctx: ModMedKeyBuilderContext, source) => {
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			if (source !== 'endpoint') return '';
			const [
				savedClientId,
				savedSecret,
				savedEnvironment,
				savedFirm,
				savedApiKey,
			] = await Promise.all([
				storedKey(() => ctx.keys?.get_client_id()),
				storedKey(() => ctx.keys?.get_client_secret()),
				storedKey(() => ctx.keys?.get_environment()),
				storedKey(() => ctx.keys?.get_firm()),
				storedKey(() => ctx.keys?.get_api_key()),
			]);
			const clientId = savedClientId ?? local?.clientId;
			const clientSecret = savedSecret ?? local?.clientSecret;
			const apiKey = savedApiKey ?? local?.key;
			if (!clientId?.trim() || !clientSecret?.trim() || !apiKey?.trim()) {
				throw new AuthMissingError('modmed', 'api_key');
			}
			const environment = environmentSchema.safeParse(
				savedEnvironment ?? local?.environment,
			);
			if (!environment.success)
				throw new Error(
					'Set the ModMed environment to sandbox, training or production',
				);
			const firm = firmSchema.safeParse(savedFirm ?? local?.firm);
			if (!firm.success)
				throw new Error(
					'Set the authorized firm prefix on this ModMed connection',
				);
			const credential = {
				clientId,
				clientSecret,
				environment: environment.data,
				firm: firm.data,
			};
			const tenant = ctx.tenantId ?? 'default';
			const token = await resolveToken(tenant, credential);
			const bind = (accessToken: string) =>
				JSON.stringify([environment.data, firm.data, apiKey, accessToken]);
			const mutable = ctx as ModMedKeyBuilderContext & {
				_refreshAuth?: () => Promise<string>;
			};
			mutable._refreshAuth = async () =>
				bind(await resolveToken(tenant, credential, token));
			return bind(token);
		},
	} satisfies InternalModMedPlugin;
}

export type { ModMedEnvironment } from './client';
export {
	createModMedOperation,
	getModMedInputSchema,
	getModMedOutputSchema,
	MODMED_OPERATION_IDS,
} from './endpoints';
export type {
	ModMedEndpointInputs,
	ModMedEndpointOutputs,
	ModMedJsonValue,
	ModMedOperationId,
} from './endpoints/types';
export {
	ModMedEndpointInputSchemas,
	ModMedEndpointOutputSchemas,
} from './endpoints/types';
