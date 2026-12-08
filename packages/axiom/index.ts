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
import type { AxiomAuthOptions } from './auth';
import {
	axiomAccountFields,
	checkAxiomStoredPairing,
	resolveAxiomTarget,
} from './auth';
import { tryGetStoredKey } from './client';
import {
	axiomEndpointSchemas,
	axiomEndpointsNested,
	axiomEndpointMeta as generatedEndpointMeta,
} from './endpoints/catalog';
import type {
	AxiomEndpointInputs,
	AxiomEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AxiomSchema } from './schema';

export type AxiomPluginOptions = AxiomAuthOptions & {
	authType?: PickAuth<'api_key'>;
	/** Axiom API token (xaat-...) or personal access token (xapt-...). A PAT also needs orgId. */
	key?: string;
	hooks?: InternalAxiomPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof axiomEndpointsNested>;
};

/**
 * One API token per connected account. The account also stores its edge
 * region (edge_region) and organization ID (org_id); auth.ts reads both.
 */
export const axiomAuthConfig = {
	api_key: {
		account: axiomAccountFields,
	},
} as const satisfies PluginAuthConfig;

export type AxiomContext = CorsairPluginContext<
	typeof AxiomSchema,
	AxiomPluginOptions,
	undefined,
	typeof axiomAuthConfig
>;

export type AxiomKeyBuilderContext = KeyBuilderContext<
	AxiomPluginOptions,
	typeof axiomAuthConfig
>;

export type AxiomBoundEndpoints = BindEndpoints<typeof axiomEndpointsNested>;

export type AxiomEndpoints = {
	[Id in keyof AxiomEndpointOutputs]: CorsairEndpoint<
		AxiomContext,
		AxiomEndpointInputs[Id],
		AxiomEndpointOutputs[Id]
	>;
};

export { axiomEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const axiomEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof axiomEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseAxiomPlugin<T extends AxiomPluginOptions> = CorsairPlugin<
	'axiom',
	typeof AxiomSchema,
	typeof axiomEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof axiomAuthConfig
>;

export type InternalAxiomPlugin = BaseAxiomPlugin<AxiomPluginOptions>;

export type ExternalAxiomPlugin<T extends AxiomPluginOptions> =
	BaseAxiomPlugin<T>;

export function axiom<const T extends AxiomPluginOptions>(
	// Safe: every AxiomPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: AxiomPluginOptions & T = {} as AxiomPluginOptions & T,
): ExternalAxiomPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'axiom',
		schema: AxiomSchema,
		options: options,
		hooks: options.hooks,
		endpoints: axiomEndpointsNested,
		webhooks: {},
		authConfig: axiomAuthConfig,
		endpointMeta: axiomEndpointMeta,
		endpointSchemas: axiomEndpointSchemas,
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
		keyBuilder: async (ctx: AxiomKeyBuilderContext, source) => {
			const tenantOptions: AxiomPluginOptions =
				ctx.tenantId === undefined || ctx.tenantId === 'default' ? options : {};
			if (source !== 'endpoint') return '';
			if (tenantOptions.key) {
				// Fails fast (AuthMissingError) when the site the key belongs to is not set.
				await resolveAxiomTarget({
					key: tenantOptions.key,
					options: tenantOptions,
					keys: ctx.keys,
				});
				return tenantOptions.key;
			}

			// No key configured: AuthMissingError makes core ask the tenant to connect.
			const storedKey = await tryGetStoredKey(() => ctx.keys?.get_api_key());
			if (!storedKey) throw new AuthMissingError('axiom', 'api_key');
			// A stored key belongs to the stored site: a site option pointing
			// elsewhere would hand it to another host, so that needs its own key.
			await checkAxiomStoredPairing(tenantOptions, ctx.keys);
			await resolveAxiomTarget({
				key: storedKey,
				options: tenantOptions,
				keys: ctx.keys,
			});
			return storedKey;
		},
	} satisfies InternalAxiomPlugin;
}

export {
	AXIOM_OPERATION_IDS,
	createAxiomOperation,
	getAxiomInputSchema,
	getAxiomOutputSchema,
} from './endpoints';
export type {
	AxiomEndpointInputs,
	AxiomEndpointOutputs,
	AxiomJsonValue,
	AxiomOperationId,
} from './endpoints/types';
export {
	AxiomEndpointInputSchemas,
	AxiomEndpointOutputSchemas,
} from './endpoints/types';
