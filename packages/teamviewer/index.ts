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
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import {
	teamviewerEndpointMeta as generatedEndpointMeta,
	teamviewerEndpointSchemas,
	teamviewerEndpointsNested,
} from './endpoints/catalog';
import type {
	TeamViewerEndpointInputs,
	TeamViewerEndpointOutputs,
} from './endpoints/types';
import { errorHandlers } from './error-handlers';
import { TeamViewerSchema } from './schema';

export type TeamViewerPluginOptions = {
	authType?: PickAuth<'api_key' | 'oauth_2'>;
	/** A TeamViewer Management Console script token. */
	key?: string;
	hooks?: InternalTeamViewerPlugin['hooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof teamviewerEndpointsNested>;
};

/** One API key per connected account, sent in the `Authorization` header. */
export const teamviewerAuthConfig = {
	api_key: {},
	oauth_2: {},
} as const satisfies PluginAuthConfig;

export type TeamViewerContext = CorsairPluginContext<
	typeof TeamViewerSchema,
	TeamViewerPluginOptions,
	undefined,
	typeof teamviewerAuthConfig
>;

export type TeamViewerKeyBuilderContext = KeyBuilderContext<
	TeamViewerPluginOptions,
	typeof teamviewerAuthConfig
>;

export type TeamViewerBoundEndpoints = BindEndpoints<
	typeof teamviewerEndpointsNested
>;

export type TeamViewerEndpoints = {
	[Id in keyof TeamViewerEndpointOutputs]: CorsairEndpoint<
		TeamViewerContext,
		TeamViewerEndpointInputs[Id],
		TeamViewerEndpointOutputs[Id]
	>;
};

export { teamviewerEndpointSchemas };

// One entry per operation, generated with the catalog (endpoints/catalog.ts).
const teamviewerEndpointMeta =
	generatedEndpointMeta satisfies RequiredPluginEndpointMeta<
		typeof teamviewerEndpointsNested
	>;

const defaultAuthType = 'api_key' as const;

export type BaseTeamViewerPlugin<T extends TeamViewerPluginOptions> =
	CorsairPlugin<
		'teamviewer',
		typeof TeamViewerSchema,
		typeof teamviewerEndpointsNested,
		{},
		T,
		typeof defaultAuthType,
		typeof teamviewerAuthConfig
	>;

export type InternalTeamViewerPlugin =
	BaseTeamViewerPlugin<TeamViewerPluginOptions>;

export type ExternalTeamViewerPlugin<T extends TeamViewerPluginOptions> =
	BaseTeamViewerPlugin<T>;

export function teamviewer<const T extends TeamViewerPluginOptions>(
	// Safe: every TeamViewerPluginOptions field is optional, so an empty object satisfies it.
	incomingOptions: TeamViewerPluginOptions & T = {} as TeamViewerPluginOptions &
		T,
): ExternalTeamViewerPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'teamviewer',
		schema: TeamViewerSchema,
		options: options,
		hooks: options.hooks,
		endpoints: teamviewerEndpointsNested,
		webhooks: {},
		authConfig: teamviewerAuthConfig,
		oauthConfig: {
			providerName: 'TeamViewer',
			authUrl: 'https://login.teamviewer.com/oauth2/authorize',
			tokenUrl: 'https://webapi.teamviewer.com/api/v1/oauth2/token',
			// TeamViewer app permissions are selected in the Management Console.
			scopes: [],
			tokenAuthMethod: 'body',
		},
		endpointMeta: teamviewerEndpointMeta,
		endpointSchemas: teamviewerEndpointSchemas,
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
		keyBuilder: async (ctx: TeamViewerKeyBuilderContext, source) => {
			if (source !== 'endpoint') return '';
			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(
					ctx as Parameters<typeof getOAuthAccessToken>[0],
					{
						plugin: 'teamviewer',
						tokenUrl: 'https://webapi.teamviewer.com/api/v1/oauth2/token',
						tokenAuthMethod: 'body',
					},
				);
			}
			let stored: string | null | undefined;
			try {
				stored = await ctx.keys?.get_api_key();
			} catch (error) {
				if (!(error instanceof Error && /no dek found/i.test(error.message)))
					throw error;
			}
			const token =
				stored ||
				((ctx.tenantId ?? 'default') === 'default' ? options.key : undefined);
			if (!token) throw new AuthMissingError('teamviewer', 'api_key');
			return token;
		},
	} satisfies InternalTeamViewerPlugin;
}

export {
	createTeamViewerOperation,
	getTeamViewerInputSchema,
	getTeamViewerOutputSchema,
	TEAMVIEWER_OPERATION_IDS,
} from './endpoints';
export type {
	TeamViewerEndpointInputs,
	TeamViewerEndpointOutputs,
	TeamViewerJsonValue,
	TeamViewerOperationId,
} from './endpoints/types';
export {
	TeamViewerEndpointInputSchemas,
	TeamViewerEndpointOutputSchemas,
} from './endpoints/types';
