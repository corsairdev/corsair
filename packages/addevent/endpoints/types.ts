import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash, "..", or either of them encoded. */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** AddEvent takes a time of the clock without a zone, and refuses one with a zone. */
const moment = z.string().refine((value) => {
	const [, day, time = '00:00'] =
		/^(\d{4}-\d{2}-\d{2})(?: (\d{2}:\d{2}(?::\d{2})?))?$/.exec(value) ?? [];
	return (
		day !== undefined &&
		z.iso.date().safeParse(day).success &&
		z.iso.time().safeParse(time.length === 5 ? `${time}:00` : time).success
	);
}, 'Give a day or a time without a zone, such as 2026-11-28 10:00');
const line = z
	.string()
	.refine(
		(value) => value.trim() !== '' && !/[\r\n]/.test(value),
		'Give one line of text',
	);
/** On an all-day event only the days count. */
const endsAfterStart = ({
	datetime_start: start,
	datetime_end: end,
	all_day_event: whole,
}: {
	datetime_start?: string;
	datetime_end?: string;
	all_day_event?: boolean;
}) => {
	if (start === undefined || end === undefined) return true;
	const length = whole ? 10 : Math.min(start.length, end.length);
	return end.slice(0, length) >= start.slice(0, length);
};

const paginationReply = z.looseObject({
	current_page: count.nullish(),
	next_page: count.nullish(),
	previous_page: count.nullish(),
	total_items: count.nullish(),
	total_pages: count.nullish(),
	page_size: count.nullish(),
});
const linksReply = z.looseObject({
	next_page_url: text.nullish(),
	previous_page_url: text.nullish(),
});
const calendarStatsReply = z.looseObject({
	subscribers_all_count: count.nullish(),
	events_count: count.nullish(),
	subscribers_active_count: count.nullish(),
});
const calendarReply = z.looseObject({
	id: text.nullish(),
	unique_key: text.nullish(),
	title: text.nullish(),
	timezone: text.nullish(),
	weekday_begin: text.nullish(),
	is_default_calendar: flag.nullish(),
	description: text.nullish(),
	internal_name: text.nullish(),
	calendar_color: count.nullish(),
	palette_id: text.nullish(),
	landing_page_template_id: text.nullish(),
	embeddable_calendar_template_id: text.nullish(),
	stats: calendarStatsReply.nullish(),
	custom_data: map.nullish(),
	link_long: text.nullish(),
	link_short: text.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
});
const eventRsvpSettingsReply = z.looseObject({
	rsvp_form_id: text.nullish(),
	seats_limited: flag.nullish(),
	seats_limit: count.nullish(),
	inactive: flag.nullish(),
	notify_emails: text.nullish(),
	notify_frequency: text.nullish(),
});
const eventRsvpStatsReply = z.looseObject({
	seats_left: count.nullish(),
	count_total: count.nullish(),
	count_going: count.nullish(),
	count_maybe: count.nullish(),
	count_cantgo: count.nullish(),
});
const eventReply = z.looseObject({
	id: text.nullish(),
	unique_key: text.nullish(),
	title: text.nullish(),
	calendar_id: text.nullish(),
	datetime_start: text.nullish(),
	datetime_end: text.nullish(),
	all_day_event: flag.nullish(),
	timezone: text.nullish(),
	recurring_rule: text.nullish(),
	description: text.nullish(),
	internal_name: text.nullish(),
	location: text.nullish(),
	location_id: text.nullish(),
	organizer_name: text.nullish(),
	organizer_email: text.nullish(),
	reminder: count.nullish(),
	color: count.nullish(),
	free_busy: text.nullish(),
	landing_page_template_id: text.nullish(),
	rsvp_enabled: flag.nullish(),
	rsvp: z
		.looseObject({
			settings: eventRsvpSettingsReply.nullish(),
			stats: eventRsvpStatsReply.nullish(),
		})
		.nullish(),
	custom_data: map.nullish(),
	link_long: text.nullish(),
	link_short: text.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
});
const geolocationReply = z.looseObject({
	ip: text.nullish(),
	city: text.nullish(),
	region: text.nullish(),
	country: text.nullish(),
	location: text.nullish(),
	postal: text.nullish(),
});
const templateReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	template_type: text.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
});
const rsvpFormReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
});
const timezoneReply = z.looseObject({
	name: text.nullish(),
	local_time: text.nullish(),
	is_dst: flag.nullish(),
	utc_offset: count.nullish(),
	utc_offset_hours: text.nullish(),
	tzid_abbr: text.nullish(),
});
const subscriberReply = z.looseObject({
	id: text.nullish(),
	calendar_id: text.nullish(),
	subscriber_status: text.nullish(),
	calendar_type: text.nullish(),
	sync_count: count.nullish(),
	synced: text.nullish(),
	subscriber_form_data: map.nullish(),
	subscriber_form_labels: map.nullish(),
	geo_location: geolocationReply.nullish(),
	created: text.nullish(),
});
const attendeeReply = z.looseObject({
	id: text.nullish(),
	event_id: text.nullish(),
	email: text.nullish(),
	attending: text.nullish(),
	rsvp_form_data: map.nullish(),
	rsvp_form_labels: map.nullish(),
	geo_location: geolocationReply.nullish(),
	created: text.nullish(),
	modified: text.nullish(),
});

export const addeventEndpointInputSchemas = {
	'calendars.list': z
		.strictObject({
			calendar_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these calendars.'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1. Left out, AddEvent uses 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe('Results per page, up to 20. Left out, AddEvent uses 10.'),
			sort_by: z
				.enum(['created', 'title'])
				.optional()
				.describe('What to sort by. Left out, the newest come first.'),
			sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('asc or desc. Needs sort_by.'),
		})
		.refine(
			(value) => value.sort_order === undefined || value.sort_by !== undefined,
			'sort_order needs sort_by',
		),
	'calendars.create': z.strictObject({
		title: line.describe('One line of text.'),
		timezone: z
			.string()
			.optional()
			.describe(
				'A name from timezones.list, such as Europe/Amsterdam. Left out, AddEvent uses America/Los_Angeles.',
			),
		weekday_begin: z
			.enum(['sunday', 'monday'])
			.optional()
			.describe('First day of the week. Left out, AddEvent uses sunday.'),
		description: z
			.string()
			.optional()
			.describe('Text for the page, plain or with simple HTML.'),
		internal_name: z
			.string()
			.optional()
			.describe('A name or an id of your own that is not shown in public.'),
		calendar_color: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('A color of the palette, 1 to 20. Left out, AddEvent uses 1.'),
		landing_page_template_id: id
			.optional()
			.describe(
				'Page design: default, or an id from templates.listForCalendars.',
			),
		embeddable_calendar_template_id: id
			.optional()
			.describe(
				'Design for embedding: default, or an id from templates.listForCalendars with the type calendar-embed.',
			),
		custom_data: map
			.optional()
			.describe('Values of your own, with names_like_this.'),
	}),
	'events.list': z
		.strictObject({
			calendar_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these calendars.'),
			event_ids: z.array(id).min(1).optional().describe('Only these events.'),
			datetime_min: moment
				.optional()
				.describe(
					'Only events that end at or after this time. Zones are not looked at: the times are compared as they are written.',
				),
			datetime_max: moment
				.optional()
				.describe(
					'Only events that start at or before this time. Zones are not looked at: the times are compared as they are written. A day on its own probably leaves out what starts later that day, so give its last minute: 2026-11-28 23:59.',
				),
			search: z
				.string()
				.optional()
				.describe(
					"Search term that searches across an event's title, internal_name, description, and location. Searches are case-insensitive.",
				),
			custom_data_key: z
				.string()
				.optional()
				.describe(
					'Limits search results to objects with a given key-value pair in the custom_data field. If custom_data_key is provided, then custom_data_value must also be provided.',
				),
			custom_data_value: z
				.string()
				.optional()
				.describe(
					'Limits search results to objects with a given key-value pair in the custom_data field. If custom_data_value is provided, then custom_data_key must also be provided.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1. Left out, AddEvent uses 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe('Results per page, up to 20. Left out, AddEvent uses 10.'),
			sort_by: z
				.enum(['created', 'title', 'calendar_id', 'datetime_start'])
				.optional()
				.describe(
					'What to sort by. Left out, the newest come first, or the earliest when you search by time.',
				),
			sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('asc or desc. Needs sort_by.'),
		})
		.refine(
			(value) => value.sort_order === undefined || value.sort_by !== undefined,
			'sort_order needs sort_by',
		)
		.refine(
			(value) =>
				(value.custom_data_key === undefined) ===
				(value.custom_data_value === undefined),
			'custom_data_key and custom_data_value go together',
		),
	'events.create': z
		.strictObject({
			title: line.describe('One line of text.'),
			calendar_id: id
				.optional()
				.describe(
					'The calendar the event is on. Left out, it is the default calendar of the account.',
				),
			datetime_start: moment.describe(
				'Start, such as 2026-11-28 10:00, in the time zone of the event.',
			),
			datetime_end: moment
				.optional()
				.describe(
					'End, such as 2026-11-28 11:00. Left out, it is one hour after the start.',
				),
			all_day_event: z
				.boolean()
				.optional()
				.describe(
					'Only the days count, not the times. Left out, AddEvent uses false.',
				),
			timezone: z
				.string()
				.optional()
				.describe(
					'A name from timezones.list, such as Europe/Amsterdam. floating keeps the same time of the clock for everyone, wherever they are.',
				),
			recurring_rule: z
				.string()
				.optional()
				.describe(
					'How the event repeats, as an iCalendar rule such as FREQ=WEEKLY;COUNT=4. datetime_start has to fit the rule. Yahoo Calendar does not show repeats.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'Text for the page, plain or with simple HTML. AddEvent advises at most 500 characters.',
				),
			internal_name: z
				.string()
				.optional()
				.describe('A name or an id of your own that is not shown in public.'),
			location: z
				.string()
				.optional()
				.describe(
					'An address or a link, such as that of an online meeting. Not together with location_id.',
				),
			location_id: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Id of a saved location. 0 is none. Not together with location.',
				),
			organizer_name: z
				.string()
				.optional()
				.describe('Name shown on the page. Give organizer_email too.'),
			organizer_email: z
				.email()
				.optional()
				.describe('Address shown on the page. Give organizer_name too.'),
			reminder: z
				.number()
				.int()
				.min(0)
				.max(10800)
				.optional()
				.describe(
					'Minutes before the start at which the calendar app of a person reminds them. Not every app does. Left out, AddEvent uses 30.',
				),
			color: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe(
					'A color of the palette, 1 to 20. Left out, AddEvent uses 1.',
				),
			free_busy: z
				.enum(['free', 'busy', 'default'])
				.optional()
				.describe(
					'Whether the event blocks the calendar of a person. default leaves it to their app.',
				),
			landing_page_template_id: id
				.optional()
				.describe(
					'Page design: default, or an id from templates.listForEvents.',
				),
			rsvp_enabled: z
				.boolean()
				.optional()
				.describe(
					'People have to answer before they can add the event to their calendar. Left out, AddEvent uses false.',
				),
			rsvp_form_id: id
				.optional()
				.describe('RSVP form: default, or an id from rsvpForms.list.'),
			custom_data: map
				.optional()
				.describe(
					'Values of your own, with names_like_this. events.list can search them.',
				),
		})
		.refine(
			(value) =>
				value.location === undefined || value.location_id === undefined,
			'Give location or location_id, not both',
		)
		.refine(
			(value) =>
				(value.organizer_name === undefined) ===
				(value.organizer_email === undefined),
			'organizer_name and organizer_email go together',
		)
		.refine(
			(value) => endsAfterStart(value),
			'datetime_end is before datetime_start',
		),
	'rsvps.create': z
		.strictObject({
			event_id: segment.describe('Unique identifier for the event.'),
			email: z
				.email()
				.describe(
					'Address of the attendee. Emails about the event go there. Each address can be on an event once.',
				),
			attending: z
				.enum(['going', 'maybe', 'not-going'])
				.optional()
				.describe('Their answer. Left out, AddEvent uses going.'),
			rsvp_form_data: map.describe(
				'Answers to the RSVP form. The default form has one field, name, and it is needed.',
			),
		})
		.refine(
			(value) => Object.keys(value.rsvp_form_data).length > 0,
			'rsvp_form_data has no fields',
		),
	'rsvps.createAndNotify': z
		.strictObject({
			event_id: segment.describe('Unique identifier for the event.'),
			email: z
				.email()
				.describe(
					'Address of the attendee. Emails about the event go there. Each address can be on an event once.',
				),
			attending: z
				.enum(['going', 'maybe', 'not-going'])
				.optional()
				.describe('Their answer. Left out, AddEvent uses going.'),
			rsvp_form_data: map.describe(
				'Answers to the RSVP form. The default form has one field, name, and it is needed.',
			),
		})
		.refine(
			(value) => Object.keys(value.rsvp_form_data).length > 0,
			'rsvp_form_data has no fields',
		),
	'subscribers.get': z.strictObject({
		subscriber_id: segment.describe(
			'Unique identifier for the calendar subscriber.',
		),
	}),
	'subscribers.delete': z.strictObject({
		subscriber_id: segment.describe(
			'Unique identifier for the calendar subscriber.',
		),
	}),
	'calendars.get': z.strictObject({
		calendar_id: segment.describe('Unique identifier for the calendar.'),
	}),
	'calendars.update': z
		.strictObject({
			calendar_id: segment.describe('Unique identifier for the calendar.'),
			title: line.optional().describe('One line of text.'),
			timezone: z
				.string()
				.optional()
				.describe('A name from timezones.list, such as Europe/Amsterdam.'),
			weekday_begin: z
				.enum(['sunday', 'monday'])
				.optional()
				.describe('First day of the week.'),
			description: z
				.string()
				.optional()
				.describe('Text for the page, plain or with simple HTML.'),
			internal_name: z
				.string()
				.optional()
				.describe('A name or an id of your own that is not shown in public.'),
			calendar_color: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe('A color of the palette, 1 to 20.'),
			landing_page_template_id: id
				.optional()
				.describe(
					'Page design: default, or an id from templates.listForCalendars.',
				),
			embeddable_calendar_template_id: id
				.optional()
				.describe(
					'Design for embedding: default, or an id from templates.listForCalendars with the type calendar-embed.',
				),
			custom_data: map
				.optional()
				.describe(
					'Values of your own, with names_like_this. AddEvent does not say whether a change keeps the names you leave out, so send all of them.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.custom_data === undefined ||
				Object.keys(value.custom_data).length > 0,
			'custom_data has no names, and AddEvent does not say whether that clears what is saved',
		),
	'calendars.delete': z.strictObject({
		calendar_id: segment.describe('Unique identifier for the calendar.'),
	}),
	'events.get': z.strictObject({
		event_id: segment.describe('Unique identifier for the event.'),
	}),
	'events.update': z
		.strictObject({
			event_id: segment.describe('Unique identifier for the event.'),
			title: line.optional().describe('One line of text.'),
			calendar_id: id
				.optional()
				.describe(
					'Moves the event to this calendar. An event is on one calendar at a time, so it should go away for everyone who follows the present one and appear for those who follow the new one.',
				),
			datetime_start: moment
				.optional()
				.describe(
					'Start, such as 2026-11-28 10:00, in the time zone of the event.',
				),
			datetime_end: moment
				.optional()
				.describe('End, such as 2026-11-28 11:00.'),
			all_day_event: z
				.boolean()
				.optional()
				.describe('Only the days count, not the times.'),
			timezone: z
				.string()
				.optional()
				.describe(
					'A name from timezones.list, such as Europe/Amsterdam. floating keeps the same time of the clock for everyone, wherever they are.',
				),
			recurring_rule: z
				.string()
				.optional()
				.describe(
					'How the event repeats, as an iCalendar rule such as FREQ=WEEKLY;COUNT=4. datetime_start has to fit the rule. Yahoo Calendar does not show repeats.',
				),
			description: z
				.string()
				.optional()
				.describe(
					'Text for the page, plain or with simple HTML. AddEvent advises at most 500 characters.',
				),
			internal_name: z
				.string()
				.optional()
				.describe('A name or an id of your own that is not shown in public.'),
			location: z
				.string()
				.optional()
				.describe(
					'An address or a link, such as that of an online meeting. Not together with location_id.',
				),
			location_id: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Id of a saved location. 0 is none. Not together with location.',
				),
			organizer_name: z
				.string()
				.optional()
				.describe('Name shown on the page. Give organizer_email too.'),
			organizer_email: z
				.union([z.literal(''), z.email()])
				.optional()
				.describe(
					'Address shown on the page. Give organizer_name too. The reference allows an empty text, which clears it. Then empty organizer_name too.',
				),
			reminder: z
				.number()
				.int()
				.min(0)
				.max(10800)
				.optional()
				.describe(
					'Minutes before the start at which the calendar app of a person reminds them. Not every app does.',
				),
			color: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe('A color of the palette, 1 to 20.'),
			free_busy: z
				.enum(['free', 'busy', 'default'])
				.optional()
				.describe(
					'Whether the event blocks the calendar of a person. default leaves it to their app.',
				),
			landing_page_template_id: id
				.optional()
				.describe(
					'Page design: default, or an id from templates.listForEvents.',
				),
			rsvp_enabled: z
				.literal(true)
				.optional()
				.describe(
					'People have to answer before they can add the event to their calendar. Only true: turning it off deletes all attendees and is events.disableRsvp.',
				),
			rsvp_form_id: id
				.optional()
				.describe('RSVP form: default, or an id from rsvpForms.list.'),
			custom_data: map
				.optional()
				.describe(
					'Values of your own, with names_like_this. AddEvent does not say whether a change keeps the names you leave out, so send all of them.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.location === undefined || value.location_id === undefined,
			'Give location or location_id, not both',
		)
		.refine(
			(value) =>
				(value.organizer_name === undefined) ===
				(value.organizer_email === undefined),
			'organizer_name and organizer_email go together',
		)
		.refine(
			(value) => endsAfterStart(value),
			'datetime_end is before datetime_start',
		)
		.refine(
			(value) =>
				value.custom_data === undefined ||
				Object.keys(value.custom_data).length > 0,
			'custom_data has no names, and AddEvent does not say whether that clears what is saved',
		),
	'events.disableRsvp': z.strictObject({
		event_id: segment.describe('Unique identifier for the event.'),
	}),
	'events.delete': z.strictObject({
		event_id: segment.describe('Unique identifier for the event.'),
	}),
	'rsvps.get': z.strictObject({
		attendee_id: segment.describe('Unique identifier for the RSVP attendee.'),
	}),
	'rsvps.update': z
		.strictObject({
			attendee_id: segment.describe('Unique identifier for the RSVP attendee.'),
			email: z
				.email()
				.optional()
				.describe(
					'Address of the attendee. Emails about the event go there. Each address can be on an event once.',
				),
			attending: z
				.enum(['going', 'maybe', 'not-going'])
				.optional()
				.describe('Their answer.'),
			rsvp_form_data: map
				.optional()
				.describe(
					'AddEvent does not say whether a change keeps the fields you leave out, so send all of them.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				value.rsvp_form_data === undefined ||
				Object.keys(value.rsvp_form_data).length > 0,
			'rsvp_form_data has no names, and AddEvent does not say whether that clears what is saved',
		),
	'rsvps.delete': z.strictObject({
		attendee_id: segment.describe('Unique identifier for the RSVP attendee.'),
	}),
	'templates.listForCalendars': z.strictObject({
		type: z
			.enum(['calendar-landing', 'calendar-embed'])
			.optional()
			.describe(
				'The type of calendar template to return. Allowed values are calendar-landing or calendar-embed. Left out, AddEvent uses calendar-landing.',
			),
	}),
	'templates.listForEvents': z.strictObject({
		type: z
			.enum(['event-landing'])
			.optional()
			.describe(
				'The type of event template to return. The only allowed value is event-landing. Left out, AddEvent uses event-landing.',
			),
	}),
	'rsvpForms.list': z.strictObject({}),
	'timezones.list': z.strictObject({}),
	'subscribers.list': z
		.strictObject({
			calendar_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these calendars.'),
			status: z
				.enum(['active', 'inactive', 'blocked'])
				.optional()
				.describe(
					'active synced in the last 30 days, inactive did not, and blocked sees no events. Left out, AddEvent uses active.',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1. Left out, AddEvent uses 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe('Results per page, up to 20. Left out, AddEvent uses 10.'),
			sort_by: z
				.enum(['created', 'synced', 'calendar_id'])
				.optional()
				.describe('What to sort by. Left out, the newest come first.'),
			sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('asc or desc. Needs sort_by.'),
		})
		.refine(
			(value) => value.sort_order === undefined || value.sort_by !== undefined,
			'sort_order needs sort_by',
		),
	'rsvps.list': z
		.strictObject({
			calendar_ids: z
				.array(id)
				.min(1)
				.optional()
				.describe('Only these calendars.'),
			event_ids: z.array(id).min(1).optional().describe('Only these events.'),
			attending: z
				.enum(['going', 'maybe', 'not-going'])
				.optional()
				.describe('Only people who gave this answer.'),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page number, from 1. Left out, AddEvent uses 1.'),
			page_size: z
				.number()
				.int()
				.min(1)
				.max(20)
				.optional()
				.describe('Results per page, up to 20. Left out, AddEvent uses 10.'),
			sort_by: z
				.enum(['created', 'event_id', 'attending', 'email'])
				.optional()
				.describe('What to sort by. Left out, the newest come first.'),
			sort_order: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('asc or desc. Needs sort_by.'),
		})
		.refine(
			(value) => value.sort_order === undefined || value.sort_by !== undefined,
			'sort_order needs sort_by',
		),
};

export const addeventEndpointOutputSchemas = {
	'calendars.list': z.looseObject({
		pagination: paginationReply.nullish(),
		links: linksReply.nullish(),
		calendars: z.array(calendarReply),
	}),
	'calendars.create': z.looseObject({
		id: text,
		unique_key: text.nullish(),
		title: text.nullish(),
		timezone: text.nullish(),
		weekday_begin: text.nullish(),
		is_default_calendar: flag.nullish(),
		description: text.nullish(),
		internal_name: text.nullish(),
		calendar_color: count.nullish(),
		palette_id: text.nullish(),
		landing_page_template_id: text.nullish(),
		embeddable_calendar_template_id: text.nullish(),
		stats: calendarStatsReply.nullish(),
		custom_data: map.nullish(),
		link_long: text.nullish(),
		link_short: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'events.list': z.looseObject({
		pagination: paginationReply.nullish(),
		links: linksReply.nullish(),
		events: z.array(eventReply),
	}),
	'events.create': z.looseObject({
		id: text,
		unique_key: text.nullish(),
		title: text.nullish(),
		calendar_id: text.nullish(),
		datetime_start: text.nullish(),
		datetime_end: text.nullish(),
		all_day_event: flag.nullish(),
		timezone: text.nullish(),
		recurring_rule: text.nullish(),
		description: text.nullish(),
		internal_name: text.nullish(),
		location: text.nullish(),
		location_id: text.nullish(),
		organizer_name: text.nullish(),
		organizer_email: text.nullish(),
		reminder: count.nullish(),
		color: count.nullish(),
		free_busy: text.nullish(),
		landing_page_template_id: text.nullish(),
		rsvp_enabled: flag.nullish(),
		rsvp: z
			.looseObject({
				settings: eventRsvpSettingsReply.nullish(),
				stats: eventRsvpStatsReply.nullish(),
			})
			.nullish(),
		custom_data: map.nullish(),
		link_long: text.nullish(),
		link_short: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'rsvps.create': z.looseObject({
		id: text,
		event_id: text.nullish(),
		email: text.nullish(),
		attending: text.nullish(),
		rsvp_form_data: map.nullish(),
		rsvp_form_labels: map.nullish(),
		geo_location: geolocationReply.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'rsvps.createAndNotify': z.looseObject({
		id: text,
		event_id: text.nullish(),
		email: text.nullish(),
		attending: text.nullish(),
		rsvp_form_data: map.nullish(),
		rsvp_form_labels: map.nullish(),
		geo_location: geolocationReply.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'subscribers.get': z.looseObject({
		id: text,
		calendar_id: text.nullish(),
		subscriber_status: text.nullish(),
		calendar_type: text.nullish(),
		sync_count: count.nullish(),
		synced: text.nullish(),
		subscriber_form_data: map.nullish(),
		subscriber_form_labels: map.nullish(),
		geo_location: geolocationReply.nullish(),
		created: text.nullish(),
	}),
	'subscribers.delete': z.null(),
	'calendars.get': z.looseObject({
		id: text,
		unique_key: text.nullish(),
		title: text.nullish(),
		timezone: text.nullish(),
		weekday_begin: text.nullish(),
		is_default_calendar: flag.nullish(),
		description: text.nullish(),
		internal_name: text.nullish(),
		calendar_color: count.nullish(),
		palette_id: text.nullish(),
		landing_page_template_id: text.nullish(),
		embeddable_calendar_template_id: text.nullish(),
		stats: calendarStatsReply.nullish(),
		custom_data: map.nullish(),
		link_long: text.nullish(),
		link_short: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'calendars.update': z.looseObject({
		id: text,
		unique_key: text.nullish(),
		title: text.nullish(),
		timezone: text.nullish(),
		weekday_begin: text.nullish(),
		is_default_calendar: flag.nullish(),
		description: text.nullish(),
		internal_name: text.nullish(),
		calendar_color: count.nullish(),
		palette_id: text.nullish(),
		landing_page_template_id: text.nullish(),
		embeddable_calendar_template_id: text.nullish(),
		stats: calendarStatsReply.nullish(),
		custom_data: map.nullish(),
		link_long: text.nullish(),
		link_short: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'calendars.delete': z.null(),
	'events.get': z.looseObject({
		id: text,
		unique_key: text.nullish(),
		title: text.nullish(),
		calendar_id: text.nullish(),
		datetime_start: text.nullish(),
		datetime_end: text.nullish(),
		all_day_event: flag.nullish(),
		timezone: text.nullish(),
		recurring_rule: text.nullish(),
		description: text.nullish(),
		internal_name: text.nullish(),
		location: text.nullish(),
		location_id: text.nullish(),
		organizer_name: text.nullish(),
		organizer_email: text.nullish(),
		reminder: count.nullish(),
		color: count.nullish(),
		free_busy: text.nullish(),
		landing_page_template_id: text.nullish(),
		rsvp_enabled: flag.nullish(),
		rsvp: z
			.looseObject({
				settings: eventRsvpSettingsReply.nullish(),
				stats: eventRsvpStatsReply.nullish(),
			})
			.nullish(),
		custom_data: map.nullish(),
		link_long: text.nullish(),
		link_short: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'events.update': z.looseObject({
		id: text,
		unique_key: text.nullish(),
		title: text.nullish(),
		calendar_id: text.nullish(),
		datetime_start: text.nullish(),
		datetime_end: text.nullish(),
		all_day_event: flag.nullish(),
		timezone: text.nullish(),
		recurring_rule: text.nullish(),
		description: text.nullish(),
		internal_name: text.nullish(),
		location: text.nullish(),
		location_id: text.nullish(),
		organizer_name: text.nullish(),
		organizer_email: text.nullish(),
		reminder: count.nullish(),
		color: count.nullish(),
		free_busy: text.nullish(),
		landing_page_template_id: text.nullish(),
		rsvp_enabled: flag.nullish(),
		rsvp: z
			.looseObject({
				settings: eventRsvpSettingsReply.nullish(),
				stats: eventRsvpStatsReply.nullish(),
			})
			.nullish(),
		custom_data: map.nullish(),
		link_long: text.nullish(),
		link_short: text.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'events.disableRsvp': z
		.looseObject({
			id: text,
			unique_key: text.nullish(),
			title: text.nullish(),
			calendar_id: text.nullish(),
			datetime_start: text.nullish(),
			datetime_end: text.nullish(),
			all_day_event: flag.nullish(),
			timezone: text.nullish(),
			recurring_rule: text.nullish(),
			description: text.nullish(),
			internal_name: text.nullish(),
			location: text.nullish(),
			location_id: text.nullish(),
			organizer_name: text.nullish(),
			organizer_email: text.nullish(),
			reminder: count.nullish(),
			color: count.nullish(),
			free_busy: text.nullish(),
			landing_page_template_id: text.nullish(),
			rsvp_enabled: flag.nullish(),
			rsvp: z
				.looseObject({
					settings: eventRsvpSettingsReply.nullish(),
					stats: eventRsvpStatsReply.nullish(),
				})
				.nullish(),
			custom_data: map.nullish(),
			link_long: text.nullish(),
			link_short: text.nullish(),
			created: text.nullish(),
			modified: text.nullish(),
		})
		.refine((event) => event.rsvp_enabled === false, {
			path: ['rsvp_enabled'],
			error: 'RSVP is still on',
		}),
	'events.delete': z.null(),
	'rsvps.get': z.looseObject({
		id: text,
		event_id: text.nullish(),
		email: text.nullish(),
		attending: text.nullish(),
		rsvp_form_data: map.nullish(),
		rsvp_form_labels: map.nullish(),
		geo_location: geolocationReply.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'rsvps.update': z.looseObject({
		id: text,
		event_id: text.nullish(),
		email: text.nullish(),
		attending: text.nullish(),
		rsvp_form_data: map.nullish(),
		rsvp_form_labels: map.nullish(),
		geo_location: geolocationReply.nullish(),
		created: text.nullish(),
		modified: text.nullish(),
	}),
	'rsvps.delete': z.null(),
	'templates.listForCalendars': z.array(templateReply),
	'templates.listForEvents': z.array(templateReply),
	'rsvpForms.list': z.array(rsvpFormReply),
	'timezones.list': z.array(timezoneReply),
	'subscribers.list': z.looseObject({
		pagination: paginationReply.nullish(),
		links: linksReply.nullish(),
		subscribers: z.array(subscriberReply),
	}),
	'rsvps.list': z.looseObject({
		pagination: paginationReply.nullish(),
		links: linksReply.nullish(),
		rsvps: z.array(attendeeReply),
	}),
};
