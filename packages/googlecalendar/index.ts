import type {
	BindEndpoints,
	BindWebhooks,
	CorsairEndpoint,
	CorsairPlugin,
	CorsairPluginContext,
	CorsairWebhook,
	KeyBuilderContext,
	PickAuth,
	PluginAuthConfig,
	PluginPermissionsConfig,
	RawWebhookRequest,
	RequiredPluginEndpointMeta,
} from 'corsair/core';
import { AuthMissingError, getOAuthAccessToken } from 'corsair/core';
import { attachManagedRefreshAuth, getManagedAccessToken } from 'corsair/hub';
import type {
	GoogleCalendarEndpointInputs,
	GoogleCalendarEndpointOutputs,
} from './endpoints';
import { CalendarEndpoints, EventsEndpoints } from './endpoints';
import {
	GoogleCalendarEndpointInputSchemas,
	GoogleCalendarEndpointOutputSchemas,
} from './endpoints/types';
import { GoogleCalendarSchema } from './schema';
import { googlecalendarSubscribe } from './subscribe';
import type {
	EventCreatedEvent,
	EventDeletedEvent,
	EventUpdatedEvent,
	GoogleCalendarWebhookOutputs,
	GoogleCalendarWebhookPayload,
} from './webhooks';
import { EventWebhooks } from './webhooks';
import { matchGoogleCalendarTenantWebhook } from './webhooks/tenant-matcher';
import type { PubSubNotification } from './webhooks/types';
import {
	decodePubSubMessage,
	GoogleCalendarWebhookEventSchema,
	PubSubNotificationSchema,
} from './webhooks/types';

export type GoogleCalendarContext = CorsairPluginContext<
	typeof GoogleCalendarSchema,
	GoogleCalendarPluginOptions
>;

type GoogleCalendarEndpoint<K extends keyof GoogleCalendarEndpointOutputs> =
	CorsairEndpoint<
		GoogleCalendarContext,
		GoogleCalendarEndpointInputs[K],
		GoogleCalendarEndpointOutputs[K]
	>;

export type GoogleCalendarEndpoints = {
	eventsCreate: GoogleCalendarEndpoint<'eventsCreate'>;
	eventsGet: GoogleCalendarEndpoint<'eventsGet'>;
	eventsGetMany: GoogleCalendarEndpoint<'eventsGetMany'>;
	eventsUpdate: GoogleCalendarEndpoint<'eventsUpdate'>;
	eventsDelete: GoogleCalendarEndpoint<'eventsDelete'>;
	calendarGetAvailability: GoogleCalendarEndpoint<'calendarGetAvailability'>;
};

export type GoogleCalendarBoundEndpoints = BindEndpoints<
	typeof googleCalendarEndpointsNested
>;

type GoogleCalendarWebhook<
	K extends keyof GoogleCalendarWebhookOutputs,
	TEvent,
> = CorsairWebhook<
	GoogleCalendarContext,
	GoogleCalendarWebhookPayload<TEvent>,
	GoogleCalendarWebhookOutputs[K]
>;

export type GoogleCalendarWebhooks = {
	onEventChanged: GoogleCalendarWebhook<
		'eventChanged',
		EventCreatedEvent | EventUpdatedEvent | EventDeletedEvent
	>;
};

export type GoogleCalendarBoundWebhooks = BindWebhooks<
	typeof googleCalendarWebhooksNested
>;

const googleCalendarEndpointsNested = {
	events: {
		create: EventsEndpoints.create,
		get: EventsEndpoints.get,
		getMany: EventsEndpoints.getMany,
		update: EventsEndpoints.update,
		delete: EventsEndpoints.delete,
	},
	calendar: {
		getAvailability: CalendarEndpoints.getAvailability,
	},
} as const;

export const googlecalendarEndpointSchemas = {
	'events.create': {
		input: GoogleCalendarEndpointInputSchemas.eventsCreate,
		output: GoogleCalendarEndpointOutputSchemas.eventsCreate,
	},
	'events.get': {
		input: GoogleCalendarEndpointInputSchemas.eventsGet,
		output: GoogleCalendarEndpointOutputSchemas.eventsGet,
	},
	'events.getMany': {
		input: GoogleCalendarEndpointInputSchemas.eventsGetMany,
		output: GoogleCalendarEndpointOutputSchemas.eventsGetMany,
	},
	'events.update': {
		input: GoogleCalendarEndpointInputSchemas.eventsUpdate,
		output: GoogleCalendarEndpointOutputSchemas.eventsUpdate,
	},
	'events.delete': {
		input: GoogleCalendarEndpointInputSchemas.eventsDelete,
		output: GoogleCalendarEndpointOutputSchemas.eventsDelete,
	},
	'calendar.getAvailability': {
		input: GoogleCalendarEndpointInputSchemas.calendarGetAvailability,
		output: GoogleCalendarEndpointOutputSchemas.calendarGetAvailability,
	},
} as const;

const googleCalendarWebhooksNested = {
	onEventChanged: EventWebhooks.onEventChanged,
} as const;

export type GoogleCalendarPluginOptions = {
	authType?: PickAuth<'oauth_2' | 'managed'>;
	key?: string;
	hooks?: InternalGoogleCalendarPlugin['hooks'];
	webhookHooks?: InternalGoogleCalendarPlugin['webhookHooks'];
	/**
	 * Permission configuration for the Google Calendar plugin.
	 * Controls what the AI agent is allowed to do.
	 * Overrides use dot-notation paths from the Google Calendar endpoint tree — invalid paths are type errors.
	 */
	permissions?: PluginPermissionsConfig<typeof googleCalendarEndpointsNested>;
};

export type GoogleCalendarKeyBuilderContext =
	KeyBuilderContext<GoogleCalendarPluginOptions>;

const googlecalendarWebhookSchemas = {
	onEventChanged: {
		description: 'A Google Calendar event was created, updated, or deleted',
		payload: PubSubNotificationSchema,
		response: GoogleCalendarWebhookEventSchema,
	},
} as const;

const defaultAuthType = 'oauth_2' as const;

/**
 * Risk-level metadata for each Google Calendar endpoint.
 * Used by the MCP server permission system to decide allow / deny / require_approval.
 */
const googleCalendarEndpointMeta = {
	'events.create': {
		riskLevel: 'write',
		description: 'Create a new calendar event',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Get one event by its event id, not the iCalUID. For one occurrence of a recurring event, use the instance id from events.getMany with singleEvents true',
	},
	'events.getMany': {
		riskLevel: 'read',
		description:
			'List events in a time window. Set singleEvents true or recurring events appear once; page with pageToken until nextPageToken is empty',
	},
	'events.update': {
		riskLevel: 'write',
		description: 'Update an existing calendar event',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description: 'Delete a calendar event',
	},
	'calendar.getAvailability': {
		riskLevel: 'read',
		description:
			'Busy time ranges only, no event details; use events.getMany to see the events',
	},
} satisfies RequiredPluginEndpointMeta<typeof googleCalendarEndpointsNested>;

export const googleCalendarAuthConfig = {
	oauth_2: {
		account: ['channel_id'] as const,
	},
	managed: {
		account: ['channel_id'] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseGoogleCalendarPlugin<T extends GoogleCalendarPluginOptions> =
	CorsairPlugin<
		'googlecalendar',
		typeof GoogleCalendarSchema,
		typeof googleCalendarEndpointsNested,
		typeof googleCalendarWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalGoogleCalendarPlugin =
	BaseGoogleCalendarPlugin<GoogleCalendarPluginOptions>;

export type ExternalGoogleCalendarPlugin<
	T extends GoogleCalendarPluginOptions,
> = BaseGoogleCalendarPlugin<T>;

export function googlecalendar<const T extends GoogleCalendarPluginOptions>(
	incomingOptions: GoogleCalendarPluginOptions &
		T = {} as GoogleCalendarPluginOptions & T,
): ExternalGoogleCalendarPlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'googlecalendar',
		authConfig: googleCalendarAuthConfig,
		schema: GoogleCalendarSchema,
		options: options,
		oauthConfig: {
			providerName: 'Google',
			authUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
			tokenUrl: 'https://oauth2.googleapis.com/token',
			revokeUrl: 'https://oauth2.googleapis.com/revoke',
			scopes: [
				'https://www.googleapis.com/auth/calendar.events',
				// calendar.getAvailability hits freeBusy.query, which events
				// scope does not cover. Narrowest scope that does.
				'https://www.googleapis.com/auth/calendar.freebusy',
			],
			authParams: { access_type: 'offline', prompt: 'consent' },
		},
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: googleCalendarEndpointsNested,
		webhooks: googleCalendarWebhooksNested,
		endpointMeta: googleCalendarEndpointMeta,
		endpointSchemas: googlecalendarEndpointSchemas,
		webhookSchemas: googlecalendarWebhookSchemas,
		keyBuilder: async (ctx: GoogleCalendarKeyBuilderContext) => {
			const authType = ctx.authType;

			if (options.key) {
				return options.key;
			}

			if (ctx.authType === 'oauth_2') {
				return getOAuthAccessToken(ctx, {
					plugin: 'googlecalendar',
					tokenUrl: 'https://oauth2.googleapis.com/token',
				});
			}

			// Corsair's own Google app: Hub holds the client secret, so the token
			// comes from (and refreshes through) Hub rather than Google directly.
			if (ctx.authType === 'managed') {
				if (!ctx.hub) {
					throw new Error(
						'[auth-missing:googlecalendar:managed]: Hub config is required for managed auth. Pass hub: { ... } to createCorsair().',
					);
				}
				const managedContext = {
					keys: ctx.keys,
					hub: ctx.hub,
					plugin: 'googlecalendar',
					tenantId: ctx.tenantId,
				};
				const result = await getManagedAccessToken(managedContext);
				await attachManagedRefreshAuth(ctx, managedContext);
				return result.accessToken;
			}

			throw new AuthMissingError('googlecalendar', 'oauth_2');
		},
		pluginWebhookMatcher: (request: RawWebhookRequest) => {
			const headers = request.headers;
			const isFromGoogle =
				headers.from === 'noreply@google.com' ||
				(typeof headers['user-agent'] === 'string' &&
					headers['user-agent'].includes('APIs-Google'));

			if (!isFromGoogle) return false;

			const body = request.body as PubSubNotification;
			if (!body?.message?.data) return false;

			try {
				const decoded = decodePubSubMessage(body.message.data);

				return (
					!!decoded.resourceUri && decoded.resourceUri.includes('calendar')
				);
			} catch {
				return false;
			}
		},
		pluginTenantWebhookMatcher: matchGoogleCalendarTenantWebhook,
		subscribe: googlecalendarSubscribe,
	} satisfies InternalGoogleCalendarPlugin;
}

// ─────────────────────────────────────────────────────────────────────────────
// Webhook Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	EventCreatedEvent,
	EventDeletedEvent,
	EventUpdatedEvent,
	GoogleCalendarEventName,
	GoogleCalendarPushNotification,
	GoogleCalendarWebhookEvent,
	GoogleCalendarWebhookOutputs,
	GoogleCalendarWebhookPayload,
	PubSubMessage,
	PubSubNotification,
} from './webhooks/types';
export {
	createGoogleCalendarWebhookMatcher,
	decodePubSubMessage,
} from './webhooks/types';

// ─────────────────────────────────────────────────────────────────────────────
// Endpoint Type Exports
// ─────────────────────────────────────────────────────────────────────────────

export type {
	GoogleCalendarEndpointInputs,
	GoogleCalendarEndpointOutputSchemas,
	GoogleCalendarEndpointOutputs,
} from './endpoints/types';
export { GoogleCalendarSchema } from './schema';
export type * from './types';
