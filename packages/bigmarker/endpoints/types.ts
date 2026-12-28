import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
const moment = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d+)?)?(Z|[+-]([01]\d|2[0-3]):?[0-5]\d)?$/,
	)
	.refine(
		(v) => exists(v) && !Number.isNaN(Date.parse(v)),
		'Use a date that exists',
	);
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// The reference calls most values text and its examples show numbers for some of them.
const textual = z.union([z.string(), z.number()]);
const flag = z.union([z.boolean(), z.string(), z.number()]);
// An ID of BigMarker has digits in it. A word in its place can be the address of another
// call, such as DELETE /conferences/register.
const code = segment.refine(
	(v) => /\d/.test(String(v)),
	'This is a word and no ID',
);
const conferenceId = code.describe(
	'The ID of the webinar, from conferences.list.',
);
// Words that stand in the same place in the address of another call.
const RESERVED = [
	'block_list',
	'sub_channels',
	'conferences',
	'subscribers',
	'list_registered_conferences',
	'add_subscriber',
	'remove_subscriber',
	'delete_member',
];
const channelPart = segment.refine(
	(v) => !RESERVED.includes(String(v).toLowerCase()),
	'This is no channel',
);
const channelId = channelPart.describe('The channel_id, from channels.list.');
const channelSlug = channelPart.describe(
	'The last part of the address of the channel, such as my-channel. channels.list shows the address as channel_url.',
);
const bmid = segment.describe(
	'The BMID of the person. It opens their personal link, so no read here shows it: use email where you can.',
);
const page = z.number().int().min(1).optional();
const unixTime = z
	.union([z.number().int(), z.string().regex(/^\d+$/)])
	.refine(
		(v) => Number(v) >= 1e9 && Number(v) < 1e10,
		'Give the time in seconds, with 10 digits',
	)
	.describe('A Unix time in seconds, such as 1798761600.');
const unixMillis = z
	.number()
	.int()
	.min(1e12)
	.max(1e13)
	.describe('A Unix time in milliseconds, such as 1798761600000.');
// The time of a webinar has no zone of its own: BigMarker reads it in time_zone.
const localTime = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d$/)
	.refine(exists, 'Use a date that exists')
	.describe('Such as 2027-01-20 15:00, in the time_zone beside it.');
const timeZone = z
	.enum([
		'International Date Line West',
		'Midway Island',
		'American Samoa',
		'Hawaii',
		'Alaska',
		'Pacific Time (US & Canada)',
		'Tijuana',
		'Mountain Time (US & Canada)',
		'Arizona',
		'Chihuahua',
		'Mazatlan',
		'Central Time (US & Canada)',
		'Saskatchewan',
		'Guadalajara',
		'Mexico City',
		'Monterrey',
		'Central America',
		'Eastern Time (US & Canada)',
		'Indiana (East)',
		'Bogota',
		'Lima',
		'Quito',
		'Atlantic Time (Canada)',
		'Caracas',
		'La Paz',
		'Santiago',
		'Newfoundland',
		'Brasilia',
		'Buenos Aires',
		'Georgetown',
		'Greenland',
		'Mid-Atlantic',
		'Azores',
		'Cape Verde Is.',
		'Dublin',
		'Edinburgh',
		'Lisbon',
		'London',
		'Casablanca',
		'Monrovia',
		'UTC',
		'Belgrade',
		'Bratislava',
		'Budapest',
		'Ljubljana',
		'Prague',
		'Sarajevo',
		'Skopje',
		'Warsaw',
		'Zagreb',
		'Brussels',
		'Copenhagen',
		'Madrid',
		'Paris',
		'Amsterdam',
		'Berlin',
		'Bern',
		'Rome',
		'Stockholm',
		'Vienna',
		'West Central Africa',
		'Bucharest',
		'Cairo',
		'Helsinki',
		'Kyiv',
		'Riga',
		'Sofia',
		'Tallinn',
		'Vilnius',
		'Athens',
		'Istanbul',
		'Minsk',
		'Jerusalem',
		'Harare',
		'Pretoria',
		'Moscow',
		'St. Petersburg',
		'Volgograd',
		'Kuwait',
		'Riyadh',
		'Nairobi',
		'Baghdad',
		'Tehran',
		'Abu Dhabi',
		'Muscat',
		'Baku',
		'Tbilisi',
		'Yerevan',
		'Kabul',
		'Ekaterinburg',
		'Islamabad',
		'Karachi',
		'Tashkent',
		'Chennai',
		'Kolkata',
		'Mumbai',
		'New Delhi',
		'Kathmandu',
		'Astana',
		'Dhaka',
		'Sri Jayawardenepura',
		'Almaty',
		'Novosibirsk',
		'Rangoon',
		'Bangkok',
		'Hanoi',
		'Jakarta',
		'Krasnoyarsk',
		'Beijing',
		'Chongqing',
		'Hong Kong',
		'Urumqi',
		'Kuala Lumpur',
		'Singapore',
		'Taipei',
		'Perth',
		'Irkutsk',
		'Ulaan Bataar',
		'Seoul',
		'Osaka',
		'Sapporo',
		'Tokyo',
		'Yakutsk',
		'Darwin',
		'Adelaide',
		'Canberra',
		'Melbourne',
		'Sydney',
		'Brisbane',
		'Hobart',
		'Vladivostok',
		'Guam',
		'Port Moresby',
		'Magadan',
		'Solomon Is.',
		'New Caledonia',
		'Fiji',
		'Kamchatka',
		'Marshall Is.',
		'Auckland',
		'Wellington',
		"Nuku'alofa",
		'Tokelau Is.',
		'Samoa',
	])
	.describe('The name BigMarker uses for the time zone.');
// Which of these times a call has differs, and only their presence counts here.
const zoned = (v: { time_zone?: string } & Record<string, unknown>) =>
	v.time_zone !== undefined || TIMED.every((name) => v[name] === undefined);
const TIMED = [
	'start_time',
	'unpublish_at',
	'event_start_time',
	'event_end_time',
];
const ZONE_NEEDED = {
	path: ['time_zone'],
	message: 'Give the time_zone with a time, or BigMarker takes its own default',
};
const recurringTime = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?[+-]([01]\d|2[0-3]):[0-5]\d$/,
	)
	.refine(exists, 'Use a date that exists')
	.describe('With its offset, such as 2027-01-20 15:00:00+02:00.');
const whole = (min: number, max?: number) =>
	z
		.union([z.number().int(), z.string().regex(/^\d+$/)])
		.refine(
			(v) => Number(v) >= min && (max === undefined || Number(v) <= max),
			'Out of range',
		);
const tags = z
	.array(z.record(z.string().min(1), z.string()))
	.min(1)
	.describe('Each entry is the API name of a tag and its value.');
const publicUrl = z.url({ protocol: /^https?$/ });
// Shown addresses have *** for everything but the host, and that must not be saved.
const hookUrl = z
	.url({ protocol: /^https$/ })
	.refine(
		(v) => !v.includes('***'),
		'Give the whole address. Replies only show its host',
	);
const idList = z
	.string()
	.regex(/^[\w-]+(\s*,\s*[\w-]+)*$/)
	.describe('One ID, or several with commas between them.');
// * stands for any text, so *@example.org is a whole domain. A pattern for every domain
// would lock everybody out, or let everybody in.
const listed = z
	.string()
	.regex(/^[^\s,@]+@[^\s,@]+\.[^\s,@]+$/)
	.refine((v) => !/@[*.]+$/.test(v) && !/\.\*+$/.test(v), 'Name the domain');
const listedEmails = z
	.array(listed)
	.min(1)
	.describe('Email addresses. *@example.org stands for a whole domain.');
const hasChange = (v: object) => Object.values(v).some((x) => x !== undefined);
const NO_CHANGE = 'Send at least one field';
const person = (v: { bmid?: string | number; email?: string }) =>
	(v.bmid === undefined) !== (v.email === undefined);
const ONE_PERSON = { path: ['email'], message: 'Give either bmid or email' };
const seriesFormat = z.enum([
	'summit',
	'course',
	'business-unusual',
	'enterprise_summit',
	'tradeshow',
	'single_stage_lobby',
	'full_experience_summit',
	'lounge',
	'lobby_button',
	'matlab_expo',
]);
const poll = {
	question: z.string().min(1),
	selection_method: z.enum(['single', 'multi', 'score', 'short_answer']),
	choices: z
		.array(z.string().min(1))
		.min(1)
		.describe('The answers people can pick.'),
	set_display_question: z
		.boolean()
		.describe(
			'Show people display_question. Reports keep the original question.',
		),
	display_question: z.string().min(1),
	attendee_can_select_answer_number: whole(1).describe(
		'How many answers one person can pick.',
	),
	allow_user_to_skip_poll: z.boolean(),
	display_as_slide_out: z.boolean(),
	attendee_can_view_poll_results: z
		.boolean()
		.describe('Attendees see the results as percentages.'),
	show_in_recording_player: z.boolean(),
	poll_close_time: z
		.string()
		.min(1)
		.describe(
			'When it closes. The reference does not show the format of this clearly.',
		),
};
const conference = z.looseObject({
	copy_webinar_id: reference.nullish(),
	master_webinar_id: reference.nullish(),
	duration: numeric.nullish(),
	channel_id: reference.nullish(),
	webcast_mode: textual.nullish(),
	presenter_exit_url: textual.nullish(),
	end_time: textual.nullish(),
	scheduled_end_time: textual.nullish(),
	moderator_open_time: textual.nullish(),
	audience_open_time: textual.nullish(),
	first_admin_enter_time: textual.nullish(),
	manual_end_time: textual.nullish(),
	sub_url: textual.nullish(),
	dial_in_information: z.json().nullish(),
	presenters: z.array(z.json()).nullish(),
	privacy: textual.nullish(),
	exit_url: textual.nullish(),
	enable_registration_email: flag.nullish(),
	enable_knock_to_enter: flag.nullish(),
	send_reminder_emails_to_presenters: flag.nullish(),
	show_reviews: flag.nullish(),
	enable_review_emails: flag.nullish(),
	can_view_poll_results: flag.nullish(),
	enable_ie_safari: flag.nullish(),
	enable_twitter: flag.nullish(),
	auto_invite_all_channel_members: flag.nullish(),
	recorded: flag.nullish(),
	registration_required_to_view_recording: flag.nullish(),
	who_can_watch_recording: textual.nullish(),
	show_handout_on_page: flag.nullish(),
	enable_new_interactive_experience: flag.nullish(),
	background_image_url: textual.nullish(),
	room_logo: textual.nullish(),
	webhook_url: textual.nullish(),
	enable_closed_caption: flag.nullish(),
	cc_original_language: textual.nullish(),
	cc_display_language: textual.nullish(),
	enable_breakout_rooms: flag.nullish(),
	enable_breakout_time: flag.nullish(),
	breakout_time_limit: numeric.nullish(),
	breakout_mode: textual.nullish(),
	allow_breakout_mic: flag.nullish(),
	allow_breakout_cam: flag.nullish(),
	allow_breakout_screen: flag.nullish(),
	allow_breakout_whiteboard: flag.nullish(),
	allow_breakout_slide: flag.nullish(),
	main_room_return: flag.nullish(),
	unnassigned_attendee: textual.nullish(),
	unnassigned_presenter: textual.nullish(),
	breakout_room_total: textual.nullish(),
	time_zone: textual.nullish(),
	tags: z.array(z.json()).nullish(),
	auto_publish_time: textual.nullish(),
	auto_unpublish_time: textual.nullish(),
	last_publish_time: textual.nullish(),
	last_unpublish_time: textual.nullish(),
	is_recording_published: flag.nullish(),
	recording_url: textual.nullish(),
	recording_iframe: textual.nullish(),
	id: reference,
	title: z.string().nullish(),
	conference_address: z.string().nullish(),
	max_attendance: numeric.nullish(),
	purpose: z.string().nullish(),
	webinar_tags: z
		.array(z.looseObject({ tag_api_name: z.string().nullish() }))
		.nullish(),
	start_time: z.string().nullish(),
	type: z.string().nullish(),
});
const conferencePage = z.looseObject({
	current_page: numeric.nullish(),
	per_page: numeric.nullish(),
	total_pages: numeric.nullish(),
	total_entries: numeric.nullish(),
	conferences: z.array(conference),
});
const channel = z.looseObject({
	description: textual.nullish(),
	channel_hosts: z.array(z.json()).nullish(),
	channel_id: reference,
	channel_url: z.string().nullish(),
	name: z.string().nullish(),
	overview: z.string().nullish(),
});
const registration = z.looseObject({
	id: reference.nullish(),
	custom_user_id: reference.nullish(),
	conference_id: reference.nullish(),
	conference_title: textual.nullish(),
	start_time: textual.nullish(),
	time_zone: textual.nullish(),
	country: textual.nullish(),
	coupon_used: textual.nullish(),
	registered_at: textual.nullish(),
	updated_at: textual.nullish(),
	status_cd: textual.nullish(),
	qr_code_url: textual.nullish(),
	attendance_report: z.json().nullish(),
	enter_url: textual.nullish(),
	bmid: textual.nullish(),
	referral_domain: textual.nullish(),
	source: textual.nullish(),
	tracking_code: textual.nullish(),
	qr_code_value: textual.nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	earned_certificate: z.boolean().nullish(),
	qualified_for_certificate: z.boolean().nullish(),
	custom_fields: z.array(z.record(z.string(), z.json())).nullish(),
});
const handout = z.looseObject({
	id: reference,
	handout_name: z.string().nullish(),
	icon_url: z.string().nullish(),
	handout_link: z.string().nullish(),
	handout_url: z.string().nullish(),
});
const presenter = z.looseObject({
	presenter_id: reference.nullish(),
	display_name: textual.nullish(),
	display_on_landing_page: flag.nullish(),
	presenter_image_url: textual.nullish(),
	presenter_url: textual.nullish(),
	presenter_dial_in_number: textual.nullish(),
	presenter_dial_in_id: reference.nullish(),
	title: textual.nullish(),
	bio: textual.nullish(),
	can_manage: flag.nullish(),
	is_moderator: flag.nullish(),
	presenter_company: textual.nullish(),
	bio2: textual.nullish(),
	linkedin: textual.nullish(),
	instagram: textual.nullish(),
	twitter: textual.nullish(),
	facebook: textual.nullish(),
	tiktok: textual.nullish(),
	website: textual.nullish(),
	show_in_live_room: flag.nullish(),
	allow_attendee_to_private_chat: flag.nullish(),
	sync_breakout_room: flag.nullish(),
	send_presenter_invitation_email_on_create: flag.nullish(),
	schedule_presenter_reminder_email_on_create: flag.nullish(),
	member_id: reference.nullish(),
	conference_id: reference.nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
});
const admin = z.looseObject({
	admin_id: reference,
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	bio: z.string().nullish(),
	title: z.string().nullish(),
	status: z.string().nullish(),
	bmid: z.string().nullish(),
});
const subscriber = z.looseObject({
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
	email: z.string().nullish(),
	bmid: z.string().nullish(),
});
const meetingSpace = z.looseObject({
	id: reference,
	title: z.string().nullish(),
	url: z.string().nullish(),
	knock_to_enter: z.string().nullish(),
	auto_share_camera: z.boolean().nullish(),
	display_dial_in: z.boolean().nullish(),
	logo: z.string().nullish(),
	logo_url: z.string().nullish(),
	meeting_style: z.string().nullish(),
	background_image: z.string().nullish(),
	preview_image: z.string().nullish(),
});
const pollRecord = z.looseObject({
	id: reference,
	club_profile_id: reference.nullish(),
	selection_method: z.string().nullish(),
	question: z.string().nullish(),
	status: z.string().nullish(),
	choices: z
		.array(
			z.looseObject({ id: reference.nullish(), choice: z.string().nullish() }),
		)
		.nullish(),
});
const listEntry = z.looseObject({
	email: z.string(),
	created_at: z.string().nullish(),
});
const statRow = z.looseObject({
	conference_id: reference.nullish(),
	conference_name: z.string().nullish(),
	created_at: z.string().nullish(),
	stats: z
		.looseObject({
			total_registrations: numeric.nullish(),
			total_live_attendees: numeric.nullish(),
			total_on_demand_attendees: numeric.nullish(),
		})
		.nullish(),
});
const customField = z.looseObject({
	api_name: textual.nullish(),
	id: reference,
	field_name: z.string().nullish(),
	field_type: z.string().nullish(),
	required: z.boolean().nullish(),
});
const EVENTS = [
	'new_reg',
	'webinar_start',
	'waiting_room_open',
	'webinar_end',
	'live_attendee_data',
	'on_demand_viewer',
];
// An address without its switch would do nothing, and a switch without an address neither.
// The names are put together from EVENTS, so TypeScript can't tie a type to each.
const paired = (v: Record<string, unknown>) =>
	EVENTS.every(
		(name) =>
			(v['enable_' + name + '_webhook'] === true) ===
			(v[name + '_webhook_url'] !== undefined),
	);
const pollFields = z.strictObject(poll).partial();
const attendee = z.looseObject({
	entered_at: textual.nullish(),
	leaved_at: textual.nullish(),
	total_duration: textual.nullish(),
	engaged_duration: textual.nullish(),
	chats_count: numeric.nullish(),
	qas_count: numeric.nullish(),
	polls_count: numeric.nullish(),
	polls: z.array(z.json()).nullish(),
	questions: z.array(z.json()).nullish(),
	handouts: z.array(z.json()).nullish(),
	view_handout: z.array(z.json()).nullish(),
	download_handout: z.array(z.json()).nullish(),
	browser_name: textual.nullish(),
	browser_version: numeric.nullish(),
	device_name: textual.nullish(),
	email: z.string().nullish(),
	first_name: z.string().nullish(),
	last_name: z.string().nullish(),
});

export const bigmarkerEndpointInputSchemas = {
	'channels.list': z.strictObject({}),
	'channels.get': z.strictObject({ channel_id: channelId }),
	'channels.listSubchannels': z.strictObject({ channel_url: channelSlug }),
	'channels.listConferences': z.strictObject({
		channel_url: channelSlug,
		timing: z
			.enum(['future', 'all', 'past'])
			.optional()
			.describe(
				'Which webinars to list. The default is future, so past ones are missing without this.',
			),
		show_template: z
			.boolean()
			.optional()
			.describe('Show webinar templates. Defaults to false.'),
		sort_start_date: z
			.enum(['ascending', 'descending'])
			.optional()
			.describe(
				'Sort results DateTime. format: yyyy-mm-ddTHH:MM:SSZ ascending, descending.',
			),
		included_sub_channel_ids: idList
			.optional()
			.describe(
				"This parameter allows users to specify sub-channel IDs from which to retrieve the webinars. When provided, the API will return webinars only from the listed sub-channels, along with the main channel's webinars. If not specified, the API will return webinars only from the main channel. sub1,sub2,sub3.",
			),
		page: page,
		per_page: page.describe('Without it 25 come back.'),
	}),
	'channels.listStats': z.strictObject({
		channel_url: channelSlug,
		timing: z
			.enum(['future', 'all', 'past'])
			.optional()
			.describe(
				'Which webinars to list. The default is future, so past ones are missing without this.',
			),
		sort_start_date: z
			.enum(['ascending', 'descending'])
			.optional()
			.describe(
				'Sort results DateTime. format: yyyy-mm-ddTHH:MM:SSZ ascending, descending.',
			),
		page: page,
		per_page: page.describe('Without it 50 come back.'),
	}),
	'channels.listAuditLogs': z.strictObject({
		channel_id: channelSlug,
		conference_ids: idList
			.optional()
			.describe(
				'When set, only audit logs for these conferences are returned. Comma-separated obfuscated conference IDs (same as conference_id in the response). Whitespace after commas is ignored.',
			),
		sort_start_date: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('By start time. Without it the newest come first.'),
		show_admin_logins: z
			.boolean()
			.optional()
			.describe(
				"When true, includes an admin_logins array of login attempts by the channel's admins. true / false. Defaults to false.",
			),
		show_admin_invitations: z
			.boolean()
			.optional()
			.describe(
				"When true, includes an admin_invitations array of invitations sent by the channel's admins. true / false. Defaults to false.",
			),
		show_channel_logs: z
			.boolean()
			.optional()
			.describe(
				'When true, includes a channel_logs array of admin role-removal events for the channel. true / false. Defaults to false.',
			),
		page: page,
		per_page: page.describe('Without it 100 come back.'),
	}),
	'channels.listLogins': z.strictObject({
		channel_id: channelSlug,
		from: day.optional().describe('The first day, read in time_zone.'),
		to: day
			.optional()
			.describe('The last day, which counts whole, read in time_zone.'),
		time_zone: z
			.string()
			.regex(/^(UTC|[A-Za-z_]+\/[A-Za-z0-9_\/+-]+)$/)
			.optional()
			.describe(
				'A name such as America/New_York or UTC. Without it the zone of your user counts.',
			),
		page: page,
		per_page: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Without it 100 come back.'),
	}),
	'channels.listSubscribers': z.strictObject({ channel_id: channelId }),
	'channels.listBlocked': z.strictObject({
		channel_id: channelId,
		list_type: z.enum(['block_list', 'allow_list']),
		page: page,
		per_page: page,
	}),
	'channels.createSubchannel': z.strictObject({
		body: z.strictObject({
			master_channel_id: segment.describe(
				'The channel_id of the channel above it.',
			),
			channel_name: z.string().min(1),
			channel_url: z
				.string()
				.regex(/^[\w-]+$/)
				.describe('The last part of its address, such as my-second-channel.'),
			organizer_email: email,
			organizer_first_name: z
				.string()
				.optional()
				.describe('The first name of the subchannel organizer.'),
			organizer_last_name: z
				.string()
				.optional()
				.describe('The last name of the subchannel organizer.'),
			background_image_url: publicUrl
				.optional()
				.describe(
					'URL of background image. Recommended dimensions are 1456 by 360.',
				),
		}),
	}),
	'channels.deleteSubchannel': z.strictObject({
		channel_url: channelSlug,
		parent_channel_url: segment.describe(
			'The last part of the address of the channel above it.',
		),
	}),
	'channels.addSubscriber': z.strictObject({
		channel_id: channelId,
		body: z.strictObject({
			first_name: z.string().min(1),
			last_name: z.string().min(1),
			email: email,
		}),
	}),
	'channels.removeSubscriber': z.strictObject({
		channel_id: channelId,
		body: z.strictObject({ email: email }),
	}),
	'channels.deletePersonData': z.strictObject({
		channel_url: channelSlug,
		email: email,
	}),
	'channels.addToList': z.strictObject({
		channel_id: channelId,
		body: z.strictObject({
			list_type: z.enum(['block_list', 'allow_list']),
			emails: z
				.string()
				.refine(
					(v) =>
						listedEmails.safeParse(v.split(',').map((x) => x.trim())).success,
					'Give email addresses with commas between them',
				)
				.describe(
					'Email addresses with commas between them. *@example.org stands for a whole domain.',
				),
		}),
	}),
	'channels.removeFromList': z.strictObject({
		channel_id: channelId,
		body: z.strictObject({
			list_type: z.enum(['block_list', 'allow_list']),
			emails: z
				.string()
				.refine(
					(v) =>
						listedEmails.safeParse(v.split(',').map((x) => x.trim())).success,
					'Give email addresses with commas between them',
				)
				.describe(
					'Email addresses with commas between them. *@example.org stands for a whole domain.',
				),
		}),
	}),
	'admins.list': z.strictObject({ channel_url: channelSlug }),
	'admins.create': z.strictObject({
		body: z.strictObject({
			channel_id: channelId,
			email: email,
			first_name: z.string().optional(),
			last_name: z.string().optional(),
			photo_url: publicUrl.optional(),
			title: z.string().optional(),
			bio: z.string().optional(),
		}),
	}),
	'admins.update': z.strictObject({
		admin_id: code.describe('From admins.list.'),
		body: z
			.strictObject({
				first_name: z.string().optional(),
				last_name: z.string().optional(),
				photo_url: z
					.union([publicUrl, z.literal('delete')])
					.optional()
					.describe('delete takes the photo away.'),
				title: z.string().optional(),
				bio: z.string().optional(),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'admins.delete': z.strictObject({
		body: z.strictObject({ admin_id: code.describe('From admins.list.') }),
	}),
	'conferences.list': z.strictObject({
		role: z
			.enum(['all', 'hosting', 'attending'])
			.optional()
			.describe('Filter by member roles all (default), hosting, attending.'),
		type: z
			.enum([
				'future',
				'past',
				'all',
				'multiple_times',
				'future_do_not_include_happening',
				'future_with_24_hour_room',
				'past_with_recording',
				'always_open',
				'happening_now',
			])
			.optional()
			.describe(
				'Which webinars to list. The default is future, so past ones are missing without this.',
			),
		query: z.string().optional().describe('Search conference title.'),
		start_time: unixTime
			.optional()
			.describe(
				'The beginning time of your time filter. Result conferences start time are happening after this parameter. Time format is Unix Timestamp, for example: "1548893746", represent "01/31/2019 @ 12:15am (UTC)".',
			),
		end_time: unixTime
			.optional()
			.describe(
				'The ending time of your time filter. Result conferences end time are before this parameter. Time format is Unix Timestamp, for example: "1548893746", represent "01/31/2019 @ 12:15am (UTC)".',
			),
		include_series: z
			.boolean()
			.optional()
			.describe('If set true, it will only return series.'),
		include_recurring_sessions: z
			.boolean()
			.optional()
			.describe(
				'If set true, returns recurring webinar sessions in the list results.',
			),
		page: page,
		per_page: page.describe('Without it 20 come back.'),
	}),
	'conferences.get': z.strictObject({ conference_id: conferenceId }),
	'conferences.search': z.strictObject({
		body: z.strictObject({
			title: z
				.string()
				.optional()
				.describe(
					'The title of your conference, maximum length 100 characters.',
				),
			start_time: unixTime
				.optional()
				.describe(
					'The beginning time of your time filter. Result conferences start time are happening after this parameter. Time format is Unix Timestamp, for example: "1548893746", represent "01/31/2019 @ 12:15am (UTC)".',
				),
			end_time: unixTime
				.optional()
				.describe(
					'The ending time of your time filter. Result conferences end time are before this parameter. Time format is Unix Timestamp, for example: "1548893746", represent "01/31/2019 @ 12:15am (UTC)".',
				),
			conference_ids: idList
				.optional()
				.describe(
					'String of conference id, separate id with comma. For example: "xxxxx1, xxxxx2".',
				),
			presenter_member_ids: idList
				.optional()
				.describe(
					'String of member id, separate id with comma. For example: "xxxxx1, xxxxx2".',
				),
			role: z
				.enum(['hosting', 'attending', 'all'])
				.optional()
				.describe('Filter by member roles hosting attending all.'),
			type: z
				.enum([
					'evergreen_parent',
					'evergreen_child',
					'recurring_parent',
					'recurring_child',
					'meetingspace',
					'ondemand',
					'live_webinar',
					'webcast',
				])
				.optional()
				.describe(
					'Filter by conference type evergreen_parent evergreen_child recurring_parent recurring_child meetingspace ondemand live_webinar webcast.',
				),
			channel_ids: idList
				.optional()
				.describe(
					'This parameter allows users to specify channel IDs from which to retrieve the webinars. When provided, the API will return webinars only from the listed channels. channel1,channel2,channel3.',
				),
			webinar_tags: tags.optional(),
			page: page,
			per_page: page,
		}),
	}),
	'conferences.listSessions': z.strictObject({
		conference_id: conferenceId,
		page: page,
		per_page: page,
	}),
	'conferences.listRecurring': z.strictObject({
		conference_id: conferenceId,
		start_time: unixTime.optional(),
		end_time: unixTime.optional(),
		page: page,
		per_page: page,
	}),
	'conferences.listCustomFields': z.strictObject({
		conference_id: conferenceId,
	}),
	'conferences.getIntegrationSettings': z.strictObject({
		conference_id: conferenceId,
		integration_type: z.enum(['salesforce']),
	}),
	'conferences.listPresenterActivity': z.strictObject({
		conference_id: conferenceId,
	}),
	'conferences.create': z.strictObject({
		body: z
			.strictObject({
				channel_id: channelId.describe(
					'The channel ID that you want to create this conference for.',
				),
				title: z
					.string()
					.min(1)
					.max(100)
					.describe(
						'The title of your conference, maximum length 100 characters.',
					),
				conference_copy_id: segment
					.optional()
					.describe('The webinar or template to copy.'),
				presenter_exit_url: publicUrl
					.optional()
					.describe(
						'The site presenters are redirected to after the conference is over.',
					),
				sub_url: z
					.string()
					.regex(/^[\w-]+$/)
					.optional()
					.describe(
						'The last part of the address of its page, such as example-conference.',
					),
				enable_dial_in: z
					.boolean()
					.optional()
					.describe(
						'True if conference dial-in should be enabled, defaults to false if conference dial-in should be disabled.',
					),
				purpose: z
					.string()
					.optional()
					.describe('A description of your conference.'),
				time_zone: timeZone
					.optional()
					.describe(
						"The time zone of your start time. Defaults to 'Central Time (US & Canada)'.",
					),
				room_logo: publicUrl
					.optional()
					.describe('A URL to the image to the room logo.'),
				conference_logo: publicUrl
					.optional()
					.describe('A URL to the image to the landing page logo.'),
				room_sub_title: z.string().optional().describe('Room sub title.'),
				schedule_type: z
					.enum(['24_hour_room', 'one_time', 'multiple_times'])
					.optional()
					.describe(
						'Use either "24_hour_room" for a meeting space or "one_time" for a webinar. Use "multiple_times". only when it\'s a recurring webinar. Apply it together with "recurring_start_time".',
					),
				start_time: localTime
					.optional()
					.describe(
						'The start time of your conference (required if a one time webinar is being created). For example: "2020-01-01 15:00".',
					),
				recurring_start_times: z
					.array(recurringTime)
					.min(1)
					.optional()
					.describe(
						'Array of recurring start times. JSON format: ["20xx-xx-xx 15:00:00+02:00","20xx-xx-xx 16:00:00+02:00"],Make sure to apply "schedule_type":"multiple_times" together with it to make sure the api call applies without error.',
					),
				webcast_mode: z
					.enum(['automatic', 'required', 'optional'])
					.optional()
					.describe(
						"Acceptable values: 'automatic', 'required', 'optional'. Default value: 'automatic'.",
					),
				duration_minutes: whole(1, 720)
					.optional()
					.describe(
						'Duration of the event in minutes. Range 1 to 720 minutes. Default is 60 minutes.',
					),
				who_can_watch_recording: z
					.enum([
						'everyone',
						'channel_admin_only',
						'channel_subscribers',
						'attendees',
						'attendees_registrants',
					])
					.optional()
					.describe(
						"Set the view permission of the recordings. Acceptable values: 'everyone', 'channel_admin_only', 'channel_subscribers','attendees','attendees_registrants'. Default value: 'everyone'.",
					),
				presenter_advanced_enter_time: z
					.enum(['60', '120', '180'])
					.optional()
					.describe(
						"Accepts values: '60', '120' and '180'. Default is set to '60'.",
					),
				attendee_advanced_enter_time: z
					.enum(['15', '30'])
					.optional()
					.describe("Accepts values: '15', '30'. Default is set to '15'."),
				privacy: z
					.enum(['public', 'private'])
					.describe(
						'public lists the page for everybody. BigMarker takes public when nothing is said, so this has to be given.',
					),
				webinar_format: z
					.enum(['webinar', 'on_demand', 'automated'])
					.optional()
					.describe(
						"Acceptable values: 'webinar', 'on_demand', 'automated'. Default is 'webinar'.",
					),
				ondemand_video_url: publicUrl
					.optional()
					.describe(
						"The MP4 recording for an on-demand webinar (webinar_format: 'on_demand'). Leave it out to create the webinar without a video - the event is created as an empty on-demand webinar and you upload the recording later from the dashboard. When you do send it, it has to be a publicly reachable http(s) URL ending in .mp4, no larger than 4GB.",
					),
				publish_on_demand_recording: z
					.boolean()
					.optional()
					.describe(
						'Whether the recording made from ondemand_video_url is published. Defaults to true. Set it to false to keep the recording unpublished, then publish it later with Publish Recording or from the dashboard. Takes effect only when sent together with ondemand_video_url.',
					),
				import_past_webinar: z
					.boolean()
					.optional()
					.describe(
						'Defaults to false. Set it to true to import a webinar that already happened, keeping the past start_time instead of having it rejected for not being in the future. Intended for migrating a webinar history from another platform. It only creates a one-time live webinar.',
					),
				enable_knock_to_enter: z
					.boolean()
					.optional()
					.describe(
						'Defaults to false so attendees do not have to knock to join the room. Set this to true to enable knocking to enter.',
					),
				registration_conf_emails: z
					.boolean()
					.optional()
					.describe(
						'Defaults to true to send registration confirmation and reminder emails, false if these emails should not be sent. Warning: These emails contain vital information for members, including personalized event links and webinar information.',
					),
				send_notification_emails_to_presenters: z
					.boolean()
					.optional()
					.describe(
						'Whether reminder emails should be sent to presenters. Defaults to true.',
					),
				send_reminder_emails_to_presenters: z
					.boolean()
					.optional()
					.describe(
						'Defaults to true to send reminder emails to admin and presenters of this conference.',
					),
				show_reviews: z
					.boolean()
					.optional()
					.describe(
						'Defaults to true if reviews should be displayed, false if reviews should be hidden.',
					),
				review_emails: z
					.boolean()
					.optional()
					.describe(
						'Defaults to true if review emails should be sent to attendees, false if review emails should be disabled.',
					),
				poll_results: z
					.boolean()
					.optional()
					.describe(
						'Defaults to true so attendees can see poll results, false if poll results should be hidden.',
					),
				enable_ie_safari: z
					.boolean()
					.optional()
					.describe(
						'Set to true so attendees can enter the event using Safari or Internet Explorer 11 (in beta). Defaults to false to disable this feature.',
					),
				enable_twitter: z
					.boolean()
					.optional()
					.describe(
						'Enables Twitter integration that displays all the Tweets from a specific Hashtag. Defaults to true.',
					),
				send_cancellation_email: z
					.boolean()
					.optional()
					.describe(
						'Counts when someone cancels the webinar in BigMarker. conferences.cancel never emails anybody.',
					),
				exit_url: publicUrl
					.optional()
					.describe(
						'The site attendees are redirected to after the conference is over.',
					),
				registration_required_to_view_recording: z
					.boolean()
					.optional()
					.describe(
						'Set if registration is required to view the recording. Default value: true.',
					),
				channel_admin_id: z
					.string()
					.optional()
					.describe(
						'ID of the main conference presenter; defaults to the original channel admin.',
					),
				background_image_url: publicUrl
					.optional()
					.describe(
						'URL of conference background image. Recommended size is 1920 by 640.',
					),
				room_type: z
					.enum(['1', 'attendee_as_presenter', 'attendee_mic_and_cam'])
					.optional()
					.describe(
						'Sets room type: "1" as "free for all, everyone is an admin, with full access to admin controls". "attendee_as_presenter" as "Attendees can enter the room as presenters". "attendee_mic_and_cam" as "Attendees can share mics and webcams".Default value is only presenters can share mics, webcams, and content.',
					),
				display_language: z
					.string()
					.optional()
					.describe(
						'Set the display language on landing page and webinar room.',
					),
				show_handout_on_page: z
					.boolean()
					.optional()
					.describe(
						'Set show handout files on the webinar landing page, this only applies for classical template. Default value: false.',
					),
				banner_filter_percentage: z
					.string()
					.regex(/^0(\.[0-6]\d*)?$/)
					.optional()
					.describe(
						'Accept values: 0 to 0.6. for adjustment of title banner filter. Default value: 0.',
					),
				icon: publicUrl
					.optional()
					.describe("A URL to the image to webinar's preview image."),
				webinar_tags: tags
					.optional()
					.describe(
						'webinar_tags:[{"tag_api_name":"tag value"},{"tag_api_name":"United Arab Emirates,Germany"}].',
					),
				enable_new_interactive_experience: z
					.boolean()
					.optional()
					.describe(
						'Turns the Studio experience on or off for this webinar. Set to true to run the session in Studio, set to false to run it in the Classic experience. When omitted, a new webinar follows your channel\'s "Enable Studio by default" setting.',
					),
				enable_auto_unpublish_recording: z
					.boolean()
					.optional()
					.describe('Turn automatic unpublishing of the recording on or off.'),
				auto_unpublish_after: z
					.string()
					.regex(/^(specific|never|\d+)$/)
					.optional()
					.describe(
						'When the recording is unpublished: specific for a fixed date and time (send unpublish_at with it), a number of hours after the webinar ends (greater than 0, up to 8760), or never to turn the feature off.',
					),
				unpublish_at: localTime
					.optional()
					.describe(
						"The date and time to unpublish the recording, used when auto_unpublish_after is specific. Interpreted in the request's time_zone; when time_zone is omitted, the time zone of the account the API key belongs to is used. Must be in the future.",
					),
				max_attendee: whole(1)
					.optional()
					.describe(
						'The maximum number of registrants for the webinar. A whole number greater than 0.',
					),
				attendance_cap: whole(1)
					.optional()
					.describe(
						'The live attendance cap for the webinar; sending it also switches Attendance Capacity on. A whole number greater than 0.',
					),
			})
			.refine(zoned, ZONE_NEEDED)
			.refine(
				(v) =>
					v.schedule_type !== 'one_time' ||
					v.start_time !== undefined ||
					v.webinar_format === 'on_demand',
				{
					path: ['start_time'],
					message: 'A one-time webinar needs its start_time',
				},
			)
			.refine(
				(v) =>
					(v.schedule_type === 'multiple_times') ===
					(v.recurring_start_times !== undefined),
				{
					path: ['recurring_start_times'],
					message:
						'Give recurring_start_times together with schedule_type multiple_times',
				},
			),
	}),
	'conferences.update': z.strictObject({
		conference_id: conferenceId,
		body: z
			.strictObject({
				title: z
					.string()
					.min(1)
					.max(100)
					.optional()
					.describe(
						'The title of your conference, maximum length 100 characters.',
					),
				presenter_exit_url: publicUrl
					.optional()
					.describe(
						'The site presenters are redirected to after the conference is over.',
					),
				start_time: localTime
					.optional()
					.describe(
						'The start time of your conference (required if schedule_type is changed to "one_time"). For example: "2020-01-01 15:00".',
					),
				recurring_start_times: z
					.array(recurringTime)
					.min(1)
					.optional()
					.describe(
						'Array of recurring start times. JSON format: ["20xx-xx-xx 15:00:00+02:00","20xx-xx-xx 16:00:00+02:00"].',
					),
				purpose: z
					.string()
					.optional()
					.describe('A description of your conference.'),
				time_zone: timeZone
					.optional()
					.describe('The time zone of your start time.'),
				room_logo: publicUrl
					.optional()
					.describe('A URL to the image to the room logo.'),
				conference_logo: publicUrl
					.optional()
					.describe('A URL to the image to the landing page logo.'),
				room_sub_title: z.string().optional().describe('Sub title for room.'),
				webcast_mode: z
					.enum(['automatic', 'required', 'optional'])
					.optional()
					.describe(
						"Accepts values 'automatic', 'required' and 'optional'. Defaults to 'automatic'.",
					),
				schedule_type: z
					.enum(['24_hour_room', 'one_time'])
					.optional()
					.describe(
						'Use either "24_hour_room" for a meeting space or "one_time" for a webinar.',
					),
				duration_minutes: whole(1, 720)
					.optional()
					.describe(
						'Duration of the event in minutes. Range 1 to 720 minutes. Default is 60 minutes.',
					),
				room_type: z
					.enum(['1', 'attendee_as_presenter', 'attendee_mic_and_cam'])
					.optional()
					.describe(
						'Sets room type: "1" as "free for all, everyone is an admin, with full access to admin controls". "attendee_as_presenter" as "Attendees can enter the room as presenters". "attendee_mic_and_cam" as "Attendees can share mics and webcams".',
					),
				who_can_watch_recording: z
					.enum([
						'everyone',
						'channel_admin_only',
						'channel_subscribers',
						'attendees',
						'attendees_registrants',
					])
					.optional()
					.describe(
						"Set the view permission of the recordings. Acceptable values: 'everyone', 'channel_admin_only', 'channel_subscribers','attendees','attendees_registrants'. Default value: 'everyone'.",
					),
				presenter_advanced_enter_time: z
					.enum(['60', '120', '180'])
					.optional()
					.describe("Accepts values '60', '120' and '180'."),
				attendee_advanced_enter_time: z
					.enum(['15', '30'])
					.optional()
					.describe("Accepts values '15' and '30'."),
				enable_dial_in: z
					.boolean()
					.optional()
					.describe(
						'True if conference dial-in should be enabled, false if conference dial-in should be disabled.',
					),
				privacy: z
					.enum(['public', 'private'])
					.optional()
					.describe('public lists the page for everybody.'),
				send_reminder_emails_to_presenters: z
					.boolean()
					.optional()
					.describe('Whether reminder emails should be sent to presenters.'),
				registration_conf_emails: z
					.boolean()
					.optional()
					.describe(
						'True to send registration confirmation and reminder emails, false if these emails should not be sent. Warning: These emails contain vital information for members, including personalized event links and webinar information.',
					),
				show_reviews: z
					.boolean()
					.optional()
					.describe(
						'True if reviews should be displayed, false if reviews should be hidden.',
					),
				review_emails: z
					.boolean()
					.optional()
					.describe(
						'True if review emails should be sent to attendees, false if review emails should be disabled.',
					),
				poll_results: z
					.boolean()
					.optional()
					.describe(
						'True so attendees can see poll results, false if poll results should be hidden.',
					),
				enable_ie_safari: z
					.boolean()
					.optional()
					.describe(
						'Set to true so attendees can enter the event using Safari or Internet Explorer 11 (in beta). Set to false to disable this feature.',
					),
				enable_twitter: z
					.boolean()
					.optional()
					.describe(
						'Enables Twitter integration that displays all the Tweets from a specific Hashtag.',
					),
				send_cancellation_email: z
					.boolean()
					.optional()
					.describe(
						'Counts when someone cancels the webinar in BigMarker. conferences.cancel never emails anybody.',
					),
				background_image_url: publicUrl
					.optional()
					.describe(
						'URL of conference background image. Recommended size is 1920 by 640.',
					),
				exit_url: publicUrl
					.optional()
					.describe(
						'The site attendees are redirected to after the conference is over.',
					),
				registration_required_to_view_recording: z
					.boolean()
					.optional()
					.describe(
						'Set if registration is required to view the recording. Default value: true.',
					),
				sub_url: z
					.string()
					.regex(/^[\w-]+$/)
					.optional()
					.describe(
						'The last part of the address of its page, such as example-conference.',
					),
				display_language: z
					.string()
					.optional()
					.describe(
						'Set the display language on landing page and webinar room.',
					),
				enable_knock_to_enter: z
					.boolean()
					.optional()
					.describe(
						'Set this to true to enable attendees to knock in order to enter the room.',
					),
				banner_filter_percentage: z
					.string()
					.regex(/^0(\.[0-6]\d*)?$/)
					.optional()
					.describe(
						'Accept values: 0 to 0.6. for adjustment of title banner filter. Default value: 0.',
					),
				icon: publicUrl
					.optional()
					.describe("A URL to the image to webinar's preview image."),
				webinar_tags: tags
					.optional()
					.describe(
						'webinar_tags: [{"tag_api_name":"tag value"},{"tag_api_name":"United Arab Emirates,Germany"}].',
					),
				enable_new_interactive_experience: z
					.boolean()
					.optional()
					.describe(
						'Turns the Studio experience on or off for this webinar. Set to true to run the session in Studio, set to false to run it in the Classic experience. When omitted, the current value is left unchanged.',
					),
				enable_auto_unpublish_recording: z
					.boolean()
					.optional()
					.describe('Turn automatic unpublishing of the recording on or off.'),
				auto_unpublish_after: z
					.string()
					.regex(/^(specific|never|\d+)$/)
					.optional()
					.describe(
						'When the recording is unpublished: specific for a fixed date and time (send unpublish_at with it), a number of hours after the webinar ends (greater than 0, up to 8760), or never to turn the feature off.',
					),
				unpublish_at: localTime
					.optional()
					.describe(
						"The date and time to unpublish the recording, used when auto_unpublish_after is specific. Interpreted in the request's time_zone; when time_zone is omitted, the time zone of the account the API key belongs to is used. Must be in the future.",
					),
				max_attendee: whole(1)
					.optional()
					.describe(
						'The maximum number of registrants for the webinar. A whole number greater than 0.',
					),
				webhook_url: hookUrl.optional().describe('Gets new registrations.'),
				enable_create_webinar_reg_webhook: z
					.boolean()
					.optional()
					.describe(
						'Lets anyone who has the incoming address add registrations.',
					),
				enable_new_reg_webhook: z
					.boolean()
					.optional()
					.describe('New registrations.'),
				new_reg_webhook_url: hookUrl.optional(),
				enable_webinar_start_webhook: z
					.boolean()
					.optional()
					.describe('The start.'),
				webinar_start_webhook_url: hookUrl.optional(),
				enable_waiting_room_open_webhook: z
					.boolean()
					.optional()
					.describe('The opening of the waiting room.'),
				waiting_room_open_webhook_url: hookUrl.optional(),
				enable_webinar_end_webhook: z.boolean().optional().describe('The end.'),
				webinar_end_webhook_url: hookUrl.optional(),
				enable_live_attendee_data_webhook: z
					.boolean()
					.optional()
					.describe('Live attendance.'),
				live_attendee_data_webhook_url: hookUrl.optional(),
				enable_on_demand_viewer_webhook: z
					.boolean()
					.optional()
					.describe('Views of the recording.'),
				on_demand_viewer_webhook_url: hookUrl.optional(),
			})
			.refine(hasChange, NO_CHANGE)
			.refine(paired, 'Send enable_…_webhook true together with its address')
			.refine(zoned, ZONE_NEEDED)
			.refine(
				(v) => v.schedule_type !== 'one_time' || v.start_time !== undefined,
				{
					path: ['start_time'],
					message: 'A one-time webinar needs its start_time',
				},
			),
	}),
	'conferences.setWebhooks': z.strictObject({
		conference_id: conferenceId,
		body: z
			.strictObject({
				webhook_url: hookUrl.optional().describe('Gets new registrations.'),
				enable_create_webinar_reg_webhook: z
					.boolean()
					.optional()
					.describe(
						'Lets anyone who has the incoming address add registrations.',
					),
				enable_new_reg_webhook: z
					.boolean()
					.optional()
					.describe('New registrations.'),
				new_reg_webhook_url: hookUrl.optional(),
				enable_webinar_start_webhook: z
					.boolean()
					.optional()
					.describe('The start.'),
				webinar_start_webhook_url: hookUrl.optional(),
				enable_waiting_room_open_webhook: z
					.boolean()
					.optional()
					.describe('The opening of the waiting room.'),
				waiting_room_open_webhook_url: hookUrl.optional(),
				enable_webinar_end_webhook: z.boolean().optional().describe('The end.'),
				webinar_end_webhook_url: hookUrl.optional(),
				enable_live_attendee_data_webhook: z
					.boolean()
					.optional()
					.describe('Live attendance.'),
				live_attendee_data_webhook_url: hookUrl.optional(),
				enable_on_demand_viewer_webhook: z
					.boolean()
					.optional()
					.describe('Views of the recording.'),
				on_demand_viewer_webhook_url: hookUrl.optional(),
			})
			.refine(hasChange, NO_CHANGE)
			.refine(paired, 'Send enable_…_webhook true together with its address'),
	}),
	'conferences.cancel': z.strictObject({ conference_id: conferenceId }),
	'conferences.delete': z.strictObject({ conference_id: conferenceId }),
	'conferences.createEntryLink': z.strictObject({
		body: z.strictObject({
			id: conferenceId,
			attendee_name: z.string().min(1),
			attendee_email: email,
			role: z
				.enum(['attendee', 'moderator', 'presenter'])
				.describe(
					'BigMarker takes attendee when nothing is said, so this has to be given.',
				),
			register_attendee_to_webinar: z
				.boolean()
				.optional()
				.describe(
					'Set to register this attendee as an registrant to the webinar true or false (default to false).',
				),
			attendee_first_name: z
				.string()
				.optional()
				.describe(
					'The first name of the attendee used if registering the attendee to the webinar.',
				),
			attendee_last_name: z
				.string()
				.optional()
				.describe(
					'The last name of the attendee used if registering the attendee to the webinar.',
				),
			custom_user_id: z
				.string()
				.optional()
				.describe(
					'The external user ID that can be used to identify registrants if used during webinar registration.',
				),
			exit_uri: publicUrl
				.optional()
				.describe(
					'A URL that attendees will be redirected to after the webinar. Defaults to your landing page.',
				),
		}),
	}),
	'files.add': z.strictObject({
		conference_id: conferenceId,
		body: z.strictObject({
			file_url: publicUrl.describe('Everybody has to be able to open it.'),
			autoplay: z.boolean().optional(),
		}),
	}),
	'files.delete': z.strictObject({
		conference_id: conferenceId,
		file_id: code.describe('The id that files.add returned.'),
	}),
	'handouts.create': z.strictObject({
		conference_id: conferenceId,
		body: z
			.strictObject({
				title: z.string().min(1),
				handout_url: publicUrl
					.optional()
					.describe('A file that BigMarker fetches and hands out.'),
				handout_link: publicUrl.optional().describe('A page to link to.'),
				icon: publicUrl.optional(),
			})
			.refine(
				(v) => v.handout_url !== undefined || v.handout_link !== undefined,
				'Give a handout_url or a handout_link',
			),
	}),
	'handouts.list': z.strictObject({ conference_id: conferenceId }),
	'handouts.update': z.strictObject({
		handout_id: code.describe('From handouts.list.'),
		body: z
			.strictObject({
				title: z.string().min(1).optional(),
				handout_url: publicUrl.optional(),
				handout_link: publicUrl.optional(),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'handouts.delete': z.strictObject({
		handout_id: code.describe('From handouts.list.'),
	}),
	'recordings.getStatus': z.strictObject({
		conference_id: conferenceId,
		include_speech_transcript: z.boolean().optional(),
	}),
	'recordings.publish': z.strictObject({ conference_id: conferenceId }),
	'recordings.unpublish': z.strictObject({ conference_id: conferenceId }),
	'recordings.listViews': z.strictObject({ conference_id: conferenceId }),
	'series.create': z.strictObject({
		body: z
			.strictObject({
				channel_id: channelId,
				title: z.string().min(1).max(100),
				series_format: seriesFormat,
				event_start_time: localTime.optional().describe('Event start time.'),
				event_end_time: localTime.optional().describe('Event end time.'),
				time_zone: timeZone.optional().describe('Time zone.'),
				alias: z.string().optional().describe('Alias.'),
				presenter_alias: z.string().optional().describe('Presenter Alias.'),
				about: z.string().optional().describe('Description of the webinar.'),
				webinar_tags: tags.optional(),
			})
			.refine(zoned, ZONE_NEEDED),
	}),
	'series.update': z.strictObject({
		body: z
			.strictObject({
				id: segment.describe(
					'The ID of the series, from conferences.list with include_series.',
				),
				title: z.string().min(1).optional(),
				series_format: seriesFormat.describe(
					'BigMarker wants this every time. Give the one the series has, or its page changes.',
				),
				event_start_time: localTime.optional().describe('Event start time.'),
				event_end_time: localTime.optional().describe('Event end time.'),
				time_zone: timeZone.optional().describe('Time zone.'),
				alias: z.string().optional().describe('Alias.'),
				presenter_alias: z.string().optional().describe('Presenter alias.'),
				about: z.string().optional().describe('Description of the webinar.'),
			})
			.refine(zoned, ZONE_NEEDED),
	}),
	'series.addSessions': z.strictObject({
		body: z.strictObject({ series_id: segment, session_ids: idList }),
	}),
	'series.removeSessions': z.strictObject({
		body: z.strictObject({ session_ids: idList }),
	}),
	'registrations.list': z.strictObject({
		conference_id: conferenceId,
		page: page,
		per_page: page.describe('Without it 25 come back.'),
		start_time: unixTime
			.optional()
			.describe('Only people who registered after this time, in seconds.'),
		end_time: unixTime
			.optional()
			.describe('Only people who registered before this time, in seconds.'),
		email: email.optional(),
		updated_since: unixTime
			.optional()
			.describe(
				'Only registrations changed since then. It sees changes by registrations.createOrUpdate only.',
			),
		include_all_status: z
			.boolean()
			.optional()
			.describe(
				'Also list pending, waitlisted, denied and cancelled people. Without it only confirmed ones come back.',
			),
	}),
	'registrations.listWithFields': z.strictObject({
		conference_id: conferenceId,
		page: page,
		per_page: page.describe('Without it 25 come back.'),
		start_time: unixTime
			.optional()
			.describe('Only people who registered after this time, in seconds.'),
		end_time: unixTime
			.optional()
			.describe('Only people who registered before this time, in seconds.'),
		email: email.optional(),
		updated_since: unixTime
			.optional()
			.describe('Only registrations changed since then, edits included.'),
		use_api_name: z
			.boolean()
			.optional()
			.describe(
				'Name the answers by the API name of the field and not by its title.',
			),
		include_all_status: z
			.boolean()
			.optional()
			.describe(
				'Also list pending, waitlisted, denied and cancelled people. Without it only confirmed ones come back.',
			),
	}),
	'registrations.listCheckedIn': z.strictObject({
		conference_id: conferenceId,
		page: page,
		per_page: page.describe('Without it 25 come back.'),
		start_time: unixTime
			.optional()
			.describe('Only people who checked in after this time, in seconds.'),
		end_time: unixTime
			.optional()
			.describe('Only people who checked in before this time, in seconds.'),
	}),
	'registrations.listForChannel': z.strictObject({
		channel_url: channelSlug,
		page: page,
		per_page: page.describe('Without it 25 come back.'),
		start_time: unixTime
			.optional()
			.describe('Only people who registered after this time, in seconds.'),
		end_time: unixTime
			.optional()
			.describe('Only people who registered before this time, in seconds.'),
		email: email.optional(),
		use_api_name: z.boolean().optional(),
	}),
	'registrations.listConferences': z.strictObject({
		channel_id: channelId,
		email: email,
		page: page,
	}),
	'registrations.revealJoinLink': z.strictObject({
		conference_id: conferenceId,
		email: email,
	}),
	'registrations.getStatus': z
		.strictObject({
			conference_id: conferenceId,
			bmid: bmid.optional(),
			email: email.optional(),
		})
		.refine(person, ONE_PERSON),
	'registrations.create': z.strictObject({
		id: conferenceId,
		email: email,
		first_name: z.string().min(1),
		last_name: z.string().min(1),
		custom_fields: z
			.record(z.string().min(1), z.union([z.string(), z.number(), z.boolean()]))
			.optional()
			.describe(
				'Answers by the id of the field, from conferences.listCustomFields.',
			),
		utm_bmcr_source: z
			.string()
			.optional()
			.describe('Where they came from, for the statistics.'),
		custom_user_id: z.string().optional().describe('Your own ID for them.'),
		show_full_data: z
			.boolean()
			.optional()
			.describe('Return the whole registration.'),
		include_assessment_url: z
			.boolean()
			.optional()
			.describe('Also return their personal link to the assessment.'),
	}),
	'registrations.createOrUpdate': z.strictObject({
		id: conferenceId,
		email: email,
		first_name: z.string().min(1),
		last_name: z.string().min(1),
		custom_fields: z
			.record(z.string().min(1), z.union([z.string(), z.number(), z.boolean()]))
			.optional()
			.describe(
				'Answers by the id of the field, from conferences.listCustomFields.',
			),
		utm_bmcr_source: z
			.string()
			.optional()
			.describe('Where they came from, for the statistics.'),
		custom_user_id: z.string().optional().describe('Your own ID for them.'),
		show_full_data: z
			.boolean()
			.optional()
			.describe('Return the whole registration.'),
		include_assessment_url: z
			.boolean()
			.optional()
			.describe('Also return their personal link to the assessment.'),
	}),
	'registrations.delete': z.strictObject({ id: conferenceId, email: email }),
	'registrations.cancel': z.strictObject({ id: conferenceId, email: email }),
	'registrations.setWaitlistStatus': z
		.strictObject({
			conference_id: conferenceId,
			status: z.enum(['accepted', 'denied']),
			bmid: bmid.optional(),
			email: email.optional(),
		})
		.refine(person, ONE_PERSON),
	'registrations.checkIn': z.strictObject({
		conference_id: conferenceId,
		body: z
			.strictObject({ bmid: bmid.optional(), email: email.optional() })
			.refine(person, ONE_PERSON),
	}),
	'registrations.undoCheckIn': z.strictObject({
		conference_id: conferenceId,
		body: z
			.strictObject({ bmid: bmid.optional(), email: email.optional() })
			.refine(person, ONE_PERSON),
	}),
	'registrationLists.list': z.strictObject({
		conference_id: conferenceId,
		list_type: z
			.enum([
				'block_list',
				'allow_list',
				'block_except_list',
				'allow_except_list',
			])
			.describe(
				'block_except_list and allow_except_list are the exceptions to the other two.',
			),
		page: page,
		per_page: page,
	}),
	'registrationLists.add': z.strictObject({
		conference_id: conferenceId,
		list_type: z
			.enum([
				'block_list',
				'allow_list',
				'block_except_list',
				'allow_except_list',
			])
			.describe(
				'block_except_list and allow_except_list are the exceptions to the other two.',
			),
		emails: listedEmails,
	}),
	'registrationLists.remove': z.strictObject({
		conference_id: conferenceId,
		list_type: z
			.enum([
				'block_list',
				'allow_list',
				'block_except_list',
				'allow_except_list',
			])
			.describe(
				'block_except_list and allow_except_list are the exceptions to the other two.',
			),
		emails: listedEmails,
	}),
	'registrationLists.enable': z.strictObject({
		conference_id: conferenceId,
		list_type: z.enum(['block_list', 'allow_list']),
	}),
	'presenters.create': z.strictObject({
		body: z
			.strictObject({
				conference_id: conferenceId,
				presenter_email: email,
				name: z.string().min(1).describe('As people see it in the webinar.'),
				photo_url: publicUrl.optional(),
				presenter_first_name: z.string().optional(),
				presenter_last_name: z.string().optional(),
				bio: z.string().optional().describe("The presenter's bio."),
				title: z.string().optional().describe("The presenter's title."),
				display_on_landing_page: z
					.boolean()
					.optional()
					.describe('Show this presenter on the live page. Defaults to true.'),
				remove_bigmarker_contact_option: z
					.boolean()
					.optional()
					.describe('Remove BigMarker contact option. Defaults to true.'),
				show_on_networking_center: z
					.boolean()
					.optional()
					.describe(
						'Show this presenter on networking center. Defaults to true.',
					),
				show_chat_icon_in_booth_or_session_room: z
					.boolean()
					.optional()
					.describe(
						'Show chat icon for presenter in booth or session room. Defaults to true.',
					),
				presenter_company: z
					.string()
					.optional()
					.describe("The company shown on the presenter's profile."),
				bio2: z
					.string()
					.optional()
					.describe('A secondary biography, shown in addition to bio.'),
				linkedin: z
					.string()
					.optional()
					.describe(
						"The presenter's LinkedIn address. A value without a scheme is stored with https:// prepended.",
					),
				instagram: z
					.string()
					.optional()
					.describe(
						"The presenter's Instagram address. A value without a scheme is stored with https:// prepended.",
					),
				twitter: z
					.string()
					.optional()
					.describe(
						"The presenter's X (Twitter) profile. A bare handle such as janedoe is stored as https://twitter.com/janedoe; a value containing twitter.com or x.com keeps its own domain.",
					),
				facebook: z
					.string()
					.optional()
					.describe(
						"The presenter's Facebook page. A bare handle such as janedoe is stored as https://www.facebook.com/janedoe; a value containing facebook.com keeps its own domain.",
					),
				tiktok: z
					.string()
					.optional()
					.describe(
						"The presenter's TikTok address. A value without a scheme is stored with https:// prepended.",
					),
				website: z
					.string()
					.optional()
					.describe(
						"The presenter's website. A value without a scheme is stored with https:// prepended.",
					),
				show_in_live_room: z
					.boolean()
					.optional()
					.describe(
						'Show this presenter in the live session. Defaults to true.',
					),
				allow_attendee_to_private_chat: z
					.boolean()
					.optional()
					.describe(
						'Allow attendees to private message this presenter. Defaults to true.',
					),
				can_manage: z
					.boolean()
					.optional()
					.describe('Can the presenter manage the event?'),
				is_moderator: z
					.boolean()
					.optional()
					.describe(
						'Is the presenter the moderator and can access the host control panel?',
					),
				enter_as_attendee: z
					.boolean()
					.optional()
					.describe('Enter as attendee. Defaults to false.'),
				enable_individual: z
					.boolean()
					.optional()
					.describe(
						'Fine-tune presenter permissions to control access to features like screen sharing, camera, mic, and start/end webinar for individual presenters. Defaults to false.',
					),
				allow_to_share_screen: z
					.boolean()
					.optional()
					.describe('Allow presenter to present with screen share.'),
				allow_to_manage_files_slides: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to upload and manage presentation slides.',
					),
				allow_to_manage_video_playback: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to manage the playback experience of videos. This includes controls for volume, mute, and playback adjustments.',
					),
				allow_to_manage_audio_playback: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to manage the playback experience of audio files, such as MP3s. This includes controls for volume, mute, and playback adjustments.',
					),
				allow_to_manage_content_navigation_tab: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to toggle between different content formats using the buttons at the top of the content shared.',
					),
				allow_to_share_camera: z
					.boolean()
					.optional()
					.describe('Allow presenter to turn on their camera.'),
				allow_to_share_microphone: z
					.boolean()
					.optional()
					.describe('Allow presenter to turn on their microphone.'),
				allow_to_manage_secondary_camera: z
					.boolean()
					.optional()
					.describe('Allow presenter to turn on a secondary camera.'),
				allow_to_enable_realtime_preview: z
					.boolean()
					.optional()
					.describe(
						'Real-time preview allows you to see the stream in real time, but please note that it may require additional bandwidth.',
					),
				allow_to_mute_attendees: z
					.boolean()
					.optional()
					.describe(
						'Allow presenters to mute attendees and to always see camera boxes for attendees when they enable their microphone. Only for the guest presenter.',
					),
				allow_to_start_webinar: z
					.boolean()
					.optional()
					.describe('Allow presenter to start the webinar.'),
				allow_to_end_webinar: z
					.boolean()
					.optional()
					.describe('Allow presenter to end the webinar.'),
				allow_to_report_download: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to download webinar reports. Disable to restrict access.',
					),
				allow_to_custom_landing_page: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to change the values of the editor fields on the landing page.',
					),
				sync_breakout_room: z
					.boolean()
					.optional()
					.describe(
						"Add the presenter to the webinar's breakout rooms and keep the profile in sync. Defaults to false.",
					),
				send_presenter_invitation_email_on_create: z
					.boolean()
					.optional()
					.describe(
						'Email them the invitation with their link. Without this no email goes out.',
					),
				schedule_presenter_reminder_email_on_create: z
					.boolean()
					.optional()
					.describe(
						'Send them the reminders before the webinar. Without this they get none.',
					),
				add_to_channel_subscriber_list: z
					.boolean()
					.optional()
					.describe(
						'Also make them a subscriber of the channel, who can get its emails. Without this they are not added.',
					),
				new_to_bigmarker: z
					.boolean()
					.optional()
					.describe(
						'true for someone without a BigMarker account, who is refused otherwise. The plugin then sends a random first password, which nobody gets to see: they set their own with the link for a forgotten one. It needs presenter_first_name and presenter_last_name.',
					),
			})
			.refine(
				(v) =>
					!v.new_to_bigmarker ||
					(v.presenter_first_name && v.presenter_last_name),
				{
					path: ['presenter_first_name'],
					message:
						'A new account needs presenter_first_name and presenter_last_name',
				},
			),
	}),
	'presenters.list': z.strictObject({ conference_id: conferenceId }),
	'presenters.listConferences': z.strictObject({
		member_id: segment.describe('The member_id, from presenters.list.'),
		channel_id: channelId,
	}),
	'presenters.update': z.strictObject({
		presenter_id: code.describe('The presenter_id, from presenters.list.'),
		body: z
			.strictObject({
				name: z.string().min(1).optional(),
				photo_url: publicUrl.optional(),
				bio: z.string().optional().describe("The presenter's bio."),
				title: z.string().optional().describe("The presenter's title."),
				display_on_landing_page: z
					.boolean()
					.optional()
					.describe('Show this presenter on the live page.'),
				remove_bigmarker_contact_option: z
					.boolean()
					.optional()
					.describe('Remove BigMarker contact option.'),
				show_on_networking_center: z
					.boolean()
					.optional()
					.describe('Show this presenter on networking center.'),
				show_chat_icon_in_booth_or_session_room: z
					.boolean()
					.optional()
					.describe('Show chat icon for presenter in booth or session room.'),
				presenter_company: z
					.string()
					.optional()
					.describe("The company shown on the presenter's profile."),
				bio2: z
					.string()
					.optional()
					.describe('A secondary biography, shown in addition to bio.'),
				linkedin: z
					.string()
					.optional()
					.describe(
						"The presenter's LinkedIn address. A value without a scheme is stored with https:// prepended.",
					),
				instagram: z
					.string()
					.optional()
					.describe(
						"The presenter's Instagram address. A value without a scheme is stored with https:// prepended.",
					),
				twitter: z
					.string()
					.optional()
					.describe(
						"The presenter's X (Twitter) profile. A bare handle such as janedoe is stored as https://twitter.com/janedoe; a value containing twitter.com or x.com keeps its own domain.",
					),
				facebook: z
					.string()
					.optional()
					.describe(
						"The presenter's Facebook page. A bare handle such as janedoe is stored as https://www.facebook.com/janedoe; a value containing facebook.com keeps its own domain.",
					),
				tiktok: z
					.string()
					.optional()
					.describe(
						"The presenter's TikTok address. A value without a scheme is stored with https:// prepended.",
					),
				website: z
					.string()
					.optional()
					.describe(
						"The presenter's website. A value without a scheme is stored with https:// prepended.",
					),
				show_in_live_room: z
					.boolean()
					.optional()
					.describe(
						'Show this presenter in the live session. Defaults to true.',
					),
				allow_attendee_to_private_chat: z
					.boolean()
					.optional()
					.describe(
						'Allow attendees to private message this presenter. Defaults to true.',
					),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'presenters.setRights': z.strictObject({
		presenter_id: code.describe('The presenter_id, from presenters.list.'),
		body: z
			.strictObject({
				can_manage: z
					.boolean()
					.optional()
					.describe('Can the presenter manage the event?'),
				is_moderator: z
					.boolean()
					.optional()
					.describe(
						'Is the presenter the moderator and can access the host control panel?',
					),
				enter_as_attendee: z
					.boolean()
					.optional()
					.describe('Enter as attendee.'),
				enable_individual: z
					.boolean()
					.optional()
					.describe(
						'Fine-tune presenter permissions to control access to features like screen sharing, camera, mic, and start/end webinar for individual presenters. Defaults to false.',
					),
				allow_to_share_screen: z
					.boolean()
					.optional()
					.describe('Allow presenter to present with screen share.'),
				allow_to_manage_files_slides: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to upload and manage presentation slides.',
					),
				allow_to_manage_video_playback: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to manage the playback experience of videos. This includes controls for volume, mute, and playback adjustments.',
					),
				allow_to_manage_audio_playback: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to manage the playback experience of audio files, such as MP3s. This includes controls for volume, mute, and playback adjustments.',
					),
				allow_to_manage_content_navigation_tab: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to toggle between different content formats using the buttons at the top of the content shared.',
					),
				allow_to_share_camera: z
					.boolean()
					.optional()
					.describe('Allow presenter to turn on their camera.'),
				allow_to_share_microphone: z
					.boolean()
					.optional()
					.describe('Allow presenter to turn on their microphone.'),
				allow_to_manage_secondary_camera: z
					.boolean()
					.optional()
					.describe('Allow presenter to turn on a secondary camera.'),
				allow_to_enable_realtime_preview: z
					.boolean()
					.optional()
					.describe(
						'Real-time preview allows you to see the stream in real time, but please note that it may require additional bandwidth.',
					),
				allow_to_mute_attendees: z
					.boolean()
					.optional()
					.describe(
						'Allow presenters to mute attendees and to always see camera boxes for attendees when they enable their microphone. Only for the guest presenter.',
					),
				allow_to_start_webinar: z
					.boolean()
					.optional()
					.describe('Allow presenter to start the webinar.'),
				allow_to_end_webinar: z
					.boolean()
					.optional()
					.describe('Allow presenter to end the webinar.'),
				allow_to_report_download: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to download webinar reports. Disable to restrict access.',
					),
				allow_to_custom_landing_page: z
					.boolean()
					.optional()
					.describe(
						'Allow presenter to change the values of the editor fields on the landing page.',
					),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'presenters.delete': z.strictObject({
		presenter_id: code.describe('The presenter_id, from presenters.list.'),
	}),
	'polls.create': z.strictObject({
		body: pollFields
			.extend({ conference_id: conferenceId, question: poll.question })
			.refine(
				(v) =>
					v.selection_method === 'short_answer' ||
					v.selection_method === 'score' ||
					v.choices !== undefined,
				{ path: ['choices'], message: 'Give the answers people can pick' },
			),
	}),
	'polls.update': z.strictObject({
		body: pollFields
			.extend({
				poll_id: segment.describe('From polls.create.'),
				allow_answer_poll_on_landing_page: z.boolean().optional(),
			})
			.refine(({ poll_id: _, ...v }) => hasChange(v), NO_CHANGE),
	}),
	'polls.setState': z.strictObject({
		body: z.strictObject({
			poll_ids: idList,
			action: z.enum(['open', 'close', 'reopen']),
			conference_id: conferenceId.optional(),
		}),
	}),
	'polls.delete': z.strictObject({
		body: z.strictObject({ poll_id: segment }),
	}),
	'polls.updateChoice': z.strictObject({
		choice_id: code.describe('The id of the answer, from polls.create.'),
		body: z.strictObject({ poll_id: segment, choice_title: z.string().min(1) }),
	}),
	'polls.deleteChoice': z.strictObject({
		choice_id: code.describe('The id of the answer, from polls.create.'),
		body: z.strictObject({ poll_id: segment }),
	}),
	'categories.create': z.strictObject({
		body: z.strictObject({
			channel_id: channelId,
			category_name: z.string().min(1),
		}),
	}),
	'categories.delete': z.strictObject({
		body: z.strictObject({
			channel_id: channelId,
			category_name: z.string().min(1),
		}),
	}),
	'categories.addConference': z.strictObject({
		body: z.strictObject({
			channel_id: channelId,
			category_name: z.string().min(1),
			conference_id: conferenceId,
		}),
	}),
	'categories.removeConference': z.strictObject({
		body: z.strictObject({
			channel_id: channelId,
			category_name: z.string().min(1),
			conference_id: conferenceId,
		}),
	}),
	'meetingSpaces.create': z.strictObject({
		body: z.strictObject({
			channel_id: channelId,
			auto_share_camera: z
				.boolean()
				.optional()
				.describe(
					'Sets whether MeetingSpace guests are prompted for microphone and camera on entry. Defaults to: true.',
				),
			display_dial_in: z
				.boolean()
				.optional()
				.describe(
					'Sets whether dial-in information is listed inside of MeetingSpace. Defaults to false.',
				),
			logo: publicUrl
				.optional()
				.describe('A URL to an image for the MeetingSpace logo.'),
			logo_url: publicUrl
				.optional()
				.describe(
					'A URL that users will be directed to when they click on the MeetingSpace logo.',
				),
			background_image: publicUrl
				.optional()
				.describe('A URL to an image for the MeetingSpace background.'),
			preview_image: publicUrl
				.optional()
				.describe('A URL to an image shown when sharing the MeetingSpace URL.'),
			first_name: z
				.string()
				.optional()
				.describe('First Name of the MeetingSpace Owner.'),
			last_name: z
				.string()
				.optional()
				.describe('Last name of the MeetingSpace Owner.'),
			meeting_style: z.enum(['Classic', 'New_experience']).optional(),
			email: email.optional().describe('The owner.'),
			title: z.string().min(1).max(70),
			url: z
				.string()
				.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/i)
				.describe(
					'The first part of its address: your-name gives your-name.meetingspace.io.',
				),
			knock_to_enter: z
				.enum(['Open', 'Closed'])
				.describe(
					'Open lets anyone with the address walk in. BigMarker takes Open when nothing is said, so this has to be given.',
				),
		}),
	}),
	'meetingSpaces.get': z.strictObject({ meeting_space_id: code }),
	'meetingSpaces.update': z.strictObject({
		meeting_space_id: code,
		body: z.strictObject({
			auto_share_camera: z
				.boolean()
				.optional()
				.describe(
					'Sets whether MeetingSpace guests are prompted for microphone and camera on entry. Defaults to: true.',
				),
			display_dial_in: z
				.boolean()
				.optional()
				.describe(
					'Sets whether dial-in information is listed inside of MeetingSpace. Defaults to false.',
				),
			logo: publicUrl
				.optional()
				.describe('A URL to an image for the MeetingSpace logo.'),
			logo_url: publicUrl
				.optional()
				.describe(
					'A URL that users will be directed to when they click on the MeetingSpace logo.',
				),
			background_image: publicUrl
				.optional()
				.describe('A URL to an image for the MeetingSpace background.'),
			preview_image: publicUrl
				.optional()
				.describe('A URL to an image shown when sharing the MeetingSpace URL.'),
			first_name: z
				.string()
				.optional()
				.describe('First Name of the MeetingSpace Owner.'),
			last_name: z
				.string()
				.optional()
				.describe('Last name of the MeetingSpace Owner.'),
			meeting_style: z.enum(['Classic', 'New_experience']).optional(),
			email: email.optional().describe('The owner.'),
			title: z.string().min(1).max(70),
			url: z
				.string()
				.regex(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/i)
				.describe(
					'The first part of its address: your-name gives your-name.meetingspace.io.',
				),
			knock_to_enter: z
				.enum(['Open', 'Closed'])
				.describe(
					'Open lets anyone with the address walk in. BigMarker takes Open when nothing is said, so this has to be given.',
				),
		}),
	}),
	'automations.list': z.strictObject({ conference_id: conferenceId }),
	'automations.createAttendanceMonitor': z.strictObject({
		body: z.strictObject({
			id: conferenceId,
			monitor_state: z.enum(['enable', 'disable']),
			hour: whole(0),
			min: whole(0, 59),
			sec: whole(0, 59),
			after_before: z
				.enum(['before', 'after'])
				.describe('Before or after the start.'),
		}),
	}),
	'reports.attendees': z.strictObject({
		conference_id: conferenceId,
		show_chat: z
			.boolean()
			.optional()
			.describe('Also return their chat messages.'),
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.registrations': z.strictObject({
		conference_id: conferenceId,
		watched_on_demand: z
			.boolean()
			.optional()
			.describe('Only people who watched the recording.'),
		attended_live: z
			.boolean()
			.optional()
			.describe('Only people who came live.'),
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.liveAttendees': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.noShows': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.onDemandAttendees': z.strictObject({
		conference_id: conferenceId,
		registration_range_start: moment
			.optional()
			.describe(
				'Filter attendees who registered on or after this date/time. Example: 2025-01-01T00:00:00Z.',
			),
		registration_range_end: moment
			.optional()
			.describe(
				'Filter attendees who registered on or before this date/time. Example: 2025-01-31T23:59:59Z.',
			),
		certificate_qualification_range_start: moment
			.optional()
			.describe(
				'Filter attendees who earned their certificate on or after this date/time. Example: 2025-01-01T00:00:00Z.',
			),
		certificate_qualification_range_end: moment
			.optional()
			.describe(
				'Filter attendees who earned their certificate on or before this date/time. Example: 2025-01-31T23:59:59Z.',
			),
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.chats': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.questions': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.summary': z.strictObject({ conference_id: conferenceId }),
	'reports.enterExitLog': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.presenterEngagement': z.strictObject({
		conference_id: conferenceId,
	}),
	'reports.attendanceMonitor': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.polls': z.strictObject({ conference_id: conferenceId }),
	'reports.offers': z.strictObject({ conference_id: conferenceId }),
	'reports.reactions': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.assessments': z.strictObject({
		conference_id: conferenceId,
		current_page: page.describe('Which page to return.'),
		per_page: page,
	}),
	'reports.handoutDownloads': z.strictObject({ conference_id: conferenceId }),
	'reports.dialIns': z.strictObject({ conference_id: conferenceId }),
	'reports.survey': z.strictObject({
		conference_id: conferenceId,
		created_since: unixTime
			.optional()
			.describe('Only answers since then, in seconds.'),
	}),
	'reports.refresh': z.strictObject({ conference_id: conferenceId }),
	'emails.getAnalytics': z.strictObject({
		custom_email_id: code.describe(
			'The id of an email, from emails.getStatistics.',
		),
		date_start: unixMillis.optional(),
		date_end: unixMillis.optional(),
		action_type: z
			.enum(['all', 'delivered', 'opened', 'clicked', 'suppressed'])
			.optional(),
		current_page: page,
		per_page: page,
	}),
	'emails.listSuppressed': z.strictObject({
		custom_email_id: code.describe(
			'The id of an email, from emails.getStatistics.',
		),
	}),
	'emails.getStatistics': z
		.strictObject({
			conference_id: conferenceId.optional(),
			custom_email_id: segment.optional(),
		})
		.refine(
			(v) => v.conference_id !== undefined || v.custom_email_id !== undefined,
			{
				path: ['conference_id'],
				message: 'Give a conference_id or a custom_email_id',
			},
		),
};
export const bigmarkerEndpointOutputSchemas = {
	'channels.list': z.looseObject({ channels: z.array(channel) }),
	'channels.get': channel,
	'channels.listSubchannels': z.looseObject({ channels: z.array(channel) }),
	'channels.listConferences': z.looseObject({
		conferences: z.array(conference),
	}),
	'channels.listStats': z.looseObject({
		current_page: numeric.nullish(),
		per_page: numeric.nullish(),
		total_pages: numeric.nullish(),
		total_entries: numeric.nullish(),
		conferences: z.array(statRow),
	}),
	'channels.listAuditLogs': z.looseObject({
		admin_logins: z
			.array(
				z.looseObject({
					result: z.string().nullish(),
					ip_address: z.string().nullish(),
					attempted_username: z.string().nullish(),
					error_message: z.json().nullish(),
					logged_at: z.string().nullish(),
					member: z
						.looseObject({
							bmid: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		admin_invitations: z
			.array(
				z.looseObject({
					invitation_id: reference.nullish(),
					email: z.string().nullish(),
					name: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					role_type: z.string().nullish(),
					status: z.string().nullish(),
					clicked: z.boolean().nullish(),
					open_flag: z.boolean().nullish(),
					open_date: z.string().nullish(),
					invited_at: z.string().nullish(),
					invited_by: z
						.looseObject({
							bmid: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		channel_logs: z
			.array(
				z.looseObject({
					logged_at: z.string().nullish(),
					details: z
						.looseObject({
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							admin_id: reference.nullish(),
							role: z.string().nullish(),
							removal_type: z.string().nullish(),
						})
						.nullish(),
					removed_by: z
						.looseObject({
							bmid: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		current_page: numeric.nullish(),
		per_page: numeric.nullish(),
		total_pages: numeric.nullish(),
		total_entries: numeric.nullish(),
		conferences: z
			.array(
				z.looseObject({
					conference_id: reference.nullish(),
					title: z.string().nullish(),
					start_time: z.string().nullish(),
					edit_logs: z
						.array(
							z.looseObject({
								title: z.string().nullish(),
								changed_at: z.string().nullish(),
								description: z.string().nullish(),
								changed_by: z
									.looseObject({
										first_name: z.string().nullish(),
										last_name: z.string().nullish(),
										email: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'channels.listLogins': z.looseObject({
		channels: z
			.array(
				z.looseObject({ id: reference.nullish(), label: z.string().nullish() }),
			)
			.nullish(),
		from: z.string().nullish(),
		to: z.string().nullish(),
		time_zone: z.string().nullish(),
		rows: z
			.array(
				z.looseObject({
					bmid: z.string().nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					webinar_id: reference.nullish(),
					webinar_title: z.string().nullish(),
					logged_in_at: z.string().nullish(),
				}),
			)
			.nullish(),
		unique_users: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		generated_at: z.string().nullish(),
	}),
	'channels.listSubscribers': z.looseObject({
		subscribers: z.array(subscriber),
	}),
	'channels.listBlocked': z.looseObject({
		current_page: numeric.nullish(),
		per_page: numeric.nullish(),
		total_pages: numeric.nullish(),
		total_entries: numeric.nullish(),
		list_data: z.array(listEntry),
	}),
	'channels.createSubchannel': channel,
	'channels.deleteSubchannel': z.null(),
	'channels.addSubscriber': subscriber,
	'channels.removeSubscriber': z.null(),
	'channels.deletePersonData': z.null(),
	'channels.addToList': z.null(),
	'channels.removeFromList': z.null(),
	'admins.list': z.array(admin),
	'admins.create': admin,
	'admins.update': admin,
	'admins.delete': z.null(),
	'conferences.list': conferencePage,
	'conferences.get': conference,
	'conferences.search': z.array(conference),
	'conferences.listSessions': conferencePage,
	'conferences.listRecurring': z.array(conference),
	'conferences.listCustomFields': z.array(customField),
	'conferences.getIntegrationSettings': z.looseObject({
		integration_type: z.string().nullish(),
		export_lead_settings: z
			.looseObject({
				selected_salesforce_campaign_name: z.string().nullish(),
				selected_salesforce_campaign_id: reference.nullish(),
			})
			.nullish(),
		export_contact_settings: z
			.looseObject({
				selected_salesforce_campaign_name: z.string().nullish(),
				selected_salesforce_campaign_id: reference.nullish(),
			})
			.nullish(),
	}),
	'conferences.listPresenterActivity': z.looseObject({
		activity_logs: z.array(
			z.looseObject({
				activity_type: z.string().nullish(),
				timestamp: z.string().nullish(),
				performed_by: z.string().nullish(),
			}),
		),
	}),
	'conferences.create': conference,
	'conferences.update': conference,
	'conferences.setWebhooks': conference,
	'conferences.cancel': z.looseObject({
		conference_id: reference,
		status: z.string(),
	}),
	'conferences.delete': z.null(),
	'conferences.createEntryLink': z.looseObject({
		enter_token: z.string().nullish(),
		enter_uri: z.string(),
	}),
	'files.add': z.looseObject({
		success: z.string().nullish(),
		id: reference,
		file_type: z.string().nullish(),
	}),
	'files.delete': z.null(),
	'handouts.create': handout,
	'handouts.list': z.array(handout),
	'handouts.update': handout,
	'handouts.delete': z.null(),
	'recordings.getStatus': z.looseObject({
		published: z.boolean().nullish(),
		download_ready: z.boolean().nullish(),
		conference_url: z.string().nullish(),
		recording_status: z.string().nullish(),
		speech_transcript_status: z.string().nullish(),
		speech_transcript_url: z.string().nullish(),
	}),
	'recordings.publish': z.looseObject({ published_status: z.string() }),
	'recordings.unpublish': z.looseObject({ published_status: z.string() }),
	'recordings.listViews': z.looseObject({
		recording_views: z.array(
			z.looseObject({
				id: reference.nullish(),
				bmid: z.string().nullish(),
				conference_id: reference.nullish(),
				created_at: z.string().nullish(),
				watch_duration: numeric.nullish(),
			}),
		),
	}),
	'series.create': z.looseObject({ series_url: z.string() }),
	'series.update': z.looseObject({ series_url: z.string() }),
	'series.addSessions': z.null(),
	'series.removeSessions': z.null(),
	'registrations.list': z.looseObject({ registrations: z.array(registration) }),
	'registrations.listWithFields': z.looseObject({
		total_count: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		registrations: z.array(registration),
	}),
	'registrations.listCheckedIn': z.looseObject({
		current_page: numeric.nullish(),
		per_page: numeric.nullish(),
		total_pages: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_count: numeric.nullish(),
		registrations: z.array(registration),
	}),
	'registrations.listForChannel': z.looseObject({
		registrations: z.array(registration),
	}),
	'registrations.listConferences': z.looseObject({
		conferences: z.array(z.string()),
		page: numeric.nullish(),
		page_count: numeric.nullish(),
		total_count: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
	}),
	'registrations.revealJoinLink': z.object({
		links: z
			.array(
				z.object({
					conference_id: reference.nullish(),
					conference_title: z.string().nullish(),
					enter_url: z.string(),
				}),
			)
			.min(1),
	}),
	'registrations.getStatus': z.looseObject({ registration_status: z.string() }),
	'registrations.create': z.looseObject({
		conference_url: z.string().nullish(),
		assessment_url: z.string().nullish(),
		conference_registration: z.json().optional(),
	}),
	'registrations.createOrUpdate': z.looseObject({
		conference_url: z.string().nullish(),
		assessment_url: z.string().nullish(),
		conference_registration: z.json().optional(),
	}),
	'registrations.delete': z.null(),
	'registrations.cancel': z.looseObject({
		registration_id: reference.nullish(),
		email: z.string().nullish(),
		registration_status: z.string(),
	}),
	'registrations.setWaitlistStatus': z.looseObject({
		registration_id: reference.nullish(),
		email: z.string().nullish(),
		bmid: z.string().nullish(),
		waitlist_status: z.string(),
		registration_status: z.string().nullish(),
	}),
	'registrations.checkIn': z.looseObject({
		status: z.string(),
		member_email: z.string().nullish(),
		bmid: z.string().nullish(),
	}),
	'registrations.undoCheckIn': z.looseObject({
		status: z.string(),
		member_email: z.string().nullish(),
		bmid: z.string().nullish(),
	}),
	'registrationLists.list': z.looseObject({
		current_page: numeric.nullish(),
		per_page: numeric.nullish(),
		total_pages: numeric.nullish(),
		total_entries: numeric.nullish(),
		list: z.array(listEntry),
	}),
	'registrationLists.add': z.looseObject({
		list: z.array(
			z.looseObject({
				email: z.string().nullish(),
				created_at: z.string().nullish(),
			}),
		),
	}),
	'registrationLists.remove': z.null(),
	'registrationLists.enable': z.looseObject({
		block_list: z.string(),
		allow_list: z.string(),
	}),
	'presenters.create': presenter,
	'presenters.list': z.looseObject({ presenters: z.array(presenter) }),
	'presenters.listConferences': z.looseObject({
		conferences: z.array(conference),
	}),
	'presenters.update': presenter,
	'presenters.setRights': presenter,
	'presenters.delete': z.null(),
	'polls.create': pollRecord,
	'polls.update': pollRecord,
	'polls.setState': z.looseObject({
		status: z.string(),
		message: z.string().nullish(),
	}),
	'polls.delete': z.null(),
	'polls.updateChoice': z.null(),
	'polls.deleteChoice': z.null(),
	'categories.create': z.looseObject({
		category: z.looseObject({
			name: z.string().nullish(),
			club: z.string().nullish(),
		}),
	}),
	'categories.delete': z.null(),
	'categories.addConference': z.looseObject({
		category: z.looseObject({
			name: z.string().nullish(),
			club: z.string().nullish(),
		}),
	}),
	'categories.removeConference': z.null(),
	'meetingSpaces.create': meetingSpace,
	'meetingSpaces.get': meetingSpace,
	'meetingSpaces.update': meetingSpace,
	'automations.list': z.looseObject({
		automations: z.array(
			z.looseObject({
				id: reference.nullish(),
				title: z.string().nullish(),
				type: z.string().nullish(),
				time: z.string().nullish(),
				time_desc: z.string().nullish(),
			}),
		),
	}),
	'automations.createAttendanceMonitor': z.null(),
	'reports.attendees': z.looseObject({
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		total_entries: numeric.nullish(),
		attendees: z.array(attendee),
	}),
	'reports.registrations': z.looseObject({
		registrations: z.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				BMID: z.string().nullish(),
				coupon: z.string().nullish(),
				registration_date: z.string().nullish(),
				country: z.string().nullish(),
				time_zone: z.string().nullish(),
				active_consent: z.string().nullish(),
				traffic_source: z.string().nullish(),
				referral_domain: z.string().nullish(),
				tracking_code: z.string().nullish(),
				watched_on_demand: z.string().nullish(),
				on_demand_duration: z.string().nullish(),
				duration: z.string().nullish(),
				engaged: z.string().nullish(),
				chats: numeric.nullish(),
				qa: numeric.nullish(),
				polls: numeric.nullish(),
				polls_info: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							answer: z.string().nullish(),
						}),
					)
					.nullish(),
				rating: numeric.nullish(),
				comment: z.string().nullish(),
				banned: z.string().nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				recording_duration: z.string().nullish(),
			}),
		),
	}),
	'reports.liveAttendees': z.looseObject({
		attendees: z.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				BMID: z.string().nullish(),
				coupon: z.string().nullish(),
				registration_date: z.string().nullish(),
				country: z.string().nullish(),
				time_zone: z.string().nullish(),
				active_consent: z.string().nullish(),
				traffic_source: z.string().nullish(),
				referral_domain: z.string().nullish(),
				tracking_code: z.string().nullish(),
				watched_on_demand: z.string().nullish(),
				on_demand_duration: z.string().nullish(),
				duration: z.string().nullish(),
				engaged: z.string().nullish(),
				chats: numeric.nullish(),
				qa: numeric.nullish(),
				polls: numeric.nullish(),
				polls_info: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							answer: z.string().nullish(),
						}),
					)
					.nullish(),
				rating: numeric.nullish(),
				comment: z.string().nullish(),
				banned: z.string().nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				recording_duration: z.string().nullish(),
				enter_time: z.string().nullish(),
				exit_time: z.string().nullish(),
				OS: z.string().nullish(),
				browser: z.string().nullish(),
				downloaded: numeric.nullish(),
				handout_name: z.array(z.string()).nullish(),
			}),
		),
	}),
	'reports.noShows': z.looseObject({
		registrations: z.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				BMID: z.string().nullish(),
				coupon: z.string().nullish(),
				registration_date: z.string().nullish(),
				country: z.string().nullish(),
				time_zone: z.string().nullish(),
				active_consent: z.string().nullish(),
				traffic_source: z.string().nullish(),
				referral_domain: z.string().nullish(),
				tracking_code: z.string().nullish(),
				watched_on_demand: z.string().nullish(),
				on_demand_duration: z.string().nullish(),
				duration: z.string().nullish(),
				engaged: z.string().nullish(),
				chats: numeric.nullish(),
				qa: numeric.nullish(),
				polls: numeric.nullish(),
				polls_info: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							answer: z.string().nullish(),
						}),
					)
					.nullish(),
				rating: numeric.nullish(),
				comment: z.string().nullish(),
				banned: z.string().nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				recording_duration: z.string().nullish(),
			}),
		),
	}),
	'reports.onDemandAttendees': z.looseObject({
		attendees: z.array(
			z.looseObject({
				id: reference.nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				BMID: z.string().nullish(),
				coupon: z.string().nullish(),
				registration_date: z.string().nullish(),
				country: z.string().nullish(),
				time_zone: z.string().nullish(),
				active_consent: z.string().nullish(),
				traffic_source: z.string().nullish(),
				referral_domain: z.string().nullish(),
				tracking_code: z.string().nullish(),
				duration: z.string().nullish(),
				engaged: z.string().nullish(),
				chats: numeric.nullish(),
				qa: numeric.nullish(),
				polls: numeric.nullish(),
				polls_info: z
					.array(
						z.looseObject({
							question: z.string().nullish(),
							answer: z.string().nullish(),
						}),
					)
					.nullish(),
				rating: numeric.nullish(),
				comment: z.string().nullish(),
				banned: z.string().nullish(),
				custom_fields: z.record(z.string(), z.json()).nullish(),
				recording_duration: z.string().nullish(),
				enter_time: z.string().nullish(),
				exit_time: z.string().nullish(),
				OS: z.string().nullish(),
				browser: z.string().nullish(),
				downloaded: numeric.nullish(),
				handout_name: z.array(z.string()).nullish(),
				watched: z.string().nullish(),
				view_start_time: z.string().nullish(),
				on_demand_duration: z.string().nullish(),
				live_duration: z.json().nullish(),
				qualified_for_certificates: z
					.array(
						z.looseObject({
							certificate_id: reference.nullish(),
							certificate_title: z.string().nullish(),
							qualified_at: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'reports.chats': z.looseObject({
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		chats: z.array(
			z.looseObject({
				bmid: z.string().nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				chat: z.string().nullish(),
				sendtime: z.string().nullish(),
			}),
		),
	}),
	'reports.questions': z.looseObject({
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		q_and_a: z.array(
			z.looseObject({
				bmid: z.string().nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				q_and_a: z.string().nullish(),
				sendtime: z.string().nullish(),
				responses: z.array(z.json()).nullish(),
			}),
		),
	}),
	'reports.summary': z.looseObject({
		total_live_minutes_watched: numeric.nullish(),
		creator_name: z.string().nullish(),
		creator_email: z.string().nullish(),
		webinar_created_at: z.string().nullish(),
	}),
	'reports.enterExitLog': z.looseObject({
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		activities: z.array(
			z.looseObject({
				bmid: z.string().nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				activity_type: z.string().nullish(),
				time: z.string().nullish(),
			}),
		),
	}),
	'reports.presenterEngagement': z.looseObject({
		activities: z.array(
			z.looseObject({
				bmid: z.string().nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				engaged: numeric.nullish(),
				chat_count: numeric.nullish(),
				handout_count: numeric.nullish(),
				qa_posted_count: numeric.nullish(),
				qa_responded_count: numeric.nullish(),
				enter_exit_log: z
					.array(
						z.looseObject({
							bmid: z.string().nullish(),
							email: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							activity_type: z.string().nullish(),
							time: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'reports.attendanceMonitor': z.looseObject({
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		activities: z.array(
			z.looseObject({
				bmid: z.string().nullish(),
				email: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				activity_type: z.string().nullish(),
				time: z.string().nullish(),
			}),
		),
	}),
	'reports.polls': z.looseObject({
		poll_count: numeric.nullish(),
		poll_response_rate: numeric.nullish(),
		polls: z.array(
			z.looseObject({
				id: reference.nullish(),
				question: z.string().nullish(),
				poll_responses: z
					.array(
						z.looseObject({
							fist_name: z.string().nullish(),
							last_name: z.string().nullish(),
							bmid: z.string().nullish(),
							email: z.string().nullish(),
							choice: z.string().nullish(),
							time: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'reports.offers': z.looseObject({
		cta_pop_up_count: numeric.nullish(),
		cta_pop_up_clicked_count: numeric.nullish(),
		cta_pop_up_clicked_rate: numeric.nullish(),
		offers: z.array(
			z.looseObject({
				id: reference.nullish(),
				offer_name: z.string().nullish(),
				offer_data: z
					.array(
						z.looseObject({
							full_name: z.string().nullish(),
							first_name: z.string().nullish(),
							last_name: z.string().nullish(),
							bmid: z.string().nullish(),
							email: z.string().nullish(),
							source: z.string().nullish(),
							time: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'reports.reactions': z.looseObject({
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		reactions: z.array(
			z.looseObject({
				bmid: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				emoji: z.string().nullish(),
				timestamp: z.string().nullish(),
			}),
		),
	}),
	'reports.assessments': z.looseObject({
		per_page: numeric.nullish(),
		current_page: numeric.nullish(),
		total_entries: numeric.nullish(),
		total_pages: numeric.nullish(),
		results: z.array(
			z.looseObject({
				bmid: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				assessment_score: numeric.nullish(),
				passed_assessment: z.boolean().nullish(),
				assessment_attempts: numeric.nullish(),
				assessment_response_time: z.string().nullish(),
				qualified_for_assessment: z.boolean().nullish(),
				assessment_responses: z
					.array(
						z.looseObject({
							question_id: reference.nullish(),
							question: z.string().nullish(),
							answer: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'reports.handoutDownloads': z.union([
		z.array(
			z.looseObject({
				email: z.string().nullish(),
				download: z.string().nullish(),
				member_name: z.string().nullish(),
				handout_name: z.string().nullish(),
			}),
		),
		z.looseObject({
			email: z.string().nullish(),
			download: z.string().nullish(),
			member_name: z.string().nullish(),
			handout_name: z.string().nullish(),
		}),
	]),
	'reports.dialIns': z.union([
		z.array(
			z.looseObject({
				number_called: z.string().nullish(),
				first_name: z.string().nullish(),
				last_name: z.string().nullish(),
				email: z.string().nullish(),
				bmid: z.string().nullish(),
				called_start_time: z.string().nullish(),
				called_duration: z.string().nullish(),
				role: z.string().nullish(),
			}),
		),
		z.looseObject({
			number_called: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			bmid: z.string().nullish(),
			called_start_time: z.string().nullish(),
			called_duration: z.string().nullish(),
			role: z.string().nullish(),
		}),
	]),
	'reports.survey': z.union([
		z.array(
			z.looseObject({
				question_id: reference.nullish(),
				question_title: z.string().nullish(),
				answer_type: z.string().nullish(),
				choice_type: z.string().nullish(),
				responses: z
					.array(
						z.looseObject({
							review_response: z.string().nullish(),
							review: z
								.looseObject({
									created_at: z.string().nullish(),
									email: z.string().nullish(),
									name: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		z.looseObject({
			question_id: reference.nullish(),
			question_title: z.string().nullish(),
			answer_type: z.string().nullish(),
			choice_type: z.string().nullish(),
			responses: z
				.array(
					z.looseObject({
						review_response: z.string().nullish(),
						review: z
							.looseObject({
								created_at: z.string().nullish(),
								email: z.string().nullish(),
								name: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	]),
	'reports.refresh': z.looseObject({ status: z.string() }),
	'emails.getAnalytics': z.looseObject({
		current_page: numeric.nullish(),
		per_page: numeric.nullish(),
		total_pages: numeric.nullish(),
		total_entries: numeric.nullish(),
	}),
	'emails.listSuppressed': z.union([
		z.array(
			z.looseObject({
				recipient: z.string().nullish(),
				action_type: z.string().nullish(),
				action_time: z.string().nullish(),
			}),
		),
		z.looseObject({
			recipient: z.string().nullish(),
			action_type: z.string().nullish(),
			action_time: z.string().nullish(),
		}),
	]),
	'emails.getStatistics': z.looseObject({
		data: z.array(
			z.looseObject({
				email_type: z.string().nullish(),
				email_list: z
					.array(
						z.looseObject({
							id: reference.nullish(),
							sent_to: numeric.nullish(),
							delivery_rate: numeric.nullish(),
							bounce_rate: numeric.nullish(),
							open_rate: numeric.nullish(),
							click_rate: numeric.nullish(),
							unsubscribe_rate: numeric.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
};
