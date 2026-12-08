// Generated with endpoints/operation-types.ts from the Zoho Calendar API reference:
// one entry per operation in zohocalendar-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohocalendarSchemaEntry } from './openapi-schema';
import { createZohoCalendarOperation as op } from './operations';

export const zohocalendarEndpointsNested = {
	activity: {
		list: op('activity.list'),
	},
	attachments: {
		download: op('attachments.download'),
		upload: op('attachments.upload'),
	},
	availability: {
		get: op('availability.get'),
	},
	calendars: {
		create: op('calendars.create'),
		delete: op('calendars.delete'),
		get: op('calendars.get'),
		list: op('calendars.list'),
		update: op('calendars.update'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		listGroupAttendees: op('events.listGroupAttendees'),
		listInstances: op('events.listInstances'),
		move: op('events.move'),
		patch: op('events.patch'),
		search: op('events.search'),
		smartAdd: op('events.smartAdd'),
		update: op('events.update'),
	},
	groups: {
		list: op('groups.list'),
	},
	notifications: {
		get: op('notifications.get'),
		update: op('notifications.update'),
	},
	settings: {
		get: op('settings.get'),
		update: op('settings.update'),
	},
	shares: {
		list: op('shares.list'),
		update: op('shares.update'),
	},
} as const;

export const zohocalendarEndpointSchemas = {
	'activity.list': zohocalendarSchemaEntry('activity.list'),
	'attachments.download': zohocalendarSchemaEntry('attachments.download'),
	'attachments.upload': zohocalendarSchemaEntry('attachments.upload'),
	'availability.get': zohocalendarSchemaEntry('availability.get'),
	'calendars.create': zohocalendarSchemaEntry('calendars.create'),
	'calendars.delete': zohocalendarSchemaEntry('calendars.delete'),
	'calendars.get': zohocalendarSchemaEntry('calendars.get'),
	'calendars.list': zohocalendarSchemaEntry('calendars.list'),
	'calendars.update': zohocalendarSchemaEntry('calendars.update'),
	'events.create': zohocalendarSchemaEntry('events.create'),
	'events.delete': zohocalendarSchemaEntry('events.delete'),
	'events.get': zohocalendarSchemaEntry('events.get'),
	'events.list': zohocalendarSchemaEntry('events.list'),
	'events.listGroupAttendees': zohocalendarSchemaEntry(
		'events.listGroupAttendees',
	),
	'events.listInstances': zohocalendarSchemaEntry('events.listInstances'),
	'events.move': zohocalendarSchemaEntry('events.move'),
	'events.patch': zohocalendarSchemaEntry('events.patch'),
	'events.search': zohocalendarSchemaEntry('events.search'),
	'events.smartAdd': zohocalendarSchemaEntry('events.smartAdd'),
	'events.update': zohocalendarSchemaEntry('events.update'),
	'groups.list': zohocalendarSchemaEntry('groups.list'),
	'notifications.get': zohocalendarSchemaEntry('notifications.get'),
	'notifications.update': zohocalendarSchemaEntry('notifications.update'),
	'settings.get': zohocalendarSchemaEntry('settings.get'),
	'settings.update': zohocalendarSchemaEntry('settings.update'),
	'shares.list': zohocalendarSchemaEntry('shares.list'),
	'shares.update': zohocalendarSchemaEntry('shares.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zohocalendarEndpointsNested>;

export const zohocalendarEndpointMeta = {
	'activity.list': {
		riskLevel: 'read',
		description: 'List organization activity logs as a Calendar administrator.',
	},
	'attachments.download': {
		riskLevel: 'read',
		description: 'Download an attachment from a calendar event.',
	},
	'attachments.upload': {
		riskLevel: 'write',
		description: 'Upload a file to attach to a calendar event.',
	},
	'availability.get': {
		riskLevel: 'read',
		description: 'Check free and busy times for a calendar user.',
	},
	'calendars.create': {
		riskLevel: 'write',
		description: 'Create a new personal calendar.',
	},
	'calendars.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a calendar and its data.',
	},
	'calendars.get': {
		riskLevel: 'read',
		description: 'Get the configuration and access privileges of a calendar.',
	},
	'calendars.list': {
		riskLevel: 'read',
		description: 'List the calendars accessible to the connected user.',
	},
	'calendars.update': {
		riskLevel: 'destructive',
		description: 'Update the calendar configuration and visibility.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description: 'Create an event and notify attendees when requested.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an event or one of its recurring instances.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Get a calendar event by its unique ID.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List events in a date range of up to 31 days.',
	},
	'events.listGroupAttendees': {
		riskLevel: 'read',
		description:
			'List attendance responses for the members of an invited group.',
	},
	'events.listInstances': {
		riskLevel: 'read',
		description: 'List occurrences of a recurring event in a date range.',
	},
	'events.move': {
		riskLevel: 'destructive',
		description: 'Move an existing event into another calendar.',
	},
	'events.patch': {
		riskLevel: 'destructive',
		description: 'Update event fields or submit an attendee-only change.',
	},
	'events.search': {
		riskLevel: 'read',
		description: 'Search for calendar events over a date range.',
	},
	'events.smartAdd': {
		riskLevel: 'destructive',
		description: 'Create an event from a natural language title.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description: 'Replace event details, including attachment removals.',
	},
	'groups.list': {
		riskLevel: 'read',
		description: 'List group calendars available to the connected user.',
	},
	'notifications.get': {
		riskLevel: 'read',
		description: 'Get the current calendar notification settings.',
	},
	'notifications.update': {
		riskLevel: 'destructive',
		description: 'Set notification recipients and reminder preferences.',
	},
	'settings.get': {
		riskLevel: 'read',
		description: 'Get the current user calendar settings.',
	},
	'settings.update': {
		riskLevel: 'write',
		description: 'Update display and invitation preferences.',
	},
	'shares.list': {
		riskLevel: 'read',
		description: 'List how the calendar is shared.',
	},
	'shares.update': {
		riskLevel: 'destructive',
		description: 'Add, edit, or revoke calendar access for a user or group.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohocalendarEndpointsNested
>;
