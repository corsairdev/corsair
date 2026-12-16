import type {
	AuthTypes,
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
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { granolaMcpEndpointsNested } from './endpoints';
import type {
	GranolaMcpEndpointInputs,
	GranolaMcpEndpointOutputs,
} from './endpoints/types';
import {
	GranolaMcpEndpointInputSchemas,
	GranolaMcpEndpointOutputSchemas,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { GranolaMcpSchema } from './schema';

export type GranolaMcpPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	hooks?: InternalGranolaMcpPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof granolaMcpEndpointsNested>;
};

export type GranolaMcpContext = CorsairPluginContext<
	typeof GranolaMcpSchema,
	GranolaMcpPluginOptions
>;

export type GranolaMcpKeyBuilderContext =
	KeyBuilderContext<GranolaMcpPluginOptions>;

export type GranolaMcpBoundEndpoints = BindEndpoints<
	typeof granolaMcpEndpointsNested
>;

type GranolaMcpEndpoint<K extends keyof GranolaMcpEndpointOutputs> =
	CorsairEndpoint<
		GranolaMcpContext,
		GranolaMcpEndpointInputs[K],
		GranolaMcpEndpointOutputs[K]
	>;

export type GranolaMcpEndpoints = {
	[K in keyof GranolaMcpEndpointOutputs]: GranolaMcpEndpoint<K>;
};

const schemaFor = <K extends keyof GranolaMcpEndpointInputs>(operation: K) =>
	({
		input: GranolaMcpEndpointInputSchemas[operation],
		output: GranolaMcpEndpointOutputSchemas[operation],
	}) as const;

export const granolaMcpEndpointSchemas = {
	'meetings.list': schemaFor('meetings.list'),
	'meetings.search': schemaFor('meetings.search'),
	'meetings.get': schemaFor('meetings.get'),
	'meetings.query': schemaFor('meetings.query'),
	'meetings.getTranscript': schemaFor('meetings.getTranscript'),
	'meetings.getAttachment': schemaFor('meetings.getAttachment'),
	'meetings.generateSummary': schemaFor('meetings.generateSummary'),
	'meetings.updateTitle': schemaFor('meetings.updateTitle'),
	'meetings.updatePrivateNotes': schemaFor('meetings.updatePrivateNotes'),
	'meetings.updateSummary': schemaFor('meetings.updateSummary'),
	'meetings.createFromTranscript': schemaFor('meetings.createFromTranscript'),
	'transcripts.search': schemaFor('transcripts.search'),
	'folders.list': schemaFor('folders.list'),
	'folders.create': schemaFor('folders.create'),
	'folders.update': schemaFor('folders.update'),
	'folders.addNote': schemaFor('folders.addNote'),
	'folders.removeNote': schemaFor('folders.removeNote'),
	'templates.list': schemaFor('templates.list'),
	'account.getInfo': schemaFor('account.getInfo'),
	'account.getAgentBrief': schemaFor('account.getAgentBrief'),
} as const satisfies RequiredPluginEndpointSchemas<
	typeof granolaMcpEndpointsNested
>;

const defaultAuthType: AuthTypes = 'oauth_2' as const;

// Risk levels follow Granola's own tool annotations: tools it marks
// destructive (edits that overwrite text, or folder changes that grant or
// revoke other people's access to a note) are `destructive` here.
export const granolaMcpEndpointMeta = {
	'meetings.list': {
		riskLevel: 'read',
		description:
			"Deprecated by Granola: use meetings.search instead, which also lists meetings by date range (from_date/to_date, no query needed). Still works: lists the user's Granola meetings in a time range (last 7 days by default), with titles and metadata.",
	},
	'meetings.search': {
		riskLevel: 'read',
		description:
			'Search or browse Granola meetings by keywords, participant, folder and date range, with note headers for each match. Use this to list meetings too: omit query and keywords to browse by date. Replaces the deprecated meetings.list.',
	},
	'meetings.get': {
		riskLevel: 'read',
		description:
			'Read up to 10 Granola meetings by ID: AI summary, private notes, attendees, attachments and metadata.',
	},
	'meetings.query': {
		riskLevel: 'read',
		description:
			"Deprecated by Granola: use meetings.search to find meetings and meetings.get to read them. Still works: asks Granola Chat a natural-language question about the user's meetings; the answer cites the source notes.",
	},
	'meetings.getTranscript': {
		riskLevel: 'read',
		description:
			'Read the verbatim transcript of one or more Granola meetings, paged by offset or by chunk. Needs a paid Granola plan.',
	},
	'meetings.getAttachment': {
		riskLevel: 'read',
		description:
			'Read the attachments of a Granola meeting (slides and screen snapshots), with descriptions and optional images.',
	},
	'meetings.generateSummary': {
		riskLevel: 'write',
		description:
			"Generate a meeting's AI summary in Granola, optionally with a template from templates.list. Needs a paid Granola plan.",
	},
	'meetings.updateTitle': {
		riskLevel: 'destructive',
		description: 'Rename a Granola meeting. Needs a paid Granola plan.',
	},
	'meetings.updatePrivateNotes': {
		riskLevel: 'destructive',
		description:
			"Append, prepend or replace text in a Granola meeting's private notes. Needs a paid Granola plan.",
	},
	'meetings.updateSummary': {
		riskLevel: 'destructive',
		description:
			"Replace text in a Granola meeting's AI summary. Needs a paid Granola plan.",
	},
	'meetings.createFromTranscript': {
		riskLevel: 'write',
		description:
			'Create a Granola meeting note from a transcript recorded elsewhere; Granola then writes its summary. Long transcripts can be sent in parts.',
	},
	'transcripts.search': {
		riskLevel: 'read',
		description:
			'Search the text of Granola meeting transcripts by keywords, participant, folder and date range. Needs a paid Granola plan.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'List or search Granola meeting folders, with visibility, audience, note counts and the user’s role.',
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'Create a top-level Granola folder, private or shared with the workspace. Needs a paid Granola plan.',
	},
	'folders.update': {
		riskLevel: 'destructive',
		description:
			'Rename a Granola folder or change its description. Needs a paid Granola plan.',
	},
	'folders.addNote': {
		riskLevel: 'destructive',
		description:
			'Add a Granola note to a folder, which gives everyone with access to the folder access to the note. Needs a paid Granola plan.',
	},
	'folders.removeNote': {
		riskLevel: 'destructive',
		description:
			'Remove a Granola note from a folder, which can take away other people’s access to it. Needs a paid Granola plan.',
	},
	'templates.list': {
		riskLevel: 'read',
		description:
			"List the user's Granola note templates, for use with meetings.generateSummary.",
	},
	'account.getInfo': {
		riskLevel: 'read',
		description:
			'Get the connected Granola account: email, Granola MCP plan and workspace.',
	},
	'account.getAgentBrief': {
		riskLevel: 'read',
		description:
			"Get the user's Granola work profile (role, priorities, collaborators, team glossary) built from their meetings. Needs a paid Granola plan.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof granolaMcpEndpointsNested
>;

export const granolaMcpAuthConfig = {
	oauth_2: {
		account: [] as const,
	},
	managed: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseGranolaMcpPlugin<T extends GranolaMcpPluginOptions> =
	CorsairPlugin<
		'granolamcp',
		typeof GranolaMcpSchema,
		typeof granolaMcpEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType
	>;

export type InternalGranolaMcpPlugin =
	BaseGranolaMcpPlugin<GranolaMcpPluginOptions>;

export type ExternalGranolaMcpPlugin<T extends GranolaMcpPluginOptions> =
	BaseGranolaMcpPlugin<T>;

const GRANOLA_OAUTH_AUTHORIZE_URL =
	'https://mcp-auth.granola.ai/oauth2/authorize';
const GRANOLA_OAUTH_TOKEN_URL = 'https://mcp-auth.granola.ai/oauth2/token';
// RFC 8707 resource indicator: the token is minted for Granola's MCP server.
const GRANOLA_MCP_RESOURCE = 'https://mcp.granola.ai/mcp';

export function granolamcp<const T extends GranolaMcpPluginOptions>(
	incomingOptions: GranolaMcpPluginOptions & T = {} as GranolaMcpPluginOptions &
		T,
): ExternalGranolaMcpPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'granolamcp',
		authConfig: granolaMcpAuthConfig,
		// Granola's MCP server accepts only OAuth: no API keys. Clients register
		// themselves at https://mcp-auth.granola.ai/oauth2/register (RFC 7591)
		// with their redirect URIs, so the redirect must be the registered one.
		oauthConfig: {
			providerName: 'Granola MCP',
			authUrl: GRANOLA_OAUTH_AUTHORIZE_URL,
			tokenUrl: GRANOLA_OAUTH_TOKEN_URL,
			scopes: ['openid', 'offline_access'],
			pkce: true,
			requiresRegisteredRedirect: true,
			authParams: { resource: GRANOLA_MCP_RESOURCE },
		},
		schema: GranolaMcpSchema,
		options,
		hooks: options.hooks,
		webhookHooks: undefined,
		endpoints: granolaMcpEndpointsNested,
		webhooks: {} as const,
		endpointMeta: granolaMcpEndpointMeta,
		endpointSchemas: granolaMcpEndpointSchemas,
		webhookSchemas: {} as const,
		pluginWebhookMatcher: undefined,
		errorHandlers: (() => {
			const { DEFAULT: defaultHandler, ...specificDefaults } = errorHandlers;
			return {
				...specificDefaults,
				...(options.errorHandlers || {}),
				DEFAULT: options.errorHandlers?.DEFAULT || defaultHandler,
			};
		})(),
		keyBuilder: async (ctx: GranolaMcpKeyBuilderContext, source) => {
			if (
				source === 'endpoint' &&
				ctx.tenantId === 'default' &&
				ctx.hasExplicitAccount === false &&
				options.key
			) {
				return options.key;
			}

			if (source === 'endpoint' && ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'granolamcp',
					tokenUrl: GRANOLA_OAUTH_TOKEN_URL,
				});
			}

			if (source === 'endpoint' && ctx.authType === 'managed') {
				return resolveManagedAccessToken(ctx, 'granolamcp');
			}

			throw new AuthMissingError('granolamcp', 'oauth_2');
		},
	} satisfies InternalGranolaMcpPlugin;
}

export type {
	GranolaMcpEndpointInputs,
	GranolaMcpEndpointOutputs,
	GranolaMcpToolResult,
} from './endpoints/types';
