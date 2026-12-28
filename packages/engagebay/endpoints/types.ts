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
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
// Every ID here is a whole number. Replies write it as a number, examples also as text.
const recordId = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/),
]);
const mailInPath = email.refine((v) => !/[\\/%?#]/.test(v));
// The name stands in the path, so nothing that could lead to another route.
const productName = z
	.string()
	.regex(/^[^\s\\/%?#](?:[^\\/%?#\x00-\x1f\x7f]*[^\s\\/%?#])?$/)
	.refine((v) => !/^\.{1,2}$/.test(v));
// The same field is in seconds in one call and in milliseconds in the next. A number
// of the other size would be a date in another century, so it is refused.
const seconds = z
	.union([z.number().int(), z.string().regex(/^\d+$/)])
	.refine(
		(v) => Number(v) >= 1e9 && Number(v) < 1e10,
		'Give the time in seconds, with 10 digits',
	);
const millis = z
	.union([z.number().int(), z.string().regex(/^\d+$/)])
	.refine(
		(v) => Number(v) >= 1e12 && Number(v) < 1e13,
		'Give the time in milliseconds, with 13 digits',
	);
const sortKey = z.enum([
	'created_time',
	'-created_time',
	'updated_time',
	'-updated_time',
]);
const tag = z
	.string()
	.regex(/^\p{L}[\p{L}\p{M}\p{N}_ ]*$/u)
	.describe(
		'Starts with a letter. Only letters, digits, spaces and underscores.',
	);
const SUBTYPES: Record<string, string[]> = {
	email: ['primary', 'secondary'],
	phone: ['work', 'home', 'mobile', 'home_fax', 'work_fax', 'other'],
	website: [
		'url',
		'skype',
		'twitter',
		'linkedin',
		'facebook',
		'xing',
		'feed',
		'google-plus',
		'flickr',
		'github',
		'youtube',
	],
};
// These belong to the record itself and are no properties. Consent is one of them, and it
// is not for a plain update to touch.
const OF_THE_RECORD = [
	'id',
	'status',
	'unsubscribelist',
	'emailbouncestatus',
	'emailproperties',
	'sources',
	'subscribed_on',
	'listids',
	'broadcastids',
	'tags',
	'score',
	'owner',
	'owner_id',
	'companyids',
	'contactids',
];
const isObject = (text: string) => {
	try {
		const value = JSON.parse(text);
		return typeof value === 'object' && value !== null && !Array.isArray(value);
	} catch {
		return false;
	}
};
const property = z
	.strictObject({
		name: z
			.string()
			.min(1)
			.describe(
				'The name of the field. Of a field that people added, take it from customFields.list.',
			),
		value: z
			.string()
			.describe(
				'Always text, also for a number, true or false. A date goes in the date format of the user the key belongs to. An address is JSON text, such as {"city":"Berlin","zip":"10115"}.',
			),
		type: z
			.enum(['SYSTEM', 'CUSTOM'])
			.optional()
			.describe(
				"SYSTEM for EngageBay's own fields, CUSTOM for one that people added.",
			),
		field_type: z
			.enum([
				'TEXT',
				'DATE',
				'LIST',
				'CHECKBOX',
				'TEXTAREA',
				'NUMBER',
				'FORMULA',
				'MULTICHECKBOX',
				'URL',
				'CURRENCY',
				'PHONE',
				'FILE',
				'TAX',
			])
			.optional()
			.describe('EngageBay wants this for every custom field.'),
		subtype: z
			.string()
			.min(1)
			.optional()
			.describe(
				'For email: primary or secondary. For phone: work, home, mobile, home_fax, work_fax or other. For website: url, linkedin, twitter and others.',
			),
		is_searchable: z.boolean().optional(),
	})
	.refine((v) => v.type !== 'CUSTOM' || v.field_type, {
		path: ['field_type'],
		message: 'A custom field needs its field_type',
	})
	.refine(
		// Someone can name a field constructor, so only names of our own list count.
		(v) =>
			!v.subtype ||
			!Object.hasOwn(SUBTYPES, v.name) ||
			SUBTYPES[v.name]?.includes(v.subtype),
		{ path: ['subtype'], message: 'This field has no such subtype' },
	)
	.refine(
		(v) => v.type === 'CUSTOM' || !OF_THE_RECORD.includes(v.name.toLowerCase()),
		{
			path: ['name'],
			message:
				'This belongs to the record itself and can not be set as a property',
		},
	)
	.refine((v) => v.name !== 'address' || !v.value || isObject(v.value), {
		path: ['value'],
		message: 'Give an address as JSON text',
	});
const properties = z.array(property).min(1);
// EngageBay tells contacts apart by their email address.
const contactProperty = property.refine(
	(v) => v.name !== 'email' || email.safeParse(v.value).success,
	{ path: ['value'], message: 'Give a whole email address' },
);
const contactProperties = z.array(contactProperty).min(1);
const addressesOf = (
	contacts: { properties: { name: string; value: string }[] }[],
) =>
	contacts.flatMap(({ properties: fields }) =>
		fields.filter((v) => v.name === 'email').map((v) => v.value.toLowerCase()),
	);
const isUnique = (list: string[]) => new Set(list).size === list.length;
const linked = (what: string) =>
	z
		.array(recordId)
		.describe(
			'All ' +
				what +
				' that are linked, not only new ones. [] takes every link away.',
		);
const newTags = z.array(z.union([z.strictObject({ tag }), tag])).optional();
const tagObjects = z.array(z.strictObject({ tag })).min(1);
// A saved tag can have a name that a new one could not have.
const savedTags = z.array(z.strictObject({ tag: z.string().min(1) })).min(1);
const newContact = {
	score: z.number().int().optional().describe('The lead score.'),
	properties: contactProperties,
	tags: newTags,
	owner_id: recordId
		.optional()
		.describe('A user of the account, from users.list.'),
};
const milestone = z.strictObject({
	labelName: z.string().min(1).describe('What people see, such as New.'),
	labelActualName: z
		.string()
		.min(1)
		.describe(
			'The key deals keep. EngageBay makes it from the first name of the milestone, such as New_Actual. Never change it for a milestone that is in use.',
		),
	probability: z
		.union([
			z.number().min(0).max(1),
			z.string().regex(/^(0(\.\d+)?|1(\.0+)?)$/),
		])
		.describe('From 0 to 1.'),
	color: z
		.string()
		.regex(/^#[0-9A-Fa-f]{6}$/)
		.optional(),
	isWon: z.boolean().optional(),
	isLost: z.boolean().optional(),
});
const milestones = z
	.array(milestone)
	.min(1)
	.refine(
		(v) => new Set(v.map((m) => m.labelActualName)).size === v.length,
		'Each milestone needs a labelActualName of its own',
	);
const milestoneLabelName = z
	.string()
	.min(1)
	.describe(
		'The labelName of a milestone of that track, from tracks.list, with the same capital letters. EngageBay does not refuse a wrong one, and the deal is then missing from the board.',
	);
const oneTrack = (v: { track_id?: string | number; track_name?: string }) =>
	(v.track_id === undefined) !== (v.track_name === undefined);
const ONE_TRACK = {
	path: ['track_id'],
	message: 'Give either track_id or track_name',
};
const newDeal = z
	.strictObject({
		name: z.string().min(1),
		amount: z.number(),
		track_name: z.string().min(1).optional().describe('Such as Default.'),
		track_id: recordId.optional().describe('From tracks.list.'),
		milestoneLabelName,
		description: z.string().optional(),
		currency_type: z.string().min(1).optional().describe('Such as USD-$.'),
		closed_date: z
			.string()
			.min(1)
			.optional()
			.describe(
				'The close date in the date format of the user the key belongs to, such as 31/07/2027. Replies show it in seconds.',
			),
		tags: newTags,
		owner_id: recordId.optional().describe('From users.list.'),
		properties: properties.optional().describe('Custom fields of deals.'),
	})
	.refine(oneTrack, ONE_TRACK);
const event = {
	name: z.string().min(1),
	start_time: seconds.describe('In seconds. The lists show milliseconds.'),
	end_time: seconds.describe('In seconds. The lists show milliseconds.'),
	owner_id: recordId.describe(
		'The user whose calendar it is, from users.list.',
	),
};
type Span = Record<'start_time' | 'end_time', string | number>;
const inOrder = (v: Span) => Number(v.end_time) >= Number(v.start_time);
const ORDER = {
	path: ['end_time'],
	message: 'The end can not be before the start',
};
// "@username" in a note sends that user an email with the note.
const named = (text: string) => /(^|[^\p{L}\p{N}_])@[\p{L}\p{N}_]/u.test(text);
const letter = (code: string) => {
	const n = Number(code.replace(/^x/i, '0x'));
	return n <= 0x10ffff ? String.fromCodePoint(n) : ' ';
};
const quiet = z.string().refine((v) => {
	// The text is HTML, so every sign can be written as a code, and a tag can come between.
	const text = v
		.replace(/&(?:amp;)*commat;?/gi, '@')
		.replace(/&(?:amp;)*#(x[\da-f]+|\d+);?/gi, (_, code: string) =>
			letter(code),
		)
		.replace(
			/&(?:amp;)*([a-z]{1,2})(?:acute|grave|circ|uml|tilde|cedil|ring|slash|lig);/gi,
			'$1',
		);
	return !['', ' '].some((gap) => named(text.replace(/<[^>]*>/g, gap)));
}, 'A name after @ emails the note to that user, so leave the @ out');
const productFields = {
	name: z.string().min(1),
	price: z.number().min(0),
	currency: z.string().describe('Such as USD-$.'),
	discount_type: z.enum(['PERCENTAGE', 'AMOUNT']),
	discount: z.number().min(0),
	description: z.string(),
	image_url: z.union([z.url(), z.literal('')]),
};
const fairDiscount = (v: { discount_type?: string; discount?: number }) =>
	v.discount_type !== 'PERCENTAGE' || (v.discount ?? 0) <= 100;
const DISCOUNT = {
	path: ['discount'],
	message: 'A percentage can not be over 100',
};
const switchText = z.union([z.boolean(), z.enum(['true', 'false'])]);
const customField = {
	scope: z
		.enum(['CONTACT', 'DEAL', 'COMPANY', 'TICKET'])
		.describe('The kind of record it is for.'),
	field_label: z.string().min(1).describe('The name people see.'),
	field_description: z.string(),
	field_type: z.enum([
		'TEXT',
		'TEXTAREA',
		'DATE',
		'CHECKBOX',
		'LIST',
		'NUMBER',
		'MULTICHECKBOX',
	]),
};
// An update without a single field would change nothing and still look done.
const hasChange = (v: object) =>
	Object.entries(v).some(([name, x]) => name !== 'id' && x !== undefined);
const NO_CHANGE = 'Send at least one field';
const contact = z.looseObject({
	id: reference,
	owner_id: reference.nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	score: numeric.nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	status: z.string().nullish(),
	companyIds: z.array(numeric).nullish(),
	properties: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.string().nullish(),
				field_type: z.string().nullish(),
				is_searchable: z.boolean().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	listIds: z.array(numeric).nullish(),
	tags: z
		.array(
			z.looseObject({
				tag: z.string().nullish(),
				assigned_time: numeric.nullish(),
			}),
		)
		.nullish(),
	emailBounceStatus: z.array(z.json()).nullish(),
	cursor: z.string().nullish(),
	firstname: z.string().nullish(),
	lastname: z.string().nullish(),
	fullname: z.string().nullish(),
	name_sort: z.string().nullish(),
	sources: z
		.array(
			z.looseObject({
				type: z.string().nullish(),
				subscribed_on: numeric.nullish(),
				status: z.string().nullish(),
				custom: numeric.nullish(),
				id: reference.nullish(),
			}),
		)
		.nullish(),
	contactIds: z.array(z.json()).nullish(),
	owner: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	entiy_group_name: z.string().nullish(),
	broadcastIds: z.array(z.json()).nullish(),
	openedLinks: z.array(z.json()).nullish(),
	emailProperties: z.array(z.json()).nullish(),
	unsubscribeList: z.array(z.json()).nullish(),
	importedEntity: z.boolean().nullish(),
	forceCreate: z.boolean().nullish(),
	forceUpdate: z.boolean().nullish(),
	count: numeric.nullish(),
});
const company = z.looseObject({
	id: reference,
	name: z.string().nullish(),
	name_sort: z.string().nullish(),
	url: z.string().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	properties: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.string().nullish(),
				field_type: z.string().nullish(),
				is_searchable: z.boolean().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	tags: z.array(z.json()).nullish(),
	contactIds: z.array(z.json()).nullish(),
	entiy_group_name: z.string().nullish(),
	owner_id: reference.nullish(),
	owner: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	importedEntity: z.boolean().nullish(),
	forceCreate: z.boolean().nullish(),
	companyIds: z.array(z.json()).nullish(),
	count: numeric.nullish(),
});
const deal = z.looseObject({
	id: reference,
	name: z.string().nullish(),
	amount: numeric.nullish(),
	closed_date: numeric.nullish(),
	track_id: reference.nullish(),
	milestoneLabelName: z.string().nullish(),
	tags: z
		.array(
			z.looseObject({
				tag: z.string().nullish(),
				assigned_time: numeric.nullish(),
			}),
		)
		.nullish(),
	properties: z
		.array(
			z.looseObject({
				name: z.string().nullish(),
				value: z.string().nullish(),
				field_type: z.string().nullish(),
				is_searchable: z.boolean().nullish(),
				type: z.string().nullish(),
			}),
		)
		.nullish(),
	probability: numeric.nullish(),
	owner: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
			profile_img_url: z.string().nullish(),
		})
		.nullish(),
	name_sort: z.string().nullish(),
	contact_ids: z.array(reference).nullish(),
	company_ids: z.array(z.json()).nullish(),
	deal_ids: z.array(z.json()).nullish(),
	entiy_group_name: z.string().nullish(),
	milestoneActualName: z.string().nullish(),
	created_time: numeric.nullish(),
	currency_type: z.string().nullish(),
	subscribers: z
		.array(
			z.looseObject({
				id: reference.nullish(),
				email: z.string().nullish(),
				name: z.string().nullish(),
			}),
		)
		.nullish(),
	companies: z.array(z.json()).nullish(),
	owner_id: reference.nullish(),
	updated_time: numeric.nullish(),
	count: numeric.nullish(),
});
const track = z.looseObject({
	id: reference,
	name: z.string().nullish(),
	milestones: z
		.array(
			z.looseObject({
				labelName: z.string().nullish(),
				labelActualName: z.string().nullish(),
				isWon: z.boolean().nullish(),
				isLost: z.boolean().nullish(),
				color: z.string().nullish(),
				probability: numeric.nullish(),
			}),
		)
		.nullish(),
	isDefault: z.boolean().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
});
const eventRecord = z.looseObject({
	id: reference,
	owner_id: reference.nullish(),
	created_time: numeric.nullish(),
	start_time: numeric.nullish(),
	end_time: numeric.nullish(),
	user_data: z.string().nullish(),
	color: z.string().nullish(),
	name: z.string().nullish(),
	user_time_zone: z.string().nullish(),
	subscriber_id: reference.nullish(),
	source_type: z.string().nullish(),
	contact_ids: z.array(reference).nullish(),
	company_ids: z.array(z.json()).nullish(),
	deal_ids: z.array(z.json()).nullish(),
	event_ids: z.array(z.json()).nullish(),
	subscribers: z.array(z.json()).nullish(),
	companies: z.array(z.json()).nullish(),
	deals: z.array(z.json()).nullish(),
	owner: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	entiy_group_name: z.string().nullish(),
});
const task = z.looseObject({
	id: reference,
	owner_id: reference.nullish(),
	entiy_group_name: z.string().nullish(),
	is_due: z.boolean().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	name_sort: z.string().nullish(),
	type: z.string().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	closed_date: numeric.nullish(),
	task_milestone: z.string().nullish(),
	queue_id: reference.nullish(),
	owner: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	contact_ids: z.array(z.json()).nullish(),
	company_ids: z.array(z.json()).nullish(),
	deal_ids: z.array(z.json()).nullish(),
	task_ids: z.array(z.json()).nullish(),
	subscribers: z.array(z.json()).nullish(),
	companies: z.array(z.json()).nullish(),
	deals: z.array(z.json()).nullish(),
});
const ticket = z.looseObject({
	id: reference,
	requester_name: z.string().nullish(),
	requester_email: z.string().nullish(),
	subscriber_id: reference.nullish(),
	subject: z.string().nullish(),
	source: z.string().nullish(),
	created_by: z.string().nullish(),
	status: numeric.nullish(),
	priority: numeric.nullish(),
	type: numeric.nullish(),
	assigned_to: z.string().nullish(),
	group_id: reference.nullish(),
	created_time: numeric.nullish(),
	is_spam: z.boolean().nullish(),
	updated_time: numeric.nullish(),
	public_notes_count: numeric.nullish(),
	private_notes_count: numeric.nullish(),
	tags: z.array(z.json()).nullish(),
	reopens_count: numeric.nullish(),
	automationStatus: z.array(z.json()).nullish(),
	html_body: z.string().nullish(),
	last_note_id: reference.nullish(),
	subscriber: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
	properties: z.array(z.json()).nullish(),
	references: z.array(z.string()).nullish(),
	forceUpdate: z.boolean().nullish(),
});
const product = z.looseObject({
	id: reference,
	name: z.string().nullish(),
	description: z.string().nullish(),
	image_url: z.string().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	owner_id: reference.nullish(),
	quantity: numeric.nullish(),
	price: numeric.nullish(),
	discount_type: z.string().nullish(),
	discount: numeric.nullish(),
	currency: z.string().nullish(),
	properties: z.array(z.json()).nullish(),
	cursor: z.string().nullish(),
});
const fieldRecord = z.looseObject({
	id: reference,
	field_type: z.string().nullish(),
	version: z.string().nullish(),
	field_label: z.string().nullish(),
	field_label_case_sensitive: z.string().nullish(),
	saveSilent: z.boolean().nullish(),
	field_description: z.string().nullish(),
	field_data: z.string().nullish(),
	is_required: z.boolean().nullish(),
	is_searchable: z.boolean().nullish(),
	showInFilter: z.boolean().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	scope: z.string().nullish(),
	position: numeric.nullish(),
	field_name: z.string().nullish(),
});
const noteRecord = z.looseObject({
	id: reference,
	parentId: reference.nullish(),
	subject: z.string().nullish(),
	content: z.string().nullish(),
	force: z.boolean().nullish(),
	syncIds: z.array(z.json()).nullish(),
	owner_id: reference.nullish(),
	type: z.string().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	source: z.string().nullish(),
	createFollowUpTask: z.boolean().nullish(),
});
const tagRow = z.looseObject({
	tag: z.string(),
	assigned_time: numeric.nullish(),
	created_time: numeric.nullish(),
});
const callRecord = z.looseObject({
	id: reference,
	created_time: numeric.nullish(),
	contact_id: reference.nullish(),
	call_id: reference.nullish(),
	duration: numeric.nullish(),
	status: z.string().nullish(),
	status_legacy: z.string().nullish(),
	to_number: z.string().nullish(),
	from_number: z.string().nullish(),
	account_id: reference.nullish(),
	caller_type: z.string().nullish(),
	started_at: numeric.nullish(),
	recording_url: z.string().nullish(),
	isManualEntry: z.boolean().nullish(),
	owner_id: reference.nullish(),
	notes: z.array(z.json()).nullish(),
	note: z
		.looseObject({
			force: z.boolean().nullish(),
			syncIds: z.array(z.json()).nullish(),
			type: z.string().nullish(),
			createFollowUpTask: z.boolean().nullish(),
		})
		.nullish(),
	addNote: z.boolean().nullish(),
	forceUpdate: z.boolean().nullish(),
	sendNotificationsTo: z.array(z.json()).nullish(),
	isVoicemail: z.boolean().nullish(),
	callType: z.string().nullish(),
	reflectStatus: z.boolean().nullish(),
	call_cost: numeric.nullish(),
	inActive: z.boolean().nullish(),
});
const formRecord = z.looseObject({
	id: reference,
	name: z.string().nullish(),
	alias_name: z.string().nullish(),
	owner_id: reference.nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	formHtml: z.string().nullish(),
	form_attributes: z.string().nullish(),
	enable_whitelabel: z.boolean().nullish(),
	form_style: z.string().nullish(),
	version: z.string().nullish(),
	incentiveEmail: z
		.looseObject({
			send_incentive: z.boolean().nullish(),
			incentive_email_subject: z.string().nullish(),
			incentive_email_message_one: z.string().nullish(),
		})
		.nullish(),
	thumbnail: z.string().nullish(),
	formStats: z
		.looseObject({
			id: reference.nullish(),
			formId: reference.nullish(),
			totalVisitors: numeric.nullish(),
			uniqueVisitors: numeric.nullish(),
			totalContacts: numeric.nullish(),
		})
		.nullish(),
});
const listRecord = z.looseObject({
	rules: z.array(z.json()).nullish(),
	or_rules: z.array(z.json()).nullish(),
	id: reference,
	owner_id: reference.nullish(),
	name: z.string().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	owner: z
		.looseObject({
			id: reference.nullish(),
			email: z.string().nullish(),
			name: z.string().nullish(),
		})
		.nullish(),
});
// Only these fields. The reply also has a field for the password, and the address and
// place of the last sign-in.
const user = z.object({
	id: reference,
	domain_id: reference.nullish(),
	email: z.string().nullish(),
	name: z.string().nullish(),
	created_time: numeric.nullish(),
	updated_time: numeric.nullish(),
	is_admin: z.boolean().nullish(),
	is_verified: z.boolean().nullish(),
	is_owner: z.boolean().nullish(),
	job_title: z.string().nullish(),
	role: z.string().nullish(),
	phone_number: z.string().nullish(),
	language: z.string().nullish(),
	time_zone: z.string().nullish(),
	time_zone_offset: numeric.nullish(),
	loggedin_time: numeric.nullish(),
	is_signup_process_completed: z.boolean().nullish(),
	profile_img_url: z.string().nullish(),
	category: z.string().nullish(),
	signupSource: z.string().nullish(),
	domainId: reference.nullish(),
});

export const engagebayEndpointInputSchemas = {
	'contacts.list': z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
	}),
	'contacts.get': z.strictObject({ id: recordId }),
	'contacts.getByEmail': z.strictObject({ email: mailInPath }),
	'contacts.search': z.strictObject({
		q: z.string().min(1),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
	}),
	'contacts.create': z.strictObject({ body: z.strictObject(newContact) }),
	'contacts.createBatch': z.strictObject({
		body: z
			.strictObject({
				contacts: z.array(z.strictObject(newContact)).min(1).max(100),
			})
			.refine((v) => isUnique(addressesOf(v.contacts)), {
				path: ['contacts'],
				message: 'An email address is in the list twice',
			}),
	}),
	'contacts.update': z.strictObject({
		body: z.strictObject({ id: recordId, properties: contactProperties }),
	}),
	'contacts.delete': z.strictObject({ id: recordId }),
	'contacts.setOwner': z.strictObject({
		subscriberId: recordId.describe('The ID of the contact.'),
		ownerEmail: email.describe(
			'The email address of the user, from users.list.',
		),
	}),
	'contacts.addScore': z.strictObject({
		email: mailInPath,
		score: z.number().int(),
	}),
	'contacts.listTags': z.strictObject({ contactId: recordId }),
	'contacts.listTagsByEmail': z.strictObject({ email: mailInPath }),
	'contacts.addTags': z.strictObject({ contactId: recordId, body: tagObjects }),
	'contacts.addTagsByEmail': z.strictObject({
		email: email,
		tags: z.array(tag).min(1),
	}),
	'contacts.removeTags': z.strictObject({
		contactId: recordId,
		body: savedTags,
	}),
	'contacts.removeTagsByEmail': z.strictObject({
		email: email,
		tags: z.array(z.string().min(1)).min(1),
	}),
	'contacts.listNotes': z.strictObject({
		contactId: recordId,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
	}),
	'contacts.listCalls': z.strictObject({
		contact_id: recordId,
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
	}),
	'companies.list': z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
	}),
	'companies.get': z.strictObject({ id: recordId }),
	'companies.search': z.strictObject({
		q: z.string().min(1),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
	}),
	'companies.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			url: z.string().optional().describe('The website.'),
			properties: z
				.array(property)
				.describe(
					'Repeat the name and the website here, as fields called name and url.',
				),
			score: z.number().int().optional(),
			tags: newTags,
			contactIds: z
				.array(recordId)
				.optional()
				.describe('Contacts that belong to it.'),
			companyIds: z.array(recordId).optional(),
			owner_id: recordId.optional().describe('From users.list.'),
		}),
	}),
	'companies.update': z.strictObject({
		body: z.strictObject({ id: recordId, properties }),
	}),
	'companies.delete': z.strictObject({ id: recordId }),
	'companies.addContact': z.strictObject({
		companyId: recordId,
		contactId: recordId,
	}),
	'companies.addContactByEmail': z.strictObject({
		companyId: recordId,
		contactEmail: email,
	}),
	'deals.list': z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
		track_id: recordId.optional().describe('From tracks.list.'),
	}),
	'deals.get': z.strictObject({ id: recordId }),
	'deals.search': z.strictObject({
		q: z.string().min(1),
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
	}),
	'deals.create': z.strictObject({ body: newDeal }),
	'deals.createForContact': z.strictObject({
		email: mailInPath,
		body: newDeal,
	}),
	'deals.updateFields': z.strictObject({
		body: z.strictObject({ id: recordId, properties }),
	}),
	'deals.update': z.strictObject({
		body: z
			.strictObject({
				id: recordId,
				name: z.string().min(1).optional(),
				amount: z.number().optional(),
				description: z.string().optional(),
				currency_type: z.string().min(1).optional().describe('Such as USD-$.'),
				closed_date: seconds
					.optional()
					.describe('The close date in seconds, as deals.get shows it.'),
				owner_id: recordId.optional().describe('From users.list.'),
				contact_ids: linked('contacts').optional(),
				company_ids: linked('companies').optional(),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'deals.moveToMilestone': z.strictObject({
		body: z.strictObject({
			id: recordId,
			track_id: recordId.describe('From tracks.list.'),
			milestoneLabelName,
		}),
	}),
	'deals.delete': z.strictObject({ id: recordId }),
	'tracks.list': z.strictObject({}),
	'tracks.get': z.strictObject({ id: recordId }),
	'tracks.create': z.strictObject({
		body: z.strictObject({ name: z.string().min(1), milestones }),
	}),
	'tracks.update': z.strictObject({
		body: z
			.strictObject({
				id: recordId,
				name: z.string().min(1).optional(),
				milestones: milestones.optional(),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'events.list': z
		.strictObject({ start_time: millis, end_time: millis })
		.refine(inOrder, ORDER),
	'events.listForContact': z.strictObject({ contactId: recordId }),
	'events.create': z.strictObject({
		body: z
			.strictObject({
				...event,
				contact_id: recordId.optional().describe('The contact it is with.'),
			})
			.refine(inOrder, ORDER),
	}),
	'events.update': z.strictObject({
		body: z
			.strictObject({
				id: recordId,
				...event,
				source_type: z
					.string()
					.min(1)
					.describe('As events.list shows it, such as API or WEB.'),
				created_time: seconds.describe('As events.list shows it.'),
				contact_ids: linked('contacts'),
				company_ids: linked('companies'),
				deal_ids: linked('deals'),
				event_ids: z.array(recordId).optional(),
				subscriber_id: recordId
					.nullable()
					.describe(
						'The contact who booked it, as events.list shows it. null when it shows none.',
					),
				color: z.string().optional(),
				user_data: z.string().optional(),
				user_time_zone: z.string().optional(),
			})
			.refine(inOrder, ORDER),
	}),
	'tasks.list': z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
		taskStatus: z
			.string()
			.min(1)
			.describe(
				'One of not_started, in_progress, waiting, completed and deferred, or a status that people added.',
			)
			.optional(),
		taskType: z
			.string()
			.min(1)
			.describe(
				'TODO, EMAIL or CALL, or a type that people added. ALL for every type.',
			)
			.optional(),
	}),
	'tasks.get': z.strictObject({ id: recordId }),
	'tasks.create': z.strictObject({
		body: z.strictObject({
			name: z.string().min(1),
			type: z
				.string()
				.min(1)
				.describe('TODO, EMAIL or CALL, or a type that people added.'),
			task_milestone: z
				.string()
				.min(1)
				.describe(
					'One of not_started, in_progress, waiting, completed and deferred, or a status that people added.',
				),
			description: z.string().optional(),
			closed_date: seconds.optional().describe('When it is due, in seconds.'),
			is_due: z
				.boolean()
				.optional()
				.describe(
					'The examples of EngageBay send true together with closed_date.',
				),
			owner_id: recordId
				.optional()
				.describe('Who has to do it, from users.list.'),
			contact_ids: z.array(recordId).optional(),
			company_ids: z.array(recordId).optional(),
			deal_ids: z.array(recordId).optional(),
		}),
	}),
	'tasks.update': z.strictObject({
		body: z
			.strictObject({
				id: recordId,
				name: z.string().min(1).optional(),
				type: z
					.string()
					.min(1)
					.describe('TODO, EMAIL or CALL, or a type that people added.')
					.optional(),
				task_milestone: z
					.string()
					.min(1)
					.describe(
						'One of not_started, in_progress, waiting, completed and deferred, or a status that people added.',
					)
					.optional(),
				description: z.string().optional(),
				closed_date: seconds.optional().describe('When it is due, in seconds.'),
				is_due: z
					.boolean()
					.optional()
					.describe(
						'The examples of EngageBay send true together with closed_date.',
					),
				owner_id: recordId
					.optional()
					.describe('Who has to do it, from users.list.'),
				contact_ids: linked('contacts').optional(),
				company_ids: linked('companies').optional(),
				deal_ids: linked('deals').optional(),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'tasks.delete': z.strictObject({ id: recordId }),
	'notes.create': z.strictObject({
		body: z.strictObject({
			parentId: recordId.describe('The contact, company or deal.'),
			subject: quiet.min(1),
			content: quiet.optional(),
		}),
	}),
	'forms.list': z.strictObject({}),
	'forms.addContact': z.strictObject({
		email: mailInPath,
		formId: recordId.describe('From forms.list.'),
	}),
	'sequences.addContact': z.strictObject({
		email: mailInPath,
		sequenceId: recordId.describe(
			'The API does not list sequences, so the person has to give the ID.',
		),
	}),
	'lists.list': z.strictObject({}),
	'lists.addContact': z.strictObject({
		email: mailInPath,
		listId: recordId.describe('From lists.list.'),
	}),
	'users.list': z.strictObject({}),
	'users.getProfile': z.strictObject({}),
	'customFields.list': z.strictObject({
		type: z.enum(['CONTACT', 'DEAL', 'COMPANY', 'TICKET']),
	}),
	'customFields.create': z.strictObject({
		body: z.strictObject({
			...customField,
			is_required: switchText
				.optional()
				.describe('People then have to fill it in.'),
			is_searchable: switchText.optional(),
		}),
	}),
	'customFields.update': z.strictObject({
		body: z
			.strictObject({
				id: recordId.describe('From customFields.list.'),
				scope: customField.scope,
				field_label: z.string().min(1).optional(),
				field_description: z.string().optional(),
				field_type: customField.field_type.optional(),
				is_required: switchText
					.optional()
					.describe('People then have to fill it in.'),
				is_searchable: switchText.optional(),
			})
			.refine((v) => hasChange({ ...v, scope: undefined }), NO_CHANGE),
	}),
	'tickets.list': z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
		filter_id: recordId
			.optional()
			.describe(
				'A saved view of tickets. The rows do not show if it was applied.',
			),
	}),
	'tickets.get': z.strictObject({ id: recordId }),
	'tickets.create': z.strictObject({
		body: z.strictObject({
			requester_name: z.string().min(1),
			requester_email: email,
			subject: z.string().min(1),
			html_body: z.string().min(1).describe('The message, as HTML.'),
			group_id: recordId.describe(
				'The support group. tickets.list shows the group_id of other tickets.',
			),
			assignee_id: recordId
				.optional()
				.describe('The user who gets it, from users.list.'),
			type: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('The number of a ticket type, as on other tickets.'),
			priority: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('The number of a priority, as on other tickets.'),
			status: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('The number of a status, as on other tickets.'),
			tags: newTags,
		}),
	}),
	'tickets.delete': z.strictObject({ id: recordId }),
	'tags.list': z.strictObject({}),
	'tags.create': z.strictObject({ body: z.strictObject({ tag }) }),
	'products.list': z.strictObject({
		page_size: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('How many to return, 100 at most.'),
		sort_key: sortKey
			.optional()
			.describe('A minus in front puts the newest first.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe(
				'From the last record of the page before. A last record without one means there are no more.',
			),
	}),
	'products.get': z.strictObject({ id: recordId }),
	'products.getByName': z.strictObject({ productName: productName }),
	'products.create': z.strictObject({
		body: z
			.strictObject(productFields)
			.partial()
			.extend({
				name: z.string().min(1),
				owner_id: recordId.optional().describe('From users.list.'),
			})
			.refine(fairDiscount, DISCOUNT)
			.refine(
				(v) => v.discount === undefined || v.discount_type !== undefined,
				{
					path: ['discount_type'],
					message: 'Say if the discount is a PERCENTAGE or an AMOUNT',
				},
			),
	}),
	'products.update': z.strictObject({
		body: z
			.strictObject({
				id: recordId,
				name: z.string().min(1).optional(),
				price: z
					.union([z.number().min(0), z.string().regex(/^\d+(\.\d+)?$/)])
					.optional(),
				quantity: z.number().min(0).optional(),
				properties: properties.optional(),
			})
			.refine(hasChange, NO_CHANGE),
	}),
	'products.replace': z.strictObject({
		id: recordId,
		body: z
			.strictObject({
				...productFields,
				owner_id: recordId,
				properties: z
					.array(property)
					.describe('All custom fields, [] for none.'),
				quantity: z
					.number()
					.min(0)
					.nullable()
					.describe('null when the product shows none.'),
			})
			.refine(fairDiscount, DISCOUNT),
	}),
	'products.delete': z.strictObject({ id: recordId }),
	'products.addToContact': z.strictObject({
		contactId: recordId,
		body: z.strictObject({
			productId: recordId.describe('From products.list.'),
			isSubscribed: z
				.boolean()
				.describe('Whether they pay for it again and again.'),
			subscribedOn: z
				.union([z.number().int().min(1), z.string().regex(/^\d+$/)])
				.optional()
				.describe(
					'Since when. The reference shows a number and does not say if it is seconds or milliseconds.',
				),
			interval: z
				.string()
				.min(1)
				.optional()
				.describe('How often, such as Monthly.'),
		}),
	}),
	'products.removeFromContact': z.strictObject({
		contactId: recordId,
		productId: recordId,
	}),
	'broadcasts.send': z
		.strictObject({
			recipients: z
				.number()
				.int()
				.min(1)
				.max(100)
				.describe(
					'How many addresses emailIds has. It has to match, so that everybody sees how many people get the email.',
				),
			body: z.strictObject({
				emailIds: z
					.array(email)
					.min(1)
					.max(100)
					.refine(
						(v) => isUnique(v.map((x) => x.toLowerCase())),
						'An address is in the list twice',
					)
					.describe('Email addresses, not IDs.'),
				template_id: recordId.describe(
					'The number in the address bar when the email template is open in EngageBay.',
				),
				from_email: email.describe(
					'An address that is verified under From Emails in the account settings.',
				),
			}),
		})
		.refine((v) => v.recipients === v.body.emailIds.length, {
			path: ['recipients'],
			message: 'This is not the number of addresses in emailIds',
		}),
};
export const engagebayEndpointOutputSchemas = {
	'contacts.list': z.array(contact),
	'contacts.get': contact,
	'contacts.getByEmail': contact.nullable(),
	'contacts.search': z.array(contact),
	'contacts.create': contact.nullable(),
	'contacts.createBatch': z.looseObject({ status: z.string() }),
	'contacts.update': contact.nullable(),
	'contacts.delete': z.null(),
	'contacts.setOwner': contact,
	'contacts.addScore': z.null(),
	'contacts.listTags': z.array(tagRow),
	'contacts.listTagsByEmail': z.array(tagRow),
	'contacts.addTags': z.null(),
	'contacts.addTagsByEmail': z.null(),
	'contacts.removeTags': z.null(),
	'contacts.removeTagsByEmail': z.null(),
	'contacts.listNotes': z.array(noteRecord),
	'contacts.listCalls': z.array(callRecord),
	'companies.list': z.array(company),
	'companies.get': company,
	'companies.search': z.array(company),
	'companies.create': company.nullable(),
	'companies.update': company.nullable(),
	'companies.delete': z.null(),
	'companies.addContact': z.null(),
	'companies.addContactByEmail': z.null(),
	'deals.list': z.array(deal),
	'deals.get': deal,
	'deals.search': z.array(deal),
	'deals.create': deal,
	'deals.createForContact': deal,
	'deals.updateFields': deal.nullable(),
	'deals.update': deal,
	'deals.moveToMilestone': deal,
	'deals.delete': z.null(),
	'tracks.list': z.array(track),
	'tracks.get': track,
	'tracks.create': track,
	'tracks.update': track,
	'events.list': z.array(eventRecord),
	'events.listForContact': z.array(eventRecord),
	'events.create': eventRecord,
	'events.update': eventRecord,
	'tasks.list': z.array(task),
	'tasks.get': task,
	'tasks.create': task,
	'tasks.update': task.nullable(),
	'tasks.delete': z.null(),
	'notes.create': noteRecord,
	'forms.list': z.array(formRecord),
	'forms.addContact': z.null(),
	'sequences.addContact': z.null(),
	'lists.list': z.array(listRecord),
	'lists.addContact': z.null(),
	'users.list': z.array(user),
	'users.getProfile': z.object({
		id: reference.nullish(),
		name: z.string().nullish(),
		email: z.string(),
	}),
	'customFields.list': z.array(fieldRecord),
	'customFields.create': fieldRecord,
	'customFields.update': fieldRecord,
	'tickets.list': z.array(ticket),
	'tickets.get': ticket,
	'tickets.create': ticket,
	'tickets.delete': z.null(),
	'tags.list': z.array(tagRow),
	'tags.create': z.null(),
	'products.list': z.array(product),
	'products.get': product,
	'products.getByName': product,
	'products.create': product.nullable(),
	'products.update': product.nullable(),
	'products.replace': product.nullable(),
	'products.delete': z.null(),
	'products.addToContact': z.null(),
	'products.removeFromContact': z.null(),
	'broadcasts.send': z.null(),
};
