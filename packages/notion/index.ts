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
import { AuthMissingError } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import { Blocks, DatabasePages, Databases, Pages, Users } from './endpoints';
import {
	notionGeneratedEndpointMeta,
	notionGeneratedEndpointSchemas,
	notionGeneratedEndpointsNested,
} from './endpoints/generated/catalog';
import type {
	NotionEndpointInputs,
	NotionEndpointOutputs,
} from './endpoints/types';
import {
	NotionEndpointInputSchemas,
	NotionEndpointOutputSchemas,
} from './endpoints/types';
import * as Workspace from './endpoints/workspace';
import { errorHandlers } from './error-handlers';
import { NotionSchema } from './schema';
import { NotionWebhooks } from './webhooks';
import { resolveNotionOAuthWebhookTenantLink } from './webhooks/oauth-tenant-link';
import { matchNotionTenantWebhook } from './webhooks/tenant-matcher';
import type {
	NotionWebhookOutputs,
	PageEvent,
	VerificationEvent,
} from './webhooks/types';
import {
	NotionVerificationPayloadSchema,
	PageEventSchema,
	VerificationEventSchema,
} from './webhooks/types';

export type NotionPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2' | 'managed'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalNotionPlugin['hooks'];
	webhookHooks?: InternalNotionPlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	/**
	 * Permission configuration for the Notion plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Notion endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof notionEndpointsNested>;
};

export type NotionContext = CorsairPluginContext<
	typeof NotionSchema,
	NotionPluginOptions,
	undefined,
	typeof notionAuthConfig
>;

export type NotionKeyBuilderContext = KeyBuilderContext<
	NotionPluginOptions,
	typeof notionAuthConfig
>;

export type NotionBoundEndpoints = BindEndpoints<typeof notionEndpointsNested>;

type NotionEndpoint<K extends keyof NotionEndpointOutputs> = CorsairEndpoint<
	NotionContext,
	NotionEndpointInputs[K],
	NotionEndpointOutputs[K]
>;

export type NotionEndpoints = {
	[K in keyof NotionEndpointOutputs]: NotionEndpoint<K>;
};

type NotionWebhook<
	K extends keyof NotionWebhookOutputs,
	TEvent,
> = CorsairWebhook<NotionContext, TEvent, NotionWebhookOutputs[K]>;

export type NotionWebhooks = {
	verification: NotionWebhook<'verification', VerificationEvent>;
	pageCreated: NotionWebhook<'pageCreated', PageEvent<'page.created'>>;
	pageContentUpdated: NotionWebhook<
		'pageContentUpdated',
		PageEvent<'page.content_updated'>
	>;
	pagePropertiesUpdated: NotionWebhook<
		'pagePropertiesUpdated',
		PageEvent<'page.properties_updated'>
	>;
	pageDeleted: NotionWebhook<'pageDeleted', PageEvent<'page.deleted'>>;
	pageMoved: NotionWebhook<'pageMoved', PageEvent<'page.moved'>>;
	pageUndeleted: NotionWebhook<'pageUndeleted', PageEvent<'page.undeleted'>>;
};

export type NotionBoundWebhooks = BindWebhooks<NotionWebhooks>;

const handWrittenEndpointsNested = {
	dataSources: {
		search: Workspace.dataSourcesSearch,
		get: Workspace.dataSourcesGet,
		query: Workspace.dataSourcesQuery,
		create: Workspace.dataSourcesCreate,
		update: Workspace.dataSourcesUpdate,
		listTemplates: Workspace.dataSourcesListTemplates,
		createPage: Workspace.dataSourcesCreatePage,
	},
	comments: {
		get: Workspace.commentsGet,
		list: Workspace.commentsList,
		create: Workspace.commentsCreate,
		update: Workspace.commentsUpdate,
		delete: Workspace.commentsDelete,
	},
	blocks: {
		appendBlock: Blocks.appendBlock,
		getManyChildBlocks: Blocks.getManyChildBlocks,
	},
	databases: {
		getDatabase: Databases.getDatabase,
		listDataSources: Workspace.databasesListDataSources,
		getManyDatabases: Databases.getManyDatabases,
		searchDatabase: Databases.searchDatabase,
	},
	databasePages: {
		createDatabasePage: DatabasePages.createDatabasePage,
		getDatabasePage: DatabasePages.getDatabasePage,
		getManyDatabasePages: DatabasePages.getManyDatabasePages,
		updateDatabasePage: DatabasePages.updateDatabasePage,
	},
	pages: {
		archivePage: Pages.archivePage,
		createPage: Pages.createPage,
		searchPage: Pages.searchPage,
	},
	users: {
		getUser: Users.getUser,
		getManyUsers: Users.getManyUsers,
	},
} as const;

// The rest of Notion's public API, generated from its OpenAPI description
// (endpoints/generated) and sent with Notion-Version 2026-12-01. These take
// and return Notion's own field names. A route a hand-written operation above
// already calls with the same version is not generated again.
const generated = notionGeneratedEndpointsNested;
const legacy = handWrittenEndpointsNested;
const notionEndpointsNested = {
	...generated,
	...legacy,
	blocks: { ...generated.blocks, ...legacy.blocks },
	databases: { ...generated.databases, ...legacy.databases },
	pages: { ...generated.pages, ...legacy.pages },
	users: { ...generated.users, ...legacy.users },
} as const;

const notionWebhooksNested = {
	databasePages: {
		pageCreated: NotionWebhooks.pageCreated,
		pageContentUpdated: NotionWebhooks.pageContentUpdated,
		pagePropertiesUpdated: NotionWebhooks.pagePropertiesUpdated,
		pageDeleted: NotionWebhooks.pageDeleted,
		pageMoved: NotionWebhooks.pageMoved,
		pageUndeleted: NotionWebhooks.pageUndeleted,
	},
	verification: NotionWebhooks.verification,
} as const;

/**
 * Risk-level metadata for each Notion endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
const notionEndpointMeta = {
	...notionGeneratedEndpointMeta,
	'databases.listDataSources': {
		riskLevel: 'read',
		description: 'List data source IDs and names in one database.',
	},
	'dataSources.search': {
		riskLevel: 'read',
		description:
			'Find accessible data sources by title, with cursor pagination.',
	},
	'dataSources.get': {
		riskLevel: 'read',
		description: 'Retrieve a data source and its property schema.',
	},
	'dataSources.query': {
		riskLevel: 'read',
		description:
			'Query rows with filters, sorting and pagination. filter_properties limits which page properties are returned. Omitting it returns only the title on Notion API 2026-12-01.',
	},
	'dataSources.create': {
		riskLevel: 'write',
		description: 'Create a data source in an existing database.',
	},
	'dataSources.update': {
		riskLevel: 'destructive',
		description:
			'Change a data source schema, move it, or send it to trash. Removing a property can discard stored values.',
	},
	'dataSources.listTemplates': {
		riskLevel: 'read',
		description: 'List page templates for a data source.',
	},
	'dataSources.createPage': {
		riskLevel: 'write',
		description:
			'Create a row with properties matching the selected data source.',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Retrieve one comment by ID.',
	},
	'comments.list': {
		riskLevel: 'read',
		description: 'List unresolved comments on a page or block.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description:
			'Start a discussion on a page or block with parent, or reply to one with discussion_id (one of the two, not both). Give exactly one of markdown or rich_text.',
	},
	'comments.update': {
		riskLevel: 'write',
		description:
			'Edit the content of a comment created by the connection. Give exactly one of markdown or rich_text.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description: 'Delete a comment created by the connection.',
	},
	'blocks.appendBlock': {
		riskLevel: 'write',
		description: 'Append new blocks to a block or page',
	},
	'blocks.getManyChildBlocks': {
		riskLevel: 'read',
		description:
			'Page body as blocks, one level only. Call again with the id of any block that has has_children true. Pass the page id as block_id for top-level content. Up to 100 blocks per call; while has_more is true, pass next_cursor as start_cursor',
	},
	'databases.getDatabase': {
		riskLevel: 'read',
		description: 'Get info about a database',
	},
	'databases.getManyDatabases': {
		riskLevel: 'read',
		description: 'List databases accessible to the integration',
	},
	'databases.searchDatabase': {
		riskLevel: 'read',
		description:
			'Search databases by title only. To filter rows inside a database use databasePages.getManyDatabasePages',
	},
	'databasePages.createDatabasePage': {
		riskLevel: 'write',
		description: 'Create a new page in a database',
	},
	'databasePages.getDatabasePage': {
		riskLevel: 'read',
		description:
			'Properties of any page by id, not its body; read the body with blocks.getManyChildBlocks using the page id',
	},
	'databasePages.getManyDatabasePages': {
		riskLevel: 'read',
		description:
			'Rows of one database, properties only. Read property names with databases.getDatabase first; a 404 means the database id is wrong or the database is not shared with the integration',
	},
	'databasePages.updateDatabasePage': {
		riskLevel: 'write',
		description: 'Update properties of a database page',
	},
	'pages.archivePage': {
		riskLevel: 'destructive',
		description: 'Archive (trash) a page',
	},
	'pages.createPage': {
		riskLevel: 'write',
		description: 'Create a new page',
	},
	'pages.searchPage': {
		riskLevel: 'read',
		description:
			'Matches titles only, not page text, and only items shared with the integration, so a miss does not mean the page is absent. Pass filter {"property":"object","value":"page"} for pages only',
	},
	'users.getUser': {
		riskLevel: 'read',
		description: 'Get info about a user',
	},
	'users.getManyUsers': {
		riskLevel: 'read',
		description: 'List all users in the workspace',
	},
} satisfies RequiredPluginEndpointMeta<typeof notionEndpointsNested>;

const notionEndpointSchemas = {
	...notionGeneratedEndpointSchemas,
	'databases.listDataSources': {
		input: NotionEndpointInputSchemas.databasesListDataSources,
		output: NotionEndpointOutputSchemas.databasesListDataSources,
	},
	'dataSources.search': {
		input: NotionEndpointInputSchemas.dataSourcesSearch,
		output: NotionEndpointOutputSchemas.dataSourcesSearch,
	},
	'dataSources.get': {
		input: NotionEndpointInputSchemas.dataSourcesGet,
		output: NotionEndpointOutputSchemas.dataSourcesGet,
	},
	'dataSources.query': {
		input: NotionEndpointInputSchemas.dataSourcesQuery,
		output: NotionEndpointOutputSchemas.dataSourcesQuery,
	},
	'dataSources.create': {
		input: NotionEndpointInputSchemas.dataSourcesCreate,
		output: NotionEndpointOutputSchemas.dataSourcesCreate,
	},
	'dataSources.update': {
		input: NotionEndpointInputSchemas.dataSourcesUpdate,
		output: NotionEndpointOutputSchemas.dataSourcesUpdate,
	},
	'dataSources.listTemplates': {
		input: NotionEndpointInputSchemas.dataSourcesListTemplates,
		output: NotionEndpointOutputSchemas.dataSourcesListTemplates,
	},
	'dataSources.createPage': {
		input: NotionEndpointInputSchemas.dataSourcesCreatePage,
		output: NotionEndpointOutputSchemas.dataSourcesCreatePage,
	},
	'comments.get': {
		input: NotionEndpointInputSchemas.commentsGet,
		output: NotionEndpointOutputSchemas.commentsGet,
	},
	'comments.list': {
		input: NotionEndpointInputSchemas.commentsList,
		output: NotionEndpointOutputSchemas.commentsList,
	},
	'comments.create': {
		input: NotionEndpointInputSchemas.commentsCreate,
		output: NotionEndpointOutputSchemas.commentsCreate,
	},
	'comments.update': {
		input: NotionEndpointInputSchemas.commentsUpdate,
		output: NotionEndpointOutputSchemas.commentsUpdate,
	},
	'comments.delete': {
		input: NotionEndpointInputSchemas.commentsDelete,
		output: NotionEndpointOutputSchemas.commentsDelete,
	},
	'blocks.appendBlock': {
		input: NotionEndpointInputSchemas.blocksAppendBlock,
		output: NotionEndpointOutputSchemas.blocksAppendBlock,
	},
	'blocks.getManyChildBlocks': {
		input: NotionEndpointInputSchemas.blocksGetManyChildBlocks,
		output: NotionEndpointOutputSchemas.blocksGetManyChildBlocks,
	},
	'databases.getDatabase': {
		input: NotionEndpointInputSchemas.databasesGetDatabase,
		output: NotionEndpointOutputSchemas.databasesGetDatabase,
	},
	'databases.getManyDatabases': {
		input: NotionEndpointInputSchemas.databasesGetManyDatabases,
		output: NotionEndpointOutputSchemas.databasesGetManyDatabases,
	},
	'databases.searchDatabase': {
		input: NotionEndpointInputSchemas.databasesSearchDatabase,
		output: NotionEndpointOutputSchemas.databasesSearchDatabase,
	},
	'databasePages.createDatabasePage': {
		input: NotionEndpointInputSchemas.databasePagesCreateDatabasePage,
		output: NotionEndpointOutputSchemas.databasePagesCreateDatabasePage,
	},
	'databasePages.getDatabasePage': {
		input: NotionEndpointInputSchemas.databasePagesGetDatabasePage,
		output: NotionEndpointOutputSchemas.databasePagesGetDatabasePage,
	},
	'databasePages.getManyDatabasePages': {
		input: NotionEndpointInputSchemas.databasePagesGetManyDatabasePages,
		output: NotionEndpointOutputSchemas.databasePagesGetManyDatabasePages,
	},
	'databasePages.updateDatabasePage': {
		input: NotionEndpointInputSchemas.databasePagesUpdateDatabasePage,
		output: NotionEndpointOutputSchemas.databasePagesUpdateDatabasePage,
	},
	'pages.archivePage': {
		input: NotionEndpointInputSchemas.pagesArchivePage,
		output: NotionEndpointOutputSchemas.pagesArchivePage,
	},
	'pages.createPage': {
		input: NotionEndpointInputSchemas.pagesCreatePage,
		output: NotionEndpointOutputSchemas.pagesCreatePage,
	},
	'pages.searchPage': {
		input: NotionEndpointInputSchemas.pagesSearchPage,
		output: NotionEndpointOutputSchemas.pagesSearchPage,
	},
	'users.getUser': {
		input: NotionEndpointInputSchemas.usersGetUser,
		output: NotionEndpointOutputSchemas.usersGetUser,
	},
	'users.getManyUsers': {
		input: NotionEndpointInputSchemas.usersGetManyUsers,
		output: NotionEndpointOutputSchemas.usersGetManyUsers,
	},
} as const;

const notionWebhookSchemas = {
	verification: {
		description:
			'Notion URL verification — respond to confirm the webhook endpoint',
		payload: NotionVerificationPayloadSchema,
		response: VerificationEventSchema,
	},
	'databasePages.pageCreated': {
		description: 'A page was created',
		payload: PageEventSchema,
		response: PageEventSchema,
	},
	'databasePages.pageContentUpdated': {
		description:
			"A page's content was edited (aggregated, up to a minute late)",
		payload: PageEventSchema,
		response: PageEventSchema,
	},
	'databasePages.pagePropertiesUpdated': {
		description: "A page's properties were edited",
		payload: PageEventSchema,
		response: PageEventSchema,
	},
	'databasePages.pageDeleted': {
		description: 'A page was moved to trash',
		payload: PageEventSchema,
		response: PageEventSchema,
	},
	'databasePages.pageMoved': {
		description: 'A page was moved to another parent',
		payload: PageEventSchema,
		response: PageEventSchema,
	},
	'databasePages.pageUndeleted': {
		description: 'A page was restored from trash',
		payload: PageEventSchema,
		response: PageEventSchema,
	},
} as const;

const defaultAuthType: AuthTypes = 'api_key' as const;

export const notionAuthConfig = {
	api_key: {
		account: ['workspace_id'] as const,
	},
	oauth_2: {
		account: ['workspace_id'] as const,
	},
	managed: {
		account: ['workspace_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseNotionPlugin<T extends NotionPluginOptions> = CorsairPlugin<
	'notion',
	typeof NotionSchema,
	typeof notionEndpointsNested,
	typeof notionWebhooksNested,
	T,
	typeof defaultAuthType,
	typeof notionAuthConfig
>;

/**
 * We have to type the internal plugin separately from the external plugin
 * Because the internal plugin has to provide options for all possible auth methods
 * The external plugin has to provide options for the auth method the user has selected
 */
export type InternalNotionPlugin = BaseNotionPlugin<NotionPluginOptions>;

export type ExternalNotionPlugin<T extends NotionPluginOptions> =
	BaseNotionPlugin<T>;

export function notion<const T extends NotionPluginOptions>(
	// Default to an empty object cast to the expected options type because all fields
	// in NotionPluginOptions are optional, making {} a valid runtime value even though
	// TypeScript cannot narrow the generic T from an untyped literal
	incomingOptions: NotionPluginOptions & T = {} as NotionPluginOptions & T,
): ExternalNotionPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'notion',
		schema: NotionSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: notionEndpointsNested,
		webhooks: notionWebhooksNested,
		authConfig: notionAuthConfig,
		endpointMeta: notionEndpointMeta,
		endpointSchemas: notionEndpointSchemas,
		webhookSchemas: notionWebhookSchemas,
		oauthConfig: {
			providerName: 'Notion',
			authUrl: 'https://api.notion.com/v1/oauth/authorize',
			tokenUrl: 'https://api.notion.com/v1/oauth/token',
			scopes: [], // Notion OAuth does not use traditional OAuth scopes; access level is determined by workspace permissions
			tokenAuthMethod: 'basic',
			requiresRegisteredRedirect: true,
		},
		pluginWebhookMatcher: (request) => {
			const headers = request.headers;
			const hasSignature = 'x-notion-signature' in headers;
			return hasSignature;
		},
		pluginTenantWebhookMatcher: matchNotionTenantWebhook,
		oauthWebhookTenantLinkResolver: resolveNotionOAuthWebhookTenantLink,
		errorHandlers: {
			...errorHandlers,
			...options.errorHandlers,
		},
		keyBuilder: async (ctx: NotionKeyBuilderContext, source) => {
			const authType = ctx.authType;

			if (source === 'webhook' && options.webhookSecret) {
				return options.webhookSecret;
			}

			if (source === 'webhook') {
				const res = await ctx.keys.get_webhook_signature();

				if (!res) {
					throw new Error(
						'[auth-missing:notion:webhook_signature]: Notion webhook signature is missing',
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
					throw new AuthMissingError('notion', 'api_key');
				}

				return res;
			}

			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				const accessToken = await ctx.keys.get_access_token();

				if (!accessToken) {
					throw new AuthMissingError('notion', 'oauth_2');
				}

				return accessToken;
			}

			if (ctx.authType === 'managed') {
				if (!ctx.hub) {
					throw new Error(
						'[auth-missing:notion:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
					);
				}

				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'notion',
					tenantId: ctx.tenantId,
				};

				const result = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return result.accessToken;
			}

			throw new AuthMissingError('notion', 'oauth_2');
		},
	} satisfies InternalNotionPlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	NotionWebhookOutputs,
	PageEvent,
} from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	NotionEndpointInputs,
	NotionEndpointOutputs,
} from './endpoints/types';
