import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const calendarId = z
	.string()
	.min(1)
	.describe('Calendar id from calendars.list.');
const eventId = z
	.string()
	.min(1)
	.describe('Event id from events.list, as it is (it often ends in .ics).');
const etag = z
	.string()
	.min(1)
	.optional()
	.describe(
		'The etag you read with the event. When it changed since, nothing is saved.',
	);
const occurrence = z
	.string()
	.min(1)
	.describe(
		'For a repeating event: the occurrence value from events.list, to change that date only. Leave it out for the whole series.',
	);
const time = z.string().min(1);
const timeZone = z
	.string()
	.min(1)
	.describe('IANA time zone, for example America/New_York or Asia/Kolkata.');
const color = z
	.string()
	.regex(/^#[0-9a-f]{6}$/i, 'must be a color like #1BADF8');

const fields = {
	title: z.string().min(1).describe('What the event is called.'),
	start: time.describe(
		'2026-01-15T09:30:00 with timeZone, 2026-01-15T09:30:00-05:00, or 2026-01-15 for a whole day.',
	),
	end: time
		.optional()
		.describe(
			'Same form as start. For whole days it is the day after the last one. Default: one hour, or one day.',
		),
	timeZone: timeZone
		.optional()
		.describe(
			'IANA time zone the event is kept in, for example America/New_York. A repeating event needs it.',
		),
	description: z.string().nullish().describe('Notes. null clears them.'),
	location: z.string().nullish().describe('Address or room. null clears it.'),
	url: z
		.string()
		.max(2000)
		.regex(/^[!-~\u00a1-\ufffd]+$/, 'must be one link, without spaces')
		.nullish()
		.describe('A link, such as the call. null clears it.'),
	recurrenceRule: z
		.string()
		.min(1)
		.nullish()
		.describe(
			'iCalendar RRULE, for example FREQ=WEEKLY;BYDAY=MO,WE;UNTIL=20261231. null stops repeating.',
		),
	alerts: z
		.array(z.int().min(-525_600).max(525_600))
		.max(10)
		.optional()
		.describe(
			'Reminders, in minutes before the start: [10, 1440]. [] removes them.',
		),
	showAs: z
		.enum(['busy', 'free'])
		.optional()
		.describe('Default: busy, or free for a whole day.'),
	status: z.enum(['confirmed', 'tentative', 'cancelled']).optional(),
};

const Calendar = z.object({
	id: z.string(),
	name: z.string(),
	color: z.string().nullable().describe('Like #1BADF8.'),
	description: z.string().nullable(),
	readOnly: z.boolean().describe('Events can be read but not changed.'),
	shared: z.boolean().describe('Shared with or by someone else.'),
});

const person = {
	name: z.string().nullable(),
	email: z.string().nullable(),
	phone: z.string().nullable(),
};
const Response = z.enum(['accepted', 'declined', 'tentative', 'needsAction']);
const Event = z.object({
	id: z.string(),
	calendarId: z.string(),
	uid: z.string().nullable(),
	etag: z.string().nullable().describe('Version of the event, for etag.'),
	title: z.string(),
	start: z
		.string()
		.describe('With an offset, or a bare date for a whole-day event.'),
	end: z.string().describe('For whole-day events, the day after the last one.'),
	allDay: z.boolean(),
	timeZone: z.string().nullable().describe('The zone the event is kept in.'),
	description: z.string().nullable(),
	location: z.string().nullable(),
	url: z.string().nullable(),
	status: z.enum(['confirmed', 'tentative', 'cancelled']),
	showAs: z.enum(['busy', 'free']),
	recurrenceRule: z.string().nullable(),
	occurrence: z
		.string()
		.nullable()
		.describe(
			'Which date of a series this is. Pass it to change or delete that date only.',
		),
	alerts: z.array(z.number()).describe('Minutes before the start.'),
	organizer: z.object(person).nullable(),
	attendees: z.array(
		z.object({
			...person,
			response: Response,
			optional: z.boolean(),
			self: z.boolean().describe('This is the account owner.'),
			notified: z
				.boolean()
				.nullable()
				.describe(
					"Whether iCloud could send this guest its last message about the event. null: it hasn't said.",
				),
		}),
	),
	myResponse: Response.nullable().describe(
		"The account owner's own answer to an invitation.",
	),
	createdAt: z.string().nullable(),
	updatedAt: z.string().nullable(),
});

const range = {
	from: time.describe(
		'Start of the range: 2026-01-15 or 2026-01-15T09:00:00-05:00.',
	),
	to: time.describe('End of the range, not included. Same forms as from.'),
	timeZone: timeZone
		.optional()
		.describe(
			'IANA time zone for from and to without an offset, and for the times returned. Default: UTC for the range, and each event in its own zone.',
		),
};
const calendarIds = z
	.array(calendarId)
	.min(1)
	.max(50)
	.optional()
	.describe('Only these calendars. Default: all of them.');
const Problem = z.object({
	calendarId: z.string(),
	eventId: z.string().nullable(),
	reason: z.string(),
});

const email = z.email().max(254);
const oneEvent = z.strictObject({ calendarId, eventId });
const changes = oneEvent.extend({
	occurrence: occurrence.optional(),
	etag,
	...fields,
	title: fields.title.optional(),
	start: fields.start
		.optional()
		.describe(
			'New start, in the forms events.create takes. For a whole series it is the start of its first date.',
		),
});
const saved = z.object({ event: Event });

export const schemas = {
	accountGet: {
		input: z.strictObject({}),
		output: z.object({
			name: z.string().nullable(),
			emails: z
				.array(z.string())
				.describe('Addresses iCloud knows the owner by, the main one first.'),
			phones: z.array(z.string()),
		}),
	},
	calendarsList: {
		input: z.strictObject({}),
		output: z.object({
			calendars: z.array(
				Calendar.extend({
					isDefault: z.boolean().describe('Where new events go.'),
				}),
			),
		}),
	},
	calendarsCreate: {
		input: z.strictObject({
			name: z.string().min(1).max(255),
			color: color.optional(),
			description: z.string().optional(),
		}),
		output: z.object({ calendar: Calendar }),
	},
	calendarsUpdate: {
		input: z
			.strictObject({
				calendarId,
				name: z.string().min(1).max(255).optional(),
				color: color.optional(),
				description: z.string().optional(),
			})
			.refine(
				(input) =>
					Boolean(input.name || input.color) || input.description !== undefined,
				'send a name, color or description to change',
			),
		output: z.object({ calendar: Calendar }),
	},
	calendarsDelete: {
		input: z.strictObject({ calendarId }),
		output: z.object({ deleted: z.literal(true), calendarId: z.string() }),
	},
	eventsList: {
		input: z.strictObject({
			...range,
			calendarIds,
			query: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Only events with these words in the title, notes, location or guests.',
				),
			limit: z
				.int()
				.min(1)
				.max(1000)
				.default(200)
				.describe('How many events, soonest first.'),
		}),
		output: z.object({
			events: z.array(Event.extend({ calendarName: z.string().nullable() })),
			truncated: z
				.boolean()
				.describe(
					'More events matched than limit, and there is no next page. Raise limit, or ask for a shorter range, fewer calendars or a query. More than 1,000 matches at the same time in one calendar cannot all be listed.',
				),
			problems: z
				.array(Problem)
				.describe('Calendars or events that could not be read.'),
		}),
	},
	eventsGet: {
		input: oneEvent.extend({
			occurrence: occurrence.optional(),
			timeZone: timeZone
				.optional()
				.describe('IANA time zone for the times returned.'),
		}),
		output: saved,
	},
	eventsCreate: {
		input: z.strictObject({
			calendarId: calendarId
				.optional()
				.describe(
					"Calendar id from calendars.list. Default: the account's default calendar.",
				),
			...fields,
			uid: z
				.string()
				.regex(
					/^[\w.@-]{8,200}$/,
					'must be 8 to 200 letters, digits or . _ @ -',
				)
				.optional()
				.describe(
					'Your own unique id for the event. Sending the same one twice never makes two events.',
				),
		}),
		output: saved,
	},
	eventsUpdate: { input: changes, output: saved },
	eventsUpdateAndNotify: { input: changes, output: saved },
	eventsMove: {
		input: oneEvent.extend({
			toCalendarId: calendarId.describe(
				'Calendar to move it to, from calendars.list.',
			),
			etag,
		}),
		output: z.object({
			eventId: z.string(),
			calendarId: z.string(),
		}),
	},
	eventsDelete: {
		input: oneEvent.extend({ occurrence: occurrence.optional(), etag }),
		output: z.object({
			deleted: z.literal(true),
			eventId: z.string(),
			occurrence: z.string().nullable(),
		}),
	},
	eventsInvite: {
		input: oneEvent.extend({
			guests: z
				.array(
					z.object({
						email,
						name: z.string().min(1).optional(),
						optional: z.boolean().optional(),
					}),
				)
				.min(1)
				.max(100),
			etag,
		}),
		output: saved.extend({
			invited: z
				.number()
				.describe(
					'How many guests are new on the event. Whether each could be told is in attendees, under notified.',
				),
		}),
	},
	eventsUninvite: {
		input: oneEvent.extend({ emails: z.array(email).min(1).max(100), etag }),
		output: saved.extend({ removed: z.number() }),
	},
	eventsRespond: {
		input: oneEvent.extend({
			response: z.enum(['accepted', 'declined', 'tentative']),
			etag,
		}),
		output: saved,
	},
	eventsExport: {
		input: oneEvent,
		output: FileOutputSchema,
	},
	eventsImport: {
		input: z.strictObject({
			calendarId,
			file: FileInputSchema.describe(
				'An .ics file: a public URL to it, or {base64, filename}.',
			),
		}),
		output: z.object({
			imported: z.array(z.object({ eventId: z.string(), title: z.string() })),
			failed: z.array(
				z.object({
					title: z.string(),
					reason: z.string(),
					eventId: z
						.string()
						.nullable()
						.describe(
							'Set when iCloud gave no clear answer and may have saved it. Importing the file again is safe: it never makes a second one.',
						),
				}),
			),
		}),
	},
	availabilityGet: {
		input: z.strictObject({
			...range,
			timeZone: timeZone
				.optional()
				.describe(
					'IANA time zone for from and to without an offset, and for the busy times returned. Default: UTC.',
				),
			calendarIds,
		}),
		output: z.object({
			busy: z
				.array(z.object({ start: z.string(), end: z.string() }))
				.describe('Busy times, joined where they touch, soonest first.'),
			problems: z.array(Problem),
		}),
	},
} as const;

type Schemas = typeof schemas;
// Object.fromEntries forgets which schema has which name; each entry keeps its own.
const pick = <F extends 'input' | 'output'>(field: F) =>
	Object.fromEntries(
		Object.entries(schemas).map(([name, pair]) => [name, pair[field]]),
	) as { [K in keyof Schemas]: Schemas[K][F] };
export const iCloudCalendarEndpointInputSchemas = pick('input');
export const iCloudCalendarEndpointOutputSchemas = pick('output');
