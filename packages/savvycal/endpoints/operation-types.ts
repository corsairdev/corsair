// Generated from Savvycal's OpenAPI spec (https://api.savvycal.com/v1/spec,
// fetched 2026-12-11); savvycal-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SavvycalJsonValue =
	| null
	| boolean
	| number
	| string
	| SavvycalJsonValue[]
	| { [key: string]: SavvycalJsonValue | undefined };

export const SAVVYCAL_OPERATION_IDS = [
	'events.cancel',
	'events.create',
	'events.get',
	'events.list',
	'links.create',
	'links.createInScope',
	'links.delete',
	'links.duplicate',
	'links.get',
	'links.list',
	'links.toggle',
	'links.update',
	'slots.list',
	'timeZones.get',
	'timeZones.list',
	'users.me',
	'webhookSubscriptions.create',
	'webhookSubscriptions.delete',
	'webhookSubscriptions.get',
	'webhookSubscriptions.list',
	'workflowRules.list',
	'workflows.list',
] as const;

export type SavvycalOperationId = (typeof SAVVYCAL_OPERATION_IDS)[number];

/** A choice for a `checkboxes`, `radios`, or `select` field */
export type SavvycalFieldOptionInput = {
	id: string;
	value: string;
};

export type SavvycalEvent = {
	canceled_at?: string | null;
	rescheduled_at?: string | null;
	/** Each entry has a `type` and that type's settings. */
	location_settings?: Array<{
		type?: string | null;
	}> | null;
	/** Which details the calendar event description includes */
	description_settings?: {
		include_attendees?: boolean | null;
		include_fields?: boolean | null;
		include_link_name?: boolean | null;
	} | null;
	/** The location on the calendar event: the event's location, or else the conferencing join URL or instructions. */
	location?: string | null;
	/** Buffer before the event, in minutes */
	buffer_before?: number | null;
	additional_info?: string | null;
	/** Duration in minutes */
	duration?: number | null;
	uuid?: string | null;
	reschedule_reason?: string | null;
	conferencing?: {
		instructions?: string | null;
		join_url?: string | null;
		meeting_id?: string | null;
		type?: string | null;
	} | null;
	link?: SavvycalLinkPreview | null;
	poll?: SavvycalPollPreview | null;
	/** Event title */
	summary?: string | null;
	/** Original end time (if rescheduled) */
	original_end_at?: string | null;
	/** The scheduling link's description at the time of booking, as HTML. Empty when there is no description. */
	description?: string | null;
	id?: string | null;
	cancel_reason?: string | null;
	organizer?: SavvycalEventAttendee | null;
	/** Whether this is a group session. `null` on some older events. */
	is_group_session?: boolean | null;
	/** Original start time (if rescheduled) */
	original_start_at?: string | null;
	start_at?: string | null;
	/** Public URL for the event */
	url?: string | null;
	payment?: SavvycalPayment | null;
	/** Maximum number of attendees for group session. `null` for events booked from a poll. */
	maximum_group_size?: number | null;
	end_at?: string | null;
	state?: string | null;
	attendees?: Array<SavvycalEventAttendee> | null;
	/** The person who booked the event. `null` for group sessions and events booked from a poll. */
	scheduler?: SavvycalEventAttendee | null;
	scope?: SavvycalScopePreview | null;
	/** Buffer after the event, in minutes */
	buffer_after?: number | null;
	/** The custom `metadata` sent when the event was created. */
	metadata?: Record<string, SavvycalJsonValue> | null;
	created_at?: string | null;
};

export type SavvycalEventAttendee = {
	display_name?: string | null;
	email?: string | null;
	/** The attendee's answers to the scheduling link's custom fields */
	fields?: Array<SavvycalEventField> | null;
	/** The first name entered on a scheduling link that asks for first and last name separately. Otherwise, the first word of `display_name`. */
	first_name?: string | null;
	id?: string | null;
	is_organizer?: boolean | null;
	/** The last name entered on a scheduling link that asks for first and last name separately. Otherwise, the rest of `display_name`, which is empty when `display_name` is one word. */
	last_name?: string | null;
	marketing_opt_in?: boolean | null;
	phone_number?: string | null;
	response_status?: string | null;
	time_zone?: string | null;
};

/** An attendee's answer to a scheduling link's custom field */
export type SavvycalEventField = {
	id?: string | null;
	label?: string | null;
	/** The selected options for a `checkboxes`, `radios`, or `select` field. Empty for other field types. */
	options?: Array<SavvycalFieldOption> | null;
	type?: string | null;
	/** The answer as text. For a `checkboxes` field, the selected option values joined by newlines. `null` when the field has no answer. */
	value?: string | null;
};

export type SavvycalEventListResponse = {
	entries?: Array<SavvycalEvent> | null;
	metadata?: SavvycalPaginationMeta | null;
};

/** A choice for a `checkboxes`, `radios`, or `select` field */
export type SavvycalFieldOption = {
	id?: string | null;
	value?: string | null;
};

export type SavvycalLink = {
	/** Default duration in minutes */
	default_duration?: number | null;
	/** Link description, as HTML. Empty when the link has no description. */
	description?: string | null;
	/** Durations in minutes */
	durations?: Array<number> | null;
	fields?: Array<SavvycalLinkField> | null;
	id?: string | null;
	/** Minutes between slot start times */
	increment?: number | null;
	/** Public link name */
	name?: string | null;
	/** Private link name. `null` when the current user can't edit the link or the link has no private name. */
	private_name?: string | null;
	scope?: SavvycalScopePreview | null;
	slug?: string | null;
	state?: string | null;
};

/** A custom field for a scheduling link */
export type SavvycalLinkField = {
	id?: string | null;
	is_required?: boolean | null;
	label?: string | null;
	/** The choices for a `checkboxes`, `radios`, or `select` field. Empty for other field types. */
	options?: Array<SavvycalFieldOption> | null;
	type?: string | null;
};

export type SavvycalLinkListResponse = {
	entries?: Array<SavvycalLink> | null;
	metadata?: SavvycalPaginationMeta | null;
};

export type SavvycalLinkPreview = {
	/** Link description, as HTML. Empty when the link has no description. */
	description?: string | null;
	id?: string | null;
	name?: string | null;
	/** Private link name. `null` when the current user can't edit the link or the link has no private name. */
	private_name?: string | null;
	slug?: string | null;
};

export type SavvycalLinkSlot = {
	/** Duration in minutes */
	duration?: number | null;
	end_at?: string | null;
	/** Availability rank. `1` is the organizer's most preferred. */
	rank?: number | null;
	start_at?: string | null;
};

export type SavvycalLinkSlotListResponse = Array<SavvycalLinkSlot>;

export type SavvycalPaginationMeta = {
	/** Pass as `after` to get the next page. `null` on the last page. */
	after?: string | null;
	/** Pass as `before` to get the previous page. `null` on the first page. */
	before?: string | null;
	limit?: number | null;
};

export type SavvycalPayment = {
	/** Total amount charged (in cents) */
	amount_total?: number | null;
	state?: string | null;
	/** A link to the Stripe dashboard page for the payment (only available after checkout is completed) */
	url?: string | null;
};

export type SavvycalPollPreview = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
};

/** Preview of a scope/team */
export type SavvycalScopePreview = {
	id?: string | null;
	name?: string | null;
	slug?: string | null;
};

export type SavvycalSingleEventResponse = SavvycalEvent;

export type SavvycalSingleLinkResponse = SavvycalLink;

export type SavvycalSingleTimeZoneResponse = SavvycalTimeZone;

export type SavvycalSingleWebhookResponse = SavvycalWebhook;

/** Time zone information with localized names and DST details. */
export type SavvycalTimeZone = {
	/** Time zone abbreviation (e.g., 'CST', 'CDT'). */
	abbreviation?: string | null;
	/** Other IDs for the zone, such as `US/Central`. */
	aliases?: Array<string> | null;
	/** Whether this is the canonical time zone identifier in the IANA database. */
	canonical?: boolean | null;
	/** Whether daylight saving time is in effect at `instant`. */
	dst?: boolean | null;
	/** Human-readable offset (e.g., '-06:00'). */
	formatted_offset?: string | null;
	/** The generic name of the time zone's metazone (absent of any daylight saving time modifiers). For example, the generic name for US Central Time is Central Time, whereas the non-generic is either Central Daylight Time or Central Standard Time, depending on the time of year. */
	generic_long_name?: string | null;
	/** Whether the time zone is considered a [golden zone](https://unicode.org/reports/tr35/tr35-dates.html#Using_Time_Zone_Names) in the CLDR database. */
	golden?: boolean | null;
	/** The IANA (Olson) time zone ID, such as `America/Chicago`. */
	id?: string | null;
	/** Whether the time zone is a "legacy" zone that does not conform to the standard Olson identifier format. */
	legacy?: boolean | null;
	/** The most specific name for the time zone's metazone, which may include daylight saving time modifiers at the specified instant. For example, the long name for US Central Time is either "Central Daylight Time" or "Central Standard Time", depending on the time of year. */
	long_name?: string | null;
	/** A metazone is a collection of time zones that share the same behavior and same name during some period. Each metazone represents a geographic region and is useful for determining commonly-used names for time zones. For example, the metazone for U.S. Central Time is `America_Central` and has the… */
	metazone?: {
		/** The exemplar city designated for the metazone, if applicable (e.g. Chicago). */
		exemplar_city?: string | null;
		/** A collection of generic and DST-specific "long" names (some or all might be `null`). */
		long?: {
			current?: string | null;
			daylight?: string | null;
			generic?: string | null;
			standard?: string | null;
		} | null;
		/** The identifier for the metazone (e.g. America_Central). */
		name?: string | null;
		/** A collection of generic and DST-specific "short" names (some or all might be `null`). */
		short?: {
			current?: string | null;
			daylight?: string | null;
			generic?: string | null;
			standard?: string | null;
		} | null;
		/** Territory codes that use this metazone. */
		territories?: Array<string> | null;
	} | null;
	/** Seconds offset from UTC at `instant`, including any daylight saving time shift. */
	offset?: number | null;
	/** Seconds of daylight saving time shift at `instant`. Zero in standard time. */
	offset_std?: number | null;
	/** Seconds offset from UTC in standard time. */
	offset_utc?: number | null;
	/** The boundaries of the current zone period (e.g. either standard time or daylight saving time). */
	period?: {
		from?: string | null;
		until?: string | null;
	} | null;
	/** Windows zones are names derived from the Microsoft Windows time zone mapping file (see [windowsZones.xml](https://github.com/unicode-org/cldr/blob/4667907abd60081c29f0b110623efc4ec545d844/common/supplemental/windowsZones.xml) in the CLDR repository). We use the zone names from this file as a… */
	windows_zone?: {
		name?: string | null;
	} | null;
};

export type SavvycalTimeZoneListResponse = Array<SavvycalTimeZone>;

export type SavvycalUser = {
	avatar_url?: string | null;
	display_name?: string | null;
	email?: string | null;
	/** `0` is Sunday and `1` is Monday. */
	first_day_of_week?: number | null;
	first_name?: string | null;
	id?: string | null;
	last_name?: string | null;
	plan?: string | null;
	time_format?: string | null;
	time_zone?: string | null;
};

export type SavvycalWebhook = {
	created_at?: string | null;
	id?: string | null;
	state?: string | null;
	url?: string | null;
	version?: string | null;
};

export type SavvycalWebhookListResponse = {
	entries?: Array<SavvycalWebhook> | null;
	metadata?: SavvycalPaginationMeta | null;
};

export type SavvycalWorkflow = {
	created_at?: string | null;
	id?: string | null;
	name?: string | null;
	state?: string | null;
};

export type SavvycalWorkflowAction = {
	created_at?: string | null;
	id?: string | null;
	/** Settings for the action's `type` */
	properties?: Record<string, SavvycalJsonValue> | null;
	type?: string | null;
};

export type SavvycalWorkflowListResponse = {
	entries?: Array<SavvycalWorkflow> | null;
	metadata?: SavvycalPaginationMeta | null;
};

/** A rule that triggers workflow actions based on events */
export type SavvycalWorkflowRule = {
	actions?: Array<SavvycalWorkflowAction> | null;
	created_at?: string | null;
	id?: string | null;
	/** How long before or after the trigger the actions run, in `trigger_offset_unit` */
	trigger_offset_amount?: number | null;
	trigger_offset_direction?: string | null;
	trigger_offset_unit?: string | null;
	trigger_type?: string | null;
};

export type SavvycalWorkflowRuleListResponse = Array<SavvycalWorkflowRule>;

export type SavvycalOperationInputs = {
	'events.cancel': {
		/** Event ID or UUID */
		event_id: string;
		cancel_reason?: string | null;
	};
	'events.create': {
		link_id: string;
		/** The scheduler's full name. Required unless the scheduling link asks for first and last name separately. */
		display_name?: string;
		/** The scheduler's email address. */
		email: string;
		end_at: string;
		/** The scheduler's answers to the scheduling link's custom fields. Get the fields from the [Get a scheduling link](/developers/v1/api/get-scheduling-link) endpoint. Answer `short_text`, `long_text`, `url`, and `hidden` fields with `value`. Answer `checkboxes`, `radios`, and `select` fields with… */
		fields?: Array<{
			/** The field ID, as returned by the scheduling link. */
			id: string;
			label: string;
			/** The selected options for a `checkboxes`, `radios`, or `select` field. Pass one option for `radios` and `select`. */
			options?: Array<SavvycalFieldOptionInput>;
			type:
				| 'short_text'
				| 'long_text'
				| 'checkboxes'
				| 'radios'
				| 'select'
				| 'url'
				| 'hidden';
			/** The answer for a `short_text`, `long_text`, `url`, or `hidden` field. For a `checkboxes`, `radios`, or `select` field sent without `options`, the exact text of the one option to select. */
			value?: string | null;
		}>;
		/** The scheduler's first name. Required when the scheduling link asks for first and last name separately. Ignored on other links. */
		first_name?: string;
		/** The scheduler's last name. Required when the scheduling link asks for first and last name separately. Ignored on other links. */
		last_name?: string;
		metadata?: Record<string, SavvycalJsonValue>;
		/** The scheduler's phone number, formatted like `+15555555555` (optional unless "Always gather phone number" is enabled in the scheduling link settings). */
		phone_number?: string | null;
		start_at: string;
		/** The scheduler's local Olson time zone. */
		time_zone: string;
	};
	'events.get': {
		/** Event ID or UUID */
		event_id: string;
	};
	'events.list': {
		limit?: number;
		/** Returns the entries after this cursor, from `metadata.after` in a previous response. */
		after?: string;
		/** Returns the entries before this cursor, from `metadata.before` in a previous response. */
		before?: string;
		/** `tentative` matches `awaiting_checkout`, `awaiting_approval`, and `awaiting_reschedule` events. `canceled` matches `canceled` and `declined` events. `all` and `any` match every state. Defaults to `awaiting_approval` when the current user has events awaiting their approval, and `confirmed` otherwise. */
		state?:
			| 'all'
			| 'any'
			| 'confirmed'
			| 'canceled'
			| 'awaiting_reschedule'
			| 'awaiting_checkout'
			| 'checkout_expired'
			| 'awaiting_approval'
			| 'declined'
			| 'tentative';
		/** `fixed` matches events that overlap the dates from `from` through `until`, and applies no time filter unless both are given. */
		period?: 'past' | 'upcoming' | 'fixed' | 'all';
		/** The first date of the range, from the start of the day in `time_zone` (when `period` is `fixed`). */
		from?: string;
		/** The last date of the range, through the end of the day in `time_zone` (when `period` is `fixed`). */
		until?: string;
		/** The IANA time zone ID for the `from` and `until` dates. Defaults to the current user's time zone, which also applies when the ID is unknown. */
		time_zone?: string;
		/** Search text. Matches the event summary, description, link name and description, and attendee names and emails. */
		q?: string;
		/** Sort direction by start time. */
		direction?: 'asc' | 'desc';
		/** `attending` matches events the current user attends. `any` matches every event the user can access. */
		attendance?: 'attending' | 'any';
		/** A link ID, or `any` for every link. */
		link?: string;
	};
	'links.create': {
		/** The short description visible on the scheduling link. */
		description?: string | null;
		name: string;
		/** The private name of the link (not visible to schedulers). */
		private_name?: string | null;
		/** The URL slug for the link. Letters, numbers, and dashes only, and unique within the scope. A random slug is generated when omitted. */
		slug?: string;
		/** Either `recurring` for Multi-Use links, or `single` for Single-Use links. */
		type?: 'recurring' | 'single';
	};
	'links.createInScope': {
		/** A scope slug, such as `acme-inc`, or `personal` for the current user's personal scope */
		scope_slug: string;
		/** The short description visible on the scheduling link. */
		description?: string | null;
		name: string;
		/** The private name of the link (not visible to schedulers). */
		private_name?: string | null;
		/** The URL slug for the link. Letters, numbers, and dashes only, and unique within the scope. A random slug is generated when omitted. */
		slug?: string;
		/** Either `recurring` for Multi-Use links, or `single` for Single-Use links. */
		type?: 'recurring' | 'single';
	};
	'links.delete': {
		link_id: string;
	};
	'links.duplicate': {
		link_id: string;
	};
	'links.get': {
		link_id: string;
	};
	'links.list': {
		limit?: number;
		/** Returns the entries after this cursor, from `metadata.after` in a previous response. */
		after?: string;
		/** Returns the entries before this cursor, from `metadata.before` in a previous response. */
		before?: string;
		/** Without a state, returns `active`, `pending`, and `disabled` links. */
		state?: 'active' | 'pending' | 'disabled' | 'archived';
		/** A scope ID, or `any` for every scope. A value that isn't the ID of an active scope returns a `400`. */
		scope?: string;
		/** Search text. Each word must match the link's name, private name, description, slug, or scope slug. */
		q?: string;
	};
	'links.toggle': {
		link_id: string;
	};
	'links.update': {
		link_id: string;
		/** The short description visible on the scheduling link. */
		description?: string | null;
		name?: string;
		/** The private name of the link (not visible to schedulers). */
		private_name?: string | null;
		/** The URL slug for the link. Letters, numbers, and dashes only, and unique within the scope. */
		slug?: string;
		/** Either `recurring` for Multi-Use links, or `single` for Single-Use links. Group links can't be `single`. */
		type?: 'recurring' | 'single';
	};
	'slots.list': {
		link_id: string;
		/** Defaults to the current time. */
		from?: string;
		/** At most 31 days after `from`. Defaults to 7 days after `from`. */
		until?: string;
	};
	'timeZones.get': {
		/** The IANA time zone ID, such as `America/Chicago`. Send the slashes as-is, not URL-encoded as `%2F`. */
		time_zone: string;
		/** The moment to describe the time zone at. Defaults to the current time. */
		instant?: string;
	};
	'timeZones.list': {
		/** The moment to describe the time zones at. Defaults to the current time. */
		instant?: string;
		/** Include legacy time zones, such as `EST`. Only `true` includes them. */
		include_legacy?: boolean;
	};
	'users.me': Record<string, never>;
	'webhookSubscriptions.create': {
		url: string;
	};
	'webhookSubscriptions.delete': {
		webhook_id: string;
	};
	'webhookSubscriptions.get': {
		webhook_id: string;
	};
	'webhookSubscriptions.list': {
		limit?: number;
		/** Returns the entries after this cursor, from `metadata.after` in a previous response. */
		after?: string;
		/** Returns the entries before this cursor, from `metadata.before` in a previous response. */
		before?: string;
	};
	'workflowRules.list': {
		workflow_id: string;
	};
	'workflows.list': {
		limit?: number;
		/** Returns the entries after this cursor, from `metadata.after` in a previous response. */
		after?: string;
		/** Returns the entries before this cursor, from `metadata.before` in a previous response. */
		before?: string;
	};
};

type SavvycalDocumentedOutputs = {
	'events.cancel': SavvycalSingleEventResponse;
	'events.create': SavvycalSingleEventResponse;
	'events.get': SavvycalSingleEventResponse;
	'events.list': SavvycalEventListResponse;
	'links.create': SavvycalSingleLinkResponse;
	'links.createInScope': SavvycalSingleLinkResponse;
	'links.delete': SavvycalSingleLinkResponse;
	'links.duplicate': SavvycalSingleLinkResponse;
	'links.get': SavvycalSingleLinkResponse;
	'links.list': SavvycalLinkListResponse;
	'links.toggle': SavvycalSingleLinkResponse;
	'links.update': SavvycalSingleLinkResponse;
	'slots.list': SavvycalLinkSlotListResponse;
	'timeZones.get': SavvycalSingleTimeZoneResponse;
	'timeZones.list': SavvycalTimeZoneListResponse;
	'users.me': SavvycalUser;
	'webhookSubscriptions.create': SavvycalSingleWebhookResponse;
	'webhookSubscriptions.delete': SavvycalSingleWebhookResponse;
	'webhookSubscriptions.get': SavvycalSingleWebhookResponse;
	'webhookSubscriptions.list': SavvycalWebhookListResponse;
	'workflowRules.list': SavvycalWorkflowRuleListResponse;
	'workflows.list': SavvycalWorkflowListResponse;
};

type SavvycalMutation =
	| 'events.cancel'
	| 'events.create'
	| 'links.create'
	| 'links.createInScope'
	| 'links.delete'
	| 'links.duplicate'
	| 'links.toggle'
	| 'links.update'
	| 'webhookSubscriptions.create'
	| 'webhookSubscriptions.delete';

export type SavvycalOperationOutputs = {
	[Id in keyof SavvycalDocumentedOutputs]: Id extends SavvycalMutation
		?
				| SavvycalDocumentedOutputs[Id]
				| { success: true; status: number; body?: unknown }
		: SavvycalDocumentedOutputs[Id];
};
