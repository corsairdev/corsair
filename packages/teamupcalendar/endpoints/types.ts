import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
// unknown: a value from the read, of any type, that is not sent.
const readOnly = z.unknown().optional();
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values Teamup leaves open: custom fields and settings that differ per calendar, and texts that come as html or as both formats.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** A real calendar date, such as 2027-02-28. */
const day = z.iso.date();
/** A real date and time, such as 2027-02-28T14:30:00, with or without an offset such as +01:00. */
const when = z.iso.datetime({ offset: true, local: true });
/** The id of an event. Teamup looks for something else when it is 0. */
const eventId = segment.refine(
	(value) => String(value) !== '0',
	'0 is not the id of an event',
);
const reminder = z.strictObject({
	// The read has these too. They are accepted and not sent.
	id: readOnly,
	event_id: readOnly,
	res_id: readOnly,
	all_day: readOnly,
	transport: z.string().min(1).describe('How to remind, such as email'),
	offset: z
		.string()
		.min(1)
		.describe(
			'How long before the event, as an ISO 8601 duration such as PT10M',
		),
	tz: z.string().min(1).describe('Time zone, such as America/Edmonton'),
	time_of_day: z
		.string()
		.nullable()
		.optional()
		.describe('Time of day such as 08:00:00, for all-day events'),
});
/** A file the event already has, as events.get gives it. It stays, and is not sent. */
const kept = z
	.looseObject({ id: z.string().min(1) })
	.refine((file) => !('deleted' in file), 'deleted goes with id alone');
const defaultReminder = reminder.extend({
	id: z
		.number()
		.int()
		.optional()
		.describe('Id of a reminder that is there. Left out, a new one is made'),
	all_day: z.boolean().describe('Whether it is for all-day events'),
});

const appAttributesCalendarViewsReply = z.looseObject({
	default_view: text.nullish(),
	show_scheduler_view: flag.nullish(),
	show_timeline_view: flag.nullish(),
	show_table_view: flag.nullish(),
	show_day_view: flag.nullish(),
	show_week_view: flag.nullish(),
	show_month_view: flag.nullish(),
	show_list_view: flag.nullish(),
	show_tiles_view: flag.nullish(),
	tiles_date_range: text.nullish(),
	tiles_group_by: text.nullish(),
	tiles_size: text.nullish(),
	tiles_source: text.nullish(),
	tiles_order: text.nullish(),
	table_cells: text.nullish(),
	show_agenda_view: flag.nullish(),
	scheduler_date_range: text.nullish(),
	scheduler_amount_of_unit: count.nullish(),
	scheduler_resolution: text.nullish(),
	scheduler_hide_empty: flag.nullish(),
	timeline_default_date_range: text.nullish(),
	timeline_default_number_of_days: count.nullish(),
	timeline_default_number_of_weeks: count.nullish(),
	timeline_default_zoom_level: count.nullish(),
	table_default_date_range: text.nullish(),
	table_default_number_of_days: count.nullish(),
	table_default_number_of_weeks: count.nullish(),
	table_default_wrap_content: flag.nullish(),
	table_default_show_sum: flag.nullish(),
	show_year_view: flag.nullish(),
	show_multiday_view: flag.nullish(),
	show_multiweek_view: flag.nullish(),
	multiday_number_of_days: count.nullish(),
	week_hide_weekend: flag.nullish(),
	multiweek_number_of_weeks: count.nullish(),
	list_date_range: text.nullish(),
	list_group_by: text.nullish(),
	list_show_details: flag.nullish(),
	agenda_date_range: text.nullish(),
	agenda_show_details: flag.nullish(),
	year_number_of_months: count.nullish(),
});
const appAttributesIdentityReply = z.looseObject({
	title: text.nullish(),
	header_show_logo: flag.nullish(),
	logo_uri: text.nullish(),
	header_background_color: text.nullish(),
	header_font_color: text.nullish(),
	customize: flag.nullish(),
	show_custom_logo: flag.nullish(),
});
const licenseFeaturesReply = z.looseObject({
	calendar_limit: count.nullish(),
	history: count.nullish(),
	daily_agenda: flag.nullish(),
	passwords: flag.nullish(),
	company_cam: flag.nullish(),
	file_storage: count.nullish(),
	max_file_size: count.nullish(),
	refresh_param: flag.nullish(),
	file_upload: flag.nullish(),
	import_feed_frequency: z.array(count).nullish(),
	show_footer_logo: flag.nullish(),
	custom_field_limit: count.nullish(),
	custom_field_option_limit: count.nullish(),
	max_users: z.union([count, flag]).nullish(),
	attachments: flag.nullish(),
	flags: z.record(z.string(), flag).nullish(),
});
const titleBuiltinFieldTypeDataReply = z.looseObject({
	min: count.nullish(),
	is_always_enabled_field: flag.nullish(),
	maximum_length: count.nullish(),
});
const calendarsBuiltinFieldTypeDataReply = z.looseObject({
	min: count.nullish(),
	shown_in_title: z.union([flag, text]).nullish(),
	is_always_enabled_field: flag.nullish(),
	hide_required: flag.nullish(),
});
const whoBuiltinFieldTypeDataReply = z.looseObject({
	min: count.nullish(),
	shown_in_title: z.union([flag, text]).nullish(),
	default_visibility: text.nullish(),
	maximum_length: count.nullish(),
});
const locationBuiltinFieldTypeDataReply = z.looseObject({
	min: count.nullish(),
	shown_in_title: z.union([flag, text]).nullish(),
	show_map_link: flag.nullish(),
	default_visibility: text.nullish(),
	maximum_length: count.nullish(),
});
const notesFieldTypeDataReply = z.looseObject({
	min: count.nullish(),
	default_visibility: text.nullish(),
	maximum_length: count.nullish(),
});
const signupBuiltinFieldTypeDataReply = z.looseObject({
	default_enabled: flag.nullish(),
	default_deadline_enabled: flag.nullish(),
	default_deadline_offset: text.nullish(),
	default_visibility: text.nullish(),
	default_limit: count.nullish(),
	confirmation_email_enabled: flag.nullish(),
});
const commentsBuiltinFieldTypeDataReply = z.looseObject({
	default_enabled: flag.nullish(),
	default_visibility: text.nullish(),
});
const optionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	active: z.union([flag, count]).nullish(),
	hidden: z.union([flag, text]).nullish(),
	color: z.union([count, text]).nullish(),
	emoji: text.nullish(),
});
const choicesFieldTypeDataReply = z.looseObject({
	options: z
		.union([z.array(optionReply), z.record(z.string(), optionReply)])
		.nullish(),
	max: count.nullish(),
	min: count.nullish(),
	shown_in_title: z.union([flag, text]).nullish(),
	default_visibility: text.nullish(),
});
const numberFieldTypeDataReply = z.looseObject({
	prefix: text.nullish(),
	postfix: text.nullish(),
	decimals: text.nullish(),
	min: count.nullish(),
	shown_in_title: z.union([flag, text]).nullish(),
	default_visibility: text.nullish(),
	maximum_length: count.nullish(),
});
const singleLineTextFieldTypeDataReply = z.looseObject({
	min: count.nullish(),
	shown_in_title: z.union([flag, text]).nullish(),
	show_map_link: flag.nullish(),
	default_visibility: text.nullish(),
	maximum_length: count.nullish(),
});
const formattedTextFieldTypeDataReply = z.looseObject({
	min: count.nullish(),
	show_map_link: flag.nullish(),
	default_visibility: text.nullish(),
	maximum_length: count.nullish(),
});
const fieldDefinitionReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	type_data: z
		.union([
			titleBuiltinFieldTypeDataReply,
			calendarsBuiltinFieldTypeDataReply,
			whoBuiltinFieldTypeDataReply,
			locationBuiltinFieldTypeDataReply,
			notesFieldTypeDataReply,
			signupBuiltinFieldTypeDataReply,
			commentsBuiltinFieldTypeDataReply,
			choicesFieldTypeDataReply,
			numberFieldTypeDataReply,
			singleLineTextFieldTypeDataReply,
			formattedTextFieldTypeDataReply,
			z.looseObject({ '': open.nullish() }),
		])
		.nullish(),
	active: z.union([flag, count]).nullish(),
	hidden: flag.nullish(),
	creation_dt: text.nullish(),
	update_dt: text.nullish(),
});
const appAttributesFieldsReply = z.looseObject({
	definitions: z.array(fieldDefinitionReply).nullish(),
});
const subCalendarReadReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	active: flag.nullish(),
	color: count.nullish(),
	overlap: flag.nullish(),
	type: count.nullish(),
	attributes: map.nullish(),
	remote_id: text.nullish(),
	creation_dt: text.nullish(),
	update_dt: text.nullish(),
	readonly: flag.nullish(),
	feed_active: flag.nullish(),
	link_permissions: z
		.record(
			z.string(),
			z.looseObject({
				share_type: text.nullish(),
				permission: text.nullish(),
				user_id: text.nullish(),
			}),
		)
		.nullish(),
});
const userReadSelfReply = z.looseObject({
	id: text.nullish(),
	email: text.nullish(),
	roles: z.array(text).nullish(),
	name: text.nullish(),
	avatar_type: text.nullish(),
	two_fa_active: flag.nullish(),
	avatar_url: text.nullish(),
	language: text.nullish(),
	is_sso: flag.nullish(),
});
const subscriptionInformationReply = z.looseObject({
	organization: text.nullish(),
	current_license: text.nullish(),
	plan: text.nullish(),
});
const eventCommentReply = z.looseObject({
	id: text.nullish(),
	event_id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	message: z
		.union([
			text,
			z.looseObject({ markdown: text.nullish(), html: text.nullish() }),
		])
		.nullish(),
	remote_id: text.nullish(),
	creation_dt: text.nullish(),
	update_dt: text.nullish(),
	updater: text.nullish(),
});
const attachmentReadReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	size: count.nullish(),
	mimetype: text.nullish(),
	upload_dt: text.nullish(),
	malware_detected: text.nullish(),
	thumbnail: text.nullish(),
	link: text.nullish(),
	preview: text.nullish(),
});
const eventSignupReply = z.looseObject({
	id: text.nullish(),
	event_id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	remote_id: text.nullish(),
	creation_dt: text.nullish(),
	update_dt: text.nullish(),
	email_hash: text.nullish(),
});
const eventReadReply = z.looseObject({
	id: text.nullish(),
	subcalendar_ids: z.array(text).nullish(),
	subcalendar_remote_ids: z.array(text).nullish(),
	start_dt: z.union([text, count]).nullish(),
	end_dt: z.union([text, count]).nullish(),
	all_day: flag.nullish(),
	rrule: text.nullish(),
	creation_dt: z.union([text, count]).nullish(),
	update_dt: z.union([text, count]).nullish(),
	delete_dt: text.nullish(),
	tz: text.nullish(),
	version: text.nullish(),
	remote_id: text.nullish(),
	series_id: text.nullish(),
	ristart_dt: z.union([text, count]).nullish(),
	rsstart_dt: z.union([text, count]).nullish(),
	attachments: z.array(attachmentReadReply).nullish(),
	title: text.nullish(),
	location: text.nullish(),
	who: text.nullish(),
	readonly: flag.nullish(),
	signup_enabled: flag.nullish(),
	signup_deadline: text.nullish(),
	signup_visibility: text.nullish(),
	signup_limit: count.nullish(),
	comments_enabled: flag.nullish(),
	comments_visibility: text.nullish(),
	custom: map.nullish(),
	comments: z.array(eventCommentReply).nullish(),
	signups: z.array(eventSignupReply).nullish(),
	notes: text.nullish(),
	subcalendar_id: text.nullish(),
	signup_count: count.nullish(),
	signup_deadline_enabled: flag.nullish(),
	duration: count.nullish(),
});
const eventWriteResponseReply = z.looseObject({
	id: text.nullish(),
	subcalendar_ids: z.array(text).nullish(),
	subcalendar_remote_ids: z.array(text).nullish(),
	start_dt: z.union([text, count]).nullish(),
	end_dt: z.union([text, count]).nullish(),
	all_day: flag.nullish(),
	rrule: text.nullish(),
	creation_dt: z.union([text, count]).nullish(),
	update_dt: z.union([text, count]).nullish(),
	delete_dt: text.nullish(),
	tz: text.nullish(),
	version: text.nullish(),
	remote_id: text.nullish(),
	series_id: text.nullish(),
	ristart_dt: z.union([text, count]).nullish(),
	rsstart_dt: z.union([text, count]).nullish(),
	attachments: z.array(attachmentReadReply).nullish(),
	title: text.nullish(),
	location: text.nullish(),
	who: text.nullish(),
	readonly: flag.nullish(),
	signup_enabled: flag.nullish(),
	signup_deadline: text.nullish(),
	signup_visibility: text.nullish(),
	signup_limit: count.nullish(),
	comments_enabled: flag.nullish(),
	comments_visibility: text.nullish(),
	custom: map.nullish(),
	comments: z.array(eventCommentReply).nullish(),
	signups: z.array(eventSignupReply).nullish(),
});
const eventHistoryReply = z.looseObject({
	created: z
		.looseObject({ by: text.nullish(), datetime: text.nullish() })
		.nullish(),
	updates: z
		.array(z.looseObject({ by: text.nullish(), datetime: text.nullish() }))
		.nullish(),
});
const eventReminderReply = z.looseObject({
	id: text.nullish(),
	transport: text.nullish(),
	offset: text.nullish(),
	all_day: flag.nullish(),
	time_of_day: text.nullish(),
	tz: text.nullish(),
});
const defaultReminderReply = z.looseObject({
	id: text.nullish(),
	res_id: text.nullish(),
	transport: text.nullish(),
	offset: text.nullish(),
	all_day: flag.nullish(),
	tz: text.nullish(),
	time_of_day: text.nullish(),
});
const defaultRemindersForSubcalendarReply = z.looseObject({
	resId: text.nullish(),
	res_id: text.nullish(),
	reminders: z.array(defaultReminderReply).nullish(),
});
const eventReminderReply2 = z.looseObject({
	id: text.nullish(),
	event_id: text.nullish(),
	transport: text.nullish(),
	offset: text.nullish(),
	all_day: flag.nullish(),
	tz: text.nullish(),
	time_of_day: text.nullish(),
});
const accessKeyReadReply = z.looseObject({
	id: text.nullish(),
	key: text.nullish(),
	name: text.nullish(),
	role: text.nullish(),
	active: flag.nullish(),
	admin: flag.nullish(),
	require_password: flag.nullish(),
	user_id: text.nullish(),
	user_email: text.nullish(),
	creation_dt: text.nullish(),
	update_dt: text.nullish(),
	last_dt: text.nullish(),
	has_password: flag.nullish(),
	share_type: text.nullish(),
	subcalendar_permissions: z.record(z.string(), text).nullish(),
	email: text.nullish(),
});

export const teamupcalendarEndpointInputSchemas = {
	'calendar.get': z.strictObject({}),
	'attachments.upload': z.strictObject({
		file: FileInputSchema.describe('The file, up to 25 MB'),
	}),
	'comments.create': z.strictObject({
		eventId: eventId.describe('Event id'),
		clientTimezone: z
			.string()
			.optional()
			.describe(
				'The timezone in which the creation or update time shall be returned in. Defaults to the calendars timezone',
			),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'Format of the notes and messages in the reply, html when left out',
			),
		inputFormat: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('Format of the text you send, html when left out'),
		email: z.string().optional(),
		message: z.string(),
		name: z.string().optional(),
	}),
	'comments.update': z.strictObject({
		eventId: eventId.describe('Event id'),
		commentId: segment.describe('Comment id, from comments of events.get'),
		clientTimezone: z
			.string()
			.optional()
			.describe(
				'The timezone in which the creation or update time shall be returned in. Defaults to the calendars timezone',
			),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'Format of the notes and messages in the reply, html when left out',
			),
		inputFormat: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('Format of the text you send, html when left out'),
		email: z.string().nullable().optional(),
		message: z.string(),
		name: z.string().nullable().optional(),
	}),
	'comments.delete': z.strictObject({
		eventId: eventId.describe('Event id'),
		commentId: segment.describe('Comment id, from comments of events.get'),
	}),
	'events.list': z.strictObject({
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'Format of the notes and messages in the reply, html when left out',
			),
		startDate: day
			.optional()
			.describe(
				'The start date of the date range for which events are returned. The format is YYYY-MM-DD. If not specified, this defaults to today',
			),
		endDate: day
			.optional()
			.describe(
				'The end date of the date range for which events are returned. The format is YYYY-MM-DD. If not specified, this defaults to the startDate',
			),
		subcalendarId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only events of these sub-calendars'),
		tz: z
			.string()
			.optional()
			.describe(
				'The timezone to be applied to the start date and end date of the returned events. If not specified, the default timezone of the calendar is used.',
			),
	}),
	'events.create': z.strictObject({
		inputFormat: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('Format of the text you send, html when left out'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'Format of the notes and messages in the reply, html when left out',
			),
		subcalendar_ids: z
			.array(id)
			.min(1)
			.describe(
				'Ids of the sub-calendars the event is in, from subcalendars.list',
			),
		start_dt: z
			.union([when, z.number().int()])
			.describe(
				'Start, such as 2027-01-15T10:00:00 in the time zone of the calendar, or a Unix time in seconds',
			),
		end_dt: z
			.union([when, z.number().int()])
			.describe('End, such as 2027-01-15T11:00:00, or a Unix time in seconds'),
		all_day: z.boolean().optional().describe('true for an all-day event'),
		rrule: z
			.string()
			.optional()
			.describe('Rule for a recurring event, in the iCal RRULE format'),
		notes: z.string().max(65535).optional().describe('Text of the event'),
		remote_id: id
			.nullable()
			.optional()
			.describe(
				'This can be used to link Teamup events to events in third-party applications.',
			),
		title: z.string().max(1024).nullable().optional().describe('Title'),
		location: z.string().max(255).nullable().optional().describe('Where'),
		who: z.string().max(255).nullable().optional().describe('Who'),
		signup_enabled: z
			.boolean()
			.optional()
			.describe('Whether people can sign up'),
		signup_deadline: when
			.nullable()
			.optional()
			.describe('Last moment to sign up. The start of the event when left out'),
		signup_visibility: z
			.enum(['all_users', 'users_with_modify_permission'])
			.nullable()
			.optional(),
		signup_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'How many people can sign up. Teamup wants it when signup_enabled is true',
			),
		comments_enabled: z
			.boolean()
			.optional()
			.describe('Whether people can comment'),
		comments_visibility: z
			.enum(['all_users', 'users_with_modify_permission'])
			.nullable()
			.optional(),
		custom: map
			.nullable()
			.optional()
			.describe(
				'Values of custom fields by their id. calendar.get lists the fields',
			),
		attachments: z
			.array(
				z.looseObject({
					name: z.string(),
					size: z.number(),
					mimetype: z.string(),
					path: z.string(),
				}),
			)
			.optional()
			.describe('Files to add, as attachments.upload returns them'),
	}),
	'events.get': z.strictObject({
		eventId: eventId.describe('Event id'),
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'Format of the notes and messages in the reply, html when left out',
			),
	}),
	'events.update': z.strictObject({
		eventId: eventId.describe('Event id'),
		inputFormat: z
			.enum(['html', 'markdown'])
			.optional()
			.describe('Format of the text you send, html when left out'),
		subcalendar_ids: z
			.array(id)
			.min(1)
			.describe(
				'Ids of the sub-calendars the event is in, from subcalendars.list',
			),
		start_dt: z
			.union([when, z.number().int()])
			.describe(
				'Start, such as 2027-01-15T10:00:00 in the time zone of the calendar, or a Unix time in seconds',
			),
		end_dt: z
			.union([when, z.number().int()])
			.describe('End, such as 2027-01-15T11:00:00, or a Unix time in seconds'),
		all_day: z
			.boolean()
			.describe('true for an all-day event, false for one with times'),
		rrule: z
			.string()
			.nullable()
			.describe(
				'Rule for a recurring event, in the iCal RRULE format, or an empty text for no rule',
			),
		notes: z
			.string()
			.max(65535)
			.nullable()
			.describe(
				'Text of the event. An empty text clears it. Read it in the format you send, which inputFormat names',
			),
		version: z
			.string()
			.max(12)
			.nullable()
			.optional()
			.describe(
				'Version you read. The change fails when the event has another one by now',
			),
		remote_id: id
			.nullable()
			.optional()
			.describe(
				'This can be used to link Teamup events to events in third-party applications.',
			),
		redit: z
			.enum(['single', 'future', 'all'])
			.optional()
			.describe(
				'For a recurring event: single is this occurrence, future is it and all later ones, all is the whole series',
			),
		title: z.string().max(1024).nullable().optional().describe('Title'),
		location: z.string().max(255).nullable().optional().describe('Where'),
		who: z.string().max(255).nullable().optional().describe('Who'),
		signup_enabled: z.boolean().describe('Whether people can sign up'),
		signup_deadline: when
			.nullable()
			.optional()
			.describe('Last moment to sign up. The start of the event when left out'),
		signup_visibility: z
			.enum(['all_users', 'users_with_modify_permission'])
			.nullable()
			.optional(),
		signup_limit: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe(
				'How many people can sign up. Teamup wants it when signup_enabled is true',
			),
		comments_enabled: z.boolean().describe('Whether people can comment'),
		comments_visibility: z
			.enum(['all_users', 'users_with_modify_permission'])
			.nullable()
			.optional(),
		custom: map
			.nullable()
			.optional()
			.describe(
				'Values of custom fields by their id. calendar.get lists the fields',
			),
		attachments: z
			.array(
				z.union([
					z.looseObject({
						name: z.string(),
						size: z.number(),
						mimetype: z.string(),
						path: z.string(),
					}),
					z.strictObject({ id: z.string().min(1), deleted: z.literal(true) }),
					kept,
				]),
			)
			.nullish()
			.describe(
				'Files to add, as attachments.upload returns them, and files to remove as id with deleted true. Files as events.get gives them stay',
			),
		id: readOnly.describe('Read only: it is not sent'),
		subcalendar_remote_ids: readOnly.describe('Read only: it is not sent'),
		creation_dt: readOnly.describe('Read only: it is not sent'),
		update_dt: readOnly.describe('Read only: it is not sent'),
		delete_dt: readOnly.describe('Read only: it is not sent'),
		tz: readOnly.describe('Read only: it is not sent'),
		series_id: readOnly.describe('Read only: it is not sent'),
		ristart_dt: readOnly.describe('Read only: it is not sent'),
		rsstart_dt: readOnly.describe('Read only: it is not sent'),
		readonly: readOnly.describe('Read only: it is not sent'),
		comments: readOnly.describe('Read only: it is not sent'),
		signups: readOnly.describe('Read only: it is not sent'),
		subcalendar_id: readOnly.describe('Read only: it is not sent'),
		signup_count: readOnly.describe('Read only: it is not sent'),
		signup_deadline_enabled: readOnly.describe('Read only: it is not sent'),
		duration: readOnly.describe('Read only: it is not sent'),
		history: readOnly.describe('Read only: it is not sent'),
		reminders: readOnly.describe('Read only: it is not sent'),
	}),
	'events.delete': z.strictObject({
		eventId: eventId.describe('Event id'),
		version: z
			.string()
			.optional()
			.describe(
				'Version you read. The change fails when the event has another one by now',
			),
		redit: z
			.enum(['single', 'future', 'all'])
			.optional()
			.describe(
				'For a recurring event: single is this occurrence, future is it and all later ones, all is the whole series. single when left out',
			),
	}),
	'events.getPageUrl': z.strictObject({
		eventId: eventId.describe('Event id'),
	}),
	'events.undo': z.strictObject({
		undoId: segment.describe('undo_id from the reply to a change'),
	}),
	'events.exportIcs': z.strictObject({ eventId: eventId.describe('Event id') }),
	'events.listChanged': z.strictObject({
		modifiedSince: z
			.number()
			.int()
			.describe(
				'A timestamp at most 30 days into the past. All events that were created, updated or deleted after this time will be returned.',
			),
		mode: z
			.enum(['synchronize', 'monitor'])
			.optional()
			.describe(
				'synchronize leaves out events that were created and deleted since then, monitor includes them. synchronize when left out',
			),
	}),
	'events.search': z.strictObject({
		format: z
			.enum(['html', 'markdown'])
			.optional()
			.describe(
				'Format of the notes and messages in the reply, html when left out',
			),
		startDate: day
			.optional()
			.describe(
				'The start of the date range to list events from, in YYYY-MM-DD format. If not specified this defaults to today',
			),
		endDate: day
			.optional()
			.describe(
				'The end of the date range to list events from (inclusive), in YYYY-MM-DD format. If not specified this defaults to the startDate',
			),
		subcalendarId: z
			.array(id)
			.min(1)
			.optional()
			.describe('Only events of these sub-calendars'),
		query: z
			.string()
			.min(2)
			.max(100)
			.describe(
				'Query string used to search for events. See the Search Guide for supported query syntax and features.',
			),
		tz: z
			.string()
			.optional()
			.describe(
				'The timezone to use for showing the returned events in. Defaults to the current calendars selected timezone',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe('The offset for paged results'),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'The number of events to be returned at maximum for paged results',
			),
	}),
	'reminders.listDefaults': z.strictObject({}),
	'reminders.getDefaults': z.strictObject({
		resId: segment.describe('Sub-calendar id'),
	}),
	'reminders.setDefaults': z.strictObject({
		resId: segment.describe('Sub-calendar id'),
		body: z
			.array(defaultReminder)
			.describe(
				'All default reminders of this sub-calendar. The ones you leave out are removed',
			),
	}),
	'reminders.setForEvent': z.strictObject({
		eventId: eventId.describe('Event id'),
		body: z
			.array(reminder)
			.describe(
				'All reminders of this event. They replace the ones that are there, and an empty list removes them',
			),
	}),
	'signups.list': z.strictObject({
		eventId: eventId.describe('Event id'),
		clientTimezone: z
			.string()
			.optional()
			.describe(
				'The timezone in which the creation or update time shall be returned in. Defaults to the calendars timezone',
			),
	}),
	'signups.create': z.strictObject({
		eventId: eventId.describe('Event id'),
		clientTimezone: z
			.string()
			.optional()
			.describe(
				'The timezone in which the creation or update time shall be returned in. Defaults to the calendars timezone',
			),
		email: z.string(),
		name: z.string(),
		remote_id: id.optional(),
	}),
	'signups.update': z.strictObject({
		eventId: eventId.describe('Event id'),
		signupId: segment.describe('Signup id, from signups.list'),
		clientTimezone: z
			.string()
			.optional()
			.describe(
				'The timezone in which the creation or update time shall be returned in. Defaults to the calendars timezone',
			),
		email: z.string(),
		name: z.string(),
		remote_id: id.optional(),
	}),
	'signups.delete': z.strictObject({
		eventId: eventId.describe('Event id'),
		signupId: segment.describe('Signup id, from signups.list'),
	}),
	'keys.list': z.strictObject({
		filterBy: z
			.string()
			.optional()
			.describe(
				'Filter records by the name of the link, user and/or group name',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Used for pagination: skip {offset} records before returning the results',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Used for pagination: specify the maximum number of records to be returned.',
			),
		type: z
			.string()
			.optional()
			.describe('Filter records by type: anonymous|user|group'),
	}),
	'keys.create': z.strictObject({
		name: z
			.string()
			.min(1)
			.max(100)
			.describe(
				'The name is between 1 and 100 characters long and must be unique.',
			),
		role: z
			.enum([
				'admin',
				'modify',
				'modify_from_same_link',
				'add_only',
				'read_only',
				'modify_from_same_link_without_details',
				'add_only_without_details',
				'read_only_without_details',
				'no_access',
				'mixed',
			])
			.describe(
				'If the attribute share_type is set to all_subcalendars, then this attribute defines the common permission the access key has for all sub-calendars.',
			),
		active: z.boolean().optional(),
		admin: z
			.boolean()
			.optional()
			.describe('true lets the key change settings and access'),
		share_type: z
			.enum(['all_subcalendars', 'selected_subcalendars'])
			.optional()
			.describe(
				'A value of selected_subcalendars requires the subcalendar_permissions to be available.',
			),
		subcalendar_permissions: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'Role for each sub-calendar id, for share_type selected_subcalendars, such as modify or read_only',
			),
	}),
	'keys.get': z.strictObject({
		keyId: segment.describe('Id of the access key, not the key itself'),
	}),
	'keys.update': z.strictObject({
		keyId: segment.describe('Id of the access key, not the key itself'),
		name: z
			.string()
			.max(100)
			.nullable()
			.optional()
			.describe(
				'The name is between 1 and 100 characters long and must be unique.',
			),
		role: z
			.enum([
				'admin',
				'modify',
				'modify_from_same_link',
				'add_only',
				'read_only',
				'modify_from_same_link_without_details',
				'add_only_without_details',
				'read_only_without_details',
				'no_access',
				'mixed',
			])
			.optional()
			.describe(
				'If the attribute share_type is set to all_subcalendars, then this attribute defines the common permission the access key has for all sub-calendars.',
			),
		active: z.boolean().optional(),
		admin: z
			.boolean()
			.optional()
			.describe('true lets the key change settings and access'),
		share_type: z
			.enum(['all_subcalendars', 'selected_subcalendars'])
			.optional()
			.describe(
				'A value of selected_subcalendars requires the subcalendar_permissions to be available.',
			),
		subcalendar_permissions: z
			.record(z.string(), z.string())
			.optional()
			.describe(
				'Role for each sub-calendar id, for share_type selected_subcalendars, such as modify or read_only',
			),
	}),
	'keys.delete': z.strictObject({
		keyId: segment.describe('Id of the access key, not the key itself'),
	}),
	'subcalendars.list': z.strictObject({
		includeInactive: z
			.boolean()
			.optional()
			.describe(
				'If true, inactive sub-calendars are included in the response.',
			),
		offset: z
			.number()
			.int()
			.optional()
			.describe(
				'Used for pagination: skip {offset} records before returning the results',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'Used for pagination: specify the maximum number of records to be returned.',
			),
		filterBy: z
			.string()
			.optional()
			.describe('Filter records by subcalendar name'),
		keyId: id.optional().describe('Filter subcalendars by calendar key.'),
	}),
	'subcalendars.create': z.strictObject({
		name: z.string().min(1).max(255),
		active: z.boolean().optional(),
		color: z.number().int().optional().describe('Color number from 1 to 48'),
		overlap: z
			.boolean()
			.optional()
			.describe(
				'Flag that indicates if overlapping events are allowed or not for this sub-calendar.',
			),
		type: z
			.number()
			.int()
			.optional()
			.describe(
				'0 is a normal sub-calendar. 1 is filled from an iCal feed and is read-only',
			),
		remote_id: id
			.nullable()
			.optional()
			.describe(
				'Id of the sub-calendar in another system, if you want to link the two',
			),
		feed_url: z
			.string()
			.nullable()
			.optional()
			.describe('Address of the iCal feed, for type 1'),
		polling_interval: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('This is required when the feed-status is set to 1'),
	}),
	'subcalendars.get': z.strictObject({
		resourceId: segment.describe('Sub-calendar id'),
	}),
	'subcalendars.update': z.strictObject({
		resourceId: segment.describe('Sub-calendar id'),
		name: z.string().nullable().optional(),
		active: z.boolean().optional(),
		color: z.number().int().optional().describe('Color number from 1 to 48'),
		overlap: z
			.boolean()
			.optional()
			.describe(
				'Flag that indicates if overlapping events are allowed or not for this sub-calendar.',
			),
		type: z
			.number()
			.int()
			.optional()
			.describe(
				'0 is a normal sub-calendar. 1 is filled from an iCal feed and is read-only',
			),
		remote_id: id
			.nullable()
			.optional()
			.describe(
				'Id of the sub-calendar in another system, if you want to link the two',
			),
		feed_url: z
			.string()
			.nullable()
			.optional()
			.describe('Address of the iCal feed, for type 1'),
		polling_interval: z
			.number()
			.int()
			.nullable()
			.optional()
			.describe('This is required when the feed-status is set to 1'),
	}),
	'subcalendars.delete': z.strictObject({
		resourceId: segment.describe('Sub-calendar id'),
	}),
};

export const teamupcalendarEndpointOutputSchemas = {
	'calendar.get': z.looseObject({
		configuration: z.looseObject({
			general_settings: z
				.looseObject({
					language: text.nullish(),
					control_panel_default_state: text.nullish(),
					about_enabled: flag.nullish(),
					about_title: text.nullish(),
					event_sharing_enabled: flag.nullish(),
					event_open_preference: text.nullish(),
					enabled_event_sharing_services: z
						.looseObject({
							page: flag.nullish(),
							'add-to-calendar': flag.nullish(),
							facebook: flag.nullish(),
							twitter: flag.nullish(),
							linkedin: flag.nullish(),
							whatsapp: flag.nullish(),
							xing: flag.nullish(),
							email: flag.nullish(),
							teamup: flag.nullish(),
							google: flag.nullish(),
							outlook: flag.nullish(),
							'outlook-web': flag.nullish(),
							'outlook-com': flag.nullish(),
							apple: flag.nullish(),
							yahoo: flag.nullish(),
							other: flag.nullish(),
						})
						.nullish(),
					notes: text.nullish(),
					about: text.nullish(),
					admin_email: text.nullish(),
					user_signup_enabled: flag.nullish(),
					icsfeeds_enabled: flag.nullish(),
					rssfeeds_enabled: flag.nullish(),
					onetomany_enabled: flag.nullish(),
					onetomany_layout: count.nullish(),
				})
				.nullish(),
			calendar_views: appAttributesCalendarViewsReply.nullish(),
			date_time: z
				.looseObject({
					date_locale: text.nullish(),
					week_start: count.nullish(),
					scroll_start_hour: count.nullish(),
					default_event_duration: z.union([count, text]).nullish(),
					start_date_type: text.nullish(),
					start_date: text.nullish(),
					start_date_days: count.nullish(),
					start_date_pattern: text.nullish(),
					use_24h_times: flag.nullish(),
					tz_show: flag.nullish(),
					time_range_start: count.nullish(),
					time_range_end: count.nullish(),
					tz_dynamic: flag.nullish(),
					tz: text.nullish(),
				})
				.nullish(),
			identity: appAttributesIdentityReply.nullish(),
			link: z
				.looseObject({
					name: text.nullish(),
					key: text.nullish(),
					id: text.nullish(),
					app_id: text.nullish(),
					type: text.nullish(),
				})
				.nullish(),
			features: licenseFeaturesReply.nullish(),
			fields: appAttributesFieldsReply.nullish(),
			subcalendars: z.array(subCalendarReadReply).nullish(),
			user: userReadSelfReply.nullish(),
			subscription: subscriptionInformationReply.nullish(),
		}),
	}),
	'attachments.upload': z
		.object({
			name: z.string(),
			size: z.number(),
			mimetype: z.string(),
			path: z.string(),
			url: z.string(),
		})
		.nullable(),
	'comments.create': z.looseObject({
		message: text.nullish(),
		data: eventCommentReply.nullish(),
		attachments: z.array(attachmentReadReply).nullish(),
	}),
	'comments.update': z.looseObject({
		message: text.nullish(),
		data: eventCommentReply.nullish(),
		attachments: z.array(attachmentReadReply).nullish(),
	}),
	'comments.delete': z.null(),
	'events.list': z.looseObject({
		events: z.array(eventReadReply),
		timestamp: count.nullish(),
	}),
	'events.create': z.looseObject({
		event: eventWriteResponseReply,
		undo_id: text.nullish(),
	}),
	'events.get': z.looseObject({
		event: z.looseObject({
			id: text.nullish(),
			subcalendar_ids: z.array(text).nullish(),
			subcalendar_remote_ids: z.array(text).nullish(),
			start_dt: z.union([text, count]).nullish(),
			end_dt: z.union([text, count]).nullish(),
			all_day: flag.nullish(),
			rrule: text.nullish(),
			creation_dt: z.union([text, count]).nullish(),
			update_dt: z.union([text, count]).nullish(),
			delete_dt: text.nullish(),
			tz: text.nullish(),
			version: text.nullish(),
			remote_id: text.nullish(),
			series_id: text.nullish(),
			ristart_dt: z.union([text, count]).nullish(),
			rsstart_dt: z.union([text, count]).nullish(),
			attachments: z.array(attachmentReadReply).nullish(),
			title: text.nullish(),
			location: text.nullish(),
			who: text.nullish(),
			readonly: flag.nullish(),
			signup_enabled: flag.nullish(),
			signup_deadline: text.nullish(),
			signup_visibility: text.nullish(),
			signup_limit: count.nullish(),
			comments_enabled: flag.nullish(),
			comments_visibility: text.nullish(),
			custom: map.nullish(),
			comments: z.array(eventCommentReply).nullish(),
			signups: z.array(eventSignupReply).nullish(),
			notes: text.nullish(),
			subcalendar_id: text.nullish(),
			signup_count: count.nullish(),
			signup_deadline_enabled: flag.nullish(),
			duration: count.nullish(),
			history: eventHistoryReply.nullish(),
			reminders: z.array(eventReminderReply).nullish(),
		}),
	}),
	'events.update': z.looseObject({
		event: eventWriteResponseReply,
		undo_id: text.nullish(),
	}),
	'events.delete': z.looseObject({ undo_id: text.nullish() }).nullable(),
	'events.getPageUrl': z.looseObject({ pointer: text.nullish(), url: text }),
	'events.undo': z.null(),
	'events.exportIcs': z.string(),
	'events.listChanged': z.looseObject({
		events: z.array(eventReadReply),
		timestamp: count.nullish(),
	}),
	'events.search': z.looseObject({
		events: z.array(eventReadReply),
		timestamp: count.nullish(),
	}),
	'reminders.listDefaults': z.array(defaultReminderReply),
	'reminders.getDefaults': z.looseObject({
		resId: text.nullish(),
		res_id: text.nullish(),
		reminders: z.array(defaultReminderReply),
	}),
	'reminders.setDefaults': defaultRemindersForSubcalendarReply,
	'reminders.setForEvent': z.looseObject({
		message: text.nullish(),
		data: z.array(eventReminderReply2).nullish(),
	}),
	'signups.list': z.array(eventSignupReply),
	'signups.create': z.looseObject({
		message: text.nullish(),
		data: eventSignupReply.nullish(),
	}),
	'signups.update': z.looseObject({
		message: text.nullish(),
		data: eventSignupReply.nullish(),
	}),
	'signups.delete': z.null(),
	'keys.list': z.looseObject({ keys: z.array(accessKeyReadReply) }),
	'keys.create': z.looseObject({ key: accessKeyReadReply }),
	'keys.get': z.looseObject({ key: accessKeyReadReply }),
	'keys.update': z.looseObject({ key: accessKeyReadReply.nullish() }),
	'keys.delete': z.null(),
	'subcalendars.list': z.looseObject({
		subcalendars: z.array(subCalendarReadReply),
	}),
	'subcalendars.create': z.looseObject({ subcalendar: subCalendarReadReply }),
	'subcalendars.get': z.looseObject({ subcalendar: subCalendarReadReply }),
	'subcalendars.update': z.looseObject({
		subcalendar: subCalendarReadReply.nullish(),
	}),
	'subcalendars.delete': z.null(),
};
