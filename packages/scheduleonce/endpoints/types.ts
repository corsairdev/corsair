import { z } from 'zod';

// Inputs use ScheduleOnce's own parameter names. Outputs are `.loose()` and
// their documented fields nullish, so a field OnceHub adds or omits cannot
// fail a call that has already happened. Field reference:
// https://oncehub.readme.io (ScheduleOnce API v2).

export const SCHEDULEONCE_DEFAULT_LIMIT = 10;

/**
 * A reference field: the object's ID, or the whole object when the caller
 * asked to `expand` it (or OnceHub embeds it, as conversation webhooks do).
 */
const idOrObject = z.union([
	z.string(),
	z.record(z.string(), z.unknown()), // unknown: the expanded object, of any type
]);

/**
 * A time-window filter: a date (YYYY-MM-DD) or a full ISO 8601 timestamp with
 * a zone, such as 2026-12-01T12:30:00Z. OnceHub takes both (live-checked
 * 12-02); a timestamp is what a polling checkpoint needs.
 */
const isoDate = z.iso.date();
const isoTimestamp = z.iso.datetime({ offset: true });

function timeFilter(description: string) {
	return z
		.string()
		.refine(
			(value) =>
				isoDate.safeParse(value).success ||
				isoTimestamp.safeParse(value).success,
			'Use YYYY-MM-DD or an ISO 8601 timestamp with a zone, such as 2026-12-01T12:30:00Z.',
		)
		.optional()
		.describe(`${description}: YYYY-MM-DD or an ISO 8601 timestamp.`);
}

// ── pagination (shared by every list operation) ───────────────────────────

export const paginationFields = {
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(`Defaults to ${SCHEDULEONCE_DEFAULT_LIMIT}.`),
	after: z
		.string()
		.min(1)
		.optional()
		.describe('List results after this object ID.'),
	before: z
		.string()
		.min(1)
		.optional()
		.describe(
			'List results before this object ID. Cannot be combined with `after`.',
		),
};

/** OnceHub documents `after` and `before` as mutually exclusive. */
export function rejectBothCursors(
	data: { after?: string; before?: string },
	ctx: z.RefinementCtx,
) {
	if (data.after !== undefined && data.before !== undefined) {
		ctx.addIssue({
			code: 'custom',
			message: 'Use either `after` or `before`, not both.',
		});
	}
}

/**
 * The `after` cursor for the next page, taken from the last item's ID.
 * OnceHub also sends a `Link` response header, but corsair/http cannot return
 * headers alongside the body, so the cursor is derived from `data` here.
 * Returns null when the page came back empty.
 */
export function nextPageAfter(
	// The raw envelope data, narrowed here to the last item's ID.
	data: unknown, // unknown: only the trailing item's ID is read.
): string | null {
	if (!Array.isArray(data)) return null;
	const last = data.at(-1);
	if (
		last &&
		typeof last === 'object' &&
		'id' in last &&
		typeof last.id === 'string'
	) {
		return last.id;
	}
	return null;
}

/** `{ object: 'list', data: [...] }`, with the derived next-page cursor. */
export function listEnvelope<T extends z.ZodType>(data: T) {
	return z
		.object({
			object: z.literal('list'),
			data: z.array(data),
			nextPageAfter: z
				.string()
				.nullable()
				.describe(
					"The `after` cursor for the next page, from the last item's ID; null when this page is empty.",
				),
		})
		.loose();
}

// ── test.validateKey ──────────────────────────────────────────────────────

const TestValidateKeyInputSchema = z.object({});

export type TestValidateKeyInput = z.input<typeof TestValidateKeyInputSchema>;

const TestValidateKeyResponseSchema = z
	.object({
		message: z
			.string()
			.describe(
				'Confirms the key works and names the account, such as "The API key is valid for account: admin@example.com".',
			),
	})
	.loose();

export type TestValidateKeyResponse = z.infer<
	typeof TestValidateKeyResponseSchema
>;

// ── bookings ──────────────────────────────────────────────────────────────

const VirtualConferencingSchema = z
	.object({
		join_url: z.string().nullish(),
	})
	.loose();

const CancelRescheduleInformationSchema = z
	.object({
		reason: z.string().nullish(),
		actioned_by: z.string().nullish(),
		user_id: z.string().nullish(),
	})
	.loose();

const FormSubmissionSchema = z
	.object({
		name: z.string().nullish(),
		email: z.string().nullish(),
		// A phone can hold non-digits, so it is not narrowed to a number.
		phone: z.unknown().nullish(), // unknown: untyped in the spec.
		mobile_phone: z.string().nullish(),
		note: z.string().nullish(),
		company: z.unknown().nullish(), // unknown: untyped in the spec.
		// unknown: the spec defines no item type for guests.
		guests: z.array(z.unknown()).nullish(), // unknown: untyped items.
		custom_fields: z
			.array(
				z
					.object({
						name: z.string().nullish(),
						value: z.unknown().nullish(), // unknown: guest-entered.
					})
					.loose(),
			)
			.nullish(),
	})
	.loose();

const ExternalCalendarSchema = z
	.object({
		type: z.string().nullish(),
		name: z.string().nullish(),
		id: z.string().nullish(),
		event_id: z.string().nullish(),
	})
	.loose();

const UtmParamsSchema = z
	.object({
		source: z.string().nullish(),
		medium: z.string().nullish(),
		campaign: z.unknown().nullish(), // unknown: untyped in the spec.
		term: z.unknown().nullish(), // unknown: untyped in the spec.
		content: z.unknown().nullish(), // unknown: untyped in the spec.
	})
	.loose();

export const BookingSchema = z
	.object({
		object: z.string().nullish(),
		id: z.string().nullish(),
		tracking_id: z.string().nullish(),
		subject: z.string().nullish(),
		status: z.string().nullish(),
		creation_time: z.string().nullish(),
		starting_time: z.string().nullish(),
		customer_timezone: z.string().nullish(),
		last_updated_time: z.string().nullish(),
		owner: idOrObject.nullish(),
		duration_minutes: z.number().int().nullish(),
		virtual_conferencing: VirtualConferencingSchema.nullish(),
		location_description: z.string().nullish(),
		rescheduled_booking_id: z.string().nullish(),
		cancel_reschedule_information: CancelRescheduleInformationSchema.nullish(),
		attendees: z.array(z.string()).nullish(),
		form_submission: FormSubmissionSchema.nullish(),
		booking_page: idOrObject.nullish(),
		master_page: idOrObject.nullish(),
		event_type: idOrObject.nullish(),
		external_calendar: ExternalCalendarSchema.nullish(),
		utm_params: UtmParamsSchema.nullish(),
		contact: idOrObject.nullish(),
		booking_calendar: idOrObject.nullish(),
		conversation: idOrObject.nullish(),
		in_trash: z.boolean().nullish(),
		ics_url: z.string().nullish(),
		cancel_url: z.string().nullish(),
		reschedule_url: z.string().nullish(),
		cancel_reschedule_url: z.string().nullish(),
		payment_information: z
			.record(z.string(), z.unknown()) // unknown: payment provider fields
			.nullish(),
		custom_fields: z
			.array(
				z
					.object({
						name: z.string().nullish(),
						value: z.unknown().nullish(), // unknown: guest-entered.
					})
					.loose(),
			)
			.nullish(),
	})
	.loose();

export type ScheduleonceBooking = z.infer<typeof BookingSchema>;

const expandField = z
	.string()
	.optional()
	.describe(
		'Objects to expand, comma-separated: `owner`, `contact` and/or `conversation` (OnceHub answers 400 for any other field). Lists take the same names, with no `data.` prefix.',
	);

const BookingsListInputSchema = z
	.object({
		status: z
			.string()
			.optional()
			.describe('Filter by status, such as `scheduled` or `canceled`.'),
		owner: z.string().optional().describe('A user ID, such as USR-FSD423423.'),
		contact: z
			.string()
			.optional()
			.describe('A contact ID, such as CTC-262WER5NR9CG38.'),
		booking_page: z
			.string()
			.optional()
			.describe('A booking page ID, such as BP-X0LCRU5LES.'),
		master_page: z
			.string()
			.optional()
			.describe('A master page ID, such as MP-ZID28U5946.'),
		event_type: z
			.string()
			.optional()
			.describe('An event type ID, such as ET-7NC41GHIDZ.'),
		booking_calendar: z
			.string()
			.optional()
			.describe('A booking calendar ID, such as BKC-03WJV0R52Z.'),
		host: z.string().optional().describe('A user ID, such as USR-FSD423423.'),
		'creation_time.gt': timeFilter('Only bookings created after this time'),
		'creation_time.lt': timeFilter('Only bookings created before this time'),
		'starting_time.gt': timeFilter('Only bookings starting after this time'),
		'starting_time.lt': timeFilter('Only bookings starting before this time'),
		'last_updated_time.gt': timeFilter('Only bookings updated after this time'),
		'last_updated_time.lt': timeFilter(
			'Only bookings updated before this time',
		),
		expand: expandField,
		...paginationFields,
	})
	.superRefine(rejectBothCursors);

export type BookingsListInput = z.input<typeof BookingsListInputSchema>;

const BookingsListResponseSchema = listEnvelope(BookingSchema);

export type BookingsListResponse = z.infer<typeof BookingsListResponseSchema>;

const BookingsGetInputSchema = z.object({
	id: z.string().min(1).describe('The booking ID, such as BKNG-J4FR05BKEWEX.'),
	expand: expandField,
});

export type BookingsGetInput = z.input<typeof BookingsGetInputSchema>;

export type BookingsGetResponse = z.infer<typeof BookingSchema>;

const BookingsCancelInputSchema = z.object({
	id: z.string().min(1).describe('The booking ID, such as BKNG-J4FR05BKEWEX.'),
	cancellation_reason: z
		.string()
		.optional()
		.describe('Reason for cancelling the meeting.'),
	send_cancellation_email: z
		.boolean()
		.optional()
		.describe('Whether a cancellation email should be sent. Defaults to true.'),
});

export type BookingsCancelInput = z.input<typeof BookingsCancelInputSchema>;

export type BookingsCancelResponse = z.infer<typeof BookingSchema>;

const BookingsNoShowInputSchema = z.object({
	id: z.string().min(1).describe('The booking ID, such as BKNG-J4FR05BKEWEX.'),
});

export type BookingsNoShowInput = z.input<typeof BookingsNoShowInputSchema>;

export type BookingsNoShowResponse = z.infer<typeof BookingSchema>;

const BookingsRequestRescheduleInputSchema = z.object({
	id: z.string().min(1).describe('The booking ID, such as BKNG-J4FR05BKEWEX.'),
	reschedule_reason: z
		.string()
		.optional()
		.describe('Reason for asking the customer to reschedule the meeting.'),
});

export type BookingsRequestRescheduleInput = z.input<
	typeof BookingsRequestRescheduleInputSchema
>;

export type BookingsRequestRescheduleResponse = z.infer<typeof BookingSchema>;

const BookingsReassignInputSchema = z.object({
	id: z.string().min(1).describe('The booking ID, such as BKNG-J4FR05BKEWEX.'),
	new_host: z
		.string()
		.min(1)
		.describe(
			'User ID of the new host: same account, an active seat, and not the current host.',
		),
	location: z
		.object({
			type: z
				.literal('virtual')
				.describe(
					'Only `virtual` can be set; omit `location` to keep an in-person or phone location.',
				),
			value: z
				.enum([
					'google_meet',
					'microsoft_teams',
					'webex',
					'gotomeeting',
					'zoom',
				])
				.describe(
					"Video service for the new host; it must be connected in the new host's account.",
				),
		})
		.optional()
		.describe(
			"Omitted, OnceHub keeps in-person and phone locations and picks the new host's video service for online ones.",
		),
});

export type BookingsReassignInput = z.input<typeof BookingsReassignInputSchema>;

export type BookingsReassignResponse = z.infer<typeof BookingSchema>;

// ── booking calendars ─────────────────────────────────────────────────────

export const BookingCalendarSchema = z
	.object({
		object: z.string().nullish(),
		id: z.string().nullish(),
		subject: z.string().nullish(),
		host: z.string().nullish(),
		url: z.string().nullish(),
		name: z.string().nullish(),
		published: z.boolean().nullish(),
		duration_minutes: z.number().int().nullish(),
	})
	.loose();

export type ScheduleonceBookingCalendar = z.infer<typeof BookingCalendarSchema>;

const BookingCalendarsListInputSchema = z
	.object({
		host: z
			.string()
			.optional()
			.describe('Only calendars hosted by this user ID.'),
		...paginationFields,
	})
	.superRefine(rejectBothCursors);

export type BookingCalendarsListInput = z.input<
	typeof BookingCalendarsListInputSchema
>;

const BookingCalendarsListResponseSchema = listEnvelope(BookingCalendarSchema);

export type BookingCalendarsListResponse = z.infer<
	typeof BookingCalendarsListResponseSchema
>;

const BookingCalendarsGetInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('The booking calendar ID, such as BKC-LDJ878496X.'),
});

export type BookingCalendarsGetInput = z.input<
	typeof BookingCalendarsGetInputSchema
>;

export type BookingCalendarsGetResponse = z.infer<typeof BookingCalendarSchema>;

const TimeSlotLocationSchema = z
	.object({
		// Documented as `physical`, `virtual`, `virtual_static` or
		// `guest_phone` (the book endpoint's vocabulary); kept a string so a
		// new type cannot fail a read.
		type: z.string().nullish(),
		value: z.string().nullish(),
		id: z.string().nullish(),
	})
	.loose();

export const TimeSlotSchema = z
	.object({
		start_time: z.string().nullish(),
		locations: z.array(TimeSlotLocationSchema).nullish(),
	})
	.loose();

export type ScheduleonceTimeSlot = z.infer<typeof TimeSlotSchema>;

const BookingCalendarsTimeSlotsInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('The booking calendar ID, such as BKC-LDJ878496X.'),
	start_time: z.iso
		.datetime({ offset: true })
		.optional()
		.describe('Earliest slot to return, such as 2024-12-02T06:30:00Z.'),
	end_time: z.iso
		.datetime({ offset: true })
		.optional()
		.describe('Latest slot to return, such as 2024-12-06T20:00:00Z.'),
	duration: z
		.number()
		.int()
		.positive()
		.optional()
		.describe(
			"Meeting length in minutes; must be one of the durations set on the booking calendar. Defaults to the calendar's default duration.",
		),
});

export type BookingCalendarsTimeSlotsInput = z.input<
	typeof BookingCalendarsTimeSlotsInputSchema
>;

// Time slots come back as a bare array, not the `{object:'list'}` envelope.
const BookingCalendarsTimeSlotsResponseSchema = z.array(TimeSlotSchema);

export type BookingCalendarsTimeSlotsResponse = z.infer<
	typeof BookingCalendarsTimeSlotsResponseSchema
>;

// A placeholder for a custom question: the caller replaces the key with the
// question's mapped_field_name, so extra keys must survive parsing.
const BookingFormInputSchema = z
	.object({
		name: z.string().describe('Name of the guest.'),
		email: z.string().describe('Email of the guest.'),
		phone: z.string().optional().describe('Phone of the guest.'),
		string_custom_field: z
			.string()
			.optional()
			.describe(
				'Replace with the `mapped_field_name` of a Text or Single-Select Picklist question.',
			),
		array_custom_field: z
			.array(z.string())
			.optional()
			.describe(
				'Replace with the `mapped_field_name` of a Multi-Select Picklist question.',
			),
	})
	.loose();

const BookingCalendarsBookInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('The booking calendar ID, such as BKC-LDJ878496X.'),
	start_time: z.iso
		.datetime({ offset: true })
		.describe(
			'The date and time of the time slot, such as 2024-12-02T06:30:00Z.',
		),
	guest_time_zone: z
		.string()
		.describe("The guest's IANA time zone, such as America/New_York."),
	booking_form: BookingFormInputSchema.describe(
		"Information about the guest; custom question keys use the question's `mapped_field_name`.",
	),
	location: z
		.object({
			type: z
				.enum(['physical', 'virtual', 'virtual_static', 'guest_phone'])
				.describe(
					'`physical` for in-person, `virtual` for online, `virtual_static` for a static video link, `guest_phone` for a phone call.',
				),
			value: z
				.string()
				.nullish()
				.describe(
					'`google_meet`, `microsoft_teams`, `gotomeeting`, `webex` or `zoom` for virtual; null for static links; a phone number in E164 for calls; an address ID such as ADD-1234 for in-person.',
				),
		})
		.optional()
		.describe('Where to meet. Omitted, a virtual location is selected.'),
	duration: z
		.number()
		.int()
		.positive()
		.optional()
		.describe(
			"Meeting length in minutes; must be one of the durations set on the booking calendar. Defaults to the calendar's default duration.",
		),
});

export type BookingCalendarsBookInput = z.input<
	typeof BookingCalendarsBookInputSchema
>;

// The book endpoint answers with only the created booking's ID.
const BookingCalendarsBookResponseSchema = z
	.object({
		id: z
			.string()
			.describe('The created booking ID, such as BKNG-J4FR05BKEWEX.'),
	})
	.loose();

export type BookingCalendarsBookResponse = z.infer<
	typeof BookingCalendarsBookResponseSchema
>;

const OneTimeLinkResponseSchema = z
	.object({
		id: z.string().nullish(),
		url: z
			.string()
			.nullish()
			.describe('The single-use booking URL. Treat it as a credential.'),
		creation_time: z.string().nullish(),
	})
	.loose();

const OneTimeLinkFormInputSchema = z
	.object({
		name: z.string().optional().describe('Name of the guest.'),
		email: z.string().optional().describe('Email of the guest.'),
		phone: z.string().optional().describe('Phone of the guest.'),
		string_custom_field: z
			.string()
			.optional()
			.describe(
				'Replace with the `mapped_field_name` of a Text or Single-Select Picklist question.',
			),
		// Unlike the schedule endpoint, the one-time-link docs type this as a
		// string, so it is sent as received.
		array_custom_field: z
			.string()
			.optional()
			.describe(
				'Replace with the `mapped_field_name` of a Multi-Select Picklist question.',
			),
	})
	.loose();

const BookingCalendarsOneTimeLinkInputSchema = z.object({
	id: z
		.string()
		.min(1)
		.describe('The booking calendar ID, such as BKC-LDJ878496X.'),
	hide_url_params: z
		.boolean()
		.optional()
		.describe(
			'True generates a short one-time link with no visible query parameters. Defaults to false.',
		),
	booking_form: OneTimeLinkFormInputSchema.optional().describe(
		'Prefilled guest information.',
	),
	utm_params: z
		.union([
			z
				.object({
					source: z.string().optional(),
					medium: z.string().optional(),
					campaign: z.string().optional(),
					term: z.string().optional(),
					content: z.string().optional(),
				})
				.loose(),
			z.string(),
		])
		.optional()
		.describe(
			'Values for the 5 standard UTM parameters (source, medium, campaign, term, content). Sent unchanged.',
		),
	booking_settings: z
		.object({
			host: z
				.string()
				.optional()
				.describe(
					'Email of the team member who hosts the booking (team booking calendars only).',
				),
			co_hosts: z
				.string()
				.optional()
				.describe('Comma-separated co-host emails from the same account.'),
			duration_minutes: z
				.number()
				.int()
				.positive()
				.optional()
				.describe(
					'Fixed meeting length; must be one of the calendar durations. The guest cannot change it.',
				),
			skip: z
				.array(z.string())
				.optional()
				.describe(
					'Booking flow steps to skip, such as `contact_info`, `questions` or `co_hosts`.',
				),
		})
		.loose()
		.optional()
		.describe('Booking calendar settings applied when the link is used.'),
});

export type BookingCalendarsOneTimeLinkInput = z.input<
	typeof BookingCalendarsOneTimeLinkInputSchema
>;

export type BookingCalendarsOneTimeLinkResponse = z.infer<
	typeof OneTimeLinkResponseSchema
>;

// ── booking pages ─────────────────────────────────────────────────────────

export const BookingPageSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
		name: z.string().nullish(),
		label: z.string().nullish(),
		url: z.string().nullish(),
		active: z.boolean().nullish(),
		timezone: z.string().nullish(),
	})
	.loose();

export type ScheduleonceBookingPage = z.infer<typeof BookingPageSchema>;

const BookingPagesListInputSchema = z
	.object({
		master_page: z
			.string()
			.optional()
			.describe('Only pages on this master page ID.'),
		event_type: z
			.string()
			.optional()
			.describe('Only pages offering this event type ID.'),
		user: z.string().optional().describe('Only pages owned by this user ID.'),
		...paginationFields,
	})
	.superRefine(rejectBothCursors);

export type BookingPagesListInput = z.input<typeof BookingPagesListInputSchema>;

const BookingPagesListResponseSchema = listEnvelope(BookingPageSchema);

export type BookingPagesListResponse = z.infer<
	typeof BookingPagesListResponseSchema
>;

const BookingPagesGetInputSchema = z.object({
	id: z.string().min(1).describe('The booking page ID, such as BP-3F7JAWT4UA.'),
});

export type BookingPagesGetInput = z.input<typeof BookingPagesGetInputSchema>;

export type BookingPagesGetResponse = z.infer<typeof BookingPageSchema>;

// ── event types ───────────────────────────────────────────────────────────

export const EventTypeSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
		name: z.string().nullish(),
		description: z.string().nullish(),
	})
	.loose();

export type ScheduleonceEventType = z.infer<typeof EventTypeSchema>;

const EventTypesListInputSchema = z
	.object({ ...paginationFields })
	.superRefine(rejectBothCursors);

export type EventTypesListInput = z.input<typeof EventTypesListInputSchema>;

const EventTypesListResponseSchema = listEnvelope(EventTypeSchema);

export type EventTypesListResponse = z.infer<
	typeof EventTypesListResponseSchema
>;

const EventTypesGetInputSchema = z.object({
	id: z.string().min(1).describe('The event type ID, such as ET-7I7PKDTFJS.'),
});

export type EventTypesGetInput = z.input<typeof EventTypesGetInputSchema>;

export type EventTypesGetResponse = z.infer<typeof EventTypeSchema>;

// ── master pages ──────────────────────────────────────────────────────────

export const MasterPageSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
		name: z.string().nullish(),
		label: z.string().nullish(),
		url: z.string().nullish(),
		active: z.boolean().nullish(),
	})
	.loose();

export type ScheduleonceMasterPage = z.infer<typeof MasterPageSchema>;

const MasterPagesListInputSchema = z
	.object({ ...paginationFields })
	.superRefine(rejectBothCursors);

export type MasterPagesListInput = z.input<typeof MasterPagesListInputSchema>;

const MasterPagesListResponseSchema = listEnvelope(MasterPageSchema);

export type MasterPagesListResponse = z.infer<
	typeof MasterPagesListResponseSchema
>;

const MasterPagesGetInputSchema = z.object({
	id: z.string().min(1).describe('The master page ID, such as MP-73E6RHFU77.'),
});

export type MasterPagesGetInput = z.input<typeof MasterPagesGetInputSchema>;

export type MasterPagesGetResponse = z.infer<typeof MasterPageSchema>;

const MasterPagesOneTimeLinkInputSchema = z.object({
	id: z.string().min(1).describe('The master page ID, such as MP-73E6RHFU77.'),
});

export type MasterPagesOneTimeLinkInput = z.input<
	typeof MasterPagesOneTimeLinkInputSchema
>;

export type MasterPagesOneTimeLinkResponse = z.infer<
	typeof OneTimeLinkResponseSchema
>;

// ── users ─────────────────────────────────────────────────────────────────

export const UserSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		email: z.string().nullish(),
		// `active` or `invited`; left a string so a new value cannot fail a read.
		status: z.string().nullish(),
		role_name: z.string().nullish(),
		teams: z.array(z.string()).nullish(),
		timezone: z.string().nullish(),
	})
	.loose();

export type ScheduleonceUser = z.infer<typeof UserSchema>;

export const SCHEDULEONCE_USER_ROLES = [
	'Administrator',
	'Member',
	'Team Manager',
] as const;

const UserRoleSchema = z.enum(SCHEDULEONCE_USER_ROLES);

const UsersListInputSchema = z
	.object({
		email: z.string().optional().describe('Only the user with this email.'),
		...paginationFields,
	})
	.superRefine(rejectBothCursors);

export type UsersListInput = z.input<typeof UsersListInputSchema>;

const UsersListResponseSchema = listEnvelope(UserSchema);

export type UsersListResponse = z.infer<typeof UsersListResponseSchema>;

const UsersCreateInputSchema = z.object({
	email: z.string().describe("The new user's email address."),
	first_name: z.string().describe("The new user's first name."),
	last_name: z.string().describe("The new user's last name."),
	role_name: UserRoleSchema.optional().describe('Defaults to `Member`.'),
	teams: z
		.array(z.string())
		.optional()
		.describe('Team IDs to add the user to; each team must exist.'),
});

export type UsersCreateInput = z.input<typeof UsersCreateInputSchema>;

export type UsersCreateResponse = z.infer<typeof UserSchema>;

const UsersGetInputSchema = z.object({
	id: z.string().min(1).describe('The user ID, such as USR-FSD423423.'),
});

export type UsersGetInput = z.input<typeof UsersGetInputSchema>;

export type UsersGetResponse = z.infer<typeof UserSchema>;

const UsersUpdateInputSchema = z.object({
	id: z.string().min(1).describe('The user ID, such as USR-FSD423423.'),
	first_name: z.string().optional(),
	last_name: z.string().optional(),
	role_name: UserRoleSchema.optional().describe(
		'The new role; when omitted the role stays as it is.',
	),
	teams: z
		.array(z.string())
		.optional()
		.describe('Team IDs to add the user to; each team must exist.'),
});

export type UsersUpdateInput = z.input<typeof UsersUpdateInputSchema>;

export type UsersUpdateResponse = z.infer<typeof UserSchema>;

const UsersRemoveInputSchema = z.object({
	id: z.string().min(1).describe('The user ID, such as USR-FSD423423.'),
});

export type UsersRemoveInput = z.input<typeof UsersRemoveInputSchema>;

// Live probing: DELETE answers 204 with a zero-byte body, so no field is
// guaranteed; the docs' redacted body, when it does appear, still validates.
const RemovedSchema = z
	.object({
		id: z.string().nullish(),
		object: z.string().nullish(),
		deleted: z.boolean().nullish(),
	})
	.loose();

const UsersRemoveResponseSchema = RemovedSchema;

export type UsersRemoveResponse = z.infer<typeof UsersRemoveResponseSchema>;

// ── scheduling availability (users) ───────────────────────────────────────

export const SCHEDULEONCE_AVAILABILITY_LOCATION_TYPES = [
	'in_person_by_host',
	'in_person_by_guest',
	'online_dynamic_link',
	'online_static_link',
	'phone_by_guest',
] as const;

const AvailabilityLocationTypeSchema = z.enum(
	SCHEDULEONCE_AVAILABILITY_LOCATION_TYPES,
);

const AvailabilityLocationSchema = z
	.object({
		type: AvailabilityLocationTypeSchema.nullish().describe(
			'Duplicate types are not allowed within the same slot.',
		),
		id: z
			.string()
			.nullish()
			.describe('A physical address ID, such as ADD-K8E9X.'),
		value: z
			.string()
			.nullish()
			.describe(
				'The static URL for online_static_link, or the place the guest gives for in_person_by_guest.',
			),
	})
	.loose();

// Read side: the type stays a plain string so a location type OnceHub adds
// later cannot fail a read.
const AvailabilityLocationOutputSchema = AvailabilityLocationSchema.extend({
	type: z.string().nullish(),
});

// HH:MM, on a 15-minute mark.
const AvailabilityTimeSchema = z
	.string()
	.regex(/^([01]\d|2[0-3]):(00|15|30|45)$/);

const WorkingHoursInputSchema = z.object({
	start_time: AvailabilityTimeSchema.describe(
		'`HH:MM`, on a 15-minute mark, such as 09:00.',
	),
	end_time: AvailabilityTimeSchema.describe(
		'`HH:MM`, on a 15-minute mark, after `start_time`.',
	),
	locations: z
		.array(AvailabilityLocationSchema)
		.describe(
			'Cannot mix `online_dynamic_link` and `online_static_link` in one slot.',
		),
});

export const SCHEDULEONCE_WEEKDAYS = [
	'Monday',
	'Tuesday',
	'Wednesday',
	'Thursday',
	'Friday',
	'Saturday',
	'Sunday',
] as const;

const UsersAvailabilityWeeklyInputSchema = z.array(
	z.object({
		day: z
			.enum(SCHEDULEONCE_WEEKDAYS)
			.describe('The case-sensitive English day name. No duplicates.'),
		working_hours: z
			.array(WorkingHoursInputSchema)
			.describe(
				'Time slots for the day; an empty array clears it. Slots must not overlap.',
			),
	}),
);

const UsersAvailabilityOverridesInputSchema = z.array(
	z.object({
		date: z.iso
			.date()
			.describe('The override date, YYYY-MM-DD. No duplicates.'),
		working_hours: z
			.array(WorkingHoursInputSchema)
			.nullable()
			.describe(
				'Time slots for that date; an empty array makes the user unavailable, null deletes the override.',
			),
	}),
);

const UsersGetAvailabilityInputSchema = z.object({
	id: z.string().min(1).describe('The user ID, such as USR-FSD423423.'),
});

export type UsersGetAvailabilityInput = z.input<
	typeof UsersGetAvailabilityInputSchema
>;

const WorkingHoursSchema = z
	.object({
		start_time: z.string().nullish(),
		end_time: z.string().nullish(),
		locations: z.array(AvailabilityLocationOutputSchema).nullish(),
	})
	.loose();

const AvailabilityOverrideSchema = z
	.object({
		date: z.string().nullish(),
		day: z.string().nullish(),
		working_hours: z.array(WorkingHoursSchema).nullish(),
	})
	.loose();

export const ScheduleSchema = z
	.object({
		object: z.string().nullish(),
		timezone: z.string().nullish(),
		weekly: z
			.array(
				z
					.object({
						day: z.string().nullish(),
						working_hours: z.array(WorkingHoursSchema).nullish(),
					})
					.loose(),
			)
			.nullish(),
		overrides: z.array(AvailabilityOverrideSchema).nullish(),
	})
	.loose();

export type ScheduleonceSchedule = z.infer<typeof ScheduleSchema>;

export type UsersGetAvailabilityResponse = z.infer<typeof ScheduleSchema>;

const UsersUpdateAvailabilityInputSchema = z.object({
	id: z.string().min(1).describe('The user ID, such as USR-FSD423423.'),
	weekly: UsersAvailabilityWeeklyInputSchema.optional().describe(
		'Full availability per weekday; each day given is completely overwritten.',
	),
	overrides: UsersAvailabilityOverridesInputSchema.optional().describe(
		'Exceptions for specific dates; each date given is completely overwritten.',
	),
});

export type UsersUpdateAvailabilityInput = z.input<
	typeof UsersUpdateAvailabilityInputSchema
>;

// The update endpoint echoes the saved schedule.
export type UsersUpdateAvailabilityResponse = z.infer<typeof ScheduleSchema>;

// ── teams ─────────────────────────────────────────────────────────────────

export const TeamSchema = z
	.object({
		object: z.string().nullish(),
		id: z.string().nullish(),
		name: z.string().nullish(),
	})
	.loose();

export type ScheduleonceTeam = z.infer<typeof TeamSchema>;

const TeamsListInputSchema = z
	.object({
		user: z
			.string()
			.optional()
			.describe('Only teams that include this user ID.'),
		...paginationFields,
	})
	.superRefine(rejectBothCursors);

export type TeamsListInput = z.input<typeof TeamsListInputSchema>;

const TeamsListResponseSchema = listEnvelope(TeamSchema);

export type TeamsListResponse = z.infer<typeof TeamsListResponseSchema>;

const TeamsGetInputSchema = z.object({
	id: z.string().min(1).describe('The team ID, such as TM-GCJU8DLBTPY1.'),
});

export type TeamsGetInput = z.input<typeof TeamsGetInputSchema>;

export type TeamsGetResponse = z.infer<typeof TeamSchema>;

// ── contacts ──────────────────────────────────────────────────────────────

export const SCHEDULEONCE_CONTACT_STATUSES = [
	'Qualified',
	'Sales qualified',
	'Marketing qualified',
	'Disqualified',
] as const;

const ContactStatusSchema = z.enum(SCHEDULEONCE_CONTACT_STATUSES);

export const ContactSchema = z
	.object({
		object: z.string().nullish(),
		id: z.string().nullish(),
		creation_time: z.string().nullish(),
		last_updated_time: z.string().nullish(),
		last_interacted_time: z.string().nullish(),
		owner: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		email: z.string().nullish(),
		phone: z.string().nullish(),
		mobile_phone: z.string().nullish(),
		job_title: z.string().nullish(),
		salutation: z.string().nullish(),
		company: z.string().nullish(),
		company_size: z.string().nullish(),
		// The create docs type this as a string and the read example as a
		// number, so both are accepted.
		employees: z.union([z.string(), z.number()]).nullish(),
		street_address: z.string().nullish(),
		city: z.string().nullish(),
		state: z.string().nullish(),
		post_code: z.string().nullish(),
		country: z.string().nullish(),
		timezone: z.string().nullish(),
		has_consent: z.boolean().nullish(),
		terms_of_sevice: z.boolean().nullish(),
		// Documented values are the four statuses; kept a string so a new one
		// cannot fail a read.
		status: z.string().nullish(),
		source: z.string().nullish(),
		custom_fields: z
			.array(
				z
					.object({
						name: z.string().nullish(),
						value: z.unknown().nullish(), // unknown: caller-stored value.
					})
					.loose(),
			)
			.nullish(),
	})
	.loose();

export type ScheduleonceContact = z.infer<typeof ContactSchema>;

const ContactsListInputSchema = z
	.object({
		email: z.string().optional().describe('Only the contact with this email.'),
		'creation_time.gt': timeFilter('Only contacts created after this time'),
		'creation_time.lt': timeFilter('Only contacts created before this time'),
		'last_updated_time.gt': timeFilter('Only contacts updated after this time'),
		'last_updated_time.lt': timeFilter(
			'Only contacts updated before this time',
		),
		...paginationFields,
	})
	.superRefine(rejectBothCursors);

export type ContactsListInput = z.input<typeof ContactsListInputSchema>;

const ContactsListResponseSchema = listEnvelope(ContactSchema);

export type ContactsListResponse = z.infer<typeof ContactsListResponseSchema>;

const ContactsCreateInputSchema = z
	.object({
		first_name: z.string().describe("The contact's first name."),
		last_name: z.string().describe("The contact's last name."),
		email: z.string().optional().describe("The contact's email address."),
		phone: z.string().optional().describe('Phone number in E.164 format.'),
		mobile_phone: z
			.string()
			.optional()
			.describe('Mobile phone number in E.164 format.'),
		job_title: z.string().optional(),
		salutation: z.string().optional(),
		company: z.string().optional(),
		company_size: z.string().optional(),
		employees: z.string().optional().describe("The company's employee count."),
		street_address: z.string().optional(),
		city: z.string().optional(),
		state: z.string().optional().describe('State or province.'),
		post_code: z.string().optional().describe('Postal code.'),
		country: z.string().optional(),
		timezone: z.string().optional(),
		owner: z
			.string()
			.optional()
			.describe('The ID of the user who owns the contact.'),
		status: ContactStatusSchema.optional().describe(
			'Any other value is refused before the request is sent.',
		),
		has_consent: z
			.union([z.boolean(), z.string()])
			.optional()
			.describe(
				'Whether the contact has given consent. The current docs type it as a boolean, older ones as a string; sent unchanged.',
			),
		terms_of_sevice: z
			.boolean()
			.optional()
			.describe('Whether terms of service were accepted.'),
		custom_fields: z
			.array(
				// Custom questions use their own field names as keys, so extra keys
				// must survive parsing.
				z
					.object({
						name: z.string().optional(),
						value: z.unknown().optional(), // unknown: caller-defined value.
					})
					.loose(),
			)
			.optional()
			.describe('Custom fields associated with the contact.'),
	})
	// OnceHub answers 400 invalid_request_error without either field, even
	// though the field docs mark both optional.
	.superRefine((value, ctx) => {
		if (!value.email && !value.mobile_phone) {
			ctx.addIssue({
				code: 'custom',
				message: "At least one of 'email' or 'mobile_phone' is required.",
				path: ['email'],
			});
		}
	});

export type ContactsCreateInput = z.input<typeof ContactsCreateInputSchema>;

export type ContactsCreateResponse = z.infer<typeof ContactSchema>;

const ContactsGetInputSchema = z.object({
	id: z.string().min(1).describe('The contact ID, such as CTC-J4FR05BKEW.'),
});

export type ContactsGetInput = z.input<typeof ContactsGetInputSchema>;

export type ContactsGetResponse = z.infer<typeof ContactSchema>;

const ContactsUpdateInputSchema = z
	.object({
		id: z.string().min(1).describe('The contact ID, such as CTC-J4FR05BKEW.'),
		first_name: z.string().optional(),
		last_name: z.string().optional(),
		owner: z
			.string()
			.optional()
			.describe('The ID of the user who owns the contact.'),
		status: ContactStatusSchema.optional().describe(
			'Any other value is refused before the request is sent.',
		),
		phone: z.string().optional().describe('Phone number in E.164 format.'),
		job_title: z.string().optional(),
		salutation: z.string().optional(),
		company: z.string().optional(),
		company_size: z.string().optional(),
		employees: z.number().int().optional(),
		street_address: z.string().optional(),
		city: z.string().optional(),
		state: z.string().optional().describe('State or province.'),
		post_code: z.string().optional().describe('Postal code.'),
		country: z.string().optional(),
		timezone: z.string().optional(),
		has_consent: z.boolean().optional(),
		terms_of_sevice: z
			.boolean()
			.optional()
			.describe(
				'Whether terms of service were accepted (OnceHub spells it this way).',
			),
		custom_fields: z
			.array(
				z
					.object({
						name: z.string().optional(),
						value: z.unknown().optional(), // unknown: caller-defined value.
					})
					.loose(),
			)
			.optional()
			.describe('Only the custom fields given are changed.'),
	})
	// OnceHub needs at least one field to change; email and mobile_phone are
	// identifiers and cannot be changed here.
	.superRefine((value, ctx) => {
		const { id: _id, ...fields } = value;
		if (Object.values(fields).every((field) => field === undefined)) {
			ctx.addIssue({
				code: 'custom',
				message: 'Give at least one field to update.',
			});
		}
	});

export type ContactsUpdateInput = z.input<typeof ContactsUpdateInputSchema>;

export type ContactsUpdateResponse = z.infer<typeof ContactSchema>;

const ContactsRemoveInputSchema = z.object({
	id: z.string().min(1).describe('The contact ID, such as CTC-J4FR05BKEW.'),
});

export type ContactsRemoveInput = z.input<typeof ContactsRemoveInputSchema>;

const ContactsRemoveResponseSchema = RemovedSchema;

export type ContactsRemoveResponse = z.infer<
	typeof ContactsRemoveResponseSchema
>;

// ── webhooks ──────────────────────────────────────────────────────────────

export const WebhookSchema = z
	.object({
		object: z.string().nullish(),
		id: z.string().nullish(),
		api_version: z.string().nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
		events: z.array(z.string()).nullish(),
		creation_time: z.string().nullish(),
		// Whether the subscription is active: `true` on get but `1` on list
		// (live-checked 12-02), so both forms are accepted.
		status: z.union([z.boolean(), z.number()]).nullish(),
		// Live-checked 12-02: create, get and list all return the signing
		// secret, so these responses are as sensitive as the secret itself.
		secret: z
			.string()
			.nullish()
			.describe(
				'The signing secret for Oncehub-Signature checks. Treat it as a credential.',
			),
	})
	.loose();

export type ScheduleonceWebhook = z.infer<typeof WebhookSchema>;

// The signing secret arrives as `secret` (live); the signature docs call it
// `signing_secret`, so that name is read too.
const WebhookCreatedSchema = WebhookSchema.extend({
	signing_secret: z
		.string()
		.nullish()
		.describe(
			'The webhook signing secret (the signature docs name it `signing_secret`).',
		),
});

export type ScheduleonceWebhookCreated = z.infer<typeof WebhookCreatedSchema>;

const WebhooksCreateInputSchema = z.object({
	url: z.string().describe('URL that receives the POST messages from OnceHub.'),
	name: z
		.string()
		.optional()
		.describe('A unique reference name, only used by you.'),
	events: z
		.array(z.string())
		.optional()
		.describe(
			'Trigger types, such as `booking.scheduled` or `booking.canceled`.',
		),
});

export type WebhooksCreateInput = z.input<typeof WebhooksCreateInputSchema>;

export type WebhooksCreateResponse = z.infer<typeof WebhookCreatedSchema>;

const WebhooksListInputSchema = z
	.object({ ...paginationFields })
	.superRefine(rejectBothCursors);

export type WebhooksListInput = z.input<typeof WebhooksListInputSchema>;

const WebhooksListResponseSchema = listEnvelope(WebhookSchema);

export type WebhooksListResponse = z.infer<typeof WebhooksListResponseSchema>;

const WebhooksGetInputSchema = z.object({
	id: z.string().min(1).describe('The webhook ID, such as WHK-7JD9LBVZTQ.'),
});

export type WebhooksGetInput = z.input<typeof WebhooksGetInputSchema>;

export type WebhooksGetResponse = z.infer<typeof WebhookSchema>;

const WebhooksRemoveInputSchema = z.object({
	id: z.string().min(1).describe('The webhook ID, such as WHK-7JD9LBVZTQ.'),
});

export type WebhooksRemoveInput = z.input<typeof WebhooksRemoveInputSchema>;

const WebhooksRemoveResponseSchema = RemovedSchema;

export type WebhooksRemoveResponse = z.infer<
	typeof WebhooksRemoveResponseSchema
>;

// ── SMS notifications ─────────────────────────────────────────────────────

export const SmsNotificationSchema = z
	.object({
		object: z.string().nullish(),
		id: z.string().nullish(),
		type: z.string().nullish(),
		// `sent`, `failed`, `delivered` or `rejected`.
		status: z.string().nullish(),
		creation_time: z.string().nullish(),
		recipient: idOrObject.nullish(),
		recipient_type: z.string().nullish(),
		details: z
			.record(z.string(), z.unknown()) // unknown: message details vary by status
			.nullish(),
	})
	.loose();

export type ScheduleonceSmsNotification = z.infer<typeof SmsNotificationSchema>;

const SmsNotificationsListInputSchema = z
	.object({
		recipient: z
			.string()
			.optional()
			.describe('Only SMS sent to this contact or user ID.'),
		recipient_type: z
			.enum(['contact', 'user'])
			.optional()
			.describe('Only SMS sent to contacts or to users.'),
		'creation_time.gt': z.iso
			.datetime({ offset: true })
			.optional()
			.describe(
				'Only SMS created after this time, such as 2026-12-01T00:00:00Z.',
			),
		'creation_time.lt': z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only SMS created before this time.'),
		expand: z
			.string()
			.optional()
			.describe('`recipient` embeds the full contact or user.'),
		...paginationFields,
	})
	.superRefine(rejectBothCursors);

export type SmsNotificationsListInput = z.input<
	typeof SmsNotificationsListInputSchema
>;

const SmsNotificationsListResponseSchema = listEnvelope(SmsNotificationSchema);

export type SmsNotificationsListResponse = z.infer<
	typeof SmsNotificationsListResponseSchema
>;

// ── Registry ──────────────────────────────────────────────────────────────

export type ScheduleonceEndpointInputs = {
	testValidateKey: TestValidateKeyInput;
	bookingsList: BookingsListInput;
	bookingsGet: BookingsGetInput;
	bookingsCancel: BookingsCancelInput;
	bookingsNoShow: BookingsNoShowInput;
	bookingsRequestReschedule: BookingsRequestRescheduleInput;
	bookingsReassign: BookingsReassignInput;
	bookingCalendarsList: BookingCalendarsListInput;
	bookingCalendarsGet: BookingCalendarsGetInput;
	bookingCalendarsTimeSlots: BookingCalendarsTimeSlotsInput;
	bookingCalendarsBook: BookingCalendarsBookInput;
	bookingCalendarsOneTimeLink: BookingCalendarsOneTimeLinkInput;
	bookingPagesList: BookingPagesListInput;
	bookingPagesGet: BookingPagesGetInput;
	eventTypesList: EventTypesListInput;
	eventTypesGet: EventTypesGetInput;
	masterPagesList: MasterPagesListInput;
	masterPagesGet: MasterPagesGetInput;
	masterPagesOneTimeLink: MasterPagesOneTimeLinkInput;
	usersList: UsersListInput;
	usersCreate: UsersCreateInput;
	usersGet: UsersGetInput;
	usersUpdate: UsersUpdateInput;
	usersRemove: UsersRemoveInput;
	usersGetAvailability: UsersGetAvailabilityInput;
	usersUpdateAvailability: UsersUpdateAvailabilityInput;
	teamsList: TeamsListInput;
	teamsGet: TeamsGetInput;
	contactsList: ContactsListInput;
	contactsCreate: ContactsCreateInput;
	contactsGet: ContactsGetInput;
	contactsUpdate: ContactsUpdateInput;
	contactsRemove: ContactsRemoveInput;
	webhooksCreate: WebhooksCreateInput;
	webhooksList: WebhooksListInput;
	webhooksGet: WebhooksGetInput;
	webhooksRemove: WebhooksRemoveInput;
	smsNotificationsList: SmsNotificationsListInput;
};

export type ScheduleonceEndpointOutputs = {
	testValidateKey: TestValidateKeyResponse;
	bookingsList: BookingsListResponse;
	bookingsGet: BookingsGetResponse;
	bookingsCancel: BookingsCancelResponse;
	bookingsNoShow: BookingsNoShowResponse;
	bookingsRequestReschedule: BookingsRequestRescheduleResponse;
	bookingsReassign: BookingsReassignResponse;
	bookingCalendarsList: BookingCalendarsListResponse;
	bookingCalendarsGet: BookingCalendarsGetResponse;
	bookingCalendarsTimeSlots: BookingCalendarsTimeSlotsResponse;
	bookingCalendarsBook: BookingCalendarsBookResponse;
	bookingCalendarsOneTimeLink: BookingCalendarsOneTimeLinkResponse;
	bookingPagesList: BookingPagesListResponse;
	bookingPagesGet: BookingPagesGetResponse;
	eventTypesList: EventTypesListResponse;
	eventTypesGet: EventTypesGetResponse;
	masterPagesList: MasterPagesListResponse;
	masterPagesGet: MasterPagesGetResponse;
	masterPagesOneTimeLink: MasterPagesOneTimeLinkResponse;
	usersList: UsersListResponse;
	usersCreate: UsersCreateResponse;
	usersGet: UsersGetResponse;
	usersUpdate: UsersUpdateResponse;
	usersRemove: UsersRemoveResponse;
	usersGetAvailability: UsersGetAvailabilityResponse;
	usersUpdateAvailability: UsersUpdateAvailabilityResponse;
	teamsList: TeamsListResponse;
	teamsGet: TeamsGetResponse;
	contactsList: ContactsListResponse;
	contactsCreate: ContactsCreateResponse;
	contactsGet: ContactsGetResponse;
	contactsUpdate: ContactsUpdateResponse;
	contactsRemove: ContactsRemoveResponse;
	webhooksCreate: WebhooksCreateResponse;
	webhooksList: WebhooksListResponse;
	webhooksGet: WebhooksGetResponse;
	webhooksRemove: WebhooksRemoveResponse;
	smsNotificationsList: SmsNotificationsListResponse;
};

export const ScheduleonceEndpointInputSchemas = {
	testValidateKey: TestValidateKeyInputSchema,
	bookingsList: BookingsListInputSchema,
	bookingsGet: BookingsGetInputSchema,
	bookingsCancel: BookingsCancelInputSchema,
	bookingsNoShow: BookingsNoShowInputSchema,
	bookingsRequestReschedule: BookingsRequestRescheduleInputSchema,
	bookingsReassign: BookingsReassignInputSchema,
	bookingCalendarsList: BookingCalendarsListInputSchema,
	bookingCalendarsGet: BookingCalendarsGetInputSchema,
	bookingCalendarsTimeSlots: BookingCalendarsTimeSlotsInputSchema,
	bookingCalendarsBook: BookingCalendarsBookInputSchema,
	bookingCalendarsOneTimeLink: BookingCalendarsOneTimeLinkInputSchema,
	bookingPagesList: BookingPagesListInputSchema,
	bookingPagesGet: BookingPagesGetInputSchema,
	eventTypesList: EventTypesListInputSchema,
	eventTypesGet: EventTypesGetInputSchema,
	masterPagesList: MasterPagesListInputSchema,
	masterPagesGet: MasterPagesGetInputSchema,
	masterPagesOneTimeLink: MasterPagesOneTimeLinkInputSchema,
	usersList: UsersListInputSchema,
	usersCreate: UsersCreateInputSchema,
	usersGet: UsersGetInputSchema,
	usersUpdate: UsersUpdateInputSchema,
	usersRemove: UsersRemoveInputSchema,
	usersGetAvailability: UsersGetAvailabilityInputSchema,
	usersUpdateAvailability: UsersUpdateAvailabilityInputSchema,
	teamsList: TeamsListInputSchema,
	teamsGet: TeamsGetInputSchema,
	contactsList: ContactsListInputSchema,
	contactsCreate: ContactsCreateInputSchema,
	contactsGet: ContactsGetInputSchema,
	contactsUpdate: ContactsUpdateInputSchema,
	contactsRemove: ContactsRemoveInputSchema,
	webhooksCreate: WebhooksCreateInputSchema,
	webhooksList: WebhooksListInputSchema,
	webhooksGet: WebhooksGetInputSchema,
	webhooksRemove: WebhooksRemoveInputSchema,
	smsNotificationsList: SmsNotificationsListInputSchema,
} as const;

export const ScheduleonceEndpointOutputSchemas = {
	testValidateKey: TestValidateKeyResponseSchema,
	bookingsList: BookingsListResponseSchema,
	bookingsGet: BookingSchema,
	bookingsCancel: BookingSchema,
	bookingsNoShow: BookingSchema,
	bookingsRequestReschedule: BookingSchema,
	bookingsReassign: BookingSchema,
	bookingCalendarsList: BookingCalendarsListResponseSchema,
	bookingCalendarsGet: BookingCalendarSchema,
	bookingCalendarsTimeSlots: BookingCalendarsTimeSlotsResponseSchema,
	bookingCalendarsBook: BookingCalendarsBookResponseSchema,
	bookingCalendarsOneTimeLink: OneTimeLinkResponseSchema,
	bookingPagesList: BookingPagesListResponseSchema,
	bookingPagesGet: BookingPageSchema,
	eventTypesList: EventTypesListResponseSchema,
	eventTypesGet: EventTypeSchema,
	masterPagesList: MasterPagesListResponseSchema,
	masterPagesGet: MasterPageSchema,
	masterPagesOneTimeLink: OneTimeLinkResponseSchema,
	usersList: UsersListResponseSchema,
	usersCreate: UserSchema,
	usersGet: UserSchema,
	usersUpdate: UserSchema,
	usersRemove: UsersRemoveResponseSchema,
	usersGetAvailability: ScheduleSchema,
	usersUpdateAvailability: ScheduleSchema,
	teamsList: TeamsListResponseSchema,
	teamsGet: TeamSchema,
	contactsList: ContactsListResponseSchema,
	contactsCreate: ContactSchema,
	contactsGet: ContactSchema,
	contactsUpdate: ContactSchema,
	contactsRemove: ContactsRemoveResponseSchema,
	webhooksCreate: WebhookCreatedSchema,
	webhooksList: WebhooksListResponseSchema,
	webhooksGet: WebhookSchema,
	webhooksRemove: WebhooksRemoveResponseSchema,
	smsNotificationsList: SmsNotificationsListResponseSchema,
} as const;

// Risk levels for the plugin's endpointMeta in ../index.ts. Anything that
// emails or texts a guest, host or new user (book, reschedule request,
// reassign, user invite, which also takes a paid seat), cancels or deletes,
// or cannot be undone (no-show) is `destructive`. `irreversible` marks actions
// OnceHub has no undo call for.
export const scheduleonceEndpointRiskLevels = {
	'test.validateKey': { riskLevel: 'read', irreversible: false },
	'bookings.list': { riskLevel: 'read', irreversible: false },
	'bookings.get': { riskLevel: 'read', irreversible: false },
	'bookings.cancel': { riskLevel: 'destructive', irreversible: true },
	'bookings.noShow': { riskLevel: 'destructive', irreversible: true },
	'bookings.requestReschedule': {
		riskLevel: 'destructive',
		irreversible: false,
	},
	'bookings.reassign': { riskLevel: 'destructive', irreversible: false },
	'bookingCalendars.list': { riskLevel: 'read', irreversible: false },
	'bookingCalendars.get': { riskLevel: 'read', irreversible: false },
	'bookingCalendars.timeSlots': { riskLevel: 'read', irreversible: false },
	'bookingCalendars.book': { riskLevel: 'destructive', irreversible: false },
	'bookingCalendars.oneTimeLink': { riskLevel: 'write', irreversible: false },
	'bookingPages.list': { riskLevel: 'read', irreversible: false },
	'bookingPages.get': { riskLevel: 'read', irreversible: false },
	'eventTypes.list': { riskLevel: 'read', irreversible: false },
	'eventTypes.get': { riskLevel: 'read', irreversible: false },
	'masterPages.list': { riskLevel: 'read', irreversible: false },
	'masterPages.get': { riskLevel: 'read', irreversible: false },
	'masterPages.oneTimeLink': { riskLevel: 'write', irreversible: false },
	'users.list': { riskLevel: 'read', irreversible: false },
	'users.create': { riskLevel: 'destructive', irreversible: false },
	'users.get': { riskLevel: 'read', irreversible: false },
	'users.update': { riskLevel: 'write', irreversible: false },
	'users.delete': { riskLevel: 'destructive', irreversible: true },
	'users.getAvailability': { riskLevel: 'read', irreversible: false },
	'users.updateAvailability': { riskLevel: 'write', irreversible: false },
	'teams.list': { riskLevel: 'read', irreversible: false },
	'teams.get': { riskLevel: 'read', irreversible: false },
	'contacts.list': { riskLevel: 'read', irreversible: false },
	'contacts.create': { riskLevel: 'write', irreversible: false },
	'contacts.get': { riskLevel: 'read', irreversible: false },
	'contacts.update': { riskLevel: 'write', irreversible: false },
	'contacts.delete': { riskLevel: 'destructive', irreversible: true },
	'webhooks.create': { riskLevel: 'write', irreversible: false },
	'webhooks.list': { riskLevel: 'read', irreversible: false },
	'webhooks.get': { riskLevel: 'read', irreversible: false },
	'webhooks.delete': { riskLevel: 'destructive', irreversible: true },
	'smsNotifications.list': { riskLevel: 'read', irreversible: false },
} as const;
