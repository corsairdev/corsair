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
import { googleDriveEndpointMeta, googledriveEndpointSchemas } from '../index';
import { remoteTools } from './coverage';
import * as ops from './operations';

const ID = 'googledrivemcp';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';

export const googledrivemcpAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/** The googledrive plugin's operations that Google has a tool for, under the same names. */
export const googledrivemcpEndpointsNested = {
	files: {
		list: ops.filesList,
		get: ops.filesGet,
		createFromText: ops.filesCreateFromText,
		upload: ops.filesUpload,
		update: ops.filesUpdate,
		copy: ops.filesCopy,
		move: ops.filesMove,
		download: ops.filesDownload,
		export: ops.filesExport,
		exportText: ops.filesExportText,
		share: ops.filesShare,
	},
	folders: {
		create: ops.foldersCreate,
		get: ops.foldersGet,
		list: ops.foldersList,
		share: ops.foldersShare,
	},
	sharedDrives: {
		get: ops.sharedDrivesGet,
		list: ops.sharedDrivesList,
	},
	search: {
		filesAndFolders: ops.searchFilesAndFolders,
	},
} as const;

export type GoogleDriveMcpBoundEndpoints = BindEndpoints<
	typeof googledrivemcpEndpointsNested
>;

export type GoogleDriveMcpPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	permissions?: PluginPermissionsConfig<typeof googledrivemcpEndpointsNested>;
};

const schema = { version: '1.0.0', entities: {} } as const;
const defaultAuthType = 'oauth_2' as const;

export type GoogleDriveMcpPlugin<T extends GoogleDriveMcpPluginOptions> =
	CorsairPlugin<
		'googledrivemcp',
		typeof schema,
		typeof googledrivemcpEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType,
		typeof googledrivemcpAuthConfig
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
 * Google Drive for AI agents, through Google's own Drive MCP server: the
 * googledrive plugin's operations, inputs and answers. `remoteTools` says where the answers differ and
 * what Google has no tool for. It keeps nothing it reads.
 *
 * Its OAuth client must be marked "Use this client for an AI-powered agent" in
 * Google Auth Platform, in a project with the Drive API and the Drive MCP API on.
 * Google asks the person to approve some calls; see `providerApprovals`.
 */
export function googledrivemcp<const T extends GoogleDriveMcpPluginOptions>(
	incomingOptions: GoogleDriveMcpPluginOptions &
		T = {} as GoogleDriveMcpPluginOptions & T,
): GoogleDriveMcpPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: ID,
		schema,
		options,
		authConfig: googledrivemcpAuthConfig,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: TOKEN_URL,
			scopes: ['https://www.googleapis.com/auth/drive'],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		endpoints: googledrivemcpEndpointsNested,
		endpointMeta: offered(googleDriveEndpointMeta),
		endpointSchemas: offered(googledriveEndpointSchemas),
		providerApprovals: true,
		remoteTools,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				GoogleDriveMcpPluginOptions,
				typeof googledrivemcpAuthConfig
			>,
		) => {
			if (options.key) return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: ID, tokenUrl: TOKEN_URL });
			if (ctx.authType === 'managed') return resolveManagedAccessToken(ctx, ID);
			throw new AuthMissingError(ID, 'oauth_2');
		},
	} satisfies GoogleDriveMcpPlugin<GoogleDriveMcpPluginOptions>;
}
