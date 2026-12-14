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
	conductoroneEndpointSchemas,
	conductoroneEndpointsNested,
	conductoroneEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	ConductoroneEndpointInputs,
	ConductoroneEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { ConductoroneSchema } from './schema';
import { conductoroneToken } from './token';

export type ConductoronePluginOptions = {
	authType?: PickAuth<'api_key'>;
	/** The client secret for a ConductorOne API credential. */
	key?: string;
	/** The client ID for the same API credential. */
	clientId?: string;
	hooks?: InternalConductoronePlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof conductoroneEndpointsNested>;
};

/** API credentials exchanged for a short-lived tenant bearer token. */
export const conductoroneAuthConfig = {
	api_key: { account: ['client_id'] as const },
} as const satisfies PluginAuthConfig;

export type ConductoroneContext = CorsairPluginContext<
	typeof ConductoroneSchema,
	ConductoronePluginOptions,
	undefined,
	typeof conductoroneAuthConfig
>;

export type ConductoroneKeyBuilderContext = KeyBuilderContext<
	ConductoronePluginOptions,
	typeof conductoroneAuthConfig
>;

export type ConductoroneBoundEndpoints = BindEndpoints<
	typeof conductoroneEndpointsNested
>;

export type ConductoroneEndpoints = {
	[Id in keyof ConductoroneEndpointOutputs]: CorsairEndpoint<
		ConductoroneContext,
		ConductoroneEndpointInputs[Id],
		ConductoroneEndpointOutputs[Id]
	>;
};

export { conductoroneEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const conductoroneEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof conductoroneEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseConductoronePlugin<T extends ConductoronePluginOptions> =
	CorsairPlugin<
		'conductorone',
		typeof ConductoroneSchema,
		typeof conductoroneEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof conductoroneAuthConfig
	>;

export type InternalConductoronePlugin =
	BaseConductoronePlugin<ConductoronePluginOptions>;

export type ExternalConductoronePlugin<T extends ConductoronePluginOptions> =
	BaseConductoronePlugin<T>;

export function conductorone<const T extends ConductoronePluginOptions>(
	// Safe: every ConductoronePluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: ConductoronePluginOptions &
		T = {} as ConductoronePluginOptions & T,
): ExternalConductoronePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'conductorone',
		schema: ConductoroneSchema,
		options: options,
		hooks: options.hooks,
		endpoints: conductoroneEndpointsNested,
		webhooks: {},
		authConfig: conductoroneAuthConfig,
		endpointMeta: conductoroneEndpointMeta,
		endpointSchemas: conductoroneEndpointSchemas,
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
		keyBuilder: async (ctx: ConductoroneKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			const tenantId = ctx.tenantId ?? 'default';
			const [storedKey, storedClient] = await Promise.all([
				tryGetStoredKey(() => ctx.keys?.get_api_key?.()),
				tryGetStoredKey(() => ctx.keys?.get_client_id?.()),
			]);
			const local = tenantId === 'default' ? options : undefined;
			const secret = storedKey || local?.key;
			const clientId = storedClient || local?.clientId;
			if (!secret || !clientId)
				throw new AuthMissingError('conductorone', 'api_key');
			return conductoroneToken(tenantId, clientId, secret);
		},
	} satisfies InternalConductoronePlugin;
}

export {
	CONDUCTORONE_OPERATION_IDS,
	createConductoroneOperation,
	getConductoroneInputSchema,
	getConductoroneOutputSchema,
} from './endpoints';
export type {
	ConductoroneEndpointInputs,
	ConductoroneEndpointOutputs,
	ConductoroneJsonValue,
	ConductoroneOperationId,
} from './endpoints/types';
export {
	ConductoroneEndpointInputSchemas,
	ConductoroneEndpointOutputSchemas,
} from './endpoints/types';
