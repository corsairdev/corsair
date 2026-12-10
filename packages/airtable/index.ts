import type {
	AuthTypes,
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairErrorHandler,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { Bases, Records, Webhooks } from './endpoints';
import type {
	AirtableEndpointInputs,
	AirtableEndpointOutputs,
} from './endpoints/types';
import {
	AirtableEndpointInputSchemas,
	AirtableEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { AirtableSchema } from './schema';
import { EventWebhooks } from './webhooks';
import { matchAirtableTenantWebhook } from './webhooks/tenant-matcher';
import type { AirtableEvent, AirtableWebhookOutputs } from './webhooks/types';
import {
	AirtableEventPayloadSchema,
	AirtableEventSchema,
} from './webhooks/types';

export type AirtablePluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalAirtablePlugin['hooks'];
	webhookHooks?: InternalAirtablePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof airtableEndpointsNested>;
};

export type AirtableContext = CorsairPluginContext<
	typeof AirtableSchema,
	AirtablePluginOptions
>;

export type AirtableKeyBuilderContext =
	KeyBuilderContext<AirtablePluginOptions>;

export type AirtableBoundEndpoints = BindEndpoints<
	typeof airtableEndpointsNested
>;

type AirtableEndpoint<K extends keyof AirtableEndpointOutputs> =
	CorsairEndpoint<
		AirtableContext,
		AirtableEndpointInputs[K],
		AirtableEndpointOutputs[K]
	>;

export type AirtableEndpoints = {
	basesGetMany: AirtableEndpoint<'basesGetMany'>;
	basesGetSchema: AirtableEndpoint<'basesGetSchema'>;
	recordsCreate: AirtableEndpoint<'recordsCreate'>;
	recordsCreateOrUpdate: AirtableEndpoint<'recordsCreateOrUpdate'>;
	recordsDelete: AirtableEndpoint<'recordsDelete'>;
	recordsGet: AirtableEndpoint<'recordsGet'>;
	recordsSearch: AirtableEndpoint<'recordsSearch'>;
	recordsUpdate: AirtableEndpoint<'recordsUpdate'>;
	webhooksGetPayloads: AirtableEndpoint<'webhooksGetPayloads'>;
};

type AirtableWebhook<
	K extends keyof AirtableWebhookOutputs,
	TEvent,
> = CorsairWebhook<AirtableContext, TEvent, AirtableWebhookOutputs[K]>;

export type AirtableWebhooks = {
	event: AirtableWebhook<'event', AirtableEvent>;
};

export type AirtableBoundWebhooks = BindWebhooks<AirtableWebhooks>;

const airtableEndpointsNested = {
	bases: {
		getMany: Bases.getMany,
		getSchema: Bases.getSchema,
	},
	records: {
		create: Records.create,
		createOrUpdate: Records.createOrUpdate,
		delete: Records.delete,
		get: Records.get,
		search: Records.search,
		update: Records.update,
	},
	webhooks: {
		getPayloads: Webhooks.getPayloads,
	},
} as const;

const airtableWebhooksNested = {
	events: {
		event: EventWebhooks.event,
	},
} as const;

export const airtableEndpointSchemas = {
	'bases.getMany': {
		input: AirtableEndpointInputSchemas.basesGetMany,
		output: AirtableEndpointOutputSchemas.basesGetMany,
	},
	'bases.getSchema': {
		input: AirtableEndpointInputSchemas.basesGetSchema,
		output: AirtableEndpointOutputSchemas.basesGetSchema,
	},
	'records.create': {
		input: AirtableEndpointInputSchemas.recordsCreate,
		output: AirtableEndpointOutputSchemas.recordsCreate,
	},
	'records.createOrUpdate': {
		input: AirtableEndpointInputSchemas.recordsCreateOrUpdate,
		output: AirtableEndpointOutputSchemas.recordsCreateOrUpdate,
	},
	'records.delete': {
		input: AirtableEndpointInputSchemas.recordsDelete,
		output: AirtableEndpointOutputSchemas.recordsDelete,
	},
	'records.get': {
		input: AirtableEndpointInputSchemas.recordsGet,
		output: AirtableEndpointOutputSchemas.recordsGet,
	},
	'records.search': {
		input: AirtableEndpointInputSchemas.recordsSearch,
		output: AirtableEndpointOutputSchemas.recordsSearch,
	},
	'records.update': {
		input: AirtableEndpointInputSchemas.recordsUpdate,
		output: AirtableEndpointOutputSchemas.recordsUpdate,
	},
	'webhooks.getPayloads': {
		input: AirtableEndpointInputSchemas.webhooksGetPayloads,
		output: AirtableEndpointOutputSchemas.webhooksGetPayloads,
	},
} as const;

const airtableWebhookSchemas = {
	'events.event': {
		description: 'On new Airtable event — fires when records or tables change',
		payload: AirtableEventPayloadSchema,
		response: AirtableEventSchema,
	},
} as const;

const defaultAuthType: AuthTypes = 'api_key' as const;

const airtableEndpointMeta = {
	'bases.getMany': {
		riskLevel: 'read',
		description: 'List all accessible bases',
	},
	'bases.getSchema': {
		riskLevel: 'read',
		description: 'Get the schema (tables, fields, views) of a base',
	},
	'records.create': {
		riskLevel: 'write',
		description: 'Create a record in a table',
	},
	'records.createOrUpdate': {
		riskLevel: 'write',
		description: 'Create or update a record using upsert',
	},
	'records.delete': {
		riskLevel: 'destructive',
		description: 'Delete a record from a table',
	},
	'records.get': {
		riskLevel: 'read',
		description: 'Get a single record by ID',
	},
	'records.search': {
		riskLevel: 'read',
		description: 'Search and list records with optional filters',
	},
	'records.update': {
		riskLevel: 'write',
		description: 'Update fields on an existing record',
	},
	'webhooks.getPayloads': {
		riskLevel: 'read',
		description: 'Get webhook payloads',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof airtableEndpointsNested>;

export const airtableAuthConfig = {
	api_key: {
		account: ['base_id'] as const,
	},
	oauth_2: {
		account: ['base_id'] as const,
	},
	managed: {
		account: ['base_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseAirtablePlugin<T extends AirtablePluginOptions> = CorsairPlugin<
	'airtable',
	typeof AirtableSchema,
	typeof airtableEndpointsNested,
	typeof airtableWebhooksNested,
	T,
	typeof defaultAuthType
>;

export type InternalAirtablePlugin = BaseAirtablePlugin<AirtablePluginOptions>;

export type ExternalAirtablePlugin<T extends AirtablePluginOptions> =
	BaseAirtablePlugin<T>;

export function airtable<const T extends AirtablePluginOptions>(
	incomingOptions: AirtablePluginOptions & T = {} as AirtablePluginOptions & T,
): ExternalAirtablePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'airtable',
		authConfig: airtableAuthConfig,
		oauthConfig: {
			providerName: 'Airtable',
			authUrl: 'https://airtable.com/oauth2/v1/authorize',
			tokenUrl: 'https://airtable.com/oauth2/v1/token',
			scopes: ['data.records:read', 'data.records:write', 'schema.bases:read'],
			tokenAuthMethod: 'basic' as const,
		},
		schema: AirtableSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: airtableEndpointsNested,
		webhooks: airtableWebhooksNested,
		endpointMeta: airtableEndpointMeta,
		endpointSchemas: airtableEndpointSchemas,
		webhookSchemas: airtableWebhookSchemas,
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			const hasMac = 'x-airtable-content-mac' in headers;
			return hasMac;
		},
		pluginTenantWebhookMatcher: matchAirtableTenantWebhook,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: AirtableKeyBuilderContext, source) => {
			const authType = ctx.authType;

			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();

				if (!res) {
					throw new Error(
						'[auth-missing:airtable:webhook_signature]: Airtable webhook signature is missing',
					);
				}

				return res;
			}

			if (source === 'endpoint' && options.key) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();

				if (!res) {
					throw new AuthMissingError('airtable', 'api_key');
				}

				return res;
			}

			// The client sends every key as a Bearer token, which is what Airtable
			// takes for personal access tokens and OAuth tokens alike.
			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'airtable',
					tokenUrl: 'https://airtable.com/oauth2/v1/token',
					tokenAuthMethod: 'basic',
				});
			}

			if (source === 'endpoint' && ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'airtable');
			}

			throw new AuthMissingError('airtable', ctx.authType);
		},
	} satisfies InternalAirtablePlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	AirtableActionMetadata,
	AirtableEvent,
	AirtableWebhookOutputs,
	AirtableWebhookPayload,
} from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	AirtableEndpointInputs,
	AirtableEndpointOutputs,
	BasesGetManyInput,
	BasesGetManyResponse,
	BasesGetSchemaInput,
	BasesGetSchemaResponse,
	RecordsCreateInput,
	RecordsCreateOrUpdateInput,
	RecordsCreateOrUpdateResponse,
	RecordsCreateResponse,
	RecordsDeleteInput,
	RecordsDeleteResponse,
	RecordsGetInput,
	RecordsGetResponse,
	RecordsSearchInput,
	RecordsSearchResponse,
	RecordsUpdateInput,
	RecordsUpdateResponse,
} from './endpoints/types';
