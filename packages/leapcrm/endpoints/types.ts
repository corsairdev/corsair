import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
export const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
export const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
export const segment = identifier.refine(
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
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const some = <T extends z.ZodType>(schema: T) =>
	schema.refine(
		// An update without a single field would change nothing and still look done.
		(v) => Object.values(v as object).some((x) => x !== undefined),
		'Send at least one field',
	);
// Leap writes switches as true or 1, and amounts as numbers or text.
const scalar = z.union([z.string(), z.number(), z.boolean()]);
const stamp = z.union([z.string(), z.looseObject({ date: z.string() })]);
const include = z.string().regex(/^[a-z_]+(\.[a-z_]+)*$/);
const switched = z.union([z.literal(0), z.literal(1)]);
// An update sends back what a read returned: 1 and 0 for a switch, an empty text, an
// empty list, or null where nothing is set.
const toggle = z.union([z.boolean(), switched]).optional();
const emptiable = z
	.string()
	.nullish()
	.describe('An empty text or null leaves it empty.');
const clock = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d( ([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?)?$/)
	.refine(exists, 'Use a date that exists')
	.describe('A day, or a time such as 2027-01-31 16:30:00.');
const dateTime = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/)
	.refine(exists, 'Use a date that exists')
	.describe('Such as 2027-01-31 16:30:00.');
const text = z.string().min(1);
const ids = z.array(identifier).min(1);
const amount = z.number().min(0).max(99_999_999.99).multipleOf(0.01);
const latitude = z.number().min(-90).max(90);
const longitude = z.number().min(-180).max(180);
const phones = z
	.array(
		z.strictObject({
			label: z.enum(['home', 'cell', 'phone', 'office', 'fax', 'other']),
			number: z
				.string()
				.regex(/^\d{8,12}$/)
				.describe('8 to 12 digits and nothing else.'),
		}),
	)
	.min(1);
const people = z
	.array(z.strictObject({ first_name: text, last_name: text.optional() }))
	.min(1)
	.describe('More people at this customer.');
const addressFields = {
	address: text.describe('Street and number.'),
	city: text,
	state_id: identifier.describe('State, from countries.listStates.'),
	country_id: identifier.describe('Country, from countries.list.'),
	zip: text,
	lat: latitude.optional(),
	long: longitude.optional(),
	place_id: text.optional().describe('Place ID of Google Maps.'),
	company_name: text.optional(),
	country: text.optional().describe('Name of the country.'),
	same_as_customer_address: z.boolean().optional(),
};
const address = z.strictObject(addressFields);
const customField = z.discriminatedUnion('type', [
	z.strictObject({
		type: z.literal('text'),
		custom_field_id: identifier,
		value: z.string(),
	}),
	z.strictObject({
		type: z.literal('dropdown'),
		custom_field_id: identifier,
		options: z
			.array(
				z.strictObject({
					id: identifier.describe('The option at the top, such as Country.'),
					name: text.optional(),
					sub_options: z
						.array(
							z.strictObject({
								id: identifier,
								name: text.describe('Exactly as customFields.list shows it.'),
							}),
						)
						.min(1),
				}),
			)
			.min(1),
	}),
	z.strictObject({
		type: z.literal('user'),
		custom_field_id: identifier,
		user_ids: ids,
	}),
]);
const customFields = z.array(customField).min(1).max(50);
// What a read returns as null, false or 0 is not set, so it is not sent.
const unset = <T extends z.ZodType>(schema: T) =>
	z
		.union([schema, z.null(), z.literal(0), z.literal(false)])
		.optional()
		.transform((v) => v || undefined);
// A read returns [] or null for a list with nothing in it.
const savedList = <T extends z.ZodType>(item: T) =>
	z
		.array(item)
		.nullish()
		.transform((v) => v ?? undefined);
const savedFields = savedList(customField)
	.refine((v) => !v || v.length <= 50, 'Up to 50 at once')
	.describe('Leave out the ones without a value.');
const customerFields = {
	first_name: text.optional(),
	last_name: text.optional(),
	company_name: text.optional().describe('Needed when is_commercial is true.'),
	is_commercial: z
		.boolean()
		.optional()
		.describe('true for a company, which needs no first and last name.'),
	phones,
	email: email.optional(),
	call_required: z.boolean().optional(),
	appointment_required: z.boolean().optional(),
	rep_id: identifier.optional().describe('User who looks after the customer.'),
	referred_by_type: z
		.enum(['referral', 'customer', 'other', 'website'])
		.optional(),
	referred_by_id: identifier
		.optional()
		.describe(
			'Needed for the types referral, from referrals.list, and customer.',
		),
	referred_by_customer_id: text
		.optional()
		.describe('ID of the customer in the system the lead came from.'),
	customer_contacts: people.optional(),
	address: address.optional(),
	billing: address.partial().optional().describe('The billing address.'),
	custom_fields: customFields.optional(),
};
type Named = {
	is_commercial?: boolean | 0 | 1;
	first_name?: string | null;
	last_name?: string | null;
	company_name?: string | null;
};
const named = (v: Named) =>
	v.is_commercial
		? Boolean(v.company_name)
		: Boolean(v.first_name && v.last_name);
const NAMED =
	'Give first_name and last_name, or company_name with is_commercial true';
const customerExtras = {
	additional_emails: z.array(email).min(1).optional(),
	note: text.optional(),
	management_company: text.optional(),
	property_name: text.optional(),
	canvasser_type: z.enum(['user', 'other']).optional(),
	canvasser_id: identifier.optional().describe('Needed for the type user.'),
	canvasser: text.optional().describe('Name, for the type other.'),
	call_center_rep_type: z.enum(['user', 'other']).optional(),
	call_center_rep_id: identifier
		.optional()
		.describe('Needed for the type user.'),
	call_center_rep: text.optional().describe('Name, for the type other.'),
	referred_by_note: text.optional().describe('Needed for the type other.'),
	flag_ids: ids.optional().describe('Flags, from flags.list.'),
};
type Referred = {
	referred_by_type?: string | null;
	referred_by_note?: string | null;
	referred_by_id?: string | number | null;
};
const referred = (v: Referred) =>
	v.referred_by_type === 'other'
		? Boolean(v.referred_by_note)
		: !v.referred_by_type ||
			v.referred_by_type === 'website' ||
			Boolean(v.referred_by_id);
const REFERRED = {
	path: ['referred_by_type'],
	message: 'Send referred_by_id, or referred_by_note for the type other',
};
type Staffed = Partial<
	Record<
		| 'canvasser_type'
		| 'canvasser_id'
		| 'call_center_rep_type'
		| 'call_center_rep_id',
		string | number | null
	>
>;
const canvassed = (v: Staffed) =>
	v.canvasser_type !== 'user' || Boolean(v.canvasser_id);
const called = (v: Staffed) =>
	v.call_center_rep_type !== 'user' || Boolean(v.call_center_rep_id);
const CANVASSED = { path: ['canvasser_id'], message: 'Send the user' };
const CALLED = { path: ['call_center_rep_id'], message: 'Send the user' };
const customer = z
	.strictObject({ ...customerFields, ...customerExtras })
	.refine(named, NAMED)
	.refine(referred, REFERRED)
	.refine(canvassed, CANVASSED)
	.refine(called, CALLED);
const savedPhones = z
	.array(
		z.strictObject({
			label: z.enum(['home', 'cell', 'phone', 'office', 'fax', 'other']),
			number: z
				.string()
				.regex(/^\d{8,12}$/)
				.describe('8 to 12 digits and nothing else.'),
			ext: z
				.union([z.null(), z.literal('')])
				.optional()
				.transform(() => undefined)
				.describe(
					'Only null. Leap has no field to send an extension, so it can get lost.',
				),
		}),
	)
	.min(1);
const savedAddress = z.strictObject({
	...addressFields,
	address: z.string().describe('Street and number.'),
	city: z.string(),
	zip: z.string(),
	state_id: identifier.nullish().describe('State, from countries.listStates.'),
	country_id: identifier.nullish().describe('Country, from countries.list.'),
	lat: latitude.nullish(),
	long: longitude.nullish(),
});
const savedCustomer = z
	.strictObject({
		...customerFields,
		...customerExtras,
		phones: savedPhones,
		is_commercial: toggle.describe(
			'true for a company, which needs no first and last name.',
		),
		first_name: emptiable,
		last_name: emptiable,
		company_name: emptiable,
		rep_id: identifier.nullish().describe('User who looks after the customer.'),
		email: z.union([email, z.literal('')]).nullish(),
		additional_emails: savedList(email),
		customer_contacts: savedList(
			z.strictObject({ first_name: text, last_name: emptiable }),
		).describe('More people at this customer.'),
		custom_fields: savedFields,
		flag_ids: savedList(identifier).describe('Flags, from flags.list.'),
		canvasser_type: z.enum(['user', 'other', '']).nullish(),
		canvasser_id: identifier.nullish().describe('Needed for the type user.'),
		canvasser: emptiable,
		call_center_rep_type: z.enum(['user', 'other', '']).nullish(),
		call_center_rep_id: identifier
			.nullish()
			.describe('Needed for the type user.'),
		call_center_rep: emptiable,
		call_required: toggle,
		appointment_required: toggle,
		referred_by_type: z
			.enum(['referral', 'customer', 'other', 'website', ''])
			.nullish(),
		referred_by_id: identifier.nullish(),
		referred_by_note: emptiable,
		referred_by_customer_id: emptiable,
		note: emptiable,
		management_company: emptiable,
		property_name: emptiable,
		address: savedAddress.optional(),
		billing: savedAddress.partial().optional().describe('The billing address.'),
	})
	.refine(named, NAMED)
	.refine(referred, REFERRED)
	.refine(canvassed, CANVASSED)
	.refine(called, CALLED);
const jobFields = {
	name: text.optional(),
	description: text,
	trades: ids.describe('Trades, from trades.list.'),
	call_required: z.boolean().optional(),
	appointment_required: z.boolean().optional(),
	duration: z
		.string()
		.regex(/^\d+:\d+:\d+$/)
		.optional()
		.describe('Expected time for the job, written as 0:0:0.'),
	insurance: z.boolean().optional(),
	estimator_ids: ids.optional().describe('Users who estimate the job.'),
	address_line_1: text.optional().describe('Second line of the address.'),
	alt_id: text.optional().describe('Your own ID for the job.'),
	contract_signed_date: day.optional(),
	completion_date: clock.optional(),
	custom_fields: customFields.optional(),
};
const jobPlace = {
	address: text.optional(),
	city: text.optional(),
	state_id: identifier.optional(),
	country_id: identifier.optional(),
	zip: text.optional(),
};
const placed = (v: {
	address?: string;
	city?: string;
	state_id?: string | number;
	country_id?: string | number;
	zip?: string;
}) =>
	[v.address, v.city, v.state_id, v.country_id, v.zip].every(
		(x) => x !== undefined,
	);
const PLACED =
	'Without the address of the customer, give address, city, state_id, country_id and zip';
const fullJob = {
	...jobFields,
	customer_id: identifier,
	contacts: z
		.array(
			z.strictObject({ id: identifier, is_primary: z.boolean().optional() }),
		)
		.min(1)
		.refine(
			(v) => v.filter((c) => c.is_primary).length < 2,
			'Only one contact can be the primary one',
		)
		.optional()
		.describe('Contacts of the company to add, from contacts.list.'),
	same_as_customer_address: z
		.boolean()
		.optional()
		.describe('true uses the address of the customer.'),
	rep_ids: ids.optional().describe('Users who look after the job.'),
	work_types: ids.optional(),
	job_types: ids.optional(),
	lead_number: text.optional(),
	division_id: identifier.optional().describe('Division, from divisions.list.'),
};
// The fields of a saved job that its own read can return empty.
const savedJob = {
	description: z.string(),
	name: emptiable,
	alt_id: emptiable,
	lead_number: emptiable,
	address_line_1: emptiable,
	duration: z
		.string()
		.regex(/^\d+:\d+:\d+$/)
		.nullish()
		.describe('Expected time for the job, written as 0:0:0.'),
	call_required: toggle,
	appointment_required: toggle,
	insurance: toggle,
	same_as_customer_address: toggle.describe(
		'true uses the address of the customer.',
	),
	address: z
		.strictObject({
			address: emptiable,
			city: emptiable,
			state_id: identifier.nullish(),
			country_id: identifier.nullish(),
			zip: emptiable,
		})
		.optional(),
	contract_signed_date: day.nullish().describe('null clears it.'),
	completion_date: clock.nullish().describe('null clears it.'),
	estimator_ids: savedList(identifier).describe('Users who estimate the job.'),
	rep_ids: savedList(identifier).describe('Users who look after the job.'),
	work_types: savedList(identifier),
	job_types: savedList(identifier),
	sub_contractor_ids: savedList(identifier).describe(
		'Subcontractors on the job, from subcontractors.list.',
	),
	division_id: identifier.nullish().describe('Division, from divisions.list.'),
	custom_fields: savedFields,
};
const reminders = z
	.array(
		z.strictObject({
			type: text.describe('Such as email.'),
			minutes: z
				.number()
				.int()
				.min(1)
				.describe('How many of time_type before the start.'),
			time_type: z.enum(['minutes', 'hours', 'days']).optional(),
		}),
	)
	.min(1)
	.max(5);
const minutesBefore = z.number().int().min(1);
// A saved reminder has an ID, and a schedule gives its minutes as text.
const savedReminder = z.object({
	type: text.describe('Such as email.'),
	minutes: z.union([
		minutesBefore,
		z
			.string()
			.regex(/^[1-9]\d*$/)
			.transform(Number),
	]),
	time_type: z.enum(['minutes', 'hours', 'days']).optional(),
});
const appointmentFields = {
	title: text,
	start_date_time: dateTime.optional(),
	end_date_time: dateTime.optional(),
	full_day: z
		.boolean()
		.optional()
		.describe('true needs date instead of the two times.'),
	date: day.optional(),
	location: text.optional(),
	location_type: z.enum(['job', 'customer', 'other', 'company']).optional(),
	customer_id: identifier.optional().describe('Needed with job_ids.'),
	job_ids: ids.optional(),
	user_id: identifier.optional().describe('User the appointment belongs to.'),
	is_recurring: z
		.literal('true')
		.optional()
		.describe('The text true for one that repeats.'),
	occurence: z
		.enum(['never_end', 'never_repeat', 'until_date'])
		.optional()
		.describe('How it ends. Leap spells it this way.'),
	until_date: day.optional().describe('Needed when occurence is until_date.'),
	repeat: z.enum(['daily', 'weekly', 'monthly', 'yearly']).optional(),
	interval: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('2 with weekly means every second week.'),
	by_day: z
		.array(z.enum(['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU']))
		.min(1)
		.optional(),
	description: text.optional(),
};
const guests = {
	attendees: ids.optional().describe('Users who take part.'),
	invites: z
		.array(email)
		.min(1)
		.optional()
		.describe('People outside of Leap to invite.'),
	reminders: reminders.optional(),
};
type Timed = {
	full_day?: boolean | 0 | 1;
	date?: string;
	start_date_time?: string;
	end_date_time?: string;
};
// Both are written the same way, so the later one is the greater text.
const timed = (v: Timed) =>
	v.full_day
		? v.date !== undefined
		: v.start_date_time !== undefined &&
			v.end_date_time !== undefined &&
			v.start_date_time < v.end_date_time;
const TIMED =
	'Give start_date_time and a later end_date_time, or full_day true and date';
type Repeated = {
	job_ids?: (string | number)[];
	customer_id?: string | number | null;
	occurence?: string;
	until_date?: string;
};
const complete = (v: Repeated) =>
	(!v.job_ids?.length ||
		(v.customer_id !== undefined && v.customer_id !== null)) &&
	(v.occurence !== 'until_date' || v.until_date !== undefined);
const COMPLETE =
	'job_ids needs customer_id, and occurence until_date needs until_date';
const savedAppointment = {
	full_day: toggle.describe('true needs date instead of the two times.'),
	location: emptiable,
	description: emptiable,
	customer_id: identifier.nullish(),
	job_ids: savedList(identifier),
	user_id: identifier.nullish().describe('User the appointment belongs to.'),
	location_type: unset(z.enum(['job', 'customer', 'other', 'company'])),
	date: unset(day),
	is_recurring: unset(
		z.union([
			z.literal('true'),
			z.literal(true).transform(() => 'true' as const),
		]),
	).describe('true for one that repeats.'),
	occurence: unset(
		z.enum(['never_end', 'never_repeat', 'until_date']),
	).describe('How it ends. Leap spells it this way.'),
	until_date: unset(day).describe('Needed when occurence is until_date.'),
	repeat: unset(z.enum(['daily', 'weekly', 'monthly', 'yearly'])),
	interval: unset(z.number().int().min(1)).describe(
		'2 with weekly means every second week.',
	),
	by_day: savedList(z.enum(['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'])),
	attendees: savedList(identifier).describe(
		'Users who take part. Reads call them attendees_ids.',
	),
	invites: savedList(email).describe('People outside of Leap to invite.'),
	reminders: z.array(savedReminder).max(5).optional(),
	impact_type: z
		.enum(['all', 'only_this', 'this_and_following_event'])
		.optional()
		.describe(
			'Which ones of a repeating appointment change. Send it for one that repeats: Leap names no default.',
		),
};
const planFields = {
	title: text,
	start_date_time: dateTime
		.optional()
		.describe('In UTC, such as 2027-01-31 16:30:00.'),
	end_date_time: dateTime
		.optional()
		.describe('In UTC, such as 2027-01-31 16:30:00.'),
	full_day: z
		.boolean()
		.optional()
		.describe('true needs date instead of the two times.'),
	date: day.optional().describe('In the time zone of the company.'),
	description: text.optional(),
	repeat: z.enum(['daily', 'weekly', 'monthly', 'yearly']).optional(),
	occurence: z
		.number()
		.int()
		.min(1)
		.max(60)
		.optional()
		.describe('How many times, with repeat. Leap spells it this way.'),
	rep_ids: ids.optional().describe('Users on the job, from users.list.'),
	trade_ids: ids.optional(),
	work_type_ids: ids.optional(),
	work_crew_note_ids: ids
		.optional()
		.describe('Notes for the crew that belong to this job.'),
};
const reach = {
	rep_ids: ids
		.optional()
		.describe(
			'Users on the job. Each one with a connected Google Calendar gets an event there.',
		),
	reminders: reminders.optional().describe('Leap sends them before the start.'),
	suppress_calendar_sync: z
		.boolean()
		.optional()
		.describe('true leaves Google Calendar alone.'),
};
const crew = {
	sub_contractor_ids: ids
		.optional()
		.describe(
			'The crew, from subcontractors.list. They get the job on their own list.',
		),
	suppress_notifications: switched.describe(
		'0 tells the reps of the job and the rep of the customer, who are users of Leap. 1 tells nobody.',
	),
};
// Leap takes everybody and everything off that is missing, so an update has to name it.
const none = (what: string) => what + ' [] takes all of them off.';
const savedSchedule = {
	full_day: toggle.describe('true needs date instead of the two times.'),
	description: z.string().nullable(),
	repeat: unset(z.enum(['daily', 'weekly', 'monthly', 'yearly'])),
	occurence: unset(z.number().int().min(1).max(60)).describe(
		'How many times, with repeat. Leap spells it this way. With apply_to_series the saved value stays when you leave it out.',
	),
	sub_contractor_ids: z
		.array(identifier)
		.describe(none('The crew, from sub_contractors.')),
	rep_ids: z
		.array(identifier)
		.describe(
			none(
				'Users on the job, from reps. Each one with a connected Google Calendar gets an event there.',
			),
		),
	trade_ids: z.array(identifier).describe(none('From trades.')),
	work_type_ids: z.array(identifier).describe(none('From work_types.')),
	work_crew_note_ids: z
		.array(identifier)
		.describe(none('Notes for the crew, from work_crew_notes.')),
	reminders: z.array(savedReminder).max(5).describe(none('From reminders.')),
	suppress_notifications: crew.suppress_notifications,
	suppress_calendar_sync: reach.suppress_calendar_sync,
	apply_to_series: z
		.boolean()
		.optional()
		.describe('true changes every entry of the series.'),
};
const itemFields = {
	category_id: identifier.describe('Category, from itemCategories.list.'),
	unit: text.describe('Unit of measure.'),
	unit_cost: z.number().min(0).describe('What the company pays.'),
	name: text.optional().describe('Needed outside of the category Insurance.'),
	description: text.optional().describe('Needed in the category Insurance.'),
	code: text.optional(),
	selling_price: z.number().min(0).optional(),
	colors: z.array(text).min(1).optional(),
	styles: z.array(text).min(1).optional(),
	sizes: z.array(text).min(1).optional(),
	supplier_id: identifier.optional().describe('Supplier, from suppliers.list.'),
	for_all_trades: z.boolean().optional(),
	trade_ids: ids
		.optional()
		.describe(
			'Outside of materials and labor, send this or for_all_trades true.',
		),
};
type Titled = { name?: string | null; description?: string | null };
const titled = (v: Titled) => Boolean(v.name || v.description);
const TITLED = {
	path: ['name'],
	message: 'Give a name, or a description in the category Insurance',
};
const item = z.strictObject(itemFields).refine(titled, TITLED);
// Leap returns the cost and the price of an item as text, such as 32.00.
const money = z.union([z.number().min(0), z.string().regex(/^\d+(\.\d+)?$/)]);
const savedItem = z
	.strictObject({
		...itemFields,
		unit_cost: money.describe('What the company pays.'),
		name: emptiable,
		description: emptiable,
		code: emptiable,
		selling_price: money.nullish(),
		colors: savedList(text),
		styles: savedList(text),
		sizes: savedList(text),
		supplier_id: identifier
			.nullish()
			.describe('Supplier, from suppliers.list.'),
		for_all_trades: toggle,
		trade_ids: savedList(identifier).describe(
			'Outside of materials and labor, send this or for_all_trades true.',
		),
	})
	.refine(titled, TITLED);
const taskFields = {
	title: text,
	origin: text
		.max(30)
		.describe('Where the task comes from, such as the name of your tool.'),
	users: ids.optional().describe('Users who get the task.'),
	notes: text.optional(),
	due_date: day.optional(),
	job_id: identifier.optional(),
	is_high_priority_task: z.boolean().optional(),
};
const role = z.enum(['customer_rep', 'subs', 'estimators', 'company_crew']);
const measured = z.number().optional();
const macro = {
	macro_id: identifier
		.optional()
		.describe('A macro of the account to fill in here.'),
};
// The body is what Leap's own app SalesPro exports. These are the fields the
// reference explains. Leap takes the rest of an export too.
const worksheet = z.strictObject({
	worksheet_data: z.looseObject({
		estimate: z.looseObject({
			measurement_id: identifier
				.optional()
				.describe('Measurement of the same job, for the formulas.'),
			addedItems: z
				.array(
					z.looseObject({
						isActive: z
							.boolean()
							.describe('Only items with true get into the worksheet.'),
						quantity: z.number(),
						measureSheetItem: z.looseObject({
							name: text.describe('Description of the item, such as Shingles.'),
							measurementType: text.describe('Unit.'),
							category: text
								.optional()
								.describe(
									'Two or more categories become the tiers of the worksheet.',
								),
							...macro,
						}),
						selectedOption: z.looseObject({
							name: text.describe('Name of the item, such as Duration.'),
							price: z.number().optional().describe('Selling price.'),
							...macro,
						}),
					}),
				)
				.min(1)
				.refine(
					(v) => v.some((x) => x.isActive),
					'At least one item needs isActive true',
				),
		}),
	}),
	additional_data: z
		.strictObject({
			include_pricing: switched
				.optional()
				.describe('1 takes the prices over, 0 leaves them empty.'),
			generate_labor: switched
				.optional()
				.describe('1 adds a labor item for each material item.'),
			file_name: text
				.optional()
				.describe('Without it the worksheet is called Results Worksheet.'),
		})
		.optional(),
});
const worked = z.looseObject({
	message: z.string().nullish(),
	status: scalar.nullish(),
});

const customersListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: phones, address, billing, rep, jobs, contacts, canvasser, call_center_rep, referred_by, custom_fields, custom_fields.options, custom_fields.options.sub_options, custom_fields.options.sub_options.linked_parent_options, flags.',
		),
	sort_by: z
		.enum(['id', 'created_at', 'first_name', 'last_name'])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	keyword: z
		.string()
		.optional()
		.describe('Search customers by full name or address'),
	query: z
		.string()
		.optional()
		.describe('Search customers by email and full name'),
	has_jobs: z
		.boolean()
		.optional()
		.describe(
			'Filter customers by whether they have jobs (true) or not (false)',
		),
	lat: latitude.optional().describe('Goes with long and distance.'),
	long: longitude.optional().describe('Goes with lat and distance.'),
	distance: z
		.number()
		.positive()
		.optional()
		.describe('In miles, with lat and long.'),
	trades: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of trade IDs to filter customers by job trades'),
	stages: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Array of workflow stage codes to filter customers by job stages',
		),
	job_number: z
		.string()
		.optional()
		.describe('Filter customers by specific job number'),
	job_alt_id: identifier
		.optional()
		.describe('Filter customers by job alternative ID (partial match)'),
	job_address: z
		.string()
		.optional()
		.describe('Filter customers by job address (partial match)'),
	phone: z.string().optional().describe('Filter customers by phone number'),
	email: z.string().optional().describe('Filter customers by email address'),
	name: z
		.string()
		.optional()
		.describe('Filter customers by full name (search)'),
	first_name: z
		.string()
		.optional()
		.describe('Filter customers by first name (partial match)'),
	last_name: z
		.string()
		.optional()
		.describe('Filter customers by last name (partial match)'),
	or_last_name: z
		.string()
		.optional()
		.describe('Alternative last name search (used with first_name)'),
	city: z.string().optional().describe('Filter customers by city'),
	cities: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of cities to filter customers'),
	country_id: identifier.optional().describe('Filter customers by country ID'),
	address: z
		.string()
		.optional()
		.describe('Filter customers by address (partial match)'),
	rep_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			"Array of customer representative IDs or 'unassigned' for unassigned customers",
		),
	call_center_rep_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			"Array of call center representative IDs, 'unassigned', or 'other'",
		),
	id: identifier.optional().describe('Filter by specific customer ID'),
	customer_note: z.string().optional().describe('Search customers by notes'),
	states: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of state IDs to filter customers'),
	job_rep_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of job representative IDs'),
	not_required: z
		.number()
		.int()
		.optional()
		.describe('Exclude specific customer ID from results'),
	zip_code: z.string().optional().describe('Filter customers by ZIP code'),
	flag_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of customer flag IDs (must exist in flags table)'),
	referred_by_type: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of referral types'),
	referred_by: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Array of referral source IDs (used with referred_by_type=referral)',
		),
	company_name: z
		.string()
		.optional()
		.describe('Filter customers by company name (partial match)'),
	property_name: z
		.string()
		.optional()
		.describe('Filter customers by property name (partial match)'),
	management_company: z
		.string()
		.optional()
		.describe('Filter customers by management company (partial match)'),
	job_contact_person: z
		.string()
		.optional()
		.describe('Filter customers by job contact person'),
	commercial: z
		.boolean()
		.optional()
		.describe('Filter commercial (true) or residential (false) customers'),
	date_range_type: z
		.enum(['customer_created_date', 'customer_updated_date'])
		.optional()
		.describe(
			'Which date start_date and end_date look at. The default is customer_created_date.',
		),
	start_date: day
		.optional()
		.describe('Start date for date range filtering (YYYY-MM-DD)'),
	end_date: day
		.optional()
		.describe('End date for date range filtering (YYYY-MM-DD)'),
	deleted_customers_duration: z
		.boolean()
		.optional()
		.describe('Filter deleted customers by duration (0 or 1)'),
	canvasser_type: z
		.enum(['user', 'other'])
		.optional()
		.describe('Filter by canvasser type (user or other)'),
	canvasser_id: identifier
		.optional()
		.describe(
			'Filter by specific canvasser user ID (when canvasser_type is user)',
		),
	canvasser: z
		.string()
		.optional()
		.describe('Filter by canvasser name or description (partial match)'),
	call_center_rep_type: z
		.enum(['user', 'other'])
		.optional()
		.describe('Filter by call center representative type (user or other)'),
	call_center_rep_id: identifier
		.optional()
		.describe(
			'Filter by specific call center representative user ID (when call_center_rep_type is user)',
		),
	call_center_rep: z
		.string()
		.optional()
		.describe(
			'Filter by call center representative name or description (partial match)',
		),
	additional_emails: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of additional email addresses to filter customers'),
	rep_id: identifier
		.optional()
		.describe(
			'Filter by single customer representative ID (alternative to rep_ids[])',
		),
	is_active: z
		.boolean()
		.optional()
		.describe(
			'Filter by customer active status (true for active, false for inactive)',
		),
	has_notes: z
		.boolean()
		.optional()
		.describe(
			'Filter customers by whether they have notes (true) or not (false)',
		),
	has_address: z
		.boolean()
		.optional()
		.describe(
			'Filter customers by whether they have an address (true) or not (false)',
		),
	has_phone: z
		.boolean()
		.optional()
		.describe(
			'Filter customers by whether they have phone numbers (true) or not (false)',
		),
	created_by: z
		.number()
		.int()
		.optional()
		.describe('Filter customers by the user who created them'),
	updated_by: z
		.number()
		.int()
		.optional()
		.describe('Filter customers by the user who last updated them'),
});
const customersGetInput = z.strictObject({
	customer_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: phones, address, billing, rep, jobs, contacts, canvasser, call_center_rep, referred_by, custom_fields, custom_fields.options, custom_fields.options.sub_options, custom_fields.options.sub_options.linked_parent_options, flags.',
		),
});
const customersCreateInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add to the reply, with the names from customers.get.',
		),
	body: customer,
});
const customersUpdateInput = z.strictObject({
	customer_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add to the reply, with the names from customers.get.',
		),
	body: savedCustomer,
});
const prospectsCreateInput = z.strictObject({
	body: z
		.strictObject({
			...customerFields,
			job: z
				.strictObject({
					...jobFields,
					...jobPlace,
					same_as_customer_address: z
						.boolean()
						.describe(
							'true uses the address of the customer. false needs the address here.',
						),
					same_as_customer_rep: z.boolean().optional(),
					lat: latitude.optional(),
					long: longitude.optional(),
					other_trade_type_description: text.optional(),
				})
				.refine((v) => v.same_as_customer_address || placed(v), PLACED)
				.optional(),
		})
		.refine(named, NAMED),
});
const contactsListInput = z.strictObject({
	phone: z.string().optional(),
	email: z.string().optional(),
	name: z.string().optional(),
	job_id: identifier.optional(),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const jobsListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: address, estimators, reps, customer, sub_contractors, projects, work_types, trades, division, deleted_by, financial_details, custom_fields, custom_fields.options, custom_fields.options.sub_options, custom_fields.options.sub_options.linked_parent_options, flags, insurance_details.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	sort_by: z.string().optional().describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	keyword: z.string().optional().describe('Search jobs by keyword'),
	awarded_jobs: z.boolean().optional().describe('Filter for awarded jobs only'),
	awarded_from: day
		.optional()
		.describe('Start date for awarded jobs filter (YYYY-MM-DD)'),
	awarded_to: day
		.optional()
		.describe('End date for awarded jobs filter (YYYY-MM-DD)'),
	parent_id: identifier.optional().describe('Filter jobs by parent job ID'),
	parent_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of parent job IDs'),
	job_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of specific job IDs to filter'),
	exclude_parent: z
		.boolean()
		.optional()
		.describe('Exclude parent jobs from results'),
	include_projects: z
		.boolean()
		.optional()
		.describe('Include project jobs in results'),
	projects_only: z.boolean().optional().describe('Return only project jobs'),
	project_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of project IDs'),
	exclude_multijobs: z
		.boolean()
		.optional()
		.describe('Exclude multi-jobs from results'),
	multi_jobs_only: z.boolean().optional().describe('Return only multi-jobs'),
	users: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of user IDs to filter jobs'),
	job_number: z.string().optional().describe('Filter by specific job number'),
	job_alt_id: identifier
		.optional()
		.describe('Filter by job alternative ID (partial match)'),
	trades: z.array(identifier).min(1).optional().describe('Array of trade IDs'),
	job_types: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of job type IDs'),
	work_types: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of work type IDs'),
	exclude_job_types: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of job type IDs to exclude'),
	category_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of category IDs'),
	rep_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe("Array of customer representative IDs or 'unassigned'"),
	job_rep_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe("Array of job representative IDs or 'unassigned'"),
	estimator_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe("Array of estimator IDs or 'unassigned'"),
	sales_performance_for: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of sales performance types'),
	user_id: identifier
		.optional()
		.describe('User ID for sales performance filtering'),
	user_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of user IDs for sales performance filtering'),
	sub_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of sub-contractor IDs'),
	job_name: z
		.string()
		.optional()
		.describe('Filter jobs by job name (partial match)'),
	name: z.string().optional().describe('Filter jobs by name (partial match)'),
	customer_name: z.string().optional().describe('Filter jobs by customer name'),
	first_name: z
		.string()
		.optional()
		.describe('Filter jobs by customer first name'),
	last_name: z
		.string()
		.optional()
		.describe('Filter jobs by customer last name'),
	job_address: z
		.string()
		.optional()
		.describe('Filter jobs by job address (partial match)'),
	job_city: z.string().optional().describe('Filter jobs by job city'),
	job_cities: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of job cities'),
	address: z
		.string()
		.optional()
		.describe('Filter jobs by customer address (partial match)'),
	city: z.string().optional().describe('Filter jobs by customer city'),
	cities: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of customer cities'),
	stages: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of workflow stage codes'),
	id: identifier.optional().describe('Filter by customer ID'),
	customer_id: identifier.optional().describe('Filter by specific customer ID'),
	wp_jobs: z.boolean().optional().describe('Filter for WordPress jobs only'),
	wp_unseen_jobs: z
		.boolean()
		.optional()
		.describe('Filter for unseen WordPress jobs only'),
	date_range_type: z
		.enum([
			'job_created_date',
			'job_stage_changed_date',
			'job_completion_date',
			'contract_signed_date',
			'job_awarded_date',
			'job_updated_date',
			'job_lost_date',
			'job_invoiced_date',
		])
		.optional()
		.describe(
			'Which date start_date and end_date look at. The default is job_created_date.',
		),
	start_date: day
		.optional()
		.describe('Start date for date range filtering (YYYY-MM-DD)'),
	end_date: day
		.optional()
		.describe('End date for date range filtering (YYYY-MM-DD)'),
	created_date: day
		.optional()
		.describe('Filter by specific job creation date (YYYY-MM-DD)'),
	updated_date: day
		.optional()
		.describe('Filter by specific job update date (YYYY-MM-DD)'),
	stage_changed_date: day
		.optional()
		.describe('Filter by specific stage change date (YYYY-MM-DD)'),
	zip_code: z.string().optional().describe('Filter jobs by customer ZIP code'),
	job_zip_code: z.string().optional().describe('Filter jobs by job ZIP code'),
	unassigned_jr: z
		.boolean()
		.optional()
		.describe('Filter for jobs without job representatives'),
	unassigned_cr: z
		.boolean()
		.optional()
		.describe('Filter for jobs without customer representatives'),
	flag_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Array of flag IDs to filter jobs by (must exist in flags table)',
		),
	follow_up_marks: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of follow-up mark types'),
	lost_job_from: day
		.optional()
		.describe('Start date for lost job filter (YYYY-MM-DD)'),
	lost_job_to: day
		.optional()
		.describe('End date for lost job filter (YYYY-MM-DD)'),
	include_lost_jobs: z
		.boolean()
		.optional()
		.describe(
			'Include lost jobs in results. For an AI connector token, a request with `customer_id` also hides lost jobs unless this is sent',
		),
	lat: latitude.optional().describe('Goes with long and distance.'),
	long: longitude.optional().describe('Goes with lat and distance.'),
	distance: z
		.number()
		.positive()
		.optional()
		.describe('In miles, with lat and long.'),
	referred_type: z
		.enum([
			'all',
			'referral',
			'google',
			'facebook',
			'angi',
			'thumbtack',
			'other',
		])
		.optional()
		.describe('Filter by customer referral type'),
	referred_by: z
		.number()
		.int()
		.optional()
		.describe('Filter by specific referral source ID'),
	without_schedules: z
		.boolean()
		.optional()
		.describe('Filter jobs without schedules'),
	job_contact_person: z
		.string()
		.optional()
		.describe('Filter by job contact person'),
	exclude_pb_jobs: z
		.boolean()
		.optional()
		.describe('Exclude production board jobs'),
	priority: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of job priorities'),
	with_archived: z.boolean().optional().describe('Include archived jobs'),
	only_archived: z.boolean().optional().describe('Return only archived jobs'),
	project_number: z.string().optional().describe('Filter by project number'),
	project_alt_id: identifier
		.optional()
		.describe('Filter by project alternative ID'),
	exclude_bad_leads: z.boolean().optional().describe('Exclude bad lead jobs'),
	bad_leads: z.boolean().optional().describe('Return only bad lead jobs'),
	awarded: z.boolean().optional().describe('Filter for awarded jobs only'),
	for_bid_proposal: z
		.boolean()
		.optional()
		.describe('Filter for jobs with bid proposals'),
	for_accepted_proposal: z
		.boolean()
		.optional()
		.describe('Filter for jobs with accepted proposals'),
	has_change_orders: z
		.boolean()
		.optional()
		.describe('Filter for jobs with change orders'),
	include_deleted_jobs: z
		.boolean()
		.optional()
		.describe('Include deleted jobs in results'),
	financial_status: z
		.enum([
			'receivable',
			'payable',
			'cleared',
			'received',
			'amount_owed',
			'credits',
			'unapplied_credits',
			'applied_credits',
			'total_invoice_amount',
			'total_amount_without_invoice',
			'total_invoice_received_payment',
			'received_payment_without_invoice',
			'invoice_receivable',
			'receivable_without_invoice',
			'net_receivable',
			'receivable_credits',
		])
		.optional()
		.describe('Filter jobs by financial status'),
});
const jobsGetInput = z.strictObject({
	job_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: address, estimators, reps, customer, sub_contractors, projects, work_types, trades, job_notes, division, custom_fields, custom_fields.options, custom_fields.options.sub_options, custom_fields.options.sub_options.linked_parent_options, flags, insurance_details.',
		),
});
const jobsCreateInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add to the reply, with the names from jobs.get.',
		),
	body: z
		.strictObject({ ...fullJob, ...jobPlace })
		.refine((v) => v.same_as_customer_address !== false || placed(v), PLACED),
});
const jobsUpdateInput = z.strictObject({
	job_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add to the reply, with the names from jobs.get.',
		),
	body: z.strictObject({ ...fullJob, ...savedJob }),
});
const jobsMoveToStageInput = z.strictObject({
	body: z.strictObject({
		job_id: identifier,
		stage: identifier.describe(
			'Code of the stage, not its ID, from workflowStages.list.',
		),
	}),
});
const jobsListStageHistoryInput = z.strictObject({
	job_id: segment,
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const jobsGetFinancialSummaryInput = z.strictObject({ job_id: segment });
const jobsSetPriceInput = z.strictObject({
	job_id: segment,
	body: z
		.strictObject({
			amount: amount.describe('The new price.'),
			taxable: z.boolean().optional(),
			tax_rate: z
				.number()
				.min(0)
				.max(999.999)
				.optional()
				.describe('In percent.'),
			tax_amount: amount.optional(),
		})
		.refine(
			(v) =>
				v.taxable
					? (v.tax_rate === undefined) !== (v.tax_amount === undefined)
					: v.tax_rate === undefined && v.tax_amount === undefined,
			{
				path: ['taxable'],
				message:
					'With taxable true send tax_rate or tax_amount, not both. Without it send neither',
			},
		),
});
const jobNotesListInput = z.strictObject({
	job_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add: created_by, modified_by.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const jobNotesCreateInput = z.strictObject({
	job_id: segment,
	body: z.strictObject({ note: text }),
});
const jobNotesUpdateInput = z.strictObject({
	note_id: segment,
	body: z.strictObject({ note: text }),
});
const jobFilesListInput = z.strictObject({
	job_id: segment,
	parent_id: identifier
		.optional()
		.describe("Folder ID to list. Omit to list the job's top-level folders"),
	type: z
		.enum(['dir', 'file'])
		.optional()
		.describe('dir = folders only, file = files only'),
	keyword: z
		.string()
		.optional()
		.describe('Return items whose name contains this text'),
	mime_type: z
		.enum(['images', 'files'])
		.optional()
		.describe('images = image files only, files = document files only'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const jobFilesCreateFolderInput = z.strictObject({
	job_id: segment,
	body: z.strictObject({
		directory: text
			.max(200)
			.regex(/^[A-Za-z0-9_ ]+(\/[A-Za-z0-9_ ]+){0,9}$/)
			.describe(
				'Such as Inspection or Inspection/Before. Letters, numbers, spaces and _, up to 10 levels.',
			),
	}),
});
const measurementsCreateInput = z.strictObject({
	body: z.strictObject({
		job_id: identifier,
		title: text,
		values: z
			.array(
				z.strictObject({
					trade_id: identifier,
					attributes: z
						.array(
							z
								.strictObject({
									attribute_id: identifier.describe(
										'From trades.list with attributes.unit in includes.',
									),
									value: measured,
									sub_attributes: z
										.array(
											z.strictObject({
												attribute_id: identifier,
												value: measured,
											}),
										)
										.min(1)
										.optional()
										.describe(
											'Values go here and not on the attribute above them.',
										),
								})
								.refine(
									(v) => v.value === undefined || !v.sub_attributes,
									'Put the values on the sub attributes only',
								),
						)
						.min(1),
				}),
			)
			.min(1),
	}),
});
const vendorBillsListInput = z.strictObject({
	job_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add: attachments, vendor, lines.'),
	status: z
		.enum(['open', 'closed', 'overdue', 'all'])
		.optional()
		.describe('Filter vendor bills by status'),
	bill_date_from: day
		.optional()
		.describe('Filter vendor bills from this date (Y-M-D format)'),
	bill_date_to: day
		.optional()
		.describe('Filter vendor bills to this date (Y-M-D format)'),
	due_date_from: day
		.optional()
		.describe(
			'Filter vendor bills with due date from this date (Y-M-D format)',
		),
	due_date_to: day
		.optional()
		.describe('Filter vendor bills with due date to this date (Y-M-D format)'),
	amount_min: z
		.number()
		.optional()
		.describe('Filter vendor bills with minimum amount'),
	amount_max: z
		.number()
		.optional()
		.describe('Filter vendor bills with maximum amount'),
	vendor_id: identifier
		.optional()
		.describe('Filter vendor bills by specific vendor ID'),
	bill_number: z
		.string()
		.optional()
		.describe('Filter vendor bills by bill number (partial match)'),
	origin: z
		.enum(['JobProgress', 'Quickbooks'])
		.optional()
		.describe('Filter vendor bills by origin'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	sort_by: z
		.enum([
			'id',
			'bill_date',
			'due_date',
			'total_amount',
			'created_at',
			'updated_at',
		])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
});
const invoicesListInput = z.strictObject({
	job_id: segment,
	status: z
		.enum(['open', 'closed', 'all'])
		.optional()
		.describe(
			'Filter invoices by status (open, closed, or all). The default is open.',
		),
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add: lines, custom_tax.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const changeOrdersListInput = z.strictObject({
	job_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add: entities.'),
	updated_since: clock
		.optional()
		.describe(
			'Return only change orders created or updated at or after this time (Y-m-d or Y-m-d H:i:s)',
		),
	exclude_canceled: z
		.boolean()
		.optional()
		.describe(
			'Set to 1 or true to leave cancelled change orders out of the response',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const paymentsListInput = z.strictObject({
	job_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: transfer_from_payment, transfer_to_payment.',
		),
	status: z
		.enum(['open', 'closed', 'canceled', 'all'])
		.optional()
		.describe('Filter payments by status'),
	method: z
		.enum(['cash', 'check', 'credit_card', 'bank_transfer', 'other'])
		.optional()
		.describe('Filter payments by payment method'),
	date_from: day
		.optional()
		.describe('Filter payments from this date (Y-M-D format)'),
	date_to: day
		.optional()
		.describe('Filter payments to this date (Y-M-D format)'),
	amount_min: z
		.number()
		.optional()
		.describe('Filter payments with minimum amount'),
	amount_max: z
		.number()
		.optional()
		.describe('Filter payments with maximum amount'),
	serial_number: z
		.string()
		.optional()
		.describe('Filter payments by serial number (partial match)'),
	echeque_number: z
		.string()
		.optional()
		.describe('Filter payments by e-check number (partial match)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	sort_by: z
		.enum(['id', 'date', 'payment', 'serial_number', 'created_at'])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
});
const paymentsListMethodsInput = z.strictObject({
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const paymentsRecordInput = z.strictObject({
	job_id: segment,
	body: z.strictObject({
		payment: amount.min(0.01).describe('Amount that was paid.'),
		payment_method_id: identifier.describe('From payments.listMethods.'),
		reference_number: text.max(20).optional(),
		date: day.optional(),
	}),
});
const customFieldsListInput = z.strictObject({
	model_type: z
		.enum(['customer', 'job'])
		.optional()
		.describe('Filter custom fields by the entity type they apply to'),
	active: z
		.boolean()
		.optional()
		.describe('true for active fields only, false for inactive ones.'),
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: options, options.sub_options, options.sub_options.linked_options, options.sub_options.linked_parent_options.',
		),
	limit: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe('How many on a page, up to 200.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const customFieldsListSubOptionsInput = z.strictObject({
	custom_field_id: segment.describe(
		'Parent custom_field id (e.g. `2482` for the `Service Location` cascade)',
	),
	option_id: segment.describe(
		"Parent option id — typically the next level's group header (e.g. `1300` for `City`). Ignored when linked_options[] is supplied.",
	),
	linked_options: ids
		.optional()
		.describe(
			'Picked options one level up. Only what fits them comes back, and option_id is ignored.',
		),
	active: z
		.boolean()
		.optional()
		.describe('true for active options only, false for inactive ones.'),
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add: linked_options, linked_parent_options.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(200)
		.optional()
		.describe('How many on a page, up to 200.'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const tradesListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: work_types, attributes.unit, attributes.sub_attributes.unit.',
		),
	sort_by: z
		.enum(['id', 'name', 'color', 'created_at', 'updated_at'])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	name: z.string().optional().describe('Filter trades by name (partial match)'),
	color: z.string().optional().describe('Filter trades by color'),
	active: z
		.boolean()
		.optional()
		.describe('Filter trades by active status (true) or inactive (false)'),
	work_type_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of work type IDs to filter trades'),
	attribute_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of attribute IDs to filter trades'),
	unit_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of unit IDs to filter trades'),
	locked: z
		.boolean()
		.optional()
		.describe('Filter trades by locked status (true) or unlocked (false)'),
	keyword: z
		.string()
		.optional()
		.describe('Search trades by name or description'),
	query: z.string().optional().describe('Search trades by name or description'),
});
const flagsListInput = z.strictObject({
	flag_for: z
		.enum(['customer', 'job'])
		.describe('Filter by flag type. Required — must be `customer` or `job`.'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const divisionsListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: address, users, trades, work_types, settings.',
		),
	sort_by: z
		.enum(['id', 'name', 'color', 'email', 'created_at', 'updated_at'])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	name: z
		.string()
		.optional()
		.describe('Filter divisions by name (partial match)'),
	color: z.string().optional().describe('Filter divisions by color'),
	email: z
		.string()
		.optional()
		.describe('Filter divisions by email address (partial match)'),
	phone: z
		.string()
		.optional()
		.describe('Filter divisions by phone number (partial match)'),
	active: z
		.boolean()
		.optional()
		.describe('Filter divisions by active status (true) or inactive (false)'),
	city: z.string().optional().describe('Filter divisions by city'),
	state_id: identifier.optional().describe('Filter divisions by state ID'),
	country_id: identifier.optional().describe('Filter divisions by country ID'),
	zip_code: z.string().optional().describe('Filter divisions by ZIP code'),
	user_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of user IDs to filter divisions'),
	trade_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of trade IDs to filter divisions'),
	work_type_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of work type IDs to filter divisions'),
	keyword: z
		.string()
		.optional()
		.describe('Search divisions by name, email, or phone'),
	query: z
		.string()
		.optional()
		.describe('Search divisions by name, email, or phone'),
});
const usersListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: profile, division, group, role, company, permissions, settings, preferences.',
		),
	sort_by: z
		.enum([
			'id',
			'first_name',
			'last_name',
			'email',
			'created_at',
			'updated_at',
			'last_login_date',
			'group_id',
			'division_id',
			'company_id',
		])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	active: z
		.boolean()
		.optional()
		.describe('Filter by active status (true) or inactive (false)'),
	inactive: z
		.boolean()
		.optional()
		.describe('Filter by inactive status (true) or active (false)'),
	division_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of division IDs to filter users by division'),
	group_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of group IDs to filter users by group'),
	role_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of role IDs to filter users by role'),
	company_id: identifier
		.optional()
		.describe('Filter users by specific company ID'),
	keyword: z
		.string()
		.optional()
		.describe(
			'Search users by first name, last name, or email (partial match)',
		),
	query: z
		.string()
		.optional()
		.describe('Search users by first name, last name, or email'),
	with_inactive: z
		.boolean()
		.optional()
		.describe(
			'Include both active and inactive users (true) or only active (false)',
		),
	user_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of specific user IDs to retrieve'),
	only_sub_contractors: z
		.boolean()
		.optional()
		.describe(
			'Filter to show only sub-contractors (true) or all users (false)',
		),
	first_name: z
		.string()
		.optional()
		.describe('Filter users by first name (partial match)'),
	last_name: z
		.string()
		.optional()
		.describe('Filter users by last name (partial match)'),
	email: z
		.string()
		.optional()
		.describe('Filter users by email address (partial match)'),
	phone: z
		.string()
		.optional()
		.describe('Filter users by phone number (partial match)'),
	city: z.string().optional().describe('Filter users by city'),
	state_id: identifier.optional().describe('Filter users by state ID'),
	country_id: identifier.optional().describe('Filter users by country ID'),
	zip_code: z.string().optional().describe('Filter users by ZIP code'),
	position: z.string().optional().describe('Filter users by job position'),
	admin_privilege: z
		.boolean()
		.optional()
		.describe(
			'Filter users by admin privilege (true) or regular users (false)',
		),
	created_date: day
		.optional()
		.describe('Filter users by creation date (YYYY-MM-DD)'),
	updated_date: day
		.optional()
		.describe('Filter users by last update date (YYYY-MM-DD)'),
	last_login_date: day
		.optional()
		.describe('Filter users by last login date (YYYY-MM-DD)'),
	status: z
		.enum(['active', 'inactive', 'suspended'])
		.optional()
		.describe('Filter users by status'),
	lat: latitude.optional().describe('Goes with long and distance.'),
	long: longitude.optional().describe('Goes with lat and distance.'),
	distance: z
		.number()
		.positive()
		.optional()
		.describe('In miles, with lat and long.'),
});
const usersCheckEmailInput = z.strictObject({
	body: z.strictObject({ email }),
});
const subcontractorsListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add: role.'),
	division_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of division IDs to filter sub-contractors'),
	query: z
		.string()
		.optional()
		.describe('Search sub-contractors by email, first name, or last name'),
	with_deactivated: z
		.boolean()
		.optional()
		.describe(
			'Include both active and inactive sub-contractors (true) or only active (false)',
		),
	type: z
		.enum(['labor', 'sub_contractor'])
		.optional()
		.describe('Filter by type (labor or sub_contractor)'),
	is_active: z
		.boolean()
		.optional()
		.describe('Filter by active status (true for active, false for inactive)'),
	trades: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of trade IDs to filter sub-contractors'),
	work_types: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of work type IDs to filter sub-contractors'),
	city: z.string().optional().describe('Filter sub-contractors by city'),
	state_id: identifier
		.optional()
		.describe('Filter sub-contractors by state ID'),
	country_id: identifier
		.optional()
		.describe('Filter sub-contractors by country ID'),
	rating_min: z
		.number()
		.optional()
		.describe('Filter sub-contractors with minimum rating'),
	rating_max: z
		.number()
		.optional()
		.describe('Filter sub-contractors with maximum rating'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	sort_by: z
		.enum([
			'id',
			'first_name',
			'last_name',
			'email',
			'rating',
			'created_at',
			'updated_at',
		])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
});
const workflowStagesListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: workflow, options, transitions, permissions, settings.',
		),
	sort_by: z
		.enum([
			'id',
			'code',
			'name',
			'position',
			'created_at',
			'updated_at',
			'jobs_count',
		])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	stage_code: z
		.string()
		.optional()
		.describe('Filter stages by stage code (exact match)'),
	workflow_id: identifier.optional().describe('Filter stages by workflow ID'),
	name: z.string().optional().describe('Filter stages by name (partial match)'),
	locked: z
		.boolean()
		.optional()
		.describe('Filter stages by locked status (true) or unlocked (false)'),
	position: z.number().int().optional().describe('Filter stages by position'),
	color: z.string().optional().describe('Filter stages by color'),
	active: z
		.boolean()
		.optional()
		.describe('Filter stages by active status (true) or inactive (false)'),
	has_options: z
		.boolean()
		.optional()
		.describe('Filter stages that have options (true) or no options (false)'),
	has_transitions: z
		.boolean()
		.optional()
		.describe(
			'Filter stages that have transitions (true) or no transitions (false)',
		),
	jobs_count_min: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Filter stages with minimum jobs count'),
	jobs_count_max: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Filter stages with maximum jobs count'),
	created_date: day
		.optional()
		.describe('Filter stages by creation date (YYYY-MM-DD)'),
	updated_date: day
		.optional()
		.describe('Filter stages by last update date (YYYY-MM-DD)'),
	keyword: z.string().optional().describe('Search stages by name or code'),
	query: z.string().optional().describe('Search stages by name or code'),
	division_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Filter job counts by division IDs (array of integers)'),
});
const referralsListInput = z.strictObject({
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const countriesListInput = z.strictObject({
	company_id: identifier
		.optional()
		.describe(
			'ID of a particular subscriber (Pass to get the country of a particular company only)',
		),
});
const countriesListStatesInput = z.strictObject({
	country_id: segment,
	company_id: identifier
		.optional()
		.describe(
			'ID of a particular subscriber (Pass to get the states of a particular company only)',
		),
});
const appointmentsListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: user, attendees, jobs, result_option, reminders, customer, created_by, attachments.',
		),
	sort_by: z
		.enum([
			'id',
			'start_date_time',
			'end_date_time',
			'created_at',
			'title',
			'customer_id',
			'user_id',
		])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	duration: z
		.enum(['date', 'upcoming', 'today'])
		.optional()
		.describe('Duration type filter'),
	date_range_type: z
		.enum(['appointment_created_date', 'appointment_updated_date'])
		.optional()
		.describe(
			'Which date start_date and end_date look at. The default is appointment_created_date.',
		),
	start_date: clock
		.optional()
		.describe('Start date for filtering (YYYY-MM-DD HH:MM:SS)'),
	end_date: clock
		.optional()
		.describe('End date for filtering (YYYY-MM-DD HH:MM:SS)'),
	for: z
		.enum(['unassigned'])
		.optional()
		.describe('Filter for unassigned appointments'),
	users: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of user IDs to filter appointments'),
	customer_id: identifier
		.optional()
		.describe('Filter appointments by specific customer ID'),
	job_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of job IDs to filter appointments'),
	ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Only these appointments.'),
	created_by: z
		.number()
		.int()
		.optional()
		.describe('Filter appointments by user who created them'),
	with_job: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by whether they have associated jobs (true) or not (false)',
		),
	division_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of division IDs to filter appointments by job divisions'),
	category_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of category IDs to filter appointments by job categories'),
	trades: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of trade IDs to filter appointments by job trades'),
	work_types: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Array of work type IDs to filter appointments by job work types',
		),
	job_flag_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of flag IDs to filter appointments by job flags'),
	cities: z
		.array(z.string().min(1))
		.min(1)
		.optional()
		.describe('Array of cities to filter appointments by job location'),
	repeat: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by recurring status (true) or single occurrence (false)',
		),
	title: z
		.string()
		.optional()
		.describe('Filter appointments by title (partial match)'),
	description: z
		.string()
		.optional()
		.describe('Filter appointments by description (partial match)'),
	location: z
		.string()
		.optional()
		.describe('Filter appointments by location (partial match)'),
	location_type: z
		.enum(['job', 'customer', 'other', 'company'])
		.optional()
		.describe('Filter appointments by location type'),
	full_day: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by full day status (true) or time-specific (false)',
		),
	is_recurring: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by recurring status (true) or single occurrence (false)',
		),
	is_completed: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by completion status (true) or incomplete (false)',
		),
	result_option_id: identifier
		.optional()
		.describe('Filter appointments by specific result option ID'),
	has_reminders: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by whether they have reminders (true) or not (false)',
		),
	has_attendees: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by whether they have attendees (true) or not (false)',
		),
	has_invites: z
		.boolean()
		.optional()
		.describe(
			'Filter appointments by whether they have external invites (true) or not (false)',
		),
	lat: latitude.optional().describe('Goes with long and distance.'),
	long: longitude.optional().describe('Goes with lat and distance.'),
	distance: z
		.number()
		.positive()
		.optional()
		.describe('In miles, with lat and long.'),
	states: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of state IDs to filter appointments by location'),
	zip_code: z.string().optional().describe('Filter appointments by ZIP code'),
	country_id: identifier
		.optional()
		.describe('Filter appointments by country ID'),
	keyword: z
		.string()
		.optional()
		.describe('Search appointments by title, description, or location'),
	query: z
		.string()
		.optional()
		.describe('Search appointments by title and description'),
	not_required: z
		.number()
		.int()
		.optional()
		.describe('Exclude specific appointment ID from results'),
});
const appointmentsCreateInput = z.strictObject({
	body: z
		.strictObject({ ...appointmentFields })
		.refine(timed, TIMED)
		.refine(complete, COMPLETE),
});
const appointmentsCreateWithGuestsInput = z.strictObject({
	body: z
		.strictObject({ ...appointmentFields, ...guests })
		.refine(timed, TIMED)
		.refine(complete, COMPLETE)
		.refine((v) => v.attendees || v.invites || v.reminders, {
			path: ['attendees'],
			message: 'Add people or reminders. appointments.create makes one without',
		}),
});
const appointmentsUpdateInput = z.strictObject({
	appointment_id: segment.describe('The ID of the appointment to update'),
	body: z
		.strictObject({ ...appointmentFields, ...savedAppointment })
		.refine(timed, TIMED)
		.refine(complete, COMPLETE),
});
const appointmentsGetResultInput = z.strictObject({ appointment_id: segment });
const appointmentsListResultOptionsInput = z.strictObject({
	appointment_id: segment.describe('The ID of the appointment'),
});
const appointmentsSetResultInput = z.strictObject({
	appointment_id: segment,
	body: z.strictObject({
		result_option_id: identifier.describe(
			'From appointments.listResultOptions.',
		),
		result: z
			.array(z.strictObject({ name: text, type: text, value: text.max(100) }))
			.min(1)
			.describe(
				'The fields of that option, with name and type as listed there.',
			),
	}),
});
const schedulesListInput = z.strictObject({
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: created_by, modified_by, sub_contractors, reps, trades, work_types, work_crew_notes, reminders, job, customer.',
		),
	job_flag_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of job flag IDs to filter schedules'),
	job_address: z
		.string()
		.optional()
		.describe('Filter by job address (searches address line 1, city, and zip)'),
	job_id: identifier.optional().describe('Filter schedules by specific job ID'),
	customer_id: identifier
		.optional()
		.describe('Filter schedules by specific customer ID'),
	sub_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of sub-contractor IDs to filter schedules'),
	date: day
		.optional()
		.describe(
			'Filter schedules by date (Y-M-D format, gets schedules of or after this date)',
		),
	start_date_time: day
		.optional()
		.describe('Filter schedules after this date (Y-M-D format)'),
	end_date_time: day
		.optional()
		.describe('Filter schedules before this date (Y-M-D format)'),
	type: z
		.enum(['event', 'schedule'])
		.optional()
		.describe('Filter by type (event or schedule)'),
	customer_name: z
		.string()
		.optional()
		.describe('Filter by customer first name'),
	division_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of division IDs to filter schedules'),
	category_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of category IDs to filter schedules'),
	job_rep_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of job representative IDs to filter schedules'),
	trades: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of trade IDs to filter schedules'),
	work_types: z
		.array(identifier)
		.min(1)
		.optional()
		.describe('Array of work type IDs to filter schedules'),
	sort_by: z.enum(['id']).optional().describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const schedulesGetInput = z.strictObject({
	schedule_id: segment.describe(
		'The id from the listing — the occurrence id, not the underlying schedule id.',
	),
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: created_by, modified_by, sub_contractors, reps, trades, work_types, work_crew_notes, reminders, job, customer.',
		),
});
const schedulesCreateInput = z.strictObject({
	body: z
		.strictObject({ ...planFields, job_id: identifier })
		.refine(timed, TIMED)
		.refine((v) => !v.occurence || v.repeat !== undefined, {
			path: ['repeat'],
			message: 'occurence needs repeat',
		}),
});
const schedulesCreateWithCrewInput = z.strictObject({
	body: z
		.strictObject({ ...planFields, job_id: identifier, ...reach, ...crew })
		.refine(timed, TIMED)
		.refine((v) => !v.occurence || v.repeat !== undefined, {
			path: ['repeat'],
			message: 'occurence needs repeat',
		}),
});
const schedulesUpdateInput = z.strictObject({
	schedule_id: segment.describe(
		'The id from the listing — the occurrence id, not the underlying schedule id.',
	),
	body: z
		.strictObject({ ...planFields, ...savedSchedule })
		.refine(timed, TIMED)
		.refine((v) => !v.occurence || v.repeat !== undefined, {
			path: ['repeat'],
			message: 'occurence needs repeat',
		}),
});
const schedulesDeleteInput = z.strictObject({
	schedule_id: segment.describe(
		'The id from the listing — the occurrence id, not the underlying schedule id.',
	),
	apply_to_series: z
		.enum(['true', 'false'])
		.optional()
		.describe('The text true deletes the whole series.'),
	suppress_calendar_sync: z
		.enum(['true', 'false'])
		.optional()
		.describe('The text true leaves Google Calendar alone.'),
});
const tasksListInput = z.strictObject({
	job_id: identifier.optional().describe('Only the tasks of this job'),
	user_id: identifier
		.optional()
		.describe('Only the tasks assigned to this user'),
	status: z
		.enum(['pending', 'completed'])
		.optional()
		.describe('pending (open) or completed'),
	due_date_from: day
		.optional()
		.describe('Tasks due on or after this date (YYYY-MM-DD)'),
	due_date_to: day
		.optional()
		.describe('Tasks due on or before this date (YYYY-MM-DD)'),
	has_due_date: z
		.boolean()
		.optional()
		.describe('1: only tasks with a due date. 0: only tasks without one'),
	division_ids: z
		.array(identifier)
		.min(1)
		.optional()
		.describe(
			'Only the tasks assigned to users in these divisions (tasks assigned to users with access to all divisions are always included)',
		),
	sort_by: z
		.enum(['created_at', 'due_date', 'updated_at'])
		.optional()
		.describe('Field to sort by (default created_at)'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (default desc)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const tasksGetInput = z.strictObject({ task_id: segment.describe('Task id') });
const tasksCreateInput = z.strictObject({
	body: z.strictObject({
		...taskFields,
		users: ids.describe('Users who get the task, from users.list.'),
	}),
});
const tasksCreateAndNotifyInput = z.strictObject({
	body: z
		.strictObject({
			...taskFields,
			email_notification: z.boolean(),
			message_notification: z.boolean(),
			assign_to_setting: z
				.array(role)
				.min(1)
				.optional()
				.describe('Roles on the job who get the task.'),
			notify_users: ids
				.optional()
				.describe('Users who are told when the task is done.'),
			notify_user_setting: z
				.array(role)
				.min(1)
				.optional()
				.describe('Roles on the job who are told when the task is done.'),
		})
		.refine((v) => v.users || v.assign_to_setting, {
			path: ['users'],
			message: 'Give users or assign_to_setting',
		}),
});
const tasksUpdateInput = z.strictObject({
	task_id: segment.describe('Task id'),
	body: some(
		z.strictObject({
			title: text.optional(),
			notes: z.string().nullish().describe('null clears it.'),
			due_date: day.nullish().describe('null clears it.'),
			is_high_priority_task: z.boolean().optional(),
		}),
	),
});
const tasksSetNotifiedUsersInput = z.strictObject({
	task_id: segment.describe('Task id'),
	body: z.strictObject({
		notify_users: z.array(identifier).describe('Users, from users.list.'),
	}),
});
const tasksCompleteInput = z.strictObject({
	task_id: segment.describe('Task id'),
});
const tasksDeleteInput = z.strictObject({
	task_id: segment.describe('Task id'),
});
const proposalsListInput = z.strictObject({
	job_id: identifier.optional(),
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add. The reference does not list the names.'),
	status: z
		.enum(['draft', 'sent', 'accepted', 'rejected', 'expired', 'all'])
		.optional()
		.describe('Filter proposals by status'),
	customer_id: identifier
		.optional()
		.describe('Filter proposals by customer ID'),
	created_by: z
		.number()
		.int()
		.optional()
		.describe('Filter proposals by user who created them'),
	date_from: day
		.optional()
		.describe('Filter proposals from this date (Y-M-D format)'),
	date_to: day
		.optional()
		.describe('Filter proposals to this date (Y-M-D format)'),
	amount_min: z
		.number()
		.optional()
		.describe('Filter proposals with minimum amount'),
	amount_max: z
		.number()
		.optional()
		.describe('Filter proposals with maximum amount'),
	keyword: z
		.string()
		.optional()
		.describe('Search proposals by title or description'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	sort_by: z
		.enum(['id', 'created_at', 'updated_at', 'amount', 'status'])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
});
const proposalsRevealSheetLinksInput = z.strictObject({
	job_id: identifier.optional(),
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add. The reference does not list the names.'),
	status: z
		.enum(['draft', 'sent', 'accepted', 'rejected', 'expired', 'all'])
		.optional()
		.describe('Filter proposals by status'),
	customer_id: identifier
		.optional()
		.describe('Filter proposals by customer ID'),
	created_by: z
		.number()
		.int()
		.optional()
		.describe('Filter proposals by user who created them'),
	date_from: day
		.optional()
		.describe('Filter proposals from this date (Y-M-D format)'),
	date_to: day
		.optional()
		.describe('Filter proposals to this date (Y-M-D format)'),
	amount_min: z
		.number()
		.optional()
		.describe('Filter proposals with minimum amount'),
	amount_max: z
		.number()
		.optional()
		.describe('Filter proposals with maximum amount'),
	keyword: z
		.string()
		.optional()
		.describe('Search proposals by title or description'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	sort_by: z
		.enum(['id', 'created_at', 'updated_at', 'amount', 'status'])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
});
const worksheetsGetInput = z.strictObject({
	worksheet_id: segment,
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe('Related data to add. The reference does not list the names.'),
	description_format: z
		.enum(['plain', 'rich'])
		.optional()
		.describe(
			'Format of line-item descriptions and tier descriptions. When omitted, the default is derived from the company\'s `worksheet-rich-text-description` feature flag (flag on → "rich", flag off → "plain"). Pass an explicit value to override the flag: "plain" converts rich-text (HTML) descriptions to plain text (e.g.',
		),
});
const worksheetsCreateEstimateInput = z.strictObject({
	job_id: segment,
	body: worksheet,
});
const worksheetsCreateContractInput = z.strictObject({
	job_id: segment,
	body: worksheet,
});
const worksheetsCreateProposalInput = z.strictObject({
	job_id: segment,
	body: worksheet,
});
const worksheetsCreateMaterialListInput = z.strictObject({
	job_id: segment,
	body: worksheet,
});
const worksheetsCreateWorkOrderInput = z.strictObject({
	job_id: segment,
	body: worksheet,
});
const itemCategoriesListInput = z.strictObject({
	includes: z
		.array(include)
		.min(1)
		.optional()
		.describe(
			'Related data to add: items, subcategories, parent_category, settings.',
		),
	sort_by: z
		.enum([
			'id',
			'name',
			'slug',
			'created_at',
			'updated_at',
			'default',
			'locked',
		])
		.optional()
		.describe('Field to sort by'),
	sort_order: z
		.enum(['asc', 'desc'])
		.optional()
		.describe('Sort order (ascending or descending)'),
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	name: z
		.string()
		.optional()
		.describe('Filter categories by name (partial match)'),
	slug: z
		.string()
		.optional()
		.describe('Filter categories by slug (exact match)'),
	default: z
		.boolean()
		.optional()
		.describe(
			'Filter categories by default status (true) or non-default (false)',
		),
	locked: z
		.boolean()
		.optional()
		.describe('Filter categories by locked status (true) or unlocked (false)'),
	parent_id: identifier
		.optional()
		.describe('Filter categories by parent category ID'),
	has_items: z
		.boolean()
		.optional()
		.describe('Filter categories that have items (true) or no items (false)'),
	has_subcategories: z
		.boolean()
		.optional()
		.describe(
			'Filter categories that have subcategories (true) or no subcategories (false)',
		),
	created_date: day
		.optional()
		.describe('Filter categories by creation date (YYYY-MM-DD)'),
	updated_date: day
		.optional()
		.describe('Filter categories by last update date (YYYY-MM-DD)'),
	keyword: z
		.string()
		.optional()
		.describe('Search categories by name or description'),
	query: z
		.string()
		.optional()
		.describe('Search categories by name or description'),
});
const suppliersListInput = z.strictObject({
	limit: z
		.number()
		.int()
		.min(1)
		.max(100)
		.optional()
		.describe(
			'How many on a page, up to 100. Leap takes 10 when you leave it out.',
		),
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
});
const itemsCreateInput = z.strictObject({ body: item });
const itemsUpdateInput = z.strictObject({ item_id: segment, body: savedItem });
const itemsDeleteInput = z.strictObject({ item_id: segment });
export const leapcrmEndpointInputSchemas: {
	'customers.list': typeof customersListInput;
	'customers.get': typeof customersGetInput;
	'customers.create': typeof customersCreateInput;
	'customers.update': typeof customersUpdateInput;
	'prospects.create': typeof prospectsCreateInput;
	'contacts.list': typeof contactsListInput;
	'jobs.list': typeof jobsListInput;
	'jobs.get': typeof jobsGetInput;
	'jobs.create': typeof jobsCreateInput;
	'jobs.update': typeof jobsUpdateInput;
	'jobs.moveToStage': typeof jobsMoveToStageInput;
	'jobs.listStageHistory': typeof jobsListStageHistoryInput;
	'jobs.getFinancialSummary': typeof jobsGetFinancialSummaryInput;
	'jobs.setPrice': typeof jobsSetPriceInput;
	'jobNotes.list': typeof jobNotesListInput;
	'jobNotes.create': typeof jobNotesCreateInput;
	'jobNotes.update': typeof jobNotesUpdateInput;
	'jobFiles.list': typeof jobFilesListInput;
	'jobFiles.createFolder': typeof jobFilesCreateFolderInput;
	'measurements.create': typeof measurementsCreateInput;
	'vendorBills.list': typeof vendorBillsListInput;
	'invoices.list': typeof invoicesListInput;
	'changeOrders.list': typeof changeOrdersListInput;
	'payments.list': typeof paymentsListInput;
	'payments.listMethods': typeof paymentsListMethodsInput;
	'payments.record': typeof paymentsRecordInput;
	'customFields.list': typeof customFieldsListInput;
	'customFields.listSubOptions': typeof customFieldsListSubOptionsInput;
	'trades.list': typeof tradesListInput;
	'flags.list': typeof flagsListInput;
	'divisions.list': typeof divisionsListInput;
	'users.list': typeof usersListInput;
	'users.checkEmail': typeof usersCheckEmailInput;
	'subcontractors.list': typeof subcontractorsListInput;
	'workflowStages.list': typeof workflowStagesListInput;
	'referrals.list': typeof referralsListInput;
	'countries.list': typeof countriesListInput;
	'countries.listStates': typeof countriesListStatesInput;
	'appointments.list': typeof appointmentsListInput;
	'appointments.create': typeof appointmentsCreateInput;
	'appointments.createWithGuests': typeof appointmentsCreateWithGuestsInput;
	'appointments.update': typeof appointmentsUpdateInput;
	'appointments.getResult': typeof appointmentsGetResultInput;
	'appointments.listResultOptions': typeof appointmentsListResultOptionsInput;
	'appointments.setResult': typeof appointmentsSetResultInput;
	'schedules.list': typeof schedulesListInput;
	'schedules.get': typeof schedulesGetInput;
	'schedules.create': typeof schedulesCreateInput;
	'schedules.createWithCrew': typeof schedulesCreateWithCrewInput;
	'schedules.update': typeof schedulesUpdateInput;
	'schedules.delete': typeof schedulesDeleteInput;
	'tasks.list': typeof tasksListInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.createAndNotify': typeof tasksCreateAndNotifyInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.setNotifiedUsers': typeof tasksSetNotifiedUsersInput;
	'tasks.complete': typeof tasksCompleteInput;
	'tasks.delete': typeof tasksDeleteInput;
	'proposals.list': typeof proposalsListInput;
	'proposals.revealSheetLinks': typeof proposalsRevealSheetLinksInput;
	'worksheets.get': typeof worksheetsGetInput;
	'worksheets.createEstimate': typeof worksheetsCreateEstimateInput;
	'worksheets.createContract': typeof worksheetsCreateContractInput;
	'worksheets.createProposal': typeof worksheetsCreateProposalInput;
	'worksheets.createMaterialList': typeof worksheetsCreateMaterialListInput;
	'worksheets.createWorkOrder': typeof worksheetsCreateWorkOrderInput;
	'itemCategories.list': typeof itemCategoriesListInput;
	'suppliers.list': typeof suppliersListInput;
	'items.create': typeof itemsCreateInput;
	'items.update': typeof itemsUpdateInput;
	'items.delete': typeof itemsDeleteInput;
} = {
	'customers.list': customersListInput,
	'customers.get': customersGetInput,
	'customers.create': customersCreateInput,
	'customers.update': customersUpdateInput,
	'prospects.create': prospectsCreateInput,
	'contacts.list': contactsListInput,
	'jobs.list': jobsListInput,
	'jobs.get': jobsGetInput,
	'jobs.create': jobsCreateInput,
	'jobs.update': jobsUpdateInput,
	'jobs.moveToStage': jobsMoveToStageInput,
	'jobs.listStageHistory': jobsListStageHistoryInput,
	'jobs.getFinancialSummary': jobsGetFinancialSummaryInput,
	'jobs.setPrice': jobsSetPriceInput,
	'jobNotes.list': jobNotesListInput,
	'jobNotes.create': jobNotesCreateInput,
	'jobNotes.update': jobNotesUpdateInput,
	'jobFiles.list': jobFilesListInput,
	'jobFiles.createFolder': jobFilesCreateFolderInput,
	'measurements.create': measurementsCreateInput,
	'vendorBills.list': vendorBillsListInput,
	'invoices.list': invoicesListInput,
	'changeOrders.list': changeOrdersListInput,
	'payments.list': paymentsListInput,
	'payments.listMethods': paymentsListMethodsInput,
	'payments.record': paymentsRecordInput,
	'customFields.list': customFieldsListInput,
	'customFields.listSubOptions': customFieldsListSubOptionsInput,
	'trades.list': tradesListInput,
	'flags.list': flagsListInput,
	'divisions.list': divisionsListInput,
	'users.list': usersListInput,
	'users.checkEmail': usersCheckEmailInput,
	'subcontractors.list': subcontractorsListInput,
	'workflowStages.list': workflowStagesListInput,
	'referrals.list': referralsListInput,
	'countries.list': countriesListInput,
	'countries.listStates': countriesListStatesInput,
	'appointments.list': appointmentsListInput,
	'appointments.create': appointmentsCreateInput,
	'appointments.createWithGuests': appointmentsCreateWithGuestsInput,
	'appointments.update': appointmentsUpdateInput,
	'appointments.getResult': appointmentsGetResultInput,
	'appointments.listResultOptions': appointmentsListResultOptionsInput,
	'appointments.setResult': appointmentsSetResultInput,
	'schedules.list': schedulesListInput,
	'schedules.get': schedulesGetInput,
	'schedules.create': schedulesCreateInput,
	'schedules.createWithCrew': schedulesCreateWithCrewInput,
	'schedules.update': schedulesUpdateInput,
	'schedules.delete': schedulesDeleteInput,
	'tasks.list': tasksListInput,
	'tasks.get': tasksGetInput,
	'tasks.create': tasksCreateInput,
	'tasks.createAndNotify': tasksCreateAndNotifyInput,
	'tasks.update': tasksUpdateInput,
	'tasks.setNotifiedUsers': tasksSetNotifiedUsersInput,
	'tasks.complete': tasksCompleteInput,
	'tasks.delete': tasksDeleteInput,
	'proposals.list': proposalsListInput,
	'proposals.revealSheetLinks': proposalsRevealSheetLinksInput,
	'worksheets.get': worksheetsGetInput,
	'worksheets.createEstimate': worksheetsCreateEstimateInput,
	'worksheets.createContract': worksheetsCreateContractInput,
	'worksheets.createProposal': worksheetsCreateProposalInput,
	'worksheets.createMaterialList': worksheetsCreateMaterialListInput,
	'worksheets.createWorkOrder': worksheetsCreateWorkOrderInput,
	'itemCategories.list': itemCategoriesListInput,
	'suppliers.list': suppliersListInput,
	'items.create': itemsCreateInput,
	'items.update': itemsUpdateInput,
	'items.delete': itemsDeleteInput,
};
const customersListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			company_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			additional_emails: z.array(z.json()).nullish(),
			referred_by_type: z.string().nullish(),
			referred_by_id: reference.nullish(),
			referred_by_note: z.string().nullish(),
			call_required: scalar.nullish(),
			appointment_required: scalar.nullish(),
			note: z.string().nullish(),
			is_commercial: scalar.nullish(),
			created_at: stamp.nullish(),
			deleted_at: z.string().nullish(),
			management_company: z.string().nullish(),
			property_name: z.string().nullish(),
			canvasser: z.json().nullish(),
			call_center_rep: z.json().nullish(),
			referred_by_customer_id: reference.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const customersGetOutput = z.looseObject({
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			company_name: z.string().nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			additional_emails: z.array(z.json()).nullish(),
			referred_by_type: z.string().nullish(),
			referred_by_id: reference.nullish(),
			referred_by_note: z.string().nullish(),
			call_required: scalar.nullish(),
			appointment_required: scalar.nullish(),
			note: z.string().nullish(),
			is_commercial: scalar.nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			deleted_at: z.string().nullish(),
			management_company: z.string().nullish(),
			property_name: z.string().nullish(),
			canvasser: z.json().nullish(),
			call_center_rep: z.json().nullish(),
		}),
		z.array(z.json()),
	]),
	status: numeric.nullish(),
});
const customersCreateOutput = z.looseObject({
	message: z.string().nullish(),
	customer: z.looseObject({
		id: reference.nullish(),
		company_name: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		email: z.string().nullish(),
		additional_emails: z.array(z.json()).nullish(),
		referred_by_type: z.string().nullish(),
		referred_by_note: z.string().nullish(),
		call_required: scalar.nullish(),
		appointment_required: scalar.nullish(),
		note: z.string().nullish(),
		is_commercial: scalar.nullish(),
		created_at: stamp.nullish(),
		deleted_at: z.string().nullish(),
		management_company: z.string().nullish(),
		property_name: z.string().nullish(),
		canvasser: z.json().nullish(),
		call_center_rep: z.json().nullish(),
		referred_by_customer_id: reference.nullish(),
	}),
	status: numeric.nullish(),
});
const customersUpdateOutput = z.looseObject({
	message: z.string().nullish(),
	customer: z.looseObject({
		id: reference.nullish(),
		company_name: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		email: z.string().nullish(),
		additional_emails: z.array(z.json()).nullish(),
		referred_by_type: z.string().nullish(),
		referred_by_id: reference.nullish(),
		referred_by_note: z.string().nullish(),
		call_required: scalar.nullish(),
		appointment_required: scalar.nullish(),
		note: z.string().nullish(),
		is_commercial: scalar.nullish(),
		created_at: stamp.nullish(),
		deleted_at: z.string().nullish(),
		management_company: z.string().nullish(),
		property_name: z.string().nullish(),
		canvasser: z.json().nullish(),
		call_center_rep: z.json().nullish(),
	}),
	status: numeric.nullish(),
});
const prospectsCreateOutput = z.looseObject({
	message: z.string().nullish(),
	customer: z.looseObject({
		id: reference.nullish(),
		company_name: z.string().nullish(),
		first_name: z.string().nullish(),
		last_name: z.string().nullish(),
		email: z.string().nullish(),
		additional_emails: z.array(z.json()).nullish(),
		referred_by_type: z.string().nullish(),
		referred_by_note: z.string().nullish(),
		call_required: scalar.nullish(),
		appointment_required: scalar.nullish(),
		note: z.string().nullish(),
		is_commercial: scalar.nullish(),
		created_at: stamp.nullish(),
		deleted_at: z.string().nullish(),
		management_company: z.string().nullish(),
		property_name: z.string().nullish(),
		canvasser: z.json().nullish(),
		call_center_rep: z.json().nullish(),
		referred_by_customer_id: reference.nullish(),
	}),
	job_ids: z.array(z.json()),
	first_stage_code: z.json(),
	status: numeric.nullish(),
});
const contactsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			full_name: z.string().nullish(),
			company_name: z.string().nullish(),
			type: z.string().nullish(),
			is_primary: scalar.nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			address: z
				.looseObject({
					data: z
						.union([
							z.looseObject({
								id: reference.nullish(),
								address: z.string().nullish(),
								city: z.string().nullish(),
								state_id: reference.nullish(),
								country_id: reference.nullish(),
								zip: numeric.nullish(),
							}),
							z.array(z.json()),
						])
						.nullish(),
				})
				.nullish(),
			phones: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								label: z.string().nullish(),
								number: numeric.nullish(),
								ext: z.json().nullish(),
								is_primary: scalar.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			emails: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								email: z.string().nullish(),
								is_primary: scalar.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			jobs: z
				.looseObject({
					data: z.array(z.looseObject({ id: reference.nullish() })).nullish(),
				})
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const jobsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			number: numeric.nullish(),
			customer_id: reference.nullish(),
			description: z.string().nullish(),
			same_as_customer_address: scalar.nullish(),
			other_trade_type_description: z.json().nullish(),
			created_by: numeric.nullish(),
			created_at: stamp.nullish(),
			created_date: z.string().nullish(),
			updated_at: stamp.nullish(),
			deleted_at: z.string().nullish(),
			call_required: scalar.nullish(),
			appointment_required: scalar.nullish(),
			tax_rate: z.json().nullish(),
			alt_id: reference.nullish(),
			lead_number: numeric.nullish(),
			duration: numeric.nullish(),
			completion_date: z.string().nullish(),
			contract_signed_date: z.string().nullish(),
			current_stage: z
				.looseObject({
					name: z.string().nullish(),
					color: z.string().nullish(),
					code: numeric.nullish(),
				})
				.nullish(),
			contact_same_as_customer: scalar.nullish(),
			insurance: scalar.nullish(),
			archived: z.json().nullish(),
			hover_job_id: reference.nullish(),
			awarded_date: z.string().nullish(),
			stage_last_modified: z.string().nullish(),
			multi_job: scalar.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const jobsGetOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		number: numeric.nullish(),
		customer_id: reference.nullish(),
		description: z.string().nullish(),
		same_as_customer_address: scalar.nullish(),
		other_trade_type_description: z.json().nullish(),
		created_by: numeric.nullish(),
		created_at: stamp.nullish(),
		created_date: z.string().nullish(),
		updated_at: stamp.nullish(),
		deleted_at: z.string().nullish(),
		call_required: scalar.nullish(),
		appointment_required: scalar.nullish(),
		tax_rate: z.json().nullish(),
		alt_id: reference.nullish(),
		lead_number: numeric.nullish(),
		duration: z.json().nullish(),
		completion_date: z.string().nullish(),
		contract_signed_date: z.string().nullish(),
		current_stage: z
			.looseObject({
				name: z.string().nullish(),
				color: z.string().nullish(),
				code: numeric.nullish(),
			})
			.nullish(),
		contact_same_as_customer: scalar.nullish(),
		insurance: scalar.nullish(),
		archived: z.json().nullish(),
		stage_last_modified: z.string().nullish(),
		multi_job: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const jobsCreateOutput = z.looseObject({
	message: z.string().nullish(),
	job: z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		number: numeric.nullish(),
		trades: z
			.array(
				z.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					pivot: z
						.looseObject({
							job_id: reference.nullish(),
							trade_id: reference.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		work_types: z.array(z.json()).nullish(),
		customer_id: reference.nullish(),
		description: z.string().nullish(),
		same_as_customer_address: scalar.nullish(),
		other_trade_type_description: z.json().nullish(),
		created_by: numeric.nullish(),
		created_at: stamp.nullish(),
		created_date: z.string().nullish(),
		updated_at: stamp.nullish(),
		deleted_at: z.string().nullish(),
		call_required: scalar.nullish(),
		appointment_required: scalar.nullish(),
		tax_rate: z.json().nullish(),
		alt_id: reference.nullish(),
		lead_number: numeric.nullish(),
		duration: z.json().nullish(),
		completion_date: z.string().nullish(),
		contract_signed_date: z.string().nullish(),
		current_stage: z
			.looseObject({
				name: z.string().nullish(),
				color: z.string().nullish(),
				code: numeric.nullish(),
				resource_id: reference.nullish(),
			})
			.nullish(),
		contact_same_as_customer: scalar.nullish(),
		insurance: scalar.nullish(),
		archived: z.json().nullish(),
		multi_job: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const jobsUpdateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		number: numeric.nullish(),
		customer_id: reference.nullish(),
		description: z.string().nullish(),
		same_as_customer_address: scalar.nullish(),
		other_trade_type_description: z.json().nullish(),
		created_by: numeric.nullish(),
		created_at: stamp.nullish(),
		created_date: z.string().nullish(),
		updated_at: stamp.nullish(),
		deleted_at: z.string().nullish(),
		call_required: scalar.nullish(),
		appointment_required: scalar.nullish(),
		tax_rate: z.json().nullish(),
		alt_id: reference.nullish(),
		lead_number: numeric.nullish(),
		duration: numeric.nullish(),
		completion_date: z.string().nullish(),
		contract_signed_date: z.string().nullish(),
		current_stage: z
			.looseObject({
				name: z.string().nullish(),
				color: z.string().nullish(),
				code: numeric.nullish(),
			})
			.nullish(),
		contact_same_as_customer: scalar.nullish(),
		insurance: scalar.nullish(),
		archived: z.json().nullish(),
		stage_last_modified: z.string().nullish(),
		multi_job: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const jobsMoveToStageOutput = z.looseObject({
	message: z.string().nullish(),
	job_workflow: z.looseObject({
		id: reference.nullish(),
		stage_code: numeric.nullish(),
		modified_by: numeric.nullish(),
		stage_last_modified: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		current_stage: z
			.looseObject({
				id: reference.nullish(),
				code: numeric.nullish(),
				workflow_id: reference.nullish(),
				name: z.string().nullish(),
				locked: scalar.nullish(),
				position: numeric.nullish(),
				color: z.string().nullish(),
				options: z.json().nullish(),
				resource_id: reference.nullish(),
				send_customer_email: numeric.nullish(),
				send_push_notification: numeric.nullish(),
				send_web_notification: numeric.nullish(),
				create_tasks: numeric.nullish(),
			})
			.nullish(),
		last_stage_completed_date: z.string().nullish(),
	}),
	status: numeric.nullish(),
});
const jobsListStageHistoryOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			stage: z.string().nullish(),
			start_date: z.string().nullish(),
			completed_date: z.string().nullish(),
			modified_by: z.string().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const jobsGetFinancialSummaryOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			job_id: reference.nullish(),
			total_job_price: numeric.nullish(),
			total_change_order_amount: numeric.nullish(),
			total_payment_received: numeric.nullish(),
			total_amount_owed: numeric.nullish(),
			total_credit_amount: numeric.nullish(),
			total_refund_amount: numeric.nullish(),
			total_job_revenue: numeric.nullish(),
		}),
	),
	status: numeric.nullish(),
});
const jobsSetPriceOutput = z.looseObject({
	message: z.string().nullish(),
	job_price: z
		.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			taxable: scalar.nullish(),
			tax_rate: numeric.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
	job_price_request: z
		.looseObject({
			id: reference.nullish(),
			amount: numeric.nullish(),
			taxable: scalar.nullish(),
			tax_rate: numeric.nullish(),
		})
		.nullish(),
});
const jobNotesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			stage_code: numeric.nullish(),
			note: z.string().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const jobNotesCreateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		stage_code: z.json().nullish(),
		note: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
	}),
	status: numeric.nullish(),
});
const jobNotesUpdateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		stage_code: numeric.nullish(),
		note: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
	}),
	status: numeric.nullish(),
});
const jobFilesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			url: z.string().nullish(),
			size: numeric.nullish(),
			mime_type: z.string().nullish(),
			thumb_exists: scalar.nullish(),
			thumb_url: z.string().nullish(),
			is_expired: scalar.nullish(),
			folder_id: reference.nullish(),
			file_note: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const jobFilesCreateFolderOutput = z.looseObject({
	message: z.string().nullish(),
	folder: z.looseObject({
		id: reference.nullish(),
		name: z.string().nullish(),
		url: z.string().nullish(),
		size: numeric.nullish(),
		mime_type: z.json().nullish(),
		thumb_exists: scalar.nullish(),
		thumb_url: z.string().nullish(),
		is_expired: scalar.nullish(),
		folder_id: reference.nullish(),
		file_note: z.string().nullish(),
	}),
	status: numeric.nullish(),
});
const measurementsCreateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		title: z.string().nullish(),
		job_id: reference.nullish(),
		file_name: z.string().nullish(),
		url: z.string().nullish(),
		file_mime_type: z.string().nullish(),
		file_size: numeric.nullish(),
		thumb: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		note: z.string().nullish(),
	}),
	status: numeric.nullish(),
});
const vendorBillsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			bill_date: z.string().nullish(),
			due_date: z.string().nullish(),
			address: z.string().nullish(),
			file_path: z.string().nullish(),
			bill_number: numeric.nullish(),
			note: z.string().nullish(),
			total_amount: numeric.nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			tax_amount: numeric.nullish(),
			origin: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const invoicesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			customer_id: reference.nullish(),
			job_id: reference.nullish(),
			invoice_number: numeric.nullish(),
			title: z.string().nullish(),
			description: z.json().nullish(),
			file_path: z.string().nullish(),
			file_size: numeric.nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			open_balance: numeric.nullish(),
			status: z.string().nullish(),
			amount: numeric.nullish(),
			tax_rate: numeric.nullish(),
			total_amount: numeric.nullish(),
			due_date: z.string().nullish(),
			date: z.string().nullish(),
			type: z.string().nullish(),
			note: z.string().nullish(),
			name: z.string().nullish(),
			unit_number: z.json().nullish(),
			origin: z.string().nullish(),
			last_updated_origin: z.string().nullish(),
			taxable_amount: numeric.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const changeOrdersListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			job_id: reference.nullish(),
			name: z.string().nullish(),
			order: numeric.nullish(),
			total_amount: numeric.nullish(),
			taxable: scalar.nullish(),
			tax_rate: numeric.nullish(),
			taxable_amount: numeric.nullish(),
			status: z.string().nullish(),
			canceled: z.json().nullish(),
			is_canceled: scalar.nullish(),
			invoice_id: reference.nullish(),
			invoiced: scalar.nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			entities: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								description: z.string().nullish(),
								amount: numeric.nullish(),
								quantity: numeric.nullish(),
								is_chargeable: scalar.nullish(),
								is_taxable: scalar.nullish(),
								product_id: reference.nullish(),
								product_code: numeric.nullish(),
								product_name: z.string().nullish(),
								tier1: z.json().nullish(),
								tier2: z.json().nullish(),
								tier3: z.json().nullish(),
								trade: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								work_type: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
										color: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const paymentsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			customer_id: reference.nullish(),
			job_id: reference.nullish(),
			canceled: z.json().nullish(),
			method: z.string().nullish(),
			payment: numeric.nullish(),
			echeque_number: z.json().nullish(),
			serial_number: numeric.nullish(),
			status: z.string().nullish(),
			date: z.string().nullish(),
			cancel_note: z.string().nullish(),
			unapplied_amount: numeric.nullish(),
			ref_id: reference.nullish(),
			ref_to: numeric.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const paymentsListMethodsOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			label: z.string().nullish(),
			method: z.string().nullish(),
			quickbook_id: reference.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const paymentsRecordOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		customer_id: reference.nullish(),
		job_id: reference.nullish(),
		canceled: z.json().nullish(),
		method: z.string().nullish(),
		payment: numeric.nullish(),
		echeque_number: numeric.nullish(),
		serial_number: numeric.nullish(),
		status: z.string().nullish(),
		date: z.string().nullish(),
		cancel_note: z.string().nullish(),
		unapplied_amount: numeric.nullish(),
		ref_id: reference.nullish(),
		ref_to: z.json().nullish(),
		reference_number: numeric.nullish(),
	}),
	status: numeric.nullish(),
});
const customFieldsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			model_type: z.string().nullish(),
			type: z.string().nullish(),
			required: scalar.nullish(),
			name: z.string().nullish(),
			description: z.string().nullish(),
			default_value: z.json().nullish(),
			active: scalar.nullish(),
			order: numeric.nullish(),
			value: z.json().nullish(),
			options: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								sub_options: z
									.looseObject({
										data: z
											.array(
												z.looseObject({
													id: reference.nullish(),
													name: z.string().nullish(),
													active: scalar.nullish(),
													order: numeric.nullish(),
													total_linked_jobs: numeric.nullish(),
													total_linked_customers: numeric.nullish(),
													parent_id: reference.nullish(),
													linked_options: z
														.looseObject({
															data: z
																.array(
																	z.looseObject({
																		id: reference.nullish(),
																		name: z.string().nullish(),
																		active: scalar.nullish(),
																		order: numeric.nullish(),
																		total_linked_jobs: numeric.nullish(),
																		total_linked_customers: numeric.nullish(),
																		parent_id: reference.nullish(),
																	}),
																)
																.nullish(),
														})
														.nullish(),
													linked_parent_options: z
														.looseObject({
															data: z
																.array(
																	z.looseObject({
																		id: reference.nullish(),
																		name: z.string().nullish(),
																	}),
																)
																.nullish(),
														})
														.nullish(),
												}),
											)
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const customFieldsListSubOptionsOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			active: scalar.nullish(),
			order: numeric.nullish(),
			total_linked_jobs: numeric.nullish(),
			total_linked_customers: numeric.nullish(),
			parent_id: reference.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const tradesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
		}),
	),
	status: numeric.nullish(),
});
const flagsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			for: z.string().nullish(),
			company_id: reference.nullish(),
			reserved: scalar.nullish(),
		}),
	),
	status: numeric.nullish(),
});
const divisionsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			color: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			phone_ext: z.json().nullish(),
			address: z
				.looseObject({
					id: reference.nullish(),
					address: z.string().nullish(),
					address_line_1: z.string().nullish(),
					city: z.string().nullish(),
					state_id: reference.nullish(),
					state: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							code: numeric.nullish(),
							country_id: reference.nullish(),
						})
						.nullish(),
					country_id: reference.nullish(),
					country: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
							code: numeric.nullish(),
							currency_name: z.string().nullish(),
							currency_symbol: z.string().nullish(),
							phone_code: numeric.nullish(),
						})
						.nullish(),
					zip: numeric.nullish(),
					lat: numeric.nullish(),
					long: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const usersListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			company_id: reference.nullish(),
			company: z.string().nullish(),
			admin_privilege: scalar.nullish(),
			group: z
				.looseObject({ id: reference.nullish(), name: z.string().nullish() })
				.nullish(),
			added_date: z.string().nullish(),
			profile_pic: z.json().nullish(),
			active: scalar.nullish(),
			company_name: z.string().nullish(),
			color: z.string().nullish(),
			role: z.array(z.looseObject({ name: z.string().nullish() })).nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const usersCheckEmailOutput = z.json();
const subcontractorsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			first_name: z.string().nullish(),
			last_name: z.string().nullish(),
			email: z.string().nullish(),
			company_name: z.string().nullish(),
			additional_phone: z
				.array(
					z.looseObject({
						label: z.string().nullish(),
						phone: z.string().nullish(),
						ext: z.json().nullish(),
					}),
				)
				.nullish(),
			address: z.string().nullish(),
			address_line_1: z.string().nullish(),
			zip: numeric.nullish(),
			city: z.string().nullish(),
			country: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					code: numeric.nullish(),
					phone_code: numeric.nullish(),
				})
				.nullish(),
			state: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					code: numeric.nullish(),
					country_id: reference.nullish(),
				})
				.nullish(),
			is_active: scalar.nullish(),
			profile_pic: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			note: z.string().nullish(),
			rating: numeric.nullish(),
			color: z.string().nullish(),
			group_id: reference.nullish(),
			trades: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			work_types: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								trade_id: reference.nullish(),
								color: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const workflowStagesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			code: numeric.nullish(),
			workflow_id: reference.nullish(),
			name: z.string().nullish(),
			locked: scalar.nullish(),
			position: numeric.nullish(),
			color: z.string().nullish(),
			options: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			jobs_count: numeric.nullish(),
		}),
	),
	status: numeric.nullish(),
});
const referralsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const countriesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			code: numeric.nullish(),
			phone_format: z.string().nullish(),
			phone_code: numeric.nullish(),
		}),
	),
	status: numeric.nullish(),
});
const countriesListStatesOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			code: numeric.nullish(),
			country_id: reference.nullish(),
		}),
	),
	status: numeric.nullish(),
});
const appointmentsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			description: z.string().nullish(),
			start_date_time: z.string().nullish(),
			end_date_time: z.string().nullish(),
			location: z.string().nullish(),
			customer_id: reference.nullish(),
			user_id: reference.nullish(),
			lat: z.json().nullish(),
			long: z.json().nullish(),
			attendees_ids: z.array(numeric).nullish(),
			full_day: scalar.nullish(),
			location_type: z.string().nullish(),
			invites: z.array(z.string()).nullish(),
			repeat: z.json().nullish(),
			occurence: z.json().nullish(),
			by_day: z.array(z.json()).nullish(),
			until_date: z.string().nullish(),
			series_id: reference.nullish(),
			is_recurring: scalar.nullish(),
			interval: numeric.nullish(),
			is_completed: scalar.nullish(),
			result: z.array(z.json()).nullish(),
			result_option_ids: reference.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const appointmentsCreateOutput = z.looseObject({
	message: z.string().nullish(),
	appointment: z.looseObject({
		id: reference.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		start_date_time: z.string().nullish(),
		end_date_time: z.string().nullish(),
		location: z.string().nullish(),
		customer_id: reference.nullish(),
		user_id: reference.nullish(),
		lat: numeric.nullish(),
		long: numeric.nullish(),
		attendees_ids: z.array(z.json()).nullish(),
		full_day: scalar.nullish(),
		location_type: z.string().nullish(),
		invites: z.array(z.json()).nullish(),
		repeat: z.json().nullish(),
		occurence: z.json().nullish(),
		by_day: z.array(z.json()).nullish(),
		until_date: z.string().nullish(),
		series_id: reference.nullish(),
		is_recurring: scalar.nullish(),
		interval: numeric.nullish(),
		is_completed: scalar.nullish(),
		result: z.array(z.json()).nullish(),
		result_option_id: reference.nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
	}),
	status: numeric.nullish(),
});
const appointmentsCreateWithGuestsOutput = z.looseObject({
	message: z.string().nullish(),
	appointment: z.looseObject({
		id: reference.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		start_date_time: z.string().nullish(),
		end_date_time: z.string().nullish(),
		location: z.string().nullish(),
		customer_id: reference.nullish(),
		user_id: reference.nullish(),
		lat: numeric.nullish(),
		long: numeric.nullish(),
		attendees_ids: z.array(z.json()).nullish(),
		full_day: scalar.nullish(),
		location_type: z.string().nullish(),
		invites: z.array(z.json()).nullish(),
		repeat: z.json().nullish(),
		occurence: z.json().nullish(),
		by_day: z.array(z.json()).nullish(),
		until_date: z.string().nullish(),
		series_id: reference.nullish(),
		is_recurring: scalar.nullish(),
		interval: numeric.nullish(),
		is_completed: scalar.nullish(),
		result: z.array(z.json()).nullish(),
		result_option_id: reference.nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
	}),
	status: numeric.nullish(),
});
const appointmentsUpdateOutput = z.looseObject({
	message: z.string().nullish(),
	appointment: z.looseObject({
		id: reference.nullish(),
		title: z.string().nullish(),
		description: z.string().nullish(),
		start_date_time: z.string().nullish(),
		end_date_time: z.string().nullish(),
		location: z.string().nullish(),
		customer_id: reference.nullish(),
		user_id: reference.nullish(),
		lat: numeric.nullish(),
		long: numeric.nullish(),
		attendees_ids: z.array(z.json()).nullish(),
		full_day: scalar.nullish(),
		location_type: z.string().nullish(),
		invites: z.array(z.json()).nullish(),
		repeat: z.json().nullish(),
		occurence: z.json().nullish(),
		by_day: z.array(z.json()).nullish(),
		until_date: z.string().nullish(),
		series_id: reference.nullish(),
		is_recurring: scalar.nullish(),
		interval: numeric.nullish(),
		is_completed: scalar.nullish(),
		result: z.array(z.json()).nullish(),
		result_option_id: reference.nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
	}),
	status: numeric.nullish(),
});
const appointmentsGetResultOutput = z.json();
const appointmentsListResultOptionsOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			fields: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			active: scalar.nullish(),
			appointment_result_group_id: reference.nullish(),
			group: z
				.looseObject({
					data: z
						.union([
							z.looseObject({
								id: reference.nullish(),
								name: z.string().nullish(),
								color: z.string().nullish(),
							}),
							z.array(z.json()),
						])
						.nullish(),
				})
				.nullish(),
		}),
	),
	status: numeric.nullish(),
});
const appointmentsSetResultOutput = z.json();
const schedulesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			job_id: reference.nullish(),
			title: z.string().nullish(),
			description: z.json().nullish(),
			start_date_time: z.string().nullish(),
			end_date_time: z.string().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			customer_id: reference.nullish(),
			subject_edited: scalar.nullish(),
			repeat: z.json().nullish(),
			occurence: numeric.nullish(),
			series_id: reference.nullish(),
			is_recurring: scalar.nullish(),
			full_day: scalar.nullish(),
			is_completed: scalar.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const schedulesGetOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		title: z.string().nullish(),
		description: z.json().nullish(),
		start_date_time: z.string().nullish(),
		end_date_time: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		customer_id: reference.nullish(),
		subject_edited: scalar.nullish(),
		repeat: z.json().nullish(),
		occurence: numeric.nullish(),
		series_id: reference.nullish(),
		is_recurring: scalar.nullish(),
		full_day: scalar.nullish(),
		is_completed: scalar.nullish(),
	}),
});
const schedulesCreateOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		title: z.string().nullish(),
		description: z.json().nullish(),
		start_date_time: z.string().nullish(),
		end_date_time: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		customer_id: reference.nullish(),
		subject_edited: scalar.nullish(),
		repeat: z.json().nullish(),
		occurence: numeric.nullish(),
		series_id: reference.nullish(),
		is_recurring: scalar.nullish(),
		full_day: scalar.nullish(),
		is_completed: scalar.nullish(),
	}),
	message: z.string().nullish(),
});
const schedulesCreateWithCrewOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		title: z.string().nullish(),
		description: z.json().nullish(),
		start_date_time: z.string().nullish(),
		end_date_time: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		customer_id: reference.nullish(),
		subject_edited: scalar.nullish(),
		repeat: z.json().nullish(),
		occurence: numeric.nullish(),
		series_id: reference.nullish(),
		is_recurring: scalar.nullish(),
		full_day: scalar.nullish(),
		is_completed: scalar.nullish(),
	}),
	message: z.string().nullish(),
});
const schedulesUpdateOutput = z.looseObject({
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		title: z.string().nullish(),
		description: z.json().nullish(),
		start_date_time: z.string().nullish(),
		end_date_time: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		customer_id: reference.nullish(),
		subject_edited: scalar.nullish(),
		repeat: z.json().nullish(),
		occurence: numeric.nullish(),
		series_id: reference.nullish(),
		is_recurring: scalar.nullish(),
		full_day: scalar.nullish(),
		is_completed: scalar.nullish(),
	}),
	message: z.string().nullish(),
});
const schedulesDeleteOutput = worked.nullable();
const tasksListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			notes: z.string().nullish(),
			due_date: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			completed: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			notify_user_setting: z.array(z.string()).nullish(),
			assign_to_setting: z.array(z.string()).nullish(),
			send_as_message: z.json().nullish(),
			is_high_priority_task: scalar.nullish(),
			created_by: numeric.nullish(),
			participants: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.json().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			notify_users: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.string().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
});
const tasksGetOutput = z.looseObject({
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			notes: z.string().nullish(),
			due_date: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			completed: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			notify_user_setting: z.array(z.string()).nullish(),
			assign_to_setting: z.array(z.string()).nullish(),
			send_as_message: z.json().nullish(),
			is_high_priority_task: scalar.nullish(),
			created_by: numeric.nullish(),
			participants: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.json().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			notify_users: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.string().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
});
const tasksCreateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			notes: z.string().nullish(),
			due_date: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			completed: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			notify_user_setting: z.array(z.string()).nullish(),
			assign_to_setting: z.array(z.string()).nullish(),
			send_as_message: z.json().nullish(),
			is_high_priority_task: scalar.nullish(),
			created_by: numeric.nullish(),
			participants: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.json().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			notify_users: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.string().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
	status: numeric.nullish(),
});
const tasksCreateAndNotifyOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			notes: z.string().nullish(),
			due_date: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			completed: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			notify_user_setting: z.array(z.string()).nullish(),
			assign_to_setting: z.array(z.string()).nullish(),
			send_as_message: z.json().nullish(),
			is_high_priority_task: scalar.nullish(),
			created_by: numeric.nullish(),
			participants: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.json().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			notify_users: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.string().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
	status: numeric.nullish(),
});
const tasksUpdateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			notes: z.string().nullish(),
			due_date: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			completed: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			notify_user_setting: z.array(z.string()).nullish(),
			assign_to_setting: z.array(z.string()).nullish(),
			send_as_message: z.json().nullish(),
			is_high_priority_task: scalar.nullish(),
			created_by: numeric.nullish(),
			participants: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.json().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			notify_users: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.string().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
});
const tasksSetNotifiedUsersOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			notes: z.string().nullish(),
			due_date: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			completed: z.json().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			notify_user_setting: z.array(z.string()).nullish(),
			assign_to_setting: z.array(z.string()).nullish(),
			send_as_message: z.json().nullish(),
			is_high_priority_task: scalar.nullish(),
			created_by: numeric.nullish(),
			participants: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.json().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			notify_users: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.string().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
});
const tasksCompleteOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			notes: z.string().nullish(),
			due_date: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			completed: z.string().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			notify_user_setting: z.array(z.string()).nullish(),
			assign_to_setting: z.array(z.string()).nullish(),
			send_as_message: z.json().nullish(),
			is_high_priority_task: scalar.nullish(),
			created_by: numeric.nullish(),
			participants: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.json().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			notify_users: z
				.looseObject({
					data: z
						.array(
							z.looseObject({
								id: reference.nullish(),
								first_name: z.string().nullish(),
								last_name: z.string().nullish(),
								email: z.string().nullish(),
								company_id: reference.nullish(),
								company: z.string().nullish(),
								admin_privilege: scalar.nullish(),
								group: z
									.looseObject({
										id: reference.nullish(),
										name: z.string().nullish(),
									})
									.nullish(),
								added_date: z.string().nullish(),
								profile_pic: z.string().nullish(),
								active: scalar.nullish(),
								company_name: z.string().nullish(),
								color: z.string().nullish(),
								role: z
									.array(z.looseObject({ name: z.string().nullish() }))
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
});
const tasksDeleteOutput = worked.nullable();
const proposalsListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			thumb: z.string().nullish(),
			file_name: z.string().nullish(),
			url: z.string().nullish(),
			file_mime_type: z.string().nullish(),
			file_size: numeric.nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			note: z.string().nullish(),
			status: z.string().nullish(),
			serial_number: numeric.nullish(),
			type: z.string().nullish(),
			worksheet_id: reference.nullish(),
			customer_comment: z.json().nullish(),
			created_by: z
				.looseObject({
					id: reference.nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					company_id: reference.nullish(),
					company: z.string().nullish(),
					admin_privilege: scalar.nullish(),
					group: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					added_date: z.string().nullish(),
					profile_pic: z.string().nullish(),
					active: scalar.nullish(),
					company_name: z.json().nullish(),
					color: z.string().nullish(),
					role: z
						.array(z.looseObject({ name: z.string().nullish() }))
						.nullish(),
				})
				.nullish(),
			google_sheet_url: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const proposalsRevealSheetLinksOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			title: z.string().nullish(),
			job_id: reference.nullish(),
			customer_id: reference.nullish(),
			thumb: z.string().nullish(),
			file_name: z.string().nullish(),
			url: z.string().nullish(),
			file_mime_type: z.string().nullish(),
			file_size: numeric.nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			note: z.string().nullish(),
			status: z.string().nullish(),
			serial_number: numeric.nullish(),
			type: z.string().nullish(),
			worksheet_id: reference.nullish(),
			customer_comment: z.json().nullish(),
			created_by: z
				.looseObject({
					id: reference.nullish(),
					first_name: z.string().nullish(),
					last_name: z.string().nullish(),
					email: z.string().nullish(),
					company_id: reference.nullish(),
					company: z.string().nullish(),
					admin_privilege: scalar.nullish(),
					group: z
						.looseObject({
							id: reference.nullish(),
							name: z.string().nullish(),
						})
						.nullish(),
					added_date: z.string().nullish(),
					profile_pic: z.string().nullish(),
					active: scalar.nullish(),
					company_name: z.json().nullish(),
					color: z.string().nullish(),
					role: z
						.array(z.looseObject({ name: z.string().nullish() }))
						.nullish(),
				})
				.nullish(),
			google_sheet_url: z.string().nullish(),
		}),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const worksheetsGetOutput = z.looseObject({
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			job_id: reference.nullish(),
			name: z.string().nullish(),
			title: z.string().nullish(),
			type: z.string().nullish(),
			taxable: scalar.nullish(),
			tax_rate: z.json().nullish(),
			file_path: z.string().nullish(),
			file_size: numeric.nullish(),
			note: z.string().nullish(),
			thumb: z.string().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
			overhead_amount: numeric.nullish(),
			profit_amount: numeric.nullish(),
			commission_amount: numeric.nullish(),
			commission_basis: scalar.nullish(),
			tax_amount: numeric.nullish(),
			material_tax_amount: numeric.nullish(),
			labor_tax_amount: numeric.nullish(),
			no_charge_amount: numeric.nullish(),
			subtotal: numeric.nullish(),
			total_amount: numeric.nullish(),
			fixed_price: z.json().nullish(),
			multi_tier: scalar.nullish(),
			job_proposal: z
				.looseObject({
					id: reference.nullish(),
					title: z.string().nullish(),
					job_id: reference.nullish(),
					customer_id: reference.nullish(),
					thumb: z.string().nullish(),
					file_name: z.string().nullish(),
					url: z.string().nullish(),
					file_mime_type: z.string().nullish(),
					file_size: numeric.nullish(),
					created_at: stamp.nullish(),
					updated_at: stamp.nullish(),
					note: z.string().nullish(),
					status: z.string().nullish(),
					serial_number: numeric.nullish(),
					type: z.string().nullish(),
					worksheet_id: reference.nullish(),
					customer_comment: z.json().nullish(),
				})
				.nullish(),
			details: z
				.array(
					z.looseObject({
						type: z.string().nullish(),
						tier: numeric.nullish(),
						tier_name: z.string().nullish(),
						tier_description: z.string().nullish(),
						tier_measurement_id: reference.nullish(),
						tier_collapse: numeric.nullish(),
						data: z
							.array(
								z.looseObject({
									type: z.string().nullish(),
									tier: numeric.nullish(),
									tier_name: z.string().nullish(),
									tier_description: z.string().nullish(),
									tier_measurement_id: reference.nullish(),
									tier_collapse: numeric.nullish(),
									data: z
										.array(
											z.looseObject({
												type: z.string().nullish(),
												tier: numeric.nullish(),
												tier_name: z.string().nullish(),
												tier_description: z.string().nullish(),
												tier_measurement_id: reference.nullish(),
												tier_collapse: numeric.nullish(),
												data: z
													.union([
														z.looseObject({
															order: numeric.nullish(),
															quantity: numeric.nullish(),
															product_name: z.string().nullish(),
															product_id: reference.nullish(),
															uom: z.string().nullish(),
															unit_cost: z.json().nullish(),
															selling_price: numeric.nullish(),
															description: z.string().nullish(),
															style: z.json().nullish(),
															size: z.json().nullish(),
															color: z.json().nullish(),
															work_type: z.json().nullish(),
															trade_type: z.json().nullish(),
															line_amount: numeric.nullish(),
															profit_amount: numeric.nullish(),
															tax_amount: numeric.nullish(),
															line_total_amount: numeric.nullish(),
															category_name: z.string().nullish(),
															supplier_name: z.json().nullish(),
														}),
														z.array(z.json()),
													])
													.nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
		z.array(z.json()),
	]),
	status: numeric.nullish(),
});
const worksheetsCreateEstimateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		name: z.string().nullish(),
		title: z.json().nullish(),
		type: z.string().nullish(),
		taxable: scalar.nullish(),
		tax_rate: z.json().nullish(),
		file_path: z.string().nullish(),
		file_size: numeric.nullish(),
		note: z.string().nullish(),
		thumb: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		overhead_amount: numeric.nullish(),
		profit_amount: numeric.nullish(),
		commission_amount: numeric.nullish(),
		tax_amount: numeric.nullish(),
		material_tax_amount: numeric.nullish(),
		labor_tax_amount: numeric.nullish(),
		no_charge_amount: numeric.nullish(),
		subtotal: numeric.nullish(),
		total_amount: numeric.nullish(),
		overhead: z.string().nullish(),
		processing_fee_percentage: z.json().nullish(),
		profit: z.string().nullish(),
		fixed_price: z.json().nullish(),
		multi_tier: scalar.nullish(),
		enable_line_worksheet_profit: scalar.nullish(),
		enable_actual_cost: scalar.nullish(),
		hide_pricing: scalar.nullish(),
		show_taxes: scalar.nullish(),
		show_tier_total: scalar.nullish(),
		enable_selling_price: scalar.nullish(),
		material_tax_rate: z.json().nullish(),
		labor_tax_rate: z.json().nullish(),
		commission: z.json().nullish(),
		commission_basis: scalar.nullish(),
		margin: scalar.nullish(),
		description_only: scalar.nullish(),
		hide_customer_info: scalar.nullish(),
		show_quantity: scalar.nullish(),
		show_unit: scalar.nullish(),
		line_tax: scalar.nullish(),
		line_margin_markup: scalar.nullish(),
		show_calculation_summary: scalar.nullish(),
		collapse_all_line_items: scalar.nullish(),
		show_line_total: scalar.nullish(),
		enable_job_commission: scalar.nullish(),
		show_style: scalar.nullish(),
		show_size: scalar.nullish(),
		show_color: scalar.nullish(),
		show_supplier: scalar.nullish(),
		show_trade_type: scalar.nullish(),
		show_work_type: scalar.nullish(),
		show_tier_color: scalar.nullish(),
		show_tier_sub_totals: scalar.nullish(),
		selected_tier_total: z.json().nullish(),
		show_variation: scalar.nullish(),
		hide_total: scalar.nullish(),
		discount: z.json().nullish(),
		show_discount: scalar.nullish(),
		projected_profit_margin: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const worksheetsCreateContractOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		name: z.string().nullish(),
		title: z.json().nullish(),
		type: z.string().nullish(),
		taxable: scalar.nullish(),
		tax_rate: numeric.nullish(),
		file_path: z.string().nullish(),
		file_size: numeric.nullish(),
		note: z.string().nullish(),
		thumb: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		overhead_amount: numeric.nullish(),
		profit_amount: numeric.nullish(),
		commission_amount: numeric.nullish(),
		tax_amount: numeric.nullish(),
		material_tax_amount: numeric.nullish(),
		labor_tax_amount: numeric.nullish(),
		no_charge_amount: numeric.nullish(),
		subtotal: numeric.nullish(),
		total_amount: numeric.nullish(),
		overhead: z.string().nullish(),
		processing_fee_percentage: z.json().nullish(),
		profit: z.string().nullish(),
		fixed_price: z.json().nullish(),
		multi_tier: scalar.nullish(),
		enable_line_worksheet_profit: scalar.nullish(),
		enable_actual_cost: scalar.nullish(),
		hide_pricing: scalar.nullish(),
		show_taxes: scalar.nullish(),
		show_tier_total: scalar.nullish(),
		enable_selling_price: scalar.nullish(),
		material_tax_rate: numeric.nullish(),
		labor_tax_rate: numeric.nullish(),
		commission: numeric.nullish(),
		commission_basis: scalar.nullish(),
		margin: scalar.nullish(),
		description_only: scalar.nullish(),
		hide_customer_info: scalar.nullish(),
		show_quantity: scalar.nullish(),
		show_unit: scalar.nullish(),
		line_tax: scalar.nullish(),
		line_margin_markup: scalar.nullish(),
		show_calculation_summary: scalar.nullish(),
		collapse_all_line_items: scalar.nullish(),
		show_line_total: scalar.nullish(),
		enable_job_commission: scalar.nullish(),
		show_style: scalar.nullish(),
		show_size: scalar.nullish(),
		show_color: scalar.nullish(),
		show_supplier: scalar.nullish(),
		show_trade_type: scalar.nullish(),
		show_work_type: scalar.nullish(),
		show_tier_color: scalar.nullish(),
		show_tier_sub_totals: scalar.nullish(),
		selected_tier_total: z.json().nullish(),
		show_variation: scalar.nullish(),
		hide_total: scalar.nullish(),
		discount: numeric.nullish(),
		show_discount: scalar.nullish(),
		projected_profit_margin: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const worksheetsCreateProposalOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		name: z.string().nullish(),
		title: z.json().nullish(),
		type: z.string().nullish(),
		taxable: scalar.nullish(),
		tax_rate: numeric.nullish(),
		file_path: z.string().nullish(),
		file_size: numeric.nullish(),
		note: z.string().nullish(),
		thumb: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		overhead_amount: numeric.nullish(),
		profit_amount: numeric.nullish(),
		commission_amount: numeric.nullish(),
		tax_amount: numeric.nullish(),
		material_tax_amount: numeric.nullish(),
		labor_tax_amount: numeric.nullish(),
		no_charge_amount: numeric.nullish(),
		subtotal: numeric.nullish(),
		total_amount: numeric.nullish(),
		overhead: z.string().nullish(),
		processing_fee_percentage: z.json().nullish(),
		profit: z.string().nullish(),
		fixed_price: z.json().nullish(),
		multi_tier: scalar.nullish(),
		enable_line_worksheet_profit: scalar.nullish(),
		enable_actual_cost: scalar.nullish(),
		hide_pricing: scalar.nullish(),
		show_taxes: scalar.nullish(),
		show_tier_total: scalar.nullish(),
		enable_selling_price: scalar.nullish(),
		material_tax_rate: numeric.nullish(),
		labor_tax_rate: numeric.nullish(),
		commission: numeric.nullish(),
		commission_basis: scalar.nullish(),
		margin: scalar.nullish(),
		description_only: scalar.nullish(),
		hide_customer_info: scalar.nullish(),
		show_quantity: scalar.nullish(),
		show_unit: scalar.nullish(),
		line_tax: scalar.nullish(),
		line_margin_markup: scalar.nullish(),
		show_calculation_summary: scalar.nullish(),
		collapse_all_line_items: scalar.nullish(),
		show_line_total: scalar.nullish(),
		enable_job_commission: scalar.nullish(),
		show_style: scalar.nullish(),
		show_size: scalar.nullish(),
		show_color: scalar.nullish(),
		show_supplier: scalar.nullish(),
		show_trade_type: scalar.nullish(),
		show_work_type: scalar.nullish(),
		show_tier_color: scalar.nullish(),
		show_tier_sub_totals: scalar.nullish(),
		selected_tier_total: z.json().nullish(),
		show_variation: scalar.nullish(),
		hide_total: scalar.nullish(),
		discount: numeric.nullish(),
		show_discount: scalar.nullish(),
		projected_profit_margin: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const worksheetsCreateMaterialListOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		name: z.string().nullish(),
		title: z.json().nullish(),
		type: z.string().nullish(),
		taxable: scalar.nullish(),
		tax_rate: z.json().nullish(),
		file_path: z.string().nullish(),
		file_size: numeric.nullish(),
		note: z.string().nullish(),
		thumb: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		overhead_amount: numeric.nullish(),
		profit_amount: numeric.nullish(),
		commission_amount: numeric.nullish(),
		tax_amount: numeric.nullish(),
		material_tax_amount: numeric.nullish(),
		labor_tax_amount: numeric.nullish(),
		no_charge_amount: numeric.nullish(),
		subtotal: numeric.nullish(),
		total_amount: numeric.nullish(),
		overhead: z.string().nullish(),
		processing_fee_percentage: z.json().nullish(),
		profit: z.string().nullish(),
		fixed_price: z.json().nullish(),
		multi_tier: scalar.nullish(),
		enable_line_worksheet_profit: scalar.nullish(),
		enable_actual_cost: scalar.nullish(),
		hide_pricing: scalar.nullish(),
		show_taxes: scalar.nullish(),
		show_tier_total: scalar.nullish(),
		enable_selling_price: scalar.nullish(),
		material_tax_rate: z.json().nullish(),
		labor_tax_rate: z.json().nullish(),
		commission: z.json().nullish(),
		margin: scalar.nullish(),
		description_only: scalar.nullish(),
		hide_customer_info: scalar.nullish(),
		show_quantity: scalar.nullish(),
		show_unit: scalar.nullish(),
		line_tax: scalar.nullish(),
		line_margin_markup: scalar.nullish(),
		show_calculation_summary: scalar.nullish(),
		collapse_all_line_items: scalar.nullish(),
		show_line_total: scalar.nullish(),
		enable_job_commission: scalar.nullish(),
		show_style: scalar.nullish(),
		show_size: scalar.nullish(),
		show_color: scalar.nullish(),
		show_supplier: scalar.nullish(),
		show_trade_type: scalar.nullish(),
		show_work_type: scalar.nullish(),
		show_tier_color: scalar.nullish(),
		show_tier_sub_totals: scalar.nullish(),
		selected_tier_total: z.json().nullish(),
		show_variation: scalar.nullish(),
		hide_total: scalar.nullish(),
		discount: z.json().nullish(),
		show_discount: scalar.nullish(),
		projected_profit_margin: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const worksheetsCreateWorkOrderOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.looseObject({
		id: reference.nullish(),
		job_id: reference.nullish(),
		name: z.string().nullish(),
		title: z.json().nullish(),
		type: z.string().nullish(),
		taxable: scalar.nullish(),
		tax_rate: z.json().nullish(),
		file_path: z.string().nullish(),
		file_size: numeric.nullish(),
		note: z.string().nullish(),
		thumb: z.string().nullish(),
		created_at: stamp.nullish(),
		updated_at: stamp.nullish(),
		overhead_amount: numeric.nullish(),
		profit_amount: numeric.nullish(),
		commission_amount: numeric.nullish(),
		tax_amount: numeric.nullish(),
		material_tax_amount: numeric.nullish(),
		labor_tax_amount: numeric.nullish(),
		no_charge_amount: numeric.nullish(),
		subtotal: numeric.nullish(),
		total_amount: numeric.nullish(),
		overhead: z.string().nullish(),
		processing_fee_percentage: z.json().nullish(),
		profit: z.string().nullish(),
		fixed_price: z.json().nullish(),
		multi_tier: scalar.nullish(),
		enable_line_worksheet_profit: scalar.nullish(),
		enable_actual_cost: scalar.nullish(),
		hide_pricing: scalar.nullish(),
		show_taxes: scalar.nullish(),
		show_tier_total: scalar.nullish(),
		enable_selling_price: scalar.nullish(),
		material_tax_rate: z.json().nullish(),
		labor_tax_rate: z.json().nullish(),
		commission: z.json().nullish(),
		margin: scalar.nullish(),
		description_only: scalar.nullish(),
		hide_customer_info: scalar.nullish(),
		show_quantity: scalar.nullish(),
		show_unit: scalar.nullish(),
		line_tax: scalar.nullish(),
		line_margin_markup: scalar.nullish(),
		show_calculation_summary: scalar.nullish(),
		collapse_all_line_items: scalar.nullish(),
		show_line_total: scalar.nullish(),
		enable_job_commission: scalar.nullish(),
		show_style: scalar.nullish(),
		show_size: scalar.nullish(),
		show_color: scalar.nullish(),
		show_supplier: scalar.nullish(),
		show_trade_type: scalar.nullish(),
		show_work_type: scalar.nullish(),
		show_tier_color: scalar.nullish(),
		show_tier_sub_totals: scalar.nullish(),
		selected_tier_total: z.json().nullish(),
		show_variation: scalar.nullish(),
		hide_total: scalar.nullish(),
		discount: z.json().nullish(),
		show_discount: scalar.nullish(),
		projected_profit_margin: scalar.nullish(),
	}),
	status: numeric.nullish(),
});
const itemCategoriesListOutput = z.looseObject({
	data: z.array(
		z.looseObject({
			id: reference.nullish(),
			name: z.string().nullish(),
			default: scalar.nullish(),
			locked: scalar.nullish(),
			slug: z.string().nullish(),
			created_at: stamp.nullish(),
			updated_at: stamp.nullish(),
		}),
	),
	status: numeric.nullish(),
});
const suppliersListOutput = z.looseObject({
	data: z.array(
		z.looseObject({ id: reference.nullish(), name: z.string().nullish() }),
	),
	meta: z
		.looseObject({
			pagination: z
				.looseObject({
					total: numeric.nullish(),
					count: numeric.nullish(),
					per_page: numeric.nullish(),
					current_page: numeric.nullish(),
					total_pages: numeric.nullish(),
					links: z.json().nullish(),
				})
				.nullish(),
		})
		.nullish(),
	status: numeric.nullish(),
});
const itemsCreateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			category_id: reference.nullish(),
			name: z.string().nullish(),
			unit: z.string().nullish(),
			unit_cost: numeric.nullish(),
			code: numeric.nullish(),
			description: z.string().nullish(),
			selling_price: numeric.nullish(),
			supplier_id: reference.nullish(),
			styles: z.array(z.string()).nullish(),
			sizes: z.array(z.string()).nullish(),
			colors: z.array(z.string()).nullish(),
			active: scalar.nullish(),
			for_all_trades: scalar.nullish(),
			category: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					default: scalar.nullish(),
					locked: scalar.nullish(),
					slug: z.string().nullish(),
					created_at: stamp.nullish(),
					updated_at: stamp.nullish(),
				})
				.nullish(),
			supplier: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					created_at: stamp.nullish(),
					updated_at: stamp.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
	status: numeric.nullish(),
});
const itemsUpdateOutput = z.looseObject({
	message: z.string().nullish(),
	data: z.union([
		z.looseObject({
			id: reference.nullish(),
			category_id: reference.nullish(),
			name: z.string().nullish(),
			unit: z.string().nullish(),
			unit_cost: numeric.nullish(),
			code: numeric.nullish(),
			description: z.string().nullish(),
			selling_price: numeric.nullish(),
			supplier_id: reference.nullish(),
			styles: z.array(z.string()).nullish(),
			sizes: z.array(z.string()).nullish(),
			colors: z.array(z.string()).nullish(),
			active: scalar.nullish(),
			for_all_trades: scalar.nullish(),
			category: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					default: scalar.nullish(),
					locked: scalar.nullish(),
					slug: z.string().nullish(),
					created_at: stamp.nullish(),
					updated_at: stamp.nullish(),
				})
				.nullish(),
			supplier: z
				.looseObject({
					id: reference.nullish(),
					name: z.string().nullish(),
					created_at: stamp.nullish(),
					updated_at: stamp.nullish(),
				})
				.nullish(),
		}),
		z.array(z.json()),
	]),
	status: numeric.nullish(),
});
const itemsDeleteOutput = worked.nullable();
export const leapcrmEndpointOutputSchemas: {
	'customers.list': typeof customersListOutput;
	'customers.get': typeof customersGetOutput;
	'customers.create': typeof customersCreateOutput;
	'customers.update': typeof customersUpdateOutput;
	'prospects.create': typeof prospectsCreateOutput;
	'contacts.list': typeof contactsListOutput;
	'jobs.list': typeof jobsListOutput;
	'jobs.get': typeof jobsGetOutput;
	'jobs.create': typeof jobsCreateOutput;
	'jobs.update': typeof jobsUpdateOutput;
	'jobs.moveToStage': typeof jobsMoveToStageOutput;
	'jobs.listStageHistory': typeof jobsListStageHistoryOutput;
	'jobs.getFinancialSummary': typeof jobsGetFinancialSummaryOutput;
	'jobs.setPrice': typeof jobsSetPriceOutput;
	'jobNotes.list': typeof jobNotesListOutput;
	'jobNotes.create': typeof jobNotesCreateOutput;
	'jobNotes.update': typeof jobNotesUpdateOutput;
	'jobFiles.list': typeof jobFilesListOutput;
	'jobFiles.createFolder': typeof jobFilesCreateFolderOutput;
	'measurements.create': typeof measurementsCreateOutput;
	'vendorBills.list': typeof vendorBillsListOutput;
	'invoices.list': typeof invoicesListOutput;
	'changeOrders.list': typeof changeOrdersListOutput;
	'payments.list': typeof paymentsListOutput;
	'payments.listMethods': typeof paymentsListMethodsOutput;
	'payments.record': typeof paymentsRecordOutput;
	'customFields.list': typeof customFieldsListOutput;
	'customFields.listSubOptions': typeof customFieldsListSubOptionsOutput;
	'trades.list': typeof tradesListOutput;
	'flags.list': typeof flagsListOutput;
	'divisions.list': typeof divisionsListOutput;
	'users.list': typeof usersListOutput;
	'users.checkEmail': typeof usersCheckEmailOutput;
	'subcontractors.list': typeof subcontractorsListOutput;
	'workflowStages.list': typeof workflowStagesListOutput;
	'referrals.list': typeof referralsListOutput;
	'countries.list': typeof countriesListOutput;
	'countries.listStates': typeof countriesListStatesOutput;
	'appointments.list': typeof appointmentsListOutput;
	'appointments.create': typeof appointmentsCreateOutput;
	'appointments.createWithGuests': typeof appointmentsCreateWithGuestsOutput;
	'appointments.update': typeof appointmentsUpdateOutput;
	'appointments.getResult': typeof appointmentsGetResultOutput;
	'appointments.listResultOptions': typeof appointmentsListResultOptionsOutput;
	'appointments.setResult': typeof appointmentsSetResultOutput;
	'schedules.list': typeof schedulesListOutput;
	'schedules.get': typeof schedulesGetOutput;
	'schedules.create': typeof schedulesCreateOutput;
	'schedules.createWithCrew': typeof schedulesCreateWithCrewOutput;
	'schedules.update': typeof schedulesUpdateOutput;
	'schedules.delete': typeof schedulesDeleteOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.createAndNotify': typeof tasksCreateAndNotifyOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.setNotifiedUsers': typeof tasksSetNotifiedUsersOutput;
	'tasks.complete': typeof tasksCompleteOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'proposals.list': typeof proposalsListOutput;
	'proposals.revealSheetLinks': typeof proposalsRevealSheetLinksOutput;
	'worksheets.get': typeof worksheetsGetOutput;
	'worksheets.createEstimate': typeof worksheetsCreateEstimateOutput;
	'worksheets.createContract': typeof worksheetsCreateContractOutput;
	'worksheets.createProposal': typeof worksheetsCreateProposalOutput;
	'worksheets.createMaterialList': typeof worksheetsCreateMaterialListOutput;
	'worksheets.createWorkOrder': typeof worksheetsCreateWorkOrderOutput;
	'itemCategories.list': typeof itemCategoriesListOutput;
	'suppliers.list': typeof suppliersListOutput;
	'items.create': typeof itemsCreateOutput;
	'items.update': typeof itemsUpdateOutput;
	'items.delete': typeof itemsDeleteOutput;
} = {
	'customers.list': customersListOutput,
	'customers.get': customersGetOutput,
	'customers.create': customersCreateOutput,
	'customers.update': customersUpdateOutput,
	'prospects.create': prospectsCreateOutput,
	'contacts.list': contactsListOutput,
	'jobs.list': jobsListOutput,
	'jobs.get': jobsGetOutput,
	'jobs.create': jobsCreateOutput,
	'jobs.update': jobsUpdateOutput,
	'jobs.moveToStage': jobsMoveToStageOutput,
	'jobs.listStageHistory': jobsListStageHistoryOutput,
	'jobs.getFinancialSummary': jobsGetFinancialSummaryOutput,
	'jobs.setPrice': jobsSetPriceOutput,
	'jobNotes.list': jobNotesListOutput,
	'jobNotes.create': jobNotesCreateOutput,
	'jobNotes.update': jobNotesUpdateOutput,
	'jobFiles.list': jobFilesListOutput,
	'jobFiles.createFolder': jobFilesCreateFolderOutput,
	'measurements.create': measurementsCreateOutput,
	'vendorBills.list': vendorBillsListOutput,
	'invoices.list': invoicesListOutput,
	'changeOrders.list': changeOrdersListOutput,
	'payments.list': paymentsListOutput,
	'payments.listMethods': paymentsListMethodsOutput,
	'payments.record': paymentsRecordOutput,
	'customFields.list': customFieldsListOutput,
	'customFields.listSubOptions': customFieldsListSubOptionsOutput,
	'trades.list': tradesListOutput,
	'flags.list': flagsListOutput,
	'divisions.list': divisionsListOutput,
	'users.list': usersListOutput,
	'users.checkEmail': usersCheckEmailOutput,
	'subcontractors.list': subcontractorsListOutput,
	'workflowStages.list': workflowStagesListOutput,
	'referrals.list': referralsListOutput,
	'countries.list': countriesListOutput,
	'countries.listStates': countriesListStatesOutput,
	'appointments.list': appointmentsListOutput,
	'appointments.create': appointmentsCreateOutput,
	'appointments.createWithGuests': appointmentsCreateWithGuestsOutput,
	'appointments.update': appointmentsUpdateOutput,
	'appointments.getResult': appointmentsGetResultOutput,
	'appointments.listResultOptions': appointmentsListResultOptionsOutput,
	'appointments.setResult': appointmentsSetResultOutput,
	'schedules.list': schedulesListOutput,
	'schedules.get': schedulesGetOutput,
	'schedules.create': schedulesCreateOutput,
	'schedules.createWithCrew': schedulesCreateWithCrewOutput,
	'schedules.update': schedulesUpdateOutput,
	'schedules.delete': schedulesDeleteOutput,
	'tasks.list': tasksListOutput,
	'tasks.get': tasksGetOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.createAndNotify': tasksCreateAndNotifyOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.setNotifiedUsers': tasksSetNotifiedUsersOutput,
	'tasks.complete': tasksCompleteOutput,
	'tasks.delete': tasksDeleteOutput,
	'proposals.list': proposalsListOutput,
	'proposals.revealSheetLinks': proposalsRevealSheetLinksOutput,
	'worksheets.get': worksheetsGetOutput,
	'worksheets.createEstimate': worksheetsCreateEstimateOutput,
	'worksheets.createContract': worksheetsCreateContractOutput,
	'worksheets.createProposal': worksheetsCreateProposalOutput,
	'worksheets.createMaterialList': worksheetsCreateMaterialListOutput,
	'worksheets.createWorkOrder': worksheetsCreateWorkOrderOutput,
	'itemCategories.list': itemCategoriesListOutput,
	'suppliers.list': suppliersListOutput,
	'items.create': itemsCreateOutput,
	'items.update': itemsUpdateOutput,
	'items.delete': itemsDeleteOutput,
};
