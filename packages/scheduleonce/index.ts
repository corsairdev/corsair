import type {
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
	RequiredPluginEndpointSchemas,
	RequiredPluginWebhookSchemas,
} from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import {
	BookingCalendars,
	BookingPages,
	Bookings,
	Contacts,
	EventTypes,
	MasterPages,
	SmsNotifications,
	Teams,
	Test,
	Users,
	Webhooks,
} from './endpoints';
import type {
	ScheduleonceEndpointInputs,
	ScheduleonceEndpointOutputs,
} from './endpoints/types';
import {
	ScheduleonceEndpointInputSchemas,
	ScheduleonceEndpointOutputSchemas,
	scheduleonceEndpointRiskLevels,
} from './endpoints/types';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { ScheduleonceSchema } from './schema';
import { BookingWebhooks, ConversationWebhooks } from './webhooks';
import type {
	ScheduleonceWebhookEnvelope,
	ScheduleonceWebhookOutputs,
} from './webhooks/types';
import {
	matchScheduleonceWebhook,
	ScheduleonceWebhookEventSchemas,
} from './webhooks/types';

export type ScheduleoncePluginOptions = {
	authType?: PickAuth<'api_key'>;
	key?: string;
	webhookSecret?: string;
	hooks?: InternalScheduleoncePlugin['hooks'];
	webhookHooks?: InternalScheduleoncePlugin['webhookHooks'];
	errorHandlers?: CorsairErrorHandler;
	permissions?: PluginPermissionsConfig<typeof scheduleonceEndpointsNested>;
};

export type ScheduleonceContext = CorsairPluginContext<
	typeof ScheduleonceSchema,
	ScheduleoncePluginOptions
>;

export type ScheduleonceKeyBuilderContext =
	KeyBuilderContext<ScheduleoncePluginOptions>;

export type ScheduleonceBoundEndpoints = BindEndpoints<
	typeof scheduleonceEndpointsNested
>;

type ScheduleonceEndpoint<K extends keyof ScheduleonceEndpointOutputs> =
	CorsairEndpoint<
		ScheduleonceContext,
		ScheduleonceEndpointInputs[K],
		ScheduleonceEndpointOutputs[K]
	>;

export type ScheduleonceEndpoints = {
	testValidateKey: ScheduleonceEndpoint<'testValidateKey'>;
	bookingsList: ScheduleonceEndpoint<'bookingsList'>;
	bookingsGet: ScheduleonceEndpoint<'bookingsGet'>;
	bookingsCancel: ScheduleonceEndpoint<'bookingsCancel'>;
	bookingsNoShow: ScheduleonceEndpoint<'bookingsNoShow'>;
	bookingsRequestReschedule: ScheduleonceEndpoint<'bookingsRequestReschedule'>;
	bookingsReassign: ScheduleonceEndpoint<'bookingsReassign'>;
	bookingCalendarsList: ScheduleonceEndpoint<'bookingCalendarsList'>;
	bookingCalendarsGet: ScheduleonceEndpoint<'bookingCalendarsGet'>;
	bookingCalendarsTimeSlots: ScheduleonceEndpoint<'bookingCalendarsTimeSlots'>;
	bookingCalendarsBook: ScheduleonceEndpoint<'bookingCalendarsBook'>;
	bookingCalendarsOneTimeLink: ScheduleonceEndpoint<'bookingCalendarsOneTimeLink'>;
	bookingPagesList: ScheduleonceEndpoint<'bookingPagesList'>;
	bookingPagesGet: ScheduleonceEndpoint<'bookingPagesGet'>;
	eventTypesList: ScheduleonceEndpoint<'eventTypesList'>;
	eventTypesGet: ScheduleonceEndpoint<'eventTypesGet'>;
	masterPagesList: ScheduleonceEndpoint<'masterPagesList'>;
	masterPagesGet: ScheduleonceEndpoint<'masterPagesGet'>;
	masterPagesOneTimeLink: ScheduleonceEndpoint<'masterPagesOneTimeLink'>;
	usersList: ScheduleonceEndpoint<'usersList'>;
	usersCreate: ScheduleonceEndpoint<'usersCreate'>;
	usersGet: ScheduleonceEndpoint<'usersGet'>;
	usersUpdate: ScheduleonceEndpoint<'usersUpdate'>;
	usersRemove: ScheduleonceEndpoint<'usersRemove'>;
	usersGetAvailability: ScheduleonceEndpoint<'usersGetAvailability'>;
	usersUpdateAvailability: ScheduleonceEndpoint<'usersUpdateAvailability'>;
	teamsList: ScheduleonceEndpoint<'teamsList'>;
	teamsGet: ScheduleonceEndpoint<'teamsGet'>;
	contactsList: ScheduleonceEndpoint<'contactsList'>;
	contactsCreate: ScheduleonceEndpoint<'contactsCreate'>;
	contactsGet: ScheduleonceEndpoint<'contactsGet'>;
	contactsUpdate: ScheduleonceEndpoint<'contactsUpdate'>;
	contactsRemove: ScheduleonceEndpoint<'contactsRemove'>;
	webhooksCreate: ScheduleonceEndpoint<'webhooksCreate'>;
	webhooksList: ScheduleonceEndpoint<'webhooksList'>;
	webhooksGet: ScheduleonceEndpoint<'webhooksGet'>;
	webhooksRemove: ScheduleonceEndpoint<'webhooksRemove'>;
	smsNotificationsList: ScheduleonceEndpoint<'smsNotificationsList'>;
};

type ScheduleonceWebhook<K extends keyof ScheduleonceWebhookOutputs> =
	CorsairWebhook<
		ScheduleonceContext,
		ScheduleonceWebhookEnvelope,
		ScheduleonceWebhookOutputs[K]
	>;

export type ScheduleonceWebhooks = {
	bookings: {
		booking: ScheduleonceWebhook<'booking'>;
		scheduled: ScheduleonceWebhook<'bookingScheduled'>;
		rescheduled: ScheduleonceWebhook<'bookingRescheduled'>;
		canceledThenRescheduled: ScheduleonceWebhook<'bookingCanceledThenRescheduled'>;
		canceledRescheduleRequested: ScheduleonceWebhook<'bookingCanceledRescheduleRequested'>;
		canceled: ScheduleonceWebhook<'bookingCanceled'>;
		completed: ScheduleonceWebhook<'bookingCompleted'>;
		noShow: ScheduleonceWebhook<'bookingNoShow'>;
		reassigned: ScheduleonceWebhook<'bookingReassigned'>;
	};
	conversations: {
		conversation: ScheduleonceWebhook<'conversation'>;
		started: ScheduleonceWebhook<'conversationStarted'>;
		closed: ScheduleonceWebhook<'conversationClosed'>;
		abandoned: ScheduleonceWebhook<'conversationAbandoned'>;
	};
};

export type ScheduleonceBoundWebhooks = BindWebhooks<ScheduleonceWebhooks>;

const scheduleonceEndpointsNested = {
	test: {
		validateKey: Test.validateKey,
	},
	bookings: {
		list: Bookings.list,
		get: Bookings.get,
		cancel: Bookings.cancel,
		noShow: Bookings.noShow,
		requestReschedule: Bookings.requestReschedule,
		reassign: Bookings.reassign,
	},
	bookingCalendars: {
		list: BookingCalendars.list,
		get: BookingCalendars.get,
		timeSlots: BookingCalendars.timeSlots,
		book: BookingCalendars.book,
		oneTimeLink: BookingCalendars.oneTimeLink,
	},
	bookingPages: {
		list: BookingPages.list,
		get: BookingPages.get,
	},
	eventTypes: {
		list: EventTypes.list,
		get: EventTypes.get,
	},
	masterPages: {
		list: MasterPages.list,
		get: MasterPages.get,
		oneTimeLink: MasterPages.oneTimeLink,
	},
	users: {
		list: Users.list,
		create: Users.create,
		get: Users.get,
		update: Users.update,
		delete: Users.remove,
		getAvailability: Users.getAvailability,
		updateAvailability: Users.updateAvailability,
	},
	teams: {
		list: Teams.list,
		get: Teams.get,
	},
	contacts: {
		list: Contacts.list,
		create: Contacts.create,
		get: Contacts.get,
		update: Contacts.update,
		delete: Contacts.remove,
	},
	webhooks: {
		create: Webhooks.create,
		list: Webhooks.list,
		get: Webhooks.get,
		delete: Webhooks.remove,
	},
	smsNotifications: {
		list: SmsNotifications.list,
	},
} as const;

const scheduleonceWebhooksNested = {
	bookings: BookingWebhooks,
	conversations: ConversationWebhooks,
} as const;

export const scheduleonceEndpointSchemas = {
	'test.validateKey': {
		input: ScheduleonceEndpointInputSchemas.testValidateKey,
		output: ScheduleonceEndpointOutputSchemas.testValidateKey,
	},
	'bookings.list': {
		input: ScheduleonceEndpointInputSchemas.bookingsList,
		output: ScheduleonceEndpointOutputSchemas.bookingsList,
	},
	'bookings.get': {
		input: ScheduleonceEndpointInputSchemas.bookingsGet,
		output: ScheduleonceEndpointOutputSchemas.bookingsGet,
	},
	'bookings.cancel': {
		input: ScheduleonceEndpointInputSchemas.bookingsCancel,
		output: ScheduleonceEndpointOutputSchemas.bookingsCancel,
	},
	'bookings.noShow': {
		input: ScheduleonceEndpointInputSchemas.bookingsNoShow,
		output: ScheduleonceEndpointOutputSchemas.bookingsNoShow,
	},
	'bookings.requestReschedule': {
		input: ScheduleonceEndpointInputSchemas.bookingsRequestReschedule,
		output: ScheduleonceEndpointOutputSchemas.bookingsRequestReschedule,
	},
	'bookings.reassign': {
		input: ScheduleonceEndpointInputSchemas.bookingsReassign,
		output: ScheduleonceEndpointOutputSchemas.bookingsReassign,
	},
	'bookingCalendars.list': {
		input: ScheduleonceEndpointInputSchemas.bookingCalendarsList,
		output: ScheduleonceEndpointOutputSchemas.bookingCalendarsList,
	},
	'bookingCalendars.get': {
		input: ScheduleonceEndpointInputSchemas.bookingCalendarsGet,
		output: ScheduleonceEndpointOutputSchemas.bookingCalendarsGet,
	},
	'bookingCalendars.timeSlots': {
		input: ScheduleonceEndpointInputSchemas.bookingCalendarsTimeSlots,
		output: ScheduleonceEndpointOutputSchemas.bookingCalendarsTimeSlots,
	},
	'bookingCalendars.book': {
		input: ScheduleonceEndpointInputSchemas.bookingCalendarsBook,
		output: ScheduleonceEndpointOutputSchemas.bookingCalendarsBook,
	},
	'bookingCalendars.oneTimeLink': {
		input: ScheduleonceEndpointInputSchemas.bookingCalendarsOneTimeLink,
		output: ScheduleonceEndpointOutputSchemas.bookingCalendarsOneTimeLink,
	},
	'bookingPages.list': {
		input: ScheduleonceEndpointInputSchemas.bookingPagesList,
		output: ScheduleonceEndpointOutputSchemas.bookingPagesList,
	},
	'bookingPages.get': {
		input: ScheduleonceEndpointInputSchemas.bookingPagesGet,
		output: ScheduleonceEndpointOutputSchemas.bookingPagesGet,
	},
	'eventTypes.list': {
		input: ScheduleonceEndpointInputSchemas.eventTypesList,
		output: ScheduleonceEndpointOutputSchemas.eventTypesList,
	},
	'eventTypes.get': {
		input: ScheduleonceEndpointInputSchemas.eventTypesGet,
		output: ScheduleonceEndpointOutputSchemas.eventTypesGet,
	},
	'masterPages.list': {
		input: ScheduleonceEndpointInputSchemas.masterPagesList,
		output: ScheduleonceEndpointOutputSchemas.masterPagesList,
	},
	'masterPages.get': {
		input: ScheduleonceEndpointInputSchemas.masterPagesGet,
		output: ScheduleonceEndpointOutputSchemas.masterPagesGet,
	},
	'masterPages.oneTimeLink': {
		input: ScheduleonceEndpointInputSchemas.masterPagesOneTimeLink,
		output: ScheduleonceEndpointOutputSchemas.masterPagesOneTimeLink,
	},
	'users.list': {
		input: ScheduleonceEndpointInputSchemas.usersList,
		output: ScheduleonceEndpointOutputSchemas.usersList,
	},
	'users.create': {
		input: ScheduleonceEndpointInputSchemas.usersCreate,
		output: ScheduleonceEndpointOutputSchemas.usersCreate,
	},
	'users.get': {
		input: ScheduleonceEndpointInputSchemas.usersGet,
		output: ScheduleonceEndpointOutputSchemas.usersGet,
	},
	'users.update': {
		input: ScheduleonceEndpointInputSchemas.usersUpdate,
		output: ScheduleonceEndpointOutputSchemas.usersUpdate,
	},
	'users.delete': {
		input: ScheduleonceEndpointInputSchemas.usersRemove,
		output: ScheduleonceEndpointOutputSchemas.usersRemove,
	},
	'users.getAvailability': {
		input: ScheduleonceEndpointInputSchemas.usersGetAvailability,
		output: ScheduleonceEndpointOutputSchemas.usersGetAvailability,
	},
	'users.updateAvailability': {
		input: ScheduleonceEndpointInputSchemas.usersUpdateAvailability,
		output: ScheduleonceEndpointOutputSchemas.usersUpdateAvailability,
	},
	'teams.list': {
		input: ScheduleonceEndpointInputSchemas.teamsList,
		output: ScheduleonceEndpointOutputSchemas.teamsList,
	},
	'teams.get': {
		input: ScheduleonceEndpointInputSchemas.teamsGet,
		output: ScheduleonceEndpointOutputSchemas.teamsGet,
	},
	'contacts.list': {
		input: ScheduleonceEndpointInputSchemas.contactsList,
		output: ScheduleonceEndpointOutputSchemas.contactsList,
	},
	'contacts.create': {
		input: ScheduleonceEndpointInputSchemas.contactsCreate,
		output: ScheduleonceEndpointOutputSchemas.contactsCreate,
	},
	'contacts.get': {
		input: ScheduleonceEndpointInputSchemas.contactsGet,
		output: ScheduleonceEndpointOutputSchemas.contactsGet,
	},
	'contacts.update': {
		input: ScheduleonceEndpointInputSchemas.contactsUpdate,
		output: ScheduleonceEndpointOutputSchemas.contactsUpdate,
	},
	'contacts.delete': {
		input: ScheduleonceEndpointInputSchemas.contactsRemove,
		output: ScheduleonceEndpointOutputSchemas.contactsRemove,
	},
	'webhooks.create': {
		input: ScheduleonceEndpointInputSchemas.webhooksCreate,
		output: ScheduleonceEndpointOutputSchemas.webhooksCreate,
	},
	'webhooks.list': {
		input: ScheduleonceEndpointInputSchemas.webhooksList,
		output: ScheduleonceEndpointOutputSchemas.webhooksList,
	},
	'webhooks.get': {
		input: ScheduleonceEndpointInputSchemas.webhooksGet,
		output: ScheduleonceEndpointOutputSchemas.webhooksGet,
	},
	'webhooks.delete': {
		input: ScheduleonceEndpointInputSchemas.webhooksRemove,
		output: ScheduleonceEndpointOutputSchemas.webhooksRemove,
	},
	'smsNotifications.list': {
		input: ScheduleonceEndpointInputSchemas.smsNotificationsList,
		output: ScheduleonceEndpointOutputSchemas.smsNotificationsList,
	},
} as const satisfies RequiredPluginEndpointSchemas<
	typeof scheduleonceEndpointsNested
>;

const scheduleonceWebhookSchemas = {
	'bookings.booking': {
		description:
			'Any booking event with no specific handler here, such as a type OnceHub adds later (the all-booking-events trigger)',
		payload: ScheduleonceWebhookEventSchemas.booking,
		response: ScheduleonceWebhookEventSchemas.booking,
	},
	'bookings.scheduled': {
		description: 'A booking was scheduled',
		payload: ScheduleonceWebhookEventSchemas.bookingScheduled,
		response: ScheduleonceWebhookEventSchemas.bookingScheduled,
	},
	'bookings.rescheduled': {
		description: 'A booking was rescheduled',
		payload: ScheduleonceWebhookEventSchemas.bookingRescheduled,
		response: ScheduleonceWebhookEventSchemas.bookingRescheduled,
	},
	'bookings.canceledThenRescheduled': {
		description: 'A canceled booking was booked again',
		payload: ScheduleonceWebhookEventSchemas.bookingCanceledThenRescheduled,
		response: ScheduleonceWebhookEventSchemas.bookingCanceledThenRescheduled,
	},
	'bookings.canceledRescheduleRequested': {
		description:
			'A booking was canceled and the guest was asked to pick a new time',
		payload: ScheduleonceWebhookEventSchemas.bookingCanceledRescheduleRequested,
		response:
			ScheduleonceWebhookEventSchemas.bookingCanceledRescheduleRequested,
	},
	'bookings.canceled': {
		description: 'A booking was canceled',
		payload: ScheduleonceWebhookEventSchemas.bookingCanceled,
		response: ScheduleonceWebhookEventSchemas.bookingCanceled,
	},
	'bookings.completed': {
		description: 'A booking took place',
		payload: ScheduleonceWebhookEventSchemas.bookingCompleted,
		response: ScheduleonceWebhookEventSchemas.bookingCompleted,
	},
	'bookings.noShow': {
		description: 'A booking was marked as a no-show',
		payload: ScheduleonceWebhookEventSchemas.bookingNoShow,
		response: ScheduleonceWebhookEventSchemas.bookingNoShow,
	},
	'bookings.reassigned': {
		description: 'A booking was reassigned to a different host',
		payload: ScheduleonceWebhookEventSchemas.bookingReassigned,
		response: ScheduleonceWebhookEventSchemas.bookingReassigned,
	},
	'conversations.conversation': {
		description:
			'Any conversation event with no specific handler here, such as a type OnceHub adds later (the all-conversation-events trigger)',
		payload: ScheduleonceWebhookEventSchemas.conversation,
		response: ScheduleonceWebhookEventSchemas.conversation,
	},
	'conversations.started': {
		description: 'A conversation started',
		payload: ScheduleonceWebhookEventSchemas.conversationStarted,
		response: ScheduleonceWebhookEventSchemas.conversationStarted,
	},
	'conversations.closed': {
		description: 'A conversation closed',
		payload: ScheduleonceWebhookEventSchemas.conversationClosed,
		response: ScheduleonceWebhookEventSchemas.conversationClosed,
	},
	'conversations.abandoned': {
		description: 'A conversation was abandoned',
		payload: ScheduleonceWebhookEventSchemas.conversationAbandoned,
		response: ScheduleonceWebhookEventSchemas.conversationAbandoned,
	},
} as const satisfies RequiredPluginWebhookSchemas<
	typeof scheduleonceWebhooksNested
>;

const defaultAuthType = 'api_key' as const;

// riskLevel and irreversible come from the registry in ./endpoints/types so
// the two cannot drift; only the MCP-facing description lives here.
const scheduleonceEndpointMeta = {
	'test.validateKey': {
		...scheduleonceEndpointRiskLevels['test.validateKey'],
		description:
			'Validate the API key; the response message names the account the key belongs to',
	},
	'bookings.list': {
		...scheduleonceEndpointRiskLevels['bookings.list'],
		description:
			'List bookings with filters for status, owner, contact, pages and time windows, plus paging',
	},
	'bookings.get': {
		...scheduleonceEndpointRiskLevels['bookings.get'],
		description:
			'Fetch one booking by ID, optionally expanding related objects such as its event type',
	},
	'bookings.cancel': {
		...scheduleonceEndpointRiskLevels['bookings.cancel'],
		description:
			'Cancel a booking, optionally emailing the guest; OnceHub has no undo, so the meeting must be rebooked',
	},
	'bookings.noShow': {
		...scheduleonceEndpointRiskLevels['bookings.noShow'],
		description:
			'Mark a booking as a no-show; the flag cannot be cleared through the API',
	},
	'bookings.requestReschedule': {
		...scheduleonceEndpointRiskLevels['bookings.requestReschedule'],
		description:
			'Cancel a booking and email the guest a link to pick a new time, with an optional reason they will see',
	},
	'bookings.reassign': {
		...scheduleonceEndpointRiskLevels['bookings.reassign'],
		description:
			'Move a booking to another host; OnceHub replaces the calendar event and notifies the guest and both hosts',
	},
	'bookingCalendars.list': {
		...scheduleonceEndpointRiskLevels['bookingCalendars.list'],
		description:
			'List booking calendars with their hosts, URLs and durations, optionally filtered by host',
	},
	'bookingCalendars.get': {
		...scheduleonceEndpointRiskLevels['bookingCalendars.get'],
		description: 'Fetch one booking calendar by ID',
	},
	'bookingCalendars.timeSlots': {
		...scheduleonceEndpointRiskLevels['bookingCalendars.timeSlots'],
		description:
			'List the open time slots of a booking calendar between a start and end instant',
	},
	'bookingCalendars.book': {
		...scheduleonceEndpointRiskLevels['bookingCalendars.book'],
		description:
			'Book an open time slot on a booking calendar for a guest, which emails the guest and host; OnceHub answers with only the new booking ID',
	},
	'bookingCalendars.oneTimeLink': {
		...scheduleonceEndpointRiskLevels['bookingCalendars.oneTimeLink'],
		description:
			'Create a single-use booking link for a booking calendar; the URL is a credential, so store it carefully',
	},
	'bookingPages.list': {
		...scheduleonceEndpointRiskLevels['bookingPages.list'],
		description:
			'List booking pages, optionally filtered by master page, event type or owner, plus paging',
	},
	'bookingPages.get': {
		...scheduleonceEndpointRiskLevels['bookingPages.get'],
		description: 'Fetch one booking page by ID',
	},
	'eventTypes.list': {
		...scheduleonceEndpointRiskLevels['eventTypes.list'],
		description: 'List the event types the account offers, with paging',
	},
	'eventTypes.get': {
		...scheduleonceEndpointRiskLevels['eventTypes.get'],
		description: 'Fetch one event type by ID',
	},
	'masterPages.list': {
		...scheduleonceEndpointRiskLevels['masterPages.list'],
		description: 'List the master pages the account offers, with paging',
	},
	'masterPages.get': {
		...scheduleonceEndpointRiskLevels['masterPages.get'],
		description: 'Fetch one master page by ID',
	},
	'masterPages.oneTimeLink': {
		...scheduleonceEndpointRiskLevels['masterPages.oneTimeLink'],
		description:
			'Create a single-use booking link for a master page; the URL is a credential, so store it carefully',
	},
	'users.list': {
		...scheduleonceEndpointRiskLevels['users.list'],
		description:
			'List account users, optionally filtered by email, with paging',
	},
	'users.create': {
		...scheduleonceEndpointRiskLevels['users.create'],
		description:
			'Invite a user to the account by email, with a role and optional teams; the invite is emailed and the user may take a paid seat',
	},
	'users.get': {
		...scheduleonceEndpointRiskLevels['users.get'],
		description: 'Fetch one ScheduleOnce user by ID',
	},
	'users.update': {
		...scheduleonceEndpointRiskLevels['users.update'],
		description: 'Update the name, role or team memberships of one user',
	},
	'users.delete': {
		...scheduleonceEndpointRiskLevels['users.delete'],
		description:
			'Remove a user from the account; OnceHub redacts the record and reports deleted: true',
	},
	'users.getAvailability': {
		...scheduleonceEndpointRiskLevels['users.getAvailability'],
		description:
			'Read the weekly scheduling availability and date overrides of one user',
	},
	'users.updateAvailability': {
		...scheduleonceEndpointRiskLevels['users.updateAvailability'],
		description:
			'Overwrite the weekly availability or date overrides of one user with the given time slots',
	},
	'teams.list': {
		...scheduleonceEndpointRiskLevels['teams.list'],
		description:
			'List teams, optionally filtered by the teams that include one user',
	},
	'teams.get': {
		...scheduleonceEndpointRiskLevels['teams.get'],
		description: 'Fetch one ScheduleOnce team by ID',
	},
	'contacts.list': {
		...scheduleonceEndpointRiskLevels['contacts.list'],
		description:
			'List contacts with filters for email and time windows, plus paging',
	},
	'contacts.create': {
		...scheduleonceEndpointRiskLevels['contacts.create'],
		description:
			'Create a contact with profile fields, an owner, a status and custom fields',
	},
	'contacts.get': {
		...scheduleonceEndpointRiskLevels['contacts.get'],
		description: 'Fetch one contact by ID',
	},
	'contacts.update': {
		...scheduleonceEndpointRiskLevels['contacts.update'],
		description:
			'Change contact fields, owner, status or custom fields; email and mobile phone cannot change',
	},
	'contacts.delete': {
		...scheduleonceEndpointRiskLevels['contacts.delete'],
		description:
			'Remove a contact; OnceHub redacts the record and reports deleted: true',
	},
	'webhooks.create': {
		...scheduleonceEndpointRiskLevels['webhooks.create'],
		description:
			'Register a webhook URL that receives OnceHub event POSTs; the response carries the signing secret',
	},
	'webhooks.list': {
		...scheduleonceEndpointRiskLevels['webhooks.list'],
		description: 'List the registered webhooks, with paging',
	},
	'webhooks.get': {
		...scheduleonceEndpointRiskLevels['webhooks.get'],
		description: 'Fetch one registered webhook by ID',
	},
	'webhooks.delete': {
		...scheduleonceEndpointRiskLevels['webhooks.delete'],
		description:
			'Remove a registered webhook so it stops receiving OnceHub event POSTs',
	},
	'smsNotifications.list': {
		...scheduleonceEndpointRiskLevels['smsNotifications.list'],
		description:
			'List SMS notifications the account sent, filtered by recipient or time, with paging',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof scheduleonceEndpointsNested
>;

export const scheduleonceAuthConfig = {
	api_key: {
		account: [] as const,
	},
} as const satisfies PluginAuthConfig;

export type BaseScheduleoncePlugin<T extends ScheduleoncePluginOptions> =
	CorsairPlugin<
		'scheduleonce',
		typeof ScheduleonceSchema,
		typeof scheduleonceEndpointsNested,
		typeof scheduleonceWebhooksNested,
		T,
		typeof defaultAuthType
	>;

export type InternalScheduleoncePlugin =
	BaseScheduleoncePlugin<ScheduleoncePluginOptions>;

export type ExternalScheduleoncePlugin<T extends ScheduleoncePluginOptions> =
	BaseScheduleoncePlugin<T>;

export function scheduleonce<const T extends ScheduleoncePluginOptions>(
	incomingOptions: ScheduleoncePluginOptions &
		T = {} as ScheduleoncePluginOptions & T,
): ExternalScheduleoncePlugin<T> {
	const options = {
		...incomingOptions,
		authType: incomingOptions.authType ?? defaultAuthType,
	};
	return {
		id: 'scheduleonce',
		authConfig: scheduleonceAuthConfig,
		schema: ScheduleonceSchema,
		options: options,
		hooks: options.hooks,
		webhookHooks: options.webhookHooks,
		endpoints: scheduleonceEndpointsNested,
		webhooks: scheduleonceWebhooksNested,
		endpointMeta: scheduleonceEndpointMeta,
		endpointSchemas: scheduleonceEndpointSchemas,
		webhookSchemas: scheduleonceWebhookSchemas,
		pluginWebhookMatcher: matchScheduleonceWebhook,
		errorHandlers: mergeErrorHandlers(errorHandlers, options.errorHandlers),
		keyBuilder: async (ctx: ScheduleonceKeyBuilderContext, source) => {
			if (source === 'webhook') {
				if (options.webhookSecret) {
					return options.webhookSecret;
				}
				const res = await ctx.keys.get_webhook_signature();
				if (res) return res;
				throw new AuthMissingError(
					'scheduleonce',
					ctx.authType ?? 'api_key',
					'No ScheduleOnce webhook signing secret is set (plugin option webhookSecret or the stored webhook_signature)',
				);
			}

			if (options.key) {
				return options.key;
			}

			if (ctx.authType === 'api_key') {
				const res = await ctx.keys.get_api_key();
				if (res) return res;
			}

			throw new AuthMissingError('scheduleonce', ctx.authType ?? 'api_key');
		},
	} satisfies InternalScheduleoncePlugin;
}

export { ScheduleonceTransportError } from './client';

export type {
	ScheduleonceEndpointInputs,
	ScheduleonceEndpointOutputs,
} from './endpoints/types';
export type {
	ScheduleonceWebhookEnvelope,
	ScheduleonceWebhookEvent,
	ScheduleonceWebhookOutputs,
} from './webhooks/types';
