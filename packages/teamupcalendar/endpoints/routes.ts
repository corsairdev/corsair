import type { Route } from '../transport';

// https://apidocs.teamup.com/docs/api/e60b71a05cf57-authentication
export const routes = {
	'calendar.get': {
		method: 'GET',
		path: '/configuration',
		riskLevel: 'read',
		description:
			'Get the calendar: title, time zone, custom fields, sub-calendars and what this key may do.',
	},
	'attachments.upload': {
		method: 'GET',
		path: '/attachments/uploadurl',
		empty: true,
		riskLevel: 'write',
		description:
			'Upload a file, from content or an https address. Give the reply to attachments of events.create or events.update within a few minutes.',
	},
	'comments.create': {
		method: 'POST',
		path: '/events/{eventId}/comments',
		query: ['clientTimezone', 'format', 'inputFormat'],
		body: 'json',
		riskLevel: 'destructive',
		description: 'Add a comment to an event, which others with access can see.',
	},
	'comments.update': {
		method: 'PUT',
		path: '/events/{eventId}/comments/{commentId}',
		query: ['clientTimezone', 'format', 'inputFormat'],
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change a comment on an event.',
	},
	'comments.delete': {
		method: 'DELETE',
		path: '/events/{eventId}/comments/{commentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a comment on an event.',
	},
	'events.list': {
		method: 'GET',
		path: '/events',
		query: ['format', 'startDate', 'endDate', 'subcalendarId[]', 'tz'],
		riskLevel: 'read',
		description:
			'List events in a date range, with every occurrence of recurring events. Without dates it is today only.',
	},
	'events.create': {
		method: 'POST',
		path: '/events',
		query: ['inputFormat', 'format'],
		body: 'json',
		riskLevel: 'write',
		description:
			'Create an event, or a recurring one with rrule. People who follow the calendar can get a notification from Teamup.',
	},
	'events.get': {
		method: 'GET',
		path: '/events/{eventId}',
		query: ['format'],
		riskLevel: 'read',
		description:
			'Get one event with its comments, signups, reminders and history.',
	},
	'events.update': {
		method: 'PUT',
		path: '/events/{eventId}',
		query: ['inputFormat'],
		body: 'json',
		readOnly: [
			'id',
			'subcalendar_remote_ids',
			'creation_dt',
			'update_dt',
			'delete_dt',
			'tz',
			'series_id',
			'ristart_dt',
			'rsstart_dt',
			'readonly',
			'comments',
			'signups',
			'subcalendar_id',
			'signup_count',
			'signup_deadline_enabled',
			'duration',
			'history',
			'reminders',
		],
		noNull: ['attachments'],
		riskLevel: 'destructive',
		description:
			'Change an event. Send the whole event: read it with events.get first. Teamup documents a default for notes (empty), rrule (empty) and all_day (false) when they are left out, so they are required here. For other values it does not say what happens. For a recurring event, redit says which occurrences change. People who follow the calendar can get a notification.',
	},
	'events.delete': {
		method: 'DELETE',
		path: '/events/{eventId}',
		query: ['version', 'redit'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Delete an event. For a recurring event, redit says which occurrences go. events.undo can bring it back for an hour.',
	},
	'events.getPageUrl': {
		method: 'POST',
		path: '/events/{eventId}/pointer',
		riskLevel: 'destructive',
		description:
			'Get the address of the page of an event. Whoever has it can see the event without access to the calendar, and can comment and sign up where the event allows it.',
	},
	'events.undo': {
		method: 'PUT',
		path: '/events/undo/{undoId}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Undo a change, creation or deletion of an event from the past hour. It needs the undo_id from the reply to that change.',
	},
	'events.exportIcs': {
		method: 'GET',
		path: '/events/{eventId}.ics',
		reply: 'text',
		accept: 'text/calendar',
		riskLevel: 'read',
		description:
			'Get an event as an iCalendar file, for another calendar program.',
	},
	'events.listChanged': {
		method: 'GET',
		path: '/events',
		query: ['modifiedSince', 'mode'],
		riskLevel: 'read',
		description:
			'List events that were created, changed or deleted since a Unix time of at most 30 days ago. Events that were created and deleted since then are left out unless mode is monitor. Use timestamp from the reply for the next call.',
	},
	'events.search': {
		method: 'GET',
		path: '/events',
		query: [
			'format',
			'startDate',
			'endDate',
			'subcalendarId[]',
			'query',
			'tz',
			'offset',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Find events by words in a date range. Without dates it is today only.',
	},
	'reminders.listDefaults': {
		method: 'GET',
		path: '/subscriptions/reminders',
		riskLevel: 'read',
		description:
			'List the default reminders of this user for all sub-calendars.',
	},
	'reminders.getDefaults': {
		method: 'GET',
		path: '/subscriptions/reminders/{resId}',
		riskLevel: 'read',
		description: 'Get the default reminders of this user for one sub-calendar.',
	},
	'reminders.setDefaults': {
		method: 'PUT',
		path: '/subscriptions/reminders/{resId}',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Replace the default reminders of this user for one sub-calendar. The ones you leave out are removed.',
	},
	'reminders.setForEvent': {
		method: 'PUT',
		path: '/events/{eventId}/reminder-subscriptions',
		body: 'json',
		whole: true,
		riskLevel: 'destructive',
		description:
			'Replace the reminders of this user for one event, in place of the defaults.',
	},
	'signups.list': {
		method: 'GET',
		path: '/events/{eventId}/signups',
		query: ['clientTimezone'],
		riskLevel: 'read',
		description: 'List who signed up for an event.',
	},
	'signups.create': {
		method: 'POST',
		path: '/events/{eventId}/signups',
		query: ['clientTimezone'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Sign someone up for an event with their name and email address. Teamup can email them.',
	},
	'signups.update': {
		method: 'PUT',
		path: '/events/{eventId}/signups/{signupId}',
		query: ['clientTimezone'],
		body: 'json',
		riskLevel: 'destructive',
		description: 'Change the name or email address of a signup.',
	},
	'signups.delete': {
		method: 'DELETE',
		path: '/events/{eventId}/signups/{signupId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Take someone off the list of an event.',
	},
	'keys.list': {
		method: 'GET',
		path: '/keys',
		query: ['filterBy', 'offset', 'limit', 'type'],
		riskLevel: 'read',
		description:
			'List who has access to the calendar and with which role. The secret keys themselves are left out. Needs an administrator link.',
	},
	'keys.create': {
		method: 'POST',
		path: '/keys',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Give access to the calendar with a new link. key in the reply is the last part of that link and is not shown again, so keep it. Needs an administrator link.',
	},
	'keys.get': {
		method: 'GET',
		path: '/keys/{keyId}',
		riskLevel: 'read',
		description:
			'Get one access key with its role, without the secret key itself. Needs an administrator link.',
	},
	'keys.update': {
		method: 'PATCH',
		path: '/keys/{keyId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change what an access key may do, or switch it off with active false. Needs an administrator link.',
	},
	'keys.delete': {
		method: 'DELETE',
		path: '/keys/{keyId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take access away for good. The link stops working at once. Needs an administrator link.',
	},
	'subcalendars.list': {
		method: 'GET',
		path: '/subcalendars',
		query: ['includeInactive', 'offset', 'limit', 'filterBy', 'keyId'],
		riskLevel: 'read',
		description: 'List sub-calendars with their ids, names and colors.',
	},
	'subcalendars.create': {
		method: 'POST',
		path: '/subcalendars',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a sub-calendar. Needs an administrator link.',
	},
	'subcalendars.get': {
		method: 'GET',
		path: '/subcalendars/{resourceId}',
		riskLevel: 'read',
		description: 'Get one sub-calendar.',
	},
	'subcalendars.update': {
		method: 'PATCH',
		path: '/subcalendars/{resourceId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change a sub-calendar. feed_url cannot be the masked address from a reply. active false hides it and its events from others. Needs an administrator link.',
	},
	'subcalendars.delete': {
		method: 'DELETE',
		path: '/subcalendars/{resourceId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a sub-calendar. Needs an administrator link.',
	},
} as const satisfies Record<string, Route>;
