import type {
	BindEndpoints,
	CorsairPlugin,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { resolveManagedAccessToken } from 'corsair/hub';
import { gmailEndpointMeta, gmailEndpointSchemas } from '../index';
import { remoteTools } from './coverage';
import * as ops from './operations';

const ID = 'gmailmcp';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';

export const gmailmcpAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/** The gmail plugin's operations that Google has a tool for, under the same names. */
export const gmailmcpEndpointsNested = {
	messages: {
		list: ops.messagesList,
		get: ops.messagesGet,
		send: ops.messagesSend,
		modify: ops.messagesModify,
		batchModify: ops.messagesBatchModify,
		trash: ops.messagesTrash,
		untrash: ops.messagesUntrash,
	},
	labels: {
		list: ops.labelsList,
		get: ops.labelsGet,
		create: ops.labelsCreate,
		update: ops.labelsUpdate,
	},
	drafts: {
		list: ops.draftsList,
		get: ops.draftsGet,
		create: ops.draftsCreate,
		update: ops.draftsUpdate,
		send: ops.draftsSend,
	},
	threads: {
		list: ops.threadsList,
		get: ops.threadsGet,
		modify: ops.threadsModify,
		trash: ops.threadsTrash,
		untrash: ops.threadsUntrash,
	},
} as const;

export type GmailMcpBoundEndpoints = BindEndpoints<
	typeof gmailmcpEndpointsNested
>;

export type GmailMcpPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	permissions?: PluginPermissionsConfig<typeof gmailmcpEndpointsNested>;
};

const schema = { version: '1.0.0', entities: {} } as const;
const defaultAuthType = 'oauth_2' as const;

export type GmailMcpPlugin<T extends GmailMcpPluginOptions> = CorsairPlugin<
	'gmailmcp',
	typeof schema,
	typeof gmailmcpEndpointsNested,
	Record<string, never>,
	T,
	typeof defaultAuthType,
	typeof gmailmcpAuthConfig
>;

/** The entries of a map keyed by operation that this plugin has. */
function offered<T>(entries: Record<string, T>): Record<string, T> {
	return Object.fromEntries(
		Object.entries(entries).filter(
			([operation]) => remoteTools.operations[operation]?.tool,
		),
	);
}

/**
 * Gmail for AI agents, through Google's own Gmail MCP server: the gmail plugin's
 * operations, inputs and answers. `remoteTools` says where the answers differ and
 * what Google has no tool for. It keeps nothing it reads.
 *
 * Its OAuth client must be marked "Use this client for an AI-powered agent" in
 * Google Auth Platform, in a project with the Gmail API and the Gmail MCP API on.
 * Google asks the person to approve some calls; see `providerApprovals`.
 */
export function gmailmcp<const T extends GmailMcpPluginOptions>(
	incomingOptions: GmailMcpPluginOptions & T = {} as GmailMcpPluginOptions & T,
): GmailMcpPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: ID,
		schema,
		options,
		authConfig: gmailmcpAuthConfig,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: TOKEN_URL,
			scopes: ['https://www.googleapis.com/auth/gmail.modify'],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		endpoints: gmailmcpEndpointsNested,
		endpointMeta: offered(gmailEndpointMeta),
		endpointSchemas: offered(gmailEndpointSchemas),
		providerApprovals: true,
		remoteTools,
		keyBuilder: async (
			ctx: KeyBuilderContext<GmailMcpPluginOptions, typeof gmailmcpAuthConfig>,
		) => {
			if (options.key) return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: ID, tokenUrl: TOKEN_URL });
			if (ctx.authType === 'managed') return resolveManagedAccessToken(ctx, ID);
			throw new AuthMissingError(ID, 'oauth_2');
		},
	} satisfies GmailMcpPlugin<GmailMcpPluginOptions>;
}
