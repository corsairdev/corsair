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
import {
	googleCalendarEndpointMeta,
	googlecalendarEndpointSchemas,
} from '../index';
import { remoteTools } from './coverage';
import * as ops from './operations';

const ID = 'googlecalendarmcp';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';

export const googlecalendarmcpAuthConfig = {
	oauth_2: {},
	managed: {},
} as const satisfies PluginAuthConfig;

/** The googlecalendar plugin's operations, under the same names. */
export const googlecalendarmcpEndpointsNested = {
	events: {
		create: ops.eventsCreate,
		get: ops.eventsGet,
		getMany: ops.eventsGetMany,
		update: ops.eventsUpdate,
		delete: ops.eventsDelete,
	},
	calendar: {
		getAvailability: ops.calendarGetAvailability,
	},
} as const;

export type GoogleCalendarMcpBoundEndpoints = BindEndpoints<
	typeof googlecalendarmcpEndpointsNested
>;

export type GoogleCalendarMcpPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	permissions?: PluginPermissionsConfig<
		typeof googlecalendarmcpEndpointsNested
	>;
};

const schema = { version: '1.0.0', entities: {} } as const;
const defaultAuthType = 'oauth_2' as const;

export type GoogleCalendarMcpPlugin<T extends GoogleCalendarMcpPluginOptions> =
	CorsairPlugin<
		'googlecalendarmcp',
		typeof schema,
		typeof googlecalendarmcpEndpointsNested,
		Record<string, never>,
		T,
		typeof defaultAuthType,
		typeof googlecalendarmcpAuthConfig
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
 * Google Calendar for AI agents, through Google's own Calendar MCP server: the
 * googlecalendar plugin's operations, inputs and answers. `remoteTools` says where
 * the answers differ. It keeps nothing it reads.
 *
 * Its OAuth client must be marked "Use this client for an AI-powered agent" in
 * Google Auth Platform, in a project with the Calendar API and the Calendar MCP API on.
 * Google asks the person to approve some calls; see `providerApprovals`.
 */
export function googlecalendarmcp<
	const T extends GoogleCalendarMcpPluginOptions,
>(
	incomingOptions: GoogleCalendarMcpPluginOptions &
		T = {} as GoogleCalendarMcpPluginOptions & T,
): GoogleCalendarMcpPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: ID,
		schema,
		options,
		authConfig: googlecalendarmcpAuthConfig,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: TOKEN_URL,
			scopes: [
				'https://www.googleapis.com/auth/calendar.events',
				'https://www.googleapis.com/auth/calendar.freebusy',
			],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		endpoints: googlecalendarmcpEndpointsNested,
		endpointMeta: offered(googleCalendarEndpointMeta),
		endpointSchemas: offered(googlecalendarEndpointSchemas),
		providerApprovals: true,
		remoteTools,
		keyBuilder: async (
			ctx: KeyBuilderContext<
				GoogleCalendarMcpPluginOptions,
				typeof googlecalendarmcpAuthConfig
			>,
		) => {
			if (options.key) return options.key;
			if (ctx.authType === 'oauth_2')
				return getOAuthAccessToken(ctx, { plugin: ID, tokenUrl: TOKEN_URL });
			if (ctx.authType === 'managed') return resolveManagedAccessToken(ctx, ID);
			throw new AuthMissingError(ID, 'oauth_2');
		},
	} satisfies GoogleCalendarMcpPlugin<GoogleCalendarMcpPluginOptions>;
}
