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
import { isNeo4jQueryOperation, neo4jQueryBase } from './auth';
import { tryGetStoredKey } from './client';
import {
	neo4jEndpointMeta as generatedEndpointMeta,
	neo4jEndpointSchemas,
	neo4jEndpointsNested,
} from './endpoints/catalog';
import type {
	Neo4jEndpointInputs,
	Neo4jEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { Neo4jSchema } from './schema';

export type Neo4jPluginOptions = {
	authType?: PickAuth<'api_key'>;
	/**
	 * The Aura API client secret (Aura console > Account settings > API
	 * keys); with `clientId` it is exchanged for a one-hour Bearer token.
	 * Default tenant only; every other tenant uses its stored `api_key`.
	 */
	key?: string;
	/** The Aura API client ID. Default tenant only (stored: `client_id`). */
	clientId?: string;
	/**
	 * The database server's Query API address: an Aura instance's
	 * `https://<id>.databases.neo4j.io` (or its `neo4j+s://` URI), or a
	 * self-managed server's https address. Default tenant only (stored:
	 * `query_url`).
	 */
	queryUrl?: string;
	/** The database user for the Query API. Default tenant only (stored: `query_username`). */
	queryUsername?: string;
	/** That user's password. Default tenant only (stored: `query_password`). */
	queryPassword?: string;
	hooks?: InternalNeo4jPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof neo4jEndpointsNested>;
};

/**
 * One connected account holds both Neo4j logins, and may store only the one
 * it uses: the Aura API client secret (`api_key`) and ID (`client_id`), and
 * the database server's Query API address (`query_url`) with its user
 * (`query_username`, `query_password`).
 */
export const neo4jAuthConfig = {
	api_key: {
		account: [
			'client_id',
			'query_url',
			'query_username',
			'query_password',
		] as const,
	},
} as const satisfies PluginAuthConfig;

export type Neo4jContext = CorsairPluginContext<
	typeof Neo4jSchema,
	Neo4jPluginOptions,
	undefined,
	typeof neo4jAuthConfig
>;

export type Neo4jKeyBuilderContext = KeyBuilderContext<
	Neo4jPluginOptions,
	typeof neo4jAuthConfig
>;

export type Neo4jBoundEndpoints = BindEndpoints<typeof neo4jEndpointsNested>;

export type Neo4jEndpoints = {
	[Id in keyof Neo4jEndpointOutputs]: CorsairEndpoint<
		Neo4jContext,
		Neo4jEndpointInputs[Id],
		Neo4jEndpointOutputs[Id]
	>;
};

export { neo4jEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const neo4jEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof neo4jEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseNeo4jPlugin<T extends Neo4jPluginOptions> = CorsairPlugin<
	'neo4j',
	typeof Neo4jSchema,
	typeof neo4jEndpointsNested,
	{},
	T,
	typeof defaultAuthType,
	typeof neo4jAuthConfig
>;

export type InternalNeo4jPlugin = BaseNeo4jPlugin<Neo4jPluginOptions>;

export type ExternalNeo4jPlugin<T extends Neo4jPluginOptions> =
	BaseNeo4jPlugin<T>;

export function neo4j<const T extends Neo4jPluginOptions>(
	// Safe: every Neo4jPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: Neo4jPluginOptions & T = {} as Neo4jPluginOptions & T,
): ExternalNeo4jPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'neo4j',
		schema: Neo4jSchema,
		options: options,
		hooks: options.hooks,
		endpoints: neo4jEndpointsNested,
		webhooks: {},
		authConfig: neo4jAuthConfig,
		endpointMeta: neo4jEndpointMeta,
		endpointSchemas: neo4jEndpointSchemas,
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
		keyBuilder: async (ctx: Neo4jKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			// Plugin options belong to the default tenant; every other tenant uses
			// its own stored values. Each login comes whole from one place, so an
			// option never pairs with another login's stored half.
			const local =
				(ctx.tenantId ?? 'default') === 'default' ? options : undefined;
			const operationId = ctx.meteredOperationId?.replace(/^api\./, '');
			if (operationId && isNeo4jQueryOperation(operationId)) {
				const fromOptions = Boolean(
					local?.queryUrl || local?.queryUsername || local?.queryPassword,
				);
				const url = fromOptions
					? local?.queryUrl
					: await tryGetStoredKey(() => ctx.keys?.get_query_url());
				const username = fromOptions
					? local?.queryUsername
					: await tryGetStoredKey(() => ctx.keys?.get_query_username());
				const password = fromOptions
					? local?.queryPassword
					: await tryGetStoredKey(() => ctx.keys?.get_query_password());
				if (!url || !username || !password) {
					throw new AuthMissingError(
						'neo4j',
						'api_key',
						'Neo4j Query API calls need the database server URL (query_url), user name (query_username) and password (query_password) on the account.',
					);
				}
				return JSON.stringify({
					api: 'query',
					url: neo4jQueryBase(url),
					username,
					password,
				});
			}
			const fromOptions = Boolean(local?.key || local?.clientId);
			const clientSecret = fromOptions
				? local?.key
				: await tryGetStoredKey(() => ctx.keys?.get_api_key());
			const clientId = fromOptions
				? local?.clientId
				: await tryGetStoredKey(() => ctx.keys?.get_client_id());
			// No login configured: AuthMissingError makes core ask the tenant to connect.
			if (!clientSecret || !clientId) {
				throw new AuthMissingError(
					'neo4j',
					'api_key',
					'Neo4j Aura API calls need the Aura API client ID (client_id) and client secret (api_key) on the account.',
				);
			}
			return JSON.stringify({ api: 'aura', clientId, clientSecret });
		},
	} satisfies InternalNeo4jPlugin;
}

export {
	clearNeo4jTokens,
	isNeo4jQueryOperation,
	NEO4J_QUERY_OPERATIONS,
	neo4jQueryBase,
} from './auth';
export {
	createNeo4jOperation,
	getNeo4jInputSchema,
	getNeo4jOutputSchema,
	NEO4J_OPERATION_IDS,
} from './endpoints';
export type {
	Neo4jEndpointInputs,
	Neo4jEndpointOutputs,
	Neo4jJsonValue,
	Neo4jOperationId,
} from './endpoints/types';
export {
	Neo4jEndpointInputSchemas,
	Neo4jEndpointOutputSchemas,
} from './endpoints/types';
export { isRefusedReadStatement } from './query-api';
