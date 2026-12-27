import type { Route } from '../transport';

// https://docs.addevent.com/reference/getting-started
export const routes = {
	'calendars.list': {
		method: 'GET',
		path: '/calendars',
		query: ['calendar_ids', 'page', 'page_size', 'sort_by', 'sort_order'],
		comma: ['calendar_ids'],
		riskLevel: 'read',
		description:
			'List calendars with their links and how many people follow each.',
	},
	'calendars.create': {
		method: 'POST',
		path: '/calendars',
		body: 'json',
		riskLevel: 'write',
		description: 'Create a calendar that people can follow.',
	},
	'events.list': {
		method: 'GET',
		path: '/events',
		query: [
			'calendar_ids',
			'event_ids',
			'datetime_min',
			'datetime_max',
			'search',
			'custom_data_key',
			'custom_data_value',
			'page',
			'page_size',
			'sort_by',
			'sort_order',
		],
		comma: ['calendar_ids', 'event_ids'],
		riskLevel: 'read',
		description:
			'List events, or find them by words, calendar, time or a value in custom_data.',
	},
	'events.create': {
		method: 'POST',
		path: '/events',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Create an event with a page to share. Everyone who follows the calendar gets it in their own calendar, and it shows up on the pages the calendar is embedded in.',
	},
	'rsvps.create': {
		method: 'POST',
		path: '/events/{event_id}/rsvps',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add an attendee to an event without a confirmation email. Reminders and follow-ups the event is set up to send still go to this address. A new notification flow has two of them, 1 day and 1 hour before the start.',
	},
	'rsvps.createAndNotify': {
		method: 'POST',
		path: '/events/{event_id}/rsvps',
		body: 'json',
		fixed: { notify: 'active' },
		riskLevel: 'destructive',
		description:
			'Add an attendee to an event and email them the confirmation, if the event has one. The organizers can get an email too.',
	},
	'subscribers.get': {
		method: 'GET',
		path: '/subscribers/{subscriber_id}',
		riskLevel: 'read',
		description: 'Get one person who follows a calendar.',
	},
	'subscribers.delete': {
		method: 'DELETE',
		path: '/subscribers/{subscriber_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cut off someone who follows a calendar, for good. At the next sync all its events disappear from their calendar.',
	},
	'calendars.get': {
		method: 'GET',
		path: '/calendars/{calendar_id}',
		riskLevel: 'read',
		description: 'Get one calendar with its links and counts.',
	},
	'calendars.update': {
		method: 'PATCH',
		path: '/calendars/{calendar_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the title, texts, time zone or look of a calendar. Title and description stand on its public page, so everyone sees the change at once. What you leave out stays.',
	},
	'calendars.delete': {
		method: 'DELETE',
		path: '/calendars/{calendar_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a calendar for good, with all its events, all RSVP answers to them and all its subscribers. The last calendar of an account cannot be deleted.',
	},
	'events.get': {
		method: 'GET',
		path: '/events/{event_id}',
		riskLevel: 'read',
		description: 'Get one event with its links, RSVP settings and counts.',
	},
	'events.update': {
		method: 'PATCH',
		path: '/events/{event_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change an event. What you leave out stays. The change also reaches the calendars of everyone who follows this calendar, and not those of people who added the event by itself. AddEvent emails nobody about the change itself, but the reminders to attendees follow the new time. RSVP can be turned on here and not off: see events.disableRsvp.',
	},
	'events.disableRsvp': {
		method: 'PATCH',
		path: '/events/{event_id}',
		body: 'json',
		fixed: { rsvp_enabled: false },
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Turn RSVP off for an event. AddEvent: "you will lose all attendee information collected", and it "is not recoverable". Attendees also get no more emails about the event. Read rsvps.list first if the answers are still needed. To only stop new answers and keep the attendees, use Pause RSVPs now in the RSVP settings in AddEvent.',
	},
	'events.delete': {
		method: 'DELETE',
		path: '/events/{event_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an event for good, with the answers of its RSVP attendees. It disappears from the calendars of everyone who follows this calendar, and stays with people who added it by itself.',
	},
	'rsvps.get': {
		method: 'GET',
		path: '/rsvps/{attendee_id}',
		riskLevel: 'read',
		description: 'Get one attendee with their answers.',
	},
	'rsvps.update': {
		method: 'PATCH',
		path: '/rsvps/{attendee_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the email, the answer or the form values of an attendee. What you leave out stays. If the event has a notification flow for changed answers, AddEvent emails the attendee at once. A new email address gets the reminders from then on.',
	},
	'rsvps.delete': {
		method: 'DELETE',
		path: '/rsvps/{attendee_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an attendee for good. They get no more emails about the event.',
	},
	'templates.listForCalendars': {
		method: 'GET',
		path: '/calendars/templates',
		query: ['type'],
		riskLevel: 'read',
		description:
			'List the page designs for calendars: their own page, or the one for embedding.',
	},
	'templates.listForEvents': {
		method: 'GET',
		path: '/events/templates',
		query: ['type'],
		riskLevel: 'read',
		description: 'List the page designs for events.',
	},
	'rsvpForms.list': {
		method: 'GET',
		path: '/events/rsvp-forms',
		riskLevel: 'read',
		description: 'List the RSVP forms you made.',
	},
	'timezones.list': {
		method: 'GET',
		path: '/timezones',
		riskLevel: 'read',
		description: 'List the time zones AddEvent knows, with the time there now.',
	},
	'subscribers.list': {
		method: 'GET',
		path: '/subscribers',
		query: [
			'calendar_ids',
			'status',
			'page',
			'page_size',
			'sort_by',
			'sort_order',
		],
		comma: ['calendar_ids'],
		riskLevel: 'read',
		description:
			'List the people who follow your calendars, by calendar or status.',
	},
	'rsvps.list': {
		method: 'GET',
		path: '/rsvps',
		query: [
			'calendar_ids',
			'event_ids',
			'attending',
			'page',
			'page_size',
			'sort_by',
			'sort_order',
		],
		comma: ['calendar_ids', 'event_ids'],
		riskLevel: 'read',
		description: 'List attendees, or find them by event, calendar or answer.',
	},
} as const satisfies Record<string, Route>;
