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
// The API reference leaves these open: metadata, translations and settings by date or type.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** An exact moment, such as 2027-06-01T12:00:00Z. */
const instant = z.iso.datetime({ offset: true });
/** A day and time at the location, such as 2027-06-01T14:30. */
const local = z
	.string()
	.regex(
		/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/,
		'Use a local day and time such as 2027-06-01T14:30',
	)
	.refine(
		(value) => z.iso.date().safeParse(value.slice(0, 10)).success,
		'There is no such day',
	);
/** The answer to a change that returns nothing. A refusal has the same form, with a statusCode of 400 or more. */
const finished = z.looseObject({
	statusCode: z.number().min(200).max(299),
	message: text.nullish(),
});
/** Waitwhile does not say what wins when a call asks for silence and for a message. */
const oneWish = (value: {
	suppressMessages?: boolean;
	resendMessages?: boolean;
	message?: object | null;
}) => !(value.suppressMessages && (value.resendMessages || value.message));

const addressCountryInput = z.strictObject({
	code: z
		.string()
		.optional()
		.describe('Country code in ISO 3166-1 alpha-2 format'),
	name: z.string().nullable().optional().describe('Country name'),
});
const addressStateInput = z.strictObject({
	code: z.string().nullable().optional().describe('State or region code'),
	name: z.string().nullable().optional().describe('State or region name'),
});
const address1Input = z.strictObject({
	city: z.string().nullable().optional().describe('City or locality'),
	country: addressCountryInput.nullable().optional(),
	state: addressStateInput.nullable().optional(),
	street: z.string().nullable().optional().describe('Street address'),
	street2: z.string().nullable().optional().describe('Street address'),
	zip: z.string().nullable().optional().describe('Zip or postal code'),
});
const model34Input = z.strictObject({
	id: id.optional().describe('Identifier of plugin'),
	type: z
		.enum([
			'CUSTOMER-EXTERNAL-SUGGESTIONS',
			'CUSTOMER-EXTERNAL-PROFILE',
			'CUSTOMER-LINKING',
			'DATA-PUSH',
		])
		.optional()
		.describe('Plugin type'),
});
const hourPeriodInput = z.strictObject({
	from: z.string().describe('Open from in hh:mm format'),
	to: z.string().describe('Open to in hh:mm format'),
});
const hoursInput = z.strictObject({
	periods: z
		.array(hourPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const hoursByDayInput = z.strictObject({
	mon: hoursInput.nullable().optional().describe('Hours'),
	tue: hoursInput.nullable().optional().describe('Hours'),
	wed: hoursInput.nullable().optional().describe('Hours'),
	thu: hoursInput.nullable().optional().describe('Hours'),
	fri: hoursInput.nullable().optional().describe('Hours'),
	sat: hoursInput.nullable().optional().describe('Hours'),
	sun: hoursInput.nullable().optional().describe('Hours'),
});
const coordinates1Input = z.strictObject({
	lat: z.number().min(-90).max(90).describe('Latitude in degrees.'),
	lng: z.number().min(-180).max(180).describe('Longitude in degrees.'),
});
const waitingInput = z.strictObject({
	state: z.enum(['COMPLETE']).optional(),
	tags: z
		.array(z.string())
		.optional()
		.describe(
			'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
		),
	duration: z.number().int().min(0).optional().describe('Duration in seconds'),
	suppressMessages: z.boolean().optional(),
});
const servingInput = z.strictObject({
	state: z.enum(['WAITING', 'COMPLETE']).optional(),
	tags: z
		.array(z.string())
		.optional()
		.describe(
			'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
		),
	duration: z.number().int().min(0).optional().describe('Duration in seconds'),
	suppressMessages: z.boolean().optional(),
});
const bookedInput = z.strictObject({
	state: z.enum(['COMPLETE']).optional(),
	tags: z
		.array(z.string())
		.optional()
		.describe(
			'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
		),
	duration: z.number().int().min(0).optional().describe('Duration in seconds'),
	suppressMessages: z.boolean().optional(),
});
const visitExpiryRulesInput = z.strictObject({
	WAITING: waitingInput.optional(),
	SERVING: servingInput.optional(),
	BOOKED: bookedInput.optional(),
});
const goalMetricTargetPairInput = z.strictObject({
	metric: z.enum([
		'waitDuration',
		'serveDuration',
		'serveRatio',
		'dropoffRatio',
		'date',
	]),
	target: z.number().nullable().describe('Number'),
});
const labelNameValuePairInput = z.strictObject({
	name: z.string().optional().describe('Name of label'),
	value: z.string().optional().describe('Value of label'),
});
const publicThemeInput = z.strictObject({
	bgColor: z.string().optional().describe('Color code in any valid CSS format'),
	bgImageUrl: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
		),
	contentBgColor: z
		.string()
		.optional()
		.describe(
			'Color code in any valid CSS format. Left out, Waitwhile uses #ffffff.',
		),
	textColor: z
		.string()
		.optional()
		.describe('Color code in any valid CSS format'),
	btnBgColor: z
		.string()
		.optional()
		.describe('Color code in any valid CSS format'),
	btnTextColor: z
		.string()
		.optional()
		.describe('Color code in any valid CSS format'),
	secondaryBtnBgColor: z
		.string()
		.optional()
		.describe('Color code in any valid CSS format'),
	secondaryBtnTextColor: z
		.string()
		.optional()
		.describe('Color code in any valid CSS format'),
	btnBorderRadius: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Button border radius, only numbers, spaces, px, rem, %, and / allowed.',
		),
	headingFont: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Comma-separated font names (quoted optional). Unicode letters, numbers, spaces, _ and - only.',
		),
	textFont: z
		.string()
		.nullable()
		.optional()
		.describe(
			'Comma-separated font names (quoted optional). Unicode letters, numbers, spaces, _ and - only.',
		),
	layout: z
		.enum(['CENTERED', 'TWO_COLUMNS_CONTENT_RIGHT', 'TWO_COLUMNS_CONTENT_LEFT'])
		.nullable()
		.optional(),
});
const replyTriggerInput = z.strictObject({
	type: z.enum(['ARRIVED', 'CONFIRMED', 'CANCELLED', 'DELAYED']).optional(),
	words: z.array(z.string()).max(10).optional(),
});
const savedReplyInput = z.strictObject({
	name: z.string().nullable().optional().describe('Name'),
	body: z.string().nullable().optional().describe('Body of message'),
});
const signUpTriggerInput = z.strictObject({
	words: z.array(z.string()).max(10).optional(),
	serviceWords: z.array(z.string()).max(3).optional(),
	resourceWords: z.array(z.string()).max(3).optional(),
});
const quickVisitRulesInput = z.strictObject({
	enabled: z.boolean().optional(),
	requireCustomerId: z.boolean().optional(),
	requiredDataFieldIds: z.array(id).optional(),
	requiredResourceCategoryIds: z.array(id).optional(),
	requiredServiceCategoryIds: z.array(id).optional(),
	requireEmail: z.boolean().optional(),
	requireName: z.boolean().optional(),
	requireNotes: z.boolean().optional(),
	requirePartySize: z.boolean().optional(),
	requirePhone: z.boolean().optional(),
	requireQuote: z.boolean().optional(),
	requireService: z.boolean().optional(),
});
const visitStepInput = z.strictObject({
	name: z.string().describe('Short string'),
	nextStepId: z
		.union([
			z.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE']),
			id,
		])
		.nullable()
		.optional()
		.describe('Identifier of visit step'),
	color: z.string().optional().describe('Color code in any valid CSS format'),
	order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Zero or positive integer'),
	i18n: map.nullable().optional().describe('Visit step localizations'),
	state: z.enum(['PENDING']),
});
const visitStep1Input = z.strictObject({
	name: z.string().describe('Short string'),
	nextStepId: z
		.union([
			z.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE']),
			id,
		])
		.nullable()
		.optional()
		.describe('Identifier of visit step'),
	color: z.string().optional().describe('Color code in any valid CSS format'),
	order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Zero or positive integer'),
	i18n: map.nullable().optional().describe('Visit step localizations'),
	state: z.enum(['DRAFT']),
});
const visitStep2Input = z.strictObject({
	name: z.string().describe('Short string'),
	nextStepId: z
		.union([
			z.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE']),
			id,
		])
		.nullable()
		.optional()
		.describe('Identifier of visit step'),
	color: z.string().optional().describe('Color code in any valid CSS format'),
	order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Zero or positive integer'),
	i18n: map.nullable().optional().describe('Visit step localizations'),
	state: z.enum(['BOOKED']),
});
const visitStep3Input = z.strictObject({
	name: z.string().describe('Short string'),
	nextStepId: z
		.union([
			z.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE']),
			id,
		])
		.nullable()
		.optional()
		.describe('Identifier of visit step'),
	color: z.string().optional().describe('Color code in any valid CSS format'),
	order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Zero or positive integer'),
	i18n: map.nullable().optional().describe('Visit step localizations'),
	state: z.enum(['WAITING']),
});
const visitStep4Input = z.strictObject({
	name: z.string().describe('Short string'),
	nextStepId: z
		.union([
			z.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE']),
			id,
		])
		.nullable()
		.optional()
		.describe('Identifier of visit step'),
	color: z.string().optional().describe('Color code in any valid CSS format'),
	order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Zero or positive integer'),
	i18n: map.nullable().optional().describe('Visit step localizations'),
	state: z.enum(['SERVING']),
});
const visitStep5Input = z.strictObject({
	name: z.string().describe('Short string'),
	nextStepId: z
		.union([
			z.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE']),
			id,
		])
		.nullable()
		.optional()
		.describe('Identifier of visit step'),
	color: z.string().optional().describe('Color code in any valid CSS format'),
	order: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Zero or positive integer'),
	i18n: map.nullable().optional().describe('Visit step localizations'),
	state: z.enum(['COMPLETE']),
});
const visitStepsInput = z.strictObject({
	PENDING: visitStepInput,
	DRAFT: visitStep1Input,
	BOOKED: visitStep2Input,
	WAITING: visitStep3Input,
	SERVING: visitStep4Input,
	COMPLETE: visitStep5Input,
});
const visitTagRuleInput = z.strictObject({
	tag: z
		.enum([
			'NO-SHOW',
			'CANCELLED',
			'REMOVED',
			'ALERTED',
			'ARRIVED',
			'DELAYED',
			'CONFIRMED',
			'EXPIRED',
			'FLAGGED',
			'IMPORTED',
			'PRIORITIZED',
			'CAPACITY',
			'REJECTED',
			'QUICK',
		])
		.optional()
		.describe(
			'Tag associated with visit. Left out, Waitwhile uses PRIORITIZED.',
		),
	attribute: z
		.string()
		.optional()
		.describe(
			'Visit attribute to use as value, use dot notation to navigate to child attributes.',
		),
	operator: z
		.enum(['==', '>', '>=', '<', '<=', '!='])
		.optional()
		.describe('Operator to use for comparison with attribute value'),
	value: z.string().nullable().optional().describe('Visit value to match'),
});
const triggerInput = z.strictObject({
	type: z
		.enum([
			'STATE_CHANGED_FROM',
			'STATE_CHANGED_TO',
			'TAG_ADDED',
			'TAG_REMOVED',
			'ALERTED',
			'CHANGED_ANY',
			'BOOKING_STARTS',
			'BOOKING_ENDS',
		])
		.optional()
		.describe('Trigger type'),
	value: z.array(z.string()).max(10).describe('Trigger value'),
});
const resourceBookingPeriodInput = z.strictObject({
	from: z.string().describe('Open from in hh:mm format'),
	to: z.string().describe('Open to in hh:mm format'),
	locationIds: z
		.array(id)
		.max(1200)
		.nullable()
		.optional()
		.describe('Location identifiers'),
	spots: z
		.number()
		.int()
		.min(0)
		.nullable()
		.optional()
		.describe('Zero or positive integer'),
});
const hours1Input = z.strictObject({
	periods: z
		.array(resourceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const hours2Input = z.strictObject({
	periods: z
		.array(resourceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const hours3Input = z.strictObject({
	periods: z
		.array(resourceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const hours4Input = z.strictObject({
	periods: z
		.array(resourceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const hours5Input = z.strictObject({
	periods: z
		.array(resourceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const hours6Input = z.strictObject({
	periods: z
		.array(resourceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const hours7Input = z.strictObject({
	periods: z
		.array(resourceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const resourceBookingHoursByDayInput = z.strictObject({
	mon: hours1Input.nullable().optional().describe('Hours'),
	tue: hours2Input.nullable().optional().describe('Hours'),
	wed: hours3Input.nullable().optional().describe('Hours'),
	thu: hours4Input.nullable().optional().describe('Hours'),
	fri: hours5Input.nullable().optional().describe('Hours'),
	sat: hours6Input.nullable().optional().describe('Hours'),
	sun: hours7Input.nullable().optional().describe('Hours'),
});
const serviceBookingPeriodInput = z.strictObject({
	from: z.string().describe('Open from in hh:mm format'),
	to: z.string().describe('Open to in hh:mm format'),
	maxPublicSpots: z
		.number()
		.int()
		.min(0)
		.nullable()
		.optional()
		.describe('Zero or positive integer'),
});
const serviceBookingHoursInput = z.strictObject({
	periods: z
		.array(serviceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const serviceBookingHours1Input = z.strictObject({
	periods: z
		.array(serviceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const serviceBookingHours2Input = z.strictObject({
	periods: z
		.array(serviceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const serviceBookingHours3Input = z.strictObject({
	periods: z
		.array(serviceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const serviceBookingHours4Input = z.strictObject({
	periods: z
		.array(serviceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const serviceBookingHours5Input = z.strictObject({
	periods: z
		.array(serviceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const serviceBookingHours6Input = z.strictObject({
	periods: z
		.array(serviceBookingPeriodInput)
		.max(10)
		.optional()
		.describe('Periods of hours'),
	isOpen: z.boolean().optional().describe('Flag to indicate if open'),
});
const serviceBookingHoursByDayInput = z.strictObject({
	mon: serviceBookingHoursInput.nullable().optional().describe('Hours'),
	tue: serviceBookingHours1Input.nullable().optional().describe('Hours'),
	wed: serviceBookingHours2Input.nullable().optional().describe('Hours'),
	thu: serviceBookingHours3Input.nullable().optional().describe('Hours'),
	fri: serviceBookingHours4Input.nullable().optional().describe('Hours'),
	sat: serviceBookingHours5Input.nullable().optional().describe('Hours'),
	sun: serviceBookingHours6Input.nullable().optional().describe('Hours'),
});
const model202Input = z.strictObject({
	start: local.describe('Local day and time, such as 2027-06-01T14:30.'),
	frequency: z.enum(['DAILY', 'WEEKLY', 'MONTHLY']),
	interval: z.number().int().min(1).max(10),
	count: z
		.number()
		.int()
		.min(1)
		.nullable()
		.optional()
		.describe('Positive integer'),
	until: local
		.nullable()
		.optional()
		.describe('Local day and time, such as 2027-06-01T14:30.'),
	byMinute: z.array(z.number().int().min(0).max(59)).nullable().optional(),
	byHour: z.array(z.number().int().min(0).max(23)).nullable().optional(),
	byWeekday: z
		.array(z.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']))
		.nullable()
		.optional(),
	byMonthDay: z.array(z.number().int().min(-31).max(31)).nullable().optional(),
	byMonth: z.array(z.number().int().min(1).max(12)).nullable().optional(),
	bySetPos: z.array(z.number().int().min(-366).max(366)).nullable().optional(),
	wkst: z
		.enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])
		.nullable()
		.optional(),
});
const model212Input = z.strictObject({
	date: local.describe('Local day and time, such as 2027-06-01T14:30.'),
	reason: z.enum(['EXCEPTION', 'CANCELLED']),
});
const sessionInput = z.strictObject({
	id: id.optional().describe('Unique identifier'),
	rrules: z.array(model202Input).max(1),
	rdates: z.array(z.string()).max(10),
	exdates: z.array(model212Input),
	resourceIds: z.array(id).min(0).max(10).nullable(),
	duration: z
		.number()
		.int()
		.min(0)
		.max(86400)
		.optional()
		.describe('Service duration in seconds'),
	spots: z.number().int().min(1).max(500),
	respectOpeningHours: z.boolean().optional(),
});
const userReportsByIdInput = z.strictObject({
	performance: z
		.array(z.enum(['DAILY', 'WEEKLY']))
		.nullable()
		.optional(),
});
const visitDataFieldInput = z.strictObject({
	id: id.describe('Unique identifier'),
	values: z.array(z.union([z.string(), z.boolean(), z.number()])).max(20),
});
const orderValueInput = z.strictObject({
	value: z.number().min(0).optional().describe('Order value'),
	currency: z.string().optional().describe('Currency in ISO 4217 format'),
});
const oAuthInput = z.strictObject({
	tokenUrl: z
		.string()
		.describe('URL that Waitwhile calls to request an access token'),
	customHeaders: map
		.optional()
		.describe('Custom headers to include in the token request'),
	customParameters: map
		.optional()
		.describe('Custom parameters to include in the token request'),
	expirationPeriod: z
		.number()
		.int()
		.min(0)
		.optional()
		.describe('Expiration period of the JWT assertion in seconds'),
	privateKey: z
		.string()
		.optional()
		.describe('Key used to sign the JWT assertion'),
	claims: map.optional().describe('Claims included in the JWT assertion'),
	clientId: id.optional().describe('Client ID used to request an access token'),
	clientSecret: z
		.string()
		.optional()
		.describe('Client secret used to request an access token'),
});
const model42Input = z.strictObject({
	or: z
		.array(
			z.enum([
				'NO-SHOW',
				'CANCELLED',
				'REMOVED',
				'ALERTED',
				'ARRIVED',
				'DELAYED',
				'CONFIRMED',
				'EXPIRED',
				'FLAGGED',
				'IMPORTED',
				'PRIORITIZED',
				'CAPACITY',
				'REJECTED',
				'QUICK',
			]),
		)
		.min(1)
		.max(6)
		.optional(),
});
const messageInput = z.strictObject({
	channels: z
		.array(z.enum(['EMAIL', 'SMS', 'APP']))
		.min(1)
		.optional(),
	subject: z.string().describe('Subject of message'),
	body: z.string().nullable().describe('Body of message'),
});
const userInfoReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	roles: z.array(text).nullish(),
});
const labelNameValuePairReply = z.looseObject({
	name: text.nullish(),
	value: text.nullish(),
});
const addressCountryReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
});
const addressStateReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
});
const address1Reply = z.looseObject({
	city: text.nullish(),
	country: addressCountryReply.nullish(),
	state: addressStateReply.nullish(),
	street: text.nullish(),
	street2: text.nullish(),
	zip: text.nullish(),
});
const model34Reply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
});
const hourPeriodReply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
});
const hoursReply = z.looseObject({
	periods: z.array(hourPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const hoursByDayReply = z.looseObject({
	mon: hoursReply.nullish(),
	tue: hoursReply.nullish(),
	wed: hoursReply.nullish(),
	thu: hoursReply.nullish(),
	fri: hoursReply.nullish(),
	sat: hoursReply.nullish(),
	sun: hoursReply.nullish(),
});
const waitingReply = z.looseObject({
	state: text.nullish(),
	tags: z.array(text).nullish(),
	duration: count.nullish(),
	suppressMessages: flag.nullish(),
});
const servingReply = z.looseObject({
	state: text.nullish(),
	tags: z.array(text).nullish(),
	duration: count.nullish(),
	suppressMessages: flag.nullish(),
});
const bookedReply = z.looseObject({
	state: text.nullish(),
	tags: z.array(text).nullish(),
	duration: count.nullish(),
	suppressMessages: flag.nullish(),
});
const visitExpiryRulesReply = z.looseObject({
	WAITING: waitingReply.nullish(),
	SERVING: servingReply.nullish(),
	BOOKED: bookedReply.nullish(),
});
const goalMetricTargetPairReply = z.looseObject({
	metric: text.nullish(),
	target: count.nullish(),
});
const publicThemeReplySchema = z.looseObject({
	bgColor: text.nullish(),
	bgImageUrl: text.nullish(),
	contentBgColor: text.nullish(),
	textColor: text.nullish(),
	btnBgColor: text.nullish(),
	btnTextColor: text.nullish(),
	secondaryBtnBgColor: text.nullish(),
	secondaryBtnTextColor: text.nullish(),
	btnBorderRadius: text.nullish(),
	headingFont: text.nullish(),
	textFont: text.nullish(),
	layout: text.nullish(),
});
export interface PublicThemeReply
	extends z.infer<typeof publicThemeReplySchema> {}
const publicThemeReply: z.ZodType<PublicThemeReply> = publicThemeReplySchema;
const replyTriggerReply = z.looseObject({
	type: text.nullish(),
	words: z.array(text).nullish(),
});
const savedReplyReply = z.looseObject({
	name: text.nullish(),
	body: text.nullish(),
});
const signUpTriggerReply = z.looseObject({
	words: z.array(text).nullish(),
	serviceWords: z.array(text).nullish(),
	resourceWords: z.array(text).nullish(),
});
const quickVisitRulesReplySchema = z.looseObject({
	enabled: flag.nullish(),
	requireCustomerId: flag.nullish(),
	requiredDataFieldIds: z.array(text).nullish(),
	requiredResourceCategoryIds: z.array(text).nullish(),
	requiredServiceCategoryIds: z.array(text).nullish(),
	requireEmail: flag.nullish(),
	requireName: flag.nullish(),
	requireNotes: flag.nullish(),
	requirePartySize: flag.nullish(),
	requirePhone: flag.nullish(),
	requireQuote: flag.nullish(),
	requireService: flag.nullish(),
});
export interface QuickVisitRulesReply
	extends z.infer<typeof quickVisitRulesReplySchema> {}
const quickVisitRulesReply: z.ZodType<QuickVisitRulesReply> =
	quickVisitRulesReplySchema;
const visitStepReply = z.looseObject({
	name: text.nullish(),
	nextStepId: text.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	i18n: map.nullish(),
	state: text.nullish(),
});
const visitStep1Reply = z.looseObject({
	name: text.nullish(),
	nextStepId: text.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	i18n: map.nullish(),
	state: text.nullish(),
});
const visitStep2Reply = z.looseObject({
	name: text.nullish(),
	nextStepId: text.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	i18n: map.nullish(),
	state: text.nullish(),
});
const visitStep3Reply = z.looseObject({
	name: text.nullish(),
	nextStepId: text.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	i18n: map.nullish(),
	state: text.nullish(),
});
const visitStep4Reply = z.looseObject({
	name: text.nullish(),
	nextStepId: text.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	i18n: map.nullish(),
	state: text.nullish(),
});
const visitStep5Reply = z.looseObject({
	name: text.nullish(),
	nextStepId: text.nullish(),
	color: text.nullish(),
	order: count.nullish(),
	i18n: map.nullish(),
	state: text.nullish(),
});
const visitStepsReply = z.looseObject({
	PENDING: visitStepReply.nullish(),
	DRAFT: visitStep1Reply.nullish(),
	BOOKED: visitStep2Reply.nullish(),
	WAITING: visitStep3Reply.nullish(),
	SERVING: visitStep4Reply.nullish(),
	COMPLETE: visitStep5Reply.nullish(),
});
const visitTagRuleReply = z.looseObject({
	tag: text.nullish(),
	attribute: text.nullish(),
	operator: text.nullish(),
	value: text.nullish(),
});
const coordinatesReply = z.looseObject({
	lat: count.nullish(),
	lng: count.nullish(),
	geohash: text.nullish(),
});
const model242Reply = z.looseObject({
	type: text.nullish(),
	token: text.nullish(),
});
const triggerReply = z.looseObject({
	type: text.nullish(),
	value: z.array(text).nullish(),
});
const languagesReply = z.looseObject({
	short: z.array(text).nullish(),
	subject: z.array(text).nullish(),
	body: z.array(text).nullish(),
	push: z.array(text).nullish(),
});
const messageConfigResponseReply = z.looseObject({
	channels: z.array(model242Reply).nullish(),
	conditions: open.nullish(),
	trigger: triggerReply.nullish(),
	scheduleTimes: z.array(count).nullish(),
	type: text.nullish(),
	languages: languagesReply.nullish(),
});
const resourceBookingPeriodReply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
	locationIds: z.array(text).nullish(),
	spots: count.nullish(),
});
const hours1Reply = z.looseObject({
	periods: z.array(resourceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const hours2Reply = z.looseObject({
	periods: z.array(resourceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const hours3Reply = z.looseObject({
	periods: z.array(resourceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const hours4Reply = z.looseObject({
	periods: z.array(resourceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const hours5Reply = z.looseObject({
	periods: z.array(resourceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const hours6Reply = z.looseObject({
	periods: z.array(resourceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const hours7Reply = z.looseObject({
	periods: z.array(resourceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const resourceBookingHoursByDayReply = z.looseObject({
	mon: hours1Reply.nullish(),
	tue: hours2Reply.nullish(),
	wed: hours3Reply.nullish(),
	thu: hours4Reply.nullish(),
	fri: hours5Reply.nullish(),
	sat: hours6Reply.nullish(),
	sun: hours7Reply.nullish(),
});
const serviceBookingPeriodReply = z.looseObject({
	from: text.nullish(),
	to: text.nullish(),
	maxPublicSpots: count.nullish(),
});
const serviceBookingHoursReply = z.looseObject({
	periods: z.array(serviceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const serviceBookingHours1Reply = z.looseObject({
	periods: z.array(serviceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const serviceBookingHours2Reply = z.looseObject({
	periods: z.array(serviceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const serviceBookingHours3Reply = z.looseObject({
	periods: z.array(serviceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const serviceBookingHours4Reply = z.looseObject({
	periods: z.array(serviceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const serviceBookingHours5Reply = z.looseObject({
	periods: z.array(serviceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const serviceBookingHours6Reply = z.looseObject({
	periods: z.array(serviceBookingPeriodReply).nullish(),
	isOpen: flag.nullish(),
});
const serviceBookingHoursByDayReply = z.looseObject({
	mon: serviceBookingHoursReply.nullish(),
	tue: serviceBookingHours1Reply.nullish(),
	wed: serviceBookingHours2Reply.nullish(),
	thu: serviceBookingHours3Reply.nullish(),
	fri: serviceBookingHours4Reply.nullish(),
	sat: serviceBookingHours5Reply.nullish(),
	sun: serviceBookingHours6Reply.nullish(),
});
const model202ReplySchema = z.looseObject({
	start: text.nullish(),
	frequency: text.nullish(),
	interval: count.nullish(),
	count: count.nullish(),
	until: text.nullish(),
	byMinute: z.array(count).nullish(),
	byHour: z.array(count).nullish(),
	byWeekday: z.array(text).nullish(),
	byMonthDay: z.array(count).nullish(),
	byMonth: z.array(count).nullish(),
	bySetPos: z.array(count).nullish(),
	wkst: text.nullish(),
});
export interface Model202Reply extends z.infer<typeof model202ReplySchema> {}
const model202Reply: z.ZodType<Model202Reply> = model202ReplySchema;
const model212Reply = z.looseObject({
	date: text.nullish(),
	reason: text.nullish(),
});
const sessionReply = z.looseObject({
	id: text.nullish(),
	rrules: z.array(model202Reply).nullish(),
	rdates: z.array(text).nullish(),
	exdates: z.array(model212Reply).nullish(),
	resourceIds: z.array(text).nullish(),
	duration: count.nullish(),
	spots: count.nullish(),
	respectOpeningHours: flag.nullish(),
});
const userReportsByIdReply = z.looseObject({
	performance: z.array(text).nullish(),
});
const model252Reply = z.looseObject({
	type: text.nullish(),
	token: text.nullish(),
});
const liveActivityToken2Reply = z.looseObject({
	fcmToken: text.nullish(),
	apnsToken: text.nullish(),
});
const visitDataFieldReply = z.looseObject({
	id: text.nullish(),
	values: z.array(z.union([text, flag, count])).nullish(),
});
const orderValueReply = z.looseObject({
	value: count.nullish(),
	currency: text.nullish(),
});
const oAuthReply = z.looseObject({
	tokenUrl: text.nullish(),
	customHeaders: map.nullish(),
	customParameters: map.nullish(),
	expirationPeriod: count.nullish(),
	privateKey: text.nullish(),
	claims: map.nullish(),
	clientId: text.nullish(),
	clientSecret: text.nullish(),
});
const visitAnalyticsStatsReplySchema = z.looseObject({
	numVisits: count.nullish(),
	numWaitlisted: count.nullish(),
	numBookingsMade: count.nullish(),
	numBookings: count.nullish(),
	numNoShowed: count.nullish(),
	numServed: count.nullish(),
	numCompleted: count.nullish(),
	numCancelled: count.nullish(),
	numRemoved: count.nullish(),
	numCheckIns: count.nullish(),
	numUniqueCustomers: count.nullish(),
	numCustomers: count.nullish(),
	serveRatio: count.nullish(),
	cancelRatio: count.nullish(),
	avgPartySize: count.nullish(),
	avgWaitDuration: count.nullish(),
	avgServeDuration: count.nullish(),
	waitDurationQuantiles: z.array(count).nullish(),
	serveDurationQuantiles: z.array(count).nullish(),
	numWaitlistedByDayOfWeek: z.array(count).nullish(),
	numBookedByDayOfWeek: z.array(count).nullish(),
	numServedByDayOfWeek: z.array(count).nullish(),
	numNoShowedByDayOfWeek: z.array(count).nullish(),
	numWaitlistedByHourOfDay: z.array(count).nullish(),
	numBookedByHourOfDay: z.array(count).nullish(),
	numServedByHourOfDay: z.array(count).nullish(),
	numNoShowedByHourOfDay: z.array(count).nullish(),
});
export interface VisitAnalyticsStatsReply
	extends z.infer<typeof visitAnalyticsStatsReplySchema> {}
const visitAnalyticsStatsReply: z.ZodType<VisitAnalyticsStatsReply> =
	visitAnalyticsStatsReplySchema;
const visitAnalyticsGroupByReplySchema = z.looseObject({
	numVisits: count.nullish(),
	numWaitlisted: count.nullish(),
	numBookingsMade: count.nullish(),
	numBookings: count.nullish(),
	numNoShowed: count.nullish(),
	numServed: count.nullish(),
	numCompleted: count.nullish(),
	numCancelled: count.nullish(),
	numRemoved: count.nullish(),
	numCheckIns: count.nullish(),
	numUniqueCustomers: count.nullish(),
	numCustomers: count.nullish(),
	serveRatio: count.nullish(),
	cancelRatio: count.nullish(),
	avgPartySize: count.nullish(),
	avgWaitDuration: count.nullish(),
	avgServeDuration: count.nullish(),
	waitDurationQuantiles: z.array(count).nullish(),
	serveDurationQuantiles: z.array(count).nullish(),
	numWaitlistedByDayOfWeek: z.array(count).nullish(),
	numBookedByDayOfWeek: z.array(count).nullish(),
	numServedByDayOfWeek: z.array(count).nullish(),
	numNoShowedByDayOfWeek: z.array(count).nullish(),
	numWaitlistedByHourOfDay: z.array(count).nullish(),
	numBookedByHourOfDay: z.array(count).nullish(),
	numServedByHourOfDay: z.array(count).nullish(),
	numNoShowedByHourOfDay: z.array(count).nullish(),
	id: text.nullish(),
	name: text.nullish(),
	categoryId: text.nullish(),
	categoryName: text.nullish(),
});
export interface VisitAnalyticsGroupByReply
	extends z.infer<typeof visitAnalyticsGroupByReplySchema> {}
const visitAnalyticsGroupByReply: z.ZodType<VisitAnalyticsGroupByReply> =
	visitAnalyticsGroupByReplySchema;
const visitAnalyticsStats2ReplySchema = z.looseObject({
	numVisits: count.nullish(),
	numWaitlisted: count.nullish(),
	numBookingsMade: count.nullish(),
	numBookings: count.nullish(),
	numNoShowed: count.nullish(),
	numServed: count.nullish(),
	numCompleted: count.nullish(),
	numCancelled: count.nullish(),
	numRemoved: count.nullish(),
	numCheckIns: count.nullish(),
	numUniqueCustomers: count.nullish(),
	numCustomers: count.nullish(),
	serveRatio: count.nullish(),
	cancelRatio: count.nullish(),
	avgPartySize: count.nullish(),
	avgWaitDuration: count.nullish(),
	avgServeDuration: count.nullish(),
	waitDurationQuantiles: z.array(count).nullish(),
	serveDurationQuantiles: z.array(count).nullish(),
	numWaitlistedByDayOfWeek: z.array(count).nullish(),
	numBookedByDayOfWeek: z.array(count).nullish(),
	numServedByDayOfWeek: z.array(count).nullish(),
	numNoShowedByDayOfWeek: z.array(count).nullish(),
	numWaitlistedByHourOfDay: z.array(count).nullish(),
	numBookedByHourOfDay: z.array(count).nullish(),
	numServedByHourOfDay: z.array(count).nullish(),
	numNoShowedByHourOfDay: z.array(count).nullish(),
	date: text.nullish(),
});
export interface VisitAnalyticsStats2Reply
	extends z.infer<typeof visitAnalyticsStats2ReplySchema> {}
const visitAnalyticsStats2Reply: z.ZodType<VisitAnalyticsStats2Reply> =
	visitAnalyticsStats2ReplySchema;
const apiKeyResponseReply = z.looseObject({
	id: text.nullish(),
	accountId: text.nullish(),
	organizationId: text.nullish(),
	userId: text.nullish(),
	key: text.nullish(),
	created: text.nullish(),
	lastActive: text.nullish(),
	userInfo: userInfoReply.nullish(),
});
const dataFieldResponseReplySchema = z.looseObject({
	name: text.nullish(),
	displayName: text.nullish(),
	description: text.nullish(),
	photoUrl: text.nullish(),
	color: text.nullish(),
	locationIds: z.array(text).nullish(),
	isActiveWaitlist: flag.nullish(),
	isActiveBooking: flag.nullish(),
	isActive: flag.nullish(),
	isPublic: flag.nullish(),
	externalId: text.nullish(),
	access: text.nullish(),
	order: count.nullish(),
	metadata: map.nullish(),
	type: text.nullish(),
	isRequired: flag.nullish(),
	isRequiredPublic: flag.nullish(),
	inputOptions: z.array(text).nullish(),
	inputOptionsUrl: text.nullish(),
	isMultiple: flag.nullish(),
	placeholder: text.nullish(),
	showOtherOption: flag.nullish(),
	validation: text.nullish(),
	defaultValue: text.nullish(),
	isSensitive: flag.nullish(),
	minValue: text.nullish(),
	maxValue: text.nullish(),
	supportedServiceIds: z.array(text).nullish(),
	addLocationIds: z.array(text).nullish(),
	removeLocationIds: z.array(text).nullish(),
	addSupportedServiceIds: z.array(text).nullish(),
	removeSupportedServiceIds: z.array(text).nullish(),
	i18n: map.nullish(),
	staffSelectionComponent: text.nullish(),
	id: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	inputType: text.nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
});
export interface DataFieldResponseReply
	extends z.infer<typeof dataFieldResponseReplySchema> {}
const dataFieldResponseReply: z.ZodType<DataFieldResponseReply> =
	dataFieldResponseReplySchema;
const messageTemplateResponseReplySchema = z.looseObject({
	short: text.nullish(),
	subject: text.nullish(),
	body: text.nullish(),
	push: text.nullish(),
	pushTitle: text.nullish(),
	pushTapDestination: text.nullish(),
	pushTapCustomUrl: text.nullish(),
	whiteLabel: flag.nullish(),
	id: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	locationId: text.nullish(),
	messageType: text.nullish(),
	language: text.nullish(),
});
export interface MessageTemplateResponseReply
	extends z.infer<typeof messageTemplateResponseReplySchema> {}
const messageTemplateResponseReply: z.ZodType<MessageTemplateResponseReply> =
	messageTemplateResponseReplySchema;
const addressReply = z.looseObject({
	city: text.nullish(),
	country: addressCountryReply.nullish(),
	state: addressStateReply.nullish(),
	street: text.nullish(),
	street2: text.nullish(),
	zip: text.nullish(),
});
const waitEstimationMethodInfoReply = z.looseObject({
	method: text.nullish(),
	version: text.nullish(),
	estimateServiceDuration: flag.nullish(),
	partySizeServiceDurationFactor: count.nullish(),
});
const numAvailableSpotsByVisitStateReply = z.looseObject({
	SERVING: count.nullish(),
});
const model29Reply = z.looseObject({
	resourceId: text.nullish(),
	state: text.nullish(),
	numAvailableSpotsByVisitState: numAvailableSpotsByVisitStateReply.nullish(),
	hasCapacitySince: text.nullish(),
	isAwayReason: text.nullish(),
});
const resourceResponseReplySchema = z.looseObject({
	name: text.nullish(),
	displayName: text.nullish(),
	description: text.nullish(),
	photoUrl: text.nullish(),
	color: text.nullish(),
	locationIds: z.array(text).nullish(),
	isActiveWaitlist: flag.nullish(),
	isActiveBooking: flag.nullish(),
	isActive: flag.nullish(),
	isPublic: flag.nullish(),
	externalId: text.nullish(),
	access: text.nullish(),
	order: count.nullish(),
	metadata: map.nullish(),
	i18n: map.nullish(),
	type: text.nullish(),
	parentId: text.nullish(),
	isCategory: flag.nullish(),
	isRequired: flag.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	location: text.nullish(),
	url: text.nullish(),
	allowSharing: flag.nullish(),
	isAway: flag.nullish(),
	isAwayFrom: z.union([text, count]).nullish(),
	isAwayTo: z.union([text, count]).nullish(),
	isAwayReason: text.nullish(),
	enableAutoAway: flag.nullish(),
	requireUserActiveOnLocation: flag.nullish(),
	isMale: flag.nullish(),
	minServed: count.nullish(),
	maxServed: count.nullish(),
	bookingSpotsPerDay: count.nullish(),
	minSelection: count.nullish(),
	maxSelection: count.nullish(),
	maxSelectionStaff: count.nullish(),
	supportedServiceIds: z.array(text).nullish(),
	serviceDurationModifier: count.nullish(),
	firstAvailableDisplay: text.nullish(),
	hours: hoursByDayReply.nullish(),
	hoursByDate: map.nullish(),
	waitlistHours: hoursByDayReply.nullish(),
	waitlistHoursByDate: map.nullish(),
	bookingHours: resourceBookingHoursByDayReply.nullish(),
	bookingHoursByDate: map.nullish(),
	addLocationIds: z.array(text).nullish(),
	removeLocationIds: z.array(text).nullish(),
	addSupportedServiceIds: z.array(text).nullish(),
	removeSupportedServiceIds: z.array(text).nullish(),
	alias: text.nullish(),
	includeInRestrictedMode: flag.nullish(),
	staffPreSelectionModes: map.nullish(),
	includeInWaitEstimation: flag.nullish(),
	staffSelectionComponent: text.nullish(),
	userId: text.nullish(),
	id: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
});
export interface ResourceResponseReply
	extends z.infer<typeof resourceResponseReplySchema> {}
const resourceResponseReply: z.ZodType<ResourceResponseReply> =
	resourceResponseReplySchema;
const resourceResponse1ReplySchema = z.looseObject({
	name: text.nullish(),
	displayName: text.nullish(),
	description: text.nullish(),
	photoUrl: text.nullish(),
	color: text.nullish(),
	locationIds: z.array(text).nullish(),
	isActiveWaitlist: flag.nullish(),
	isActiveBooking: flag.nullish(),
	isActive: flag.nullish(),
	isPublic: flag.nullish(),
	externalId: text.nullish(),
	access: text.nullish(),
	order: count.nullish(),
	metadata: map.nullish(),
	i18n: map.nullish(),
	type: text.nullish(),
	parentId: text.nullish(),
	isCategory: flag.nullish(),
	isRequired: flag.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	location: text.nullish(),
	url: text.nullish(),
	allowSharing: flag.nullish(),
	isAway: flag.nullish(),
	isAwayFrom: z.union([text, count]).nullish(),
	isAwayTo: z.union([text, count]).nullish(),
	isAwayReason: text.nullish(),
	enableAutoAway: flag.nullish(),
	requireUserActiveOnLocation: flag.nullish(),
	isMale: flag.nullish(),
	minServed: count.nullish(),
	maxServed: count.nullish(),
	bookingSpotsPerDay: count.nullish(),
	minSelection: count.nullish(),
	maxSelection: count.nullish(),
	maxSelectionStaff: count.nullish(),
	supportedServiceIds: z.array(text).nullish(),
	serviceDurationModifier: count.nullish(),
	firstAvailableDisplay: text.nullish(),
	hours: hoursByDayReply.nullish(),
	hoursByDate: map.nullish(),
	waitlistHours: hoursByDayReply.nullish(),
	waitlistHoursByDate: map.nullish(),
	bookingHours: resourceBookingHoursByDayReply.nullish(),
	bookingHoursByDate: map.nullish(),
	addLocationIds: z.array(text).nullish(),
	removeLocationIds: z.array(text).nullish(),
	addSupportedServiceIds: z.array(text).nullish(),
	removeSupportedServiceIds: z.array(text).nullish(),
	alias: text.nullish(),
	includeInRestrictedMode: flag.nullish(),
	staffPreSelectionModes: map.nullish(),
	includeInWaitEstimation: flag.nullish(),
	staffSelectionComponent: text.nullish(),
	userId: text.nullish(),
	id: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
	children: z.array(resourceResponseReply).nullish(),
});
export interface ResourceResponse1Reply
	extends z.infer<typeof resourceResponse1ReplySchema> {}
const resourceResponse1Reply: z.ZodType<ResourceResponse1Reply> =
	resourceResponse1ReplySchema;
const serviceResponseReplySchema = z.looseObject({
	name: text.nullish(),
	displayName: text.nullish(),
	description: text.nullish(),
	photoUrl: text.nullish(),
	color: text.nullish(),
	locationIds: z.array(text).nullish(),
	isActiveWaitlist: flag.nullish(),
	isActiveBooking: flag.nullish(),
	isActive: flag.nullish(),
	isPublic: flag.nullish(),
	externalId: text.nullish(),
	access: text.nullish(),
	order: count.nullish(),
	metadata: map.nullish(),
	i18n: map.nullish(),
	type: text.nullish(),
	parentId: text.nullish(),
	isCategory: flag.nullish(),
	price: count.nullish(),
	orderValue: count.nullish(),
	currency: text.nullish(),
	duration: count.nullish(),
	slotDuration: count.nullish(),
	publicSlotDuration: count.nullish(),
	bufferDuration: count.nullish(),
	bookingSyncDisabled: flag.nullish(),
	allowSharing: flag.nullish(),
	bookingSpotsPerDay: count.nullish(),
	minSelection: count.nullish(),
	maxSelection: count.nullish(),
	hours: hoursByDayReply.nullish(),
	hoursByDate: map.nullish(),
	waitlistHours: hoursByDayReply.nullish(),
	waitlistHoursByDate: map.nullish(),
	bookingHours: serviceBookingHoursByDayReply.nullish(),
	bookingHoursByDate: map.nullish(),
	sessions: z.array(sessionReply).nullish(),
	addLocationIds: z.array(text).nullish(),
	removeLocationIds: z.array(text).nullish(),
	alias: text.nullish(),
	minBookingLeadDuration: count.nullish(),
	maxBookingLeadDuration: count.nullish(),
	staffSelectionComponent: text.nullish(),
	id: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
	schedulingMode: text.nullish(),
});
export interface ServiceResponseReply
	extends z.infer<typeof serviceResponseReplySchema> {}
const serviceResponseReply: z.ZodType<ServiceResponseReply> =
	serviceResponseReplySchema;
const serviceResponse1ReplySchema = z.looseObject({
	name: text.nullish(),
	displayName: text.nullish(),
	description: text.nullish(),
	photoUrl: text.nullish(),
	color: text.nullish(),
	locationIds: z.array(text).nullish(),
	isActiveWaitlist: flag.nullish(),
	isActiveBooking: flag.nullish(),
	isActive: flag.nullish(),
	isPublic: flag.nullish(),
	externalId: text.nullish(),
	access: text.nullish(),
	order: count.nullish(),
	metadata: map.nullish(),
	i18n: map.nullish(),
	type: text.nullish(),
	parentId: text.nullish(),
	isCategory: flag.nullish(),
	price: count.nullish(),
	orderValue: count.nullish(),
	currency: text.nullish(),
	duration: count.nullish(),
	slotDuration: count.nullish(),
	publicSlotDuration: count.nullish(),
	bufferDuration: count.nullish(),
	bookingSyncDisabled: flag.nullish(),
	allowSharing: flag.nullish(),
	bookingSpotsPerDay: count.nullish(),
	minSelection: count.nullish(),
	maxSelection: count.nullish(),
	hours: hoursByDayReply.nullish(),
	hoursByDate: map.nullish(),
	waitlistHours: hoursByDayReply.nullish(),
	waitlistHoursByDate: map.nullish(),
	bookingHours: serviceBookingHoursByDayReply.nullish(),
	bookingHoursByDate: map.nullish(),
	sessions: z.array(sessionReply).nullish(),
	addLocationIds: z.array(text).nullish(),
	removeLocationIds: z.array(text).nullish(),
	alias: text.nullish(),
	minBookingLeadDuration: count.nullish(),
	maxBookingLeadDuration: count.nullish(),
	staffSelectionComponent: text.nullish(),
	id: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
	schedulingMode: text.nullish(),
	children: z.array(serviceResponseReply).nullish(),
});
export interface ServiceResponse1Reply
	extends z.infer<typeof serviceResponse1ReplySchema> {}
const serviceResponse1Reply: z.ZodType<ServiceResponse1Reply> =
	serviceResponse1ReplySchema;
const userResponseReplySchema = z.looseObject({
	id: text.nullish(),
	accountId: text.nullish(),
	organizationId: text.nullish(),
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	photoUrl: text.nullish(),
	defaultLocationId: text.nullish(),
	locationIds: z.union([z.array(text), text]).nullish(),
	roles: z.array(text).nullish(),
	password: text.nullish(),
	reports: userReportsByIdReply.nullish(),
	messagingTokens: z.array(model242Reply).nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	rateLimitMax: count.nullish(),
	rateLimitDuration: count.nullish(),
	language: text.nullish(),
	locale: text.nullish(),
	authTokensRevoked: text.nullish(),
	skipOnboarding: flag.nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
	externalId: text.nullish(),
	metadata: map.nullish(),
	resourceId: text.nullish(),
	resourceCategoryId: text.nullish(),
});
export interface UserResponseReply
	extends z.infer<typeof userResponseReplySchema> {}
const userResponseReply: z.ZodType<UserResponseReply> = userResponseReplySchema;
const visitResponseReplySchema = z.looseObject({
	id: text.nullish(),
	locationId: text.nullish(),
	type: text.nullish(),
	customerId: text.nullish(),
	externalId: text.nullish(),
	externalCustomerId: text.nullish(),
	name: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	messagingTokens: z.array(model252Reply).nullish(),
	liveActivityToken: liveActivityToken2Reply.nullish(),
	notes: text.nullish(),
	sessionSeriesId: text.nullish(),
	serviceIds: z.array(text).nullish(),
	resourceIds: z.array(text).nullish(),
	dataFields: z.array(visitDataFieldReply).nullish(),
	partySize: count.nullish(),
	quotedWaitDuration: count.nullish(),
	position: count.nullish(),
	state: text.nullish(),
	tags: z.array(text).nullish(),
	date: text.nullish(),
	duration: count.nullish(),
	isBlock: flag.nullish(),
	source: text.nullish(),
	locale: text.nullish(),
	publicId: text.nullish(),
	ticket: text.nullish(),
	originalPosition: count.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	pendingTime: text.nullish(),
	draftTime: text.nullish(),
	bookingTime: text.nullish(),
	waitlistTime: text.nullish(),
	serveTime: text.nullish(),
	completedTime: text.nullish(),
	cancelTime: text.nullish(),
	removedTime: text.nullish(),
	noShowTime: text.nullish(),
	confirmedTime: text.nullish(),
	arrivedTime: text.nullish(),
	prioritizedTime: text.nullish(),
	expiredTime: text.nullish(),
	flaggedTime: text.nullish(),
	delayedTime: text.nullish(),
	importedTime: text.nullish(),
	nextInLineTime: text.nullish(),
	nextInLineTriggerTime: text.nullish(),
	rejectedTime: text.nullish(),
	alertedTime: text.nullish(),
	lastAlertedTime: text.nullish(),
	pendingExpireTime: text.nullish(),
	surveyTime: text.nullish(),
	triggeredSurveys: z.array(text).nullish(),
	waitDuration: count.nullish(),
	serveDuration: count.nullish(),
	estWaitDuration: count.nullish(),
	originalEstWaitDuration: count.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	isAnonymized: flag.nullish(),
	orderValue: orderValueReply.nullish(),
	metadata: map.nullish(),
	stepId: text.nullish(),
});
export interface VisitResponseReply
	extends z.infer<typeof visitResponseReplySchema> {}
const visitResponseReply: z.ZodType<VisitResponseReply> =
	visitResponseReplySchema;
const bookingAvailabilityReplySchema = z.looseObject({
	date: text.nullish(),
	duration: count.nullish(),
	isWithinHours: flag.nullish(),
	numSpotsByResourceId: map.nullish(),
	numSpotsByServiceId: map.nullish(),
	numBookedSpotsByResourceId: map.nullish(),
	numBookedSpotsByServiceId: map.nullish(),
	numAvailableSpotsByResourceId: map.nullish(),
	numAvailableSpotsByServiceId: map.nullish(),
	numSpots: count.nullish(),
	numBookedSpots: count.nullish(),
	numAvailableSpots: count.nullish(),
	bookings: z.array(visitResponseReply).nullish(),
});
export interface BookingAvailabilityReply
	extends z.infer<typeof bookingAvailabilityReplySchema> {}
const bookingAvailabilityReply: z.ZodType<BookingAvailabilityReply> =
	bookingAvailabilityReplySchema;
const sessionListItemResponseReply = z.looseObject({
	seriesId: text.nullish(),
	date: text.nullish(),
	duration: count.nullish(),
	serviceId: text.nullish(),
	resourceIds: z.array(text).nullish(),
	numSpots: count.nullish(),
	numBookedSpots: count.nullish(),
	numAvailableSpots: count.nullish(),
});
const auditEntryUserReply = z.looseObject({
	id: text.nullish(),
	impersonatorId: text.nullish(),
	remoteIp: text.nullish(),
	country: text.nullish(),
	region: text.nullish(),
	city: text.nullish(),
	userAgent: text.nullish(),
	email: text.nullish(),
	authProviderId: text.nullish(),
});
const auditEntryReply = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
});
const auditEntryInfoReply = z.looseObject({
	name: text.nullish(),
	value: text.nullish(),
});
const auditEntryChangesReply = z.looseObject({
	name: text.nullish(),
	op: text.nullish(),
	new: text.nullish(),
	old: text.nullish(),
});
const auditEntryResponseReplySchema = z.looseObject({
	id: text.nullish(),
	requestId: text.nullish(),
	method: text.nullish(),
	url: text.nullish(),
	user: auditEntryUserReply.nullish(),
	entity: auditEntryReply.nullish(),
	organizationId: text.nullish(),
	accountId: text.nullish(),
	locationId: text.nullish(),
	event: text.nullish(),
	info: z.array(auditEntryInfoReply).nullish(),
	changes: z.array(auditEntryChangesReply).nullish(),
	created: text.nullish(),
});
export interface AuditEntryResponseReply
	extends z.infer<typeof auditEntryResponseReplySchema> {}
const auditEntryResponseReply: z.ZodType<AuditEntryResponseReply> =
	auditEntryResponseReplySchema;
const customerResponseReplySchema = z.looseObject({
	id: text.nullish(),
	externalId: text.nullish(),
	name: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	notes: text.nullish(),
	tags: z.array(text).nullish(),
	locationIds: z.array(text).nullish(),
	states: map.nullish(),
	lastVisits: map.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	metadata: map.nullish(),
	isAnonymized: flag.nullish(),
});
export interface CustomerResponseReply
	extends z.infer<typeof customerResponseReplySchema> {}
const customerResponseReply: z.ZodType<CustomerResponseReply> =
	customerResponseReplySchema;
const inviteResponseReplySchema = z.looseObject({
	name: text.nullish(),
	email: text.nullish(),
	phone: text.nullish(),
	defaultLocationId: text.nullish(),
	locationIds: z.union([z.array(text), text]).nullish(),
	roles: z.array(text).nullish(),
	resourceId: text.nullish(),
	id: text.nullish(),
	businessName: text.nullish(),
	accountId: text.nullish(),
	created: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
});
export interface InviteResponseReply
	extends z.infer<typeof inviteResponseReplySchema> {}
const inviteResponseReply: z.ZodType<InviteResponseReply> =
	inviteResponseReplySchema;
const locationResponseReplySchema = z.looseObject({
	address: address1Reply.nullish(),
	allowEstWaitToExceedHours: flag.nullish(),
	assignedPlugins: z.array(model34Reply).nullish(),
	bookingAllowOverbooking: flag.nullish(),
	bookingHours: hoursByDayReply.nullish(),
	bookingHoursByDate: map.nullish(),
	bookingRejectUnknownCustomers: flag.nullish(),
	bookingSlotColor: text.nullish(),
	bookingWaitlistOrder: text.nullish(),
	businessName: text.nullish(),
	businessType: text.nullish(),
	currency: text.nullish(),
	customerSearchMethod: text.nullish(),
	customerSessionOverlapMode: text.nullish(),
	defaultNumServers: count.nullish(),
	defaultVisitOrderValue: count.nullish(),
	defaultServeDuration: count.nullish(),
	displayName: text.nullish(),
	email: text.nullish(),
	emailReplyToAddress: text.nullish(),
	enableResourceAutoAway: flag.nullish(),
	enableResourceAwayAtLogout: flag.nullish(),
	expiryRules: visitExpiryRulesReply.nullish(),
	externalCustomerIdValidation: text.nullish(),
	goals: z.array(goalMetricTargetPairReply).nullish(),
	addGoals: z.array(goalMetricTargetPairReply).nullish(),
	removeGoals: z.array(goalMetricTargetPairReply).nullish(),
	hours: hoursByDayReply.nullish(),
	hoursByDate: map.nullish(),
	i18n: map.nullish(),
	isActive: flag.nullish(),
	isForceClosed: flag.nullish(),
	isForceOpen: flag.nullish(),
	isGoogleWaitlist: flag.nullish(),
	isMaxCapacityActive: flag.nullish(),
	isPublicBooking: flag.nullish(),
	isPublicCheckIn: flag.nullish(),
	isPublicIndexed: flag.nullish(),
	isPublicSearch: flag.nullish(),
	isPublicWaitlist: flag.nullish(),
	logoUrl: text.nullish(),
	publicLogoUrl: text.nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
	addLabels: z.array(labelNameValuePairReply).nullish(),
	removeLabels: z.array(labelNameValuePairReply).nullish(),
	maxPartySize: count.nullish(),
	maxPartySizeBookings: count.nullish(),
	maxServing: count.nullish(),
	maxServingActive: flag.nullish(),
	maxServingIncludeUpcoming: flag.nullish(),
	maxWaiting: count.nullish(),
	maxWaitingActive: flag.nullish(),
	metadata: map.nullish(),
	openWaitlistOnlyAtMaxCapacity: flag.nullish(),
	phone: text.nullish(),
	publicLocales: z.array(text).nullish(),
	publicRegistrationHeaderContent: text.nullish(),
	publicTheme: publicThemeReply.nullish(),
	recaptchaIpAllowlist: z.array(text).nullish(),
	recaptchaMinScore: count.nullish(),
	replyTriggers: z.array(replyTriggerReply).nullish(),
	resourceCategoryDisplay: text.nullish(),
	resourceCategoryOpenState: text.nullish(),
	resourceItemLayout: text.nullish(),
	savedReplies: z.array(savedReplyReply).nullish(),
	serviceCategoryDisplay: text.nullish(),
	serviceCategoryOpenState: text.nullish(),
	serviceItemLayout: text.nullish(),
	showEmailQrCode: flag.nullish(),
	signUpTriggers: z.array(signUpTriggerReply).nullish(),
	smsSignupAction: text.nullish(),
	theme: text.nullish(),
	ticketPrefix: text.nullish(),
	ticketPrefixMode: text.nullish(),
	visitLockDisabled: flag.nullish(),
	visitQrCodeAction: text.nullish(),
	quickVisitRules: quickVisitRulesReply.nullish(),
	visitRules: open.nullish(),
	visitSteps: visitStepsReply.nullish(),
	visitTagRules: z.array(visitTagRuleReply).nullish(),
	waitlistHours: hoursByDayReply.nullish(),
	waitlistHoursByDate: map.nullish(),
	waitlistRejectUnknownCustomers: flag.nullish(),
	website: text.nullish(),
	customStyleUrl: text.nullish(),
	externalId: text.nullish(),
	name: text.nullish(),
	publicStyleUrl: text.nullish(),
	shortName: text.nullish(),
	id: text.nullish(),
	timezone: text.nullish(),
	coordinates: coordinatesReply.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
});
export interface LocationResponseReply
	extends z.infer<typeof locationResponseReplySchema> {}
const locationResponseReply: z.ZodType<LocationResponseReply> =
	locationResponseReplySchema;
const locationStatusResponseReplySchema = z.looseObject({
	id: text.nullish(),
	accountId: text.nullish(),
	name: text.nullish(),
	displayName: text.nullish(),
	shortName: text.nullish(),
	businessName: text.nullish(),
	businessType: text.nullish(),
	address: addressReply.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	timezone: text.nullish(),
	currency: text.nullish(),
	publicLocales: z.array(map).nullish(),
	logoUrl: text.nullish(),
	publicLogoUrl: text.nullish(),
	maxPartySize: count.nullish(),
	maxPartySizeBookings: count.nullish(),
	accountShortName: text.nullish(),
	accountBusinessName: text.nullish(),
	accountDisplayName: text.nullish(),
	isFreeAccount: flag.nullish(),
	publicPagesExperiments: z.array(text).nullish(),
	labels: z.array(labelNameValuePairReply).nullish(),
	isActive: flag.nullish(),
	isWaitlistActive: flag.nullish(),
	isBookingActive: flag.nullish(),
	isPublicSearch: flag.nullish(),
	isPublicBooking: flag.nullish(),
	isPublicWaitlist: flag.nullish(),
	isPublicCheckIn: flag.nullish(),
	isOpen: flag.nullish(),
	isWaitlistOpen: flag.nullish(),
	isBookingOpen: flag.nullish(),
	isForceOpen: flag.nullish(),
	isForceClosed: flag.nullish(),
	isWaitlistFull: flag.nullish(),
	isServingFull: flag.nullish(),
	showCheckInWelcome: flag.nullish(),
	allowSMSSignup: flag.nullish(),
	allowIncomingMessages: flag.nullish(),
	resources: z.array(text).nullish(),
	services: z.array(text).nullish(),
	activeResources: z.array(text).nullish(),
	activeServices: z.array(text).nullish(),
	availabilityStateByResource: z
		.looseObject({ array: text.nullish() })
		.nullish(),
	availableWaitlistResourceIds: z.array(text).nullish(),
	availableWaitlistServiceIds: z.array(text).nullish(),
	availableBookingResourceIds: z.array(text).nullish(),
	availableBookingServiceIds: z.array(text).nullish(),
	hasCapacitySinceByResource: z
		.looseObject({ array: text.nullish() })
		.nullish(),
	numServers: count.nullish(),
	numWaitingByResource: map.nullish(),
	numServingByResource: map.nullish(),
	numWaitingGuestsByResource: map.nullish(),
	numServingGuestsByResource: map.nullish(),
	numWaitingByPartySize: map.nullish(),
	numServingByPartySize: map.nullish(),
	numWaitingByService: map.nullish(),
	numServingByService: map.nullish(),
	numPendingWaiting: count.nullish(),
	numDraftWaiting: count.nullish(),
	numDraftBooked: count.nullish(),
	numWaiting: count.nullish(),
	numServing: count.nullish(),
	numBooked: count.nullish(),
	numPendingWaitingGuests: count.nullish(),
	numDraftWaitingGuests: count.nullish(),
	numDraftBookedGuests: count.nullish(),
	numWaitingGuests: count.nullish(),
	numServingGuests: count.nullish(),
	numBookedGuests: count.nullish(),
	nextTicket: count.nullish(),
	waitEstimationMethodInfo: waitEstimationMethodInfoReply.nullish(),
	openDuration: count.nullish(),
	wait: count.nullish(),
	waitByPartySize: map.nullish(),
	waitByResource: map.nullish(),
	waitByService: map.nullish(),
	naEstWaitReason: text.nullish(),
	smsProviderNumbers: z.array(text).nullish(),
	lastBookingUpdate: text.nullish(),
	lastActive: text.nullish(),
	updated: text.nullish(),
});
export interface LocationStatusResponseReply
	extends z.infer<typeof locationStatusResponseReplySchema> {}
const locationStatusResponseReply: z.ZodType<LocationStatusResponseReply> =
	locationStatusResponseReplySchema;
const messageResponseReplySchema = z.looseObject({
	id: text.nullish(),
	type: text.nullish(),
	channel: text.nullish(),
	isIncoming: flag.nullish(),
	sender: text.nullish(),
	recipient: text.nullish(),
	senderName: text.nullish(),
	recipientName: text.nullish(),
	subject: text.nullish(),
	body: text.nullish(),
	substitutions: map.nullish(),
	templateId: text.nullish(),
	locationId: text.nullish(),
	customerId: text.nullish(),
	visitId: text.nullish(),
	externalId: text.nullish(),
	providerId: text.nullish(),
	state: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	errorCode: text.nullish(),
	errorMessage: text.nullish(),
	isAnonymized: flag.nullish(),
	isRead: flag.nullish(),
});
export interface MessageResponseReply
	extends z.infer<typeof messageResponseReplySchema> {}
const messageResponseReply: z.ZodType<MessageResponseReply> =
	messageResponseReplySchema;
const webhookResponseReplySchema = z.looseObject({
	url: text.nullish(),
	customHeaders: map.nullish(),
	secret: text.nullish(),
	eventTypes: z.array(text).nullish(),
	locationIds: z.array(text).nullish(),
	visitStates: z.array(text).nullish(),
	isActive: flag.nullish(),
	authMethod: text.nullish(),
	oAuth: oAuthReply.nullish(),
	id: text.nullish(),
	created: text.nullish(),
	updated: text.nullish(),
	createdBy: text.nullish(),
	updatedBy: text.nullish(),
	numRequests: count.nullish(),
	failError: text.nullish(),
	failFirst: text.nullish(),
	failLast: text.nullish(),
});
export interface WebhookResponseReply
	extends z.infer<typeof webhookResponseReplySchema> {}
const webhookResponseReply: z.ZodType<WebhookResponseReply> =
	webhookResponseReplySchema;

export const waitwhileEndpointInputSchemas = {
	'apiKeys.get': z.strictObject({
		apiKeyId: segment.describe('Unique identifier'),
		includeUserInfo: z.boolean().optional(),
	}),
	'apiKeys.delete': z.strictObject({
		apiKeyId: segment.describe('Unique identifier'),
	}),
	'customers.get': z.strictObject({
		customerId: segment.describe(
			'Identifier of customer, automatically derived from visitor contact information if not provided.',
		),
	}),
	'customers.update': z
		.strictObject({
			customerId: segment.describe(
				'Identifier of customer, automatically derived from visitor contact information if not provided.',
			),
			name: z.string().nullable().optional().describe('Name'),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe('First name of customer'),
			lastName: z
				.string()
				.nullable()
				.optional()
				.describe('Last name of customer'),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number in E.164 format'),
			email: z.string().nullable().optional().describe('Email address'),
			tags: z
				.array(z.string())
				.optional()
				.describe(
					'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
				),
			locationIds: z
				.array(id)
				.max(1200)
				.optional()
				.describe('Location identifiers'),
			addTags: z.array(z.string()).optional().describe('Tags to add.'),
			removeTags: z.array(z.string()).optional().describe('Tags to take away.'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'customers.delete': z.strictObject({
		customerId: segment.describe(
			'Identifier of customer, automatically derived from visitor contact information if not provided.',
		),
	}),
	'customerNotes.update': z.strictObject({
		customerId: segment.describe(
			'Identifier of customer, automatically derived from visitor contact information if not provided.',
		),
		noteId: segment.describe('Unique identifier'),
		content: z.string().nullable().describe('Optional notes'),
	}),
	'customerNotes.delete': z.strictObject({
		customerId: segment.describe(
			'Identifier of customer, automatically derived from visitor contact information if not provided.',
		),
		noteId: segment.describe('Unique identifier'),
	}),
	'dataFields.get': z.strictObject({
		dataFieldId: segment.describe('Identifier of data-field'),
	}),
	'dataFields.update': z
		.strictObject({
			dataFieldId: segment.describe('Identifier of data-field'),
			name: z.string().nullable().optional().describe('Name'),
			displayName: z
				.string()
				.nullable()
				.optional()
				.describe('Display name used in customer facing pages'),
			description: z.string().optional(),
			photoUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
				),
			color: z
				.string()
				.nullable()
				.optional()
				.describe('Color code in any valid CSS format'),
			locationIds: z
				.array(id)
				.min(1)
				.max(1200)
				.optional()
				.describe('Location identifiers'),
			isActiveWaitlist: z
				.boolean()
				.optional()
				.describe('Flag to indicate if available for waitlist'),
			isActiveBooking: z
				.boolean()
				.optional()
				.describe('Flag to indicate if available for booking'),
			isActive: z.boolean().optional().describe('Flag to indicate if active'),
			isPublic: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if available on public check-in (DEPRECATED, use "access" instead)',
				),
			externalId: id
				.nullable()
				.optional()
				.describe('External identifier, optionally provided by client'),
			access: z
				.enum(['PUBLIC', 'PUBLIC-DISPLAY', 'PRIVATE', 'HIDDEN'])
				.optional()
				.describe('Access mode for data-field'),
			order: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Order in the user interface, null means default order'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
			type: z
				.enum(['RESOURCE', 'SERVICE', 'DATA-FIELD'])
				.optional()
				.describe('Left out, Waitwhile uses DATA-FIELD.'),
			isRequired: z
				.boolean()
				.optional()
				.describe('Flag to indicate if required'),
			isRequiredPublic: z
				.boolean()
				.optional()
				.describe('Flag to indicate if required in public pages'),
			inputType: z
				.enum([
					'TEXT',
					'TEXTAREA',
					'NUMBER',
					'CHOICE',
					'CHECKBOX',
					'DATE',
					'URL',
					'COLOR',
					'POLICY',
					'LEAD-TIME-ANCHOR-DATE',
				])
				.optional()
				.describe('Input form field type'),
			inputOptions: z
				.array(z.string())
				.min(1)
				.nullable()
				.optional()
				.describe('Available data-field values'),
			inputOptionsUrl: z
				.string()
				.nullable()
				.optional()
				.describe('URL to fetch available data-field options'),
			isMultiple: z
				.boolean()
				.optional()
				.describe('Flag to indicate if multiple choices is allowed'),
			placeholder: z
				.string()
				.nullable()
				.optional()
				.describe('Placeholder to show in input field'),
			showOtherOption: z
				.boolean()
				.nullable()
				.optional()
				.describe('Flag to indicate if other value is allowed'),
			validation: z
				.string()
				.nullable()
				.optional()
				.describe('Optional regular expression validation of input'),
			defaultValue: z
				.string()
				.nullable()
				.optional()
				.describe('Default value for field'),
			isSensitive: z
				.boolean()
				.optional()
				.describe('Flag to indicate if data is sensitive'),
			minValue: z
				.string()
				.nullable()
				.optional()
				.describe('Min value for field'),
			maxValue: z
				.string()
				.nullable()
				.optional()
				.describe('Max value for field'),
			supportedServiceIds: z
				.array(id)
				.nullable()
				.optional()
				.describe(
					'Identifiers of supported services (not available for a category)',
				),
			addLocationIds: z.array(id).optional().describe('Unique identifiers'),
			removeLocationIds: z.array(id).optional().describe('Unique identifiers'),
			addSupportedServiceIds: z
				.array(id)
				.optional()
				.describe('Unique identifiers'),
			removeSupportedServiceIds: z
				.array(id)
				.optional()
				.describe('Unique identifiers'),
			i18n: map.nullable().optional().describe('Data-field localizations'),
			staffSelectionComponent: z
				.enum(['BUTTON', 'SELECT'])
				.nullable()
				.optional()
				.describe('Component type used by staff when selecting a value'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'dataFields.delete': z.strictObject({
		dataFieldId: segment.describe('Identifier of data-field'),
	}),
	'invites.get': z.strictObject({
		inviteId: segment.describe('Unique identifier'),
	}),
	'invites.delete': z.strictObject({
		inviteId: segment.describe('Unique identifier'),
	}),
	'locations.update': z
		.strictObject({
			locationId: segment.describe('Identifier of location'),
			address: address1Input.nullable().optional(),
			allowEstWaitToExceedHours: z
				.boolean()
				.optional()
				.describe(
					'Allow estimated wait to exceed location hours, if false estimated wait will be set to N/A when outside of hours',
				),
			assignedPlugins: z.array(model34Input).nullable().optional(),
			bookingAllowOverbooking: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if logged-in users are allowed to overbook slots',
				),
			bookingHours: hoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			bookingHoursByDate: map
				.nullable()
				.optional()
				.describe(
					'Open hours by date in YYYYMMDD format, max 180 dates allowed',
				),
			bookingRejectUnknownCustomers: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if only existing customers may schedule a booking',
				),
			bookingSlotColor: z
				.enum(['DEFAULT', 'RESOURCE', 'SERVICE'])
				.nullable()
				.optional(),
			bookingWaitlistOrder: z.enum(['FIRST', 'LAST']).optional(),
			businessName: z
				.string()
				.optional()
				.describe('Name of company or organization'),
			businessType: z
				.enum([
					'ANIMAL',
					'APP',
					'AUTOMOTIVE',
					'BAR',
					'CAFE',
					'DENTAL',
					'DOCTOR',
					'FINANCE',
					'ENTERTAINMENT',
					'EVENT',
					'GOVERNMENT',
					'HAIRDRESSER',
					'HEALTH',
					'INDIVIDUAL',
					'IT',
					'LEGAL',
					'LODGING',
					'LOGISTICS',
					'OTHER',
					'PHARMACY',
					'REAL-ESTATE',
					'RENTAL',
					'RESTAURANT',
					'RETAIL',
					'SALON',
					'SCHOOL',
					'SPA',
					'TRAVEL',
				])
				.optional()
				.describe('Type of business or organization (DEPRECATED)'),
			coordinates: coordinates1Input.optional(),
			currency: z
				.string()
				.nullable()
				.optional()
				.describe('Currency in ISO 4217 format'),
			customerSearchMethod: z.enum(['TYPEAHEAD', 'EXPLICIT']).optional(),
			customerSessionOverlapMode: z
				.enum(['ALLOW', 'DISALLOW', 'WARN'])
				.optional(),
			defaultNumServers: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.nullable()
				.optional()
				.describe('Default number of servers'),
			defaultVisitOrderValue: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Default order value per served visit'),
			defaultServeDuration: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Default serve duration for serving one visit'),
			displayName: z
				.string()
				.nullable()
				.optional()
				.describe('Display name used in customer facing pages'),
			email: z.string().nullable().optional().describe('Email address'),
			emailReplyToAddress: z
				.string()
				.optional()
				.describe('Email reply-to address, in addition to default reply-to'),
			enableResourceAutoAway: z
				.boolean()
				.optional()
				.describe(
					'Automatically set all location resources as away at midnight (per location timezone)',
				),
			enableResourceAwayAtLogout: z
				.boolean()
				.optional()
				.describe('Automatically set resources as away when they log out'),
			expiryRules: visitExpiryRulesInput
				.nullable()
				.optional()
				.describe('Rules for auto completing and expiring visits'),
			externalCustomerIdValidation: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Optional regular expression validation of external customer id',
				),
			goals: z.array(goalMetricTargetPairInput).optional().describe('Goals'),
			addGoals: z.array(goalMetricTargetPairInput).optional().describe('Goals'),
			removeGoals: z
				.array(goalMetricTargetPairInput)
				.optional()
				.describe('Goals'),
			hours: hoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			hoursByDate: map
				.nullable()
				.optional()
				.describe(
					'Open hours by date in YYYYMMDD format, max 180 dates allowed',
				),
			i18n: map.nullable().optional().describe('Location localizations'),
			isActive: z.boolean().optional().describe('Flag to indicate if active'),
			isForceClosed: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if waitlist is closed overriding other settings',
				),
			isForceOpen: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if waitlist is open overriding other settings',
				),
			isGoogleWaitlist: z
				.boolean()
				.optional()
				.describe('Flag to indicate if available on RwG'),
			isMaxCapacityActive: z
				.boolean()
				.optional()
				.describe('Flag to indicate if capacity management is enabled'),
			isPublicBooking: z
				.boolean()
				.optional()
				.describe('Flag to indicate if booking check-in is open to public'),
			isPublicCheckIn: z
				.boolean()
				.optional()
				.describe('Flag to indicate if waitlist check-in is open to public'),
			isPublicIndexed: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if location is indexable by search engines',
				),
			isPublicSearch: z
				.boolean()
				.optional()
				.describe('Flag to indicate if location is searchable'),
			isPublicWaitlist: z
				.boolean()
				.optional()
				.describe('Flag to indicate if waitlist is open to public'),
			logoUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'URL to logo image or (only if creating/updating) image contained in Base64-encoded data URI',
				),
			publicLogoUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'URL to public-facing location logo or (only if creating/updating) image contained in Base64-encoded data URI',
				),
			labels: z
				.array(labelNameValuePairInput)
				.max(10)
				.optional()
				.describe('Labels'),
			addLabels: z
				.array(labelNameValuePairInput)
				.max(10)
				.optional()
				.describe('Labels'),
			removeLabels: z
				.array(labelNameValuePairInput)
				.max(10)
				.optional()
				.describe('Labels'),
			maxPartySize: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.nullable()
				.optional()
				.describe('Max party size'),
			maxPartySizeBookings: z
				.number()
				.int()
				.min(1)
				.max(1000)
				.nullable()
				.optional()
				.describe('Max party size for bookings'),
			maxServing: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Max number of parties allowed in SERVING state'),
			maxServingActive: z
				.boolean()
				.optional()
				.describe('Flag to indicate if max serving is enforced'),
			maxServingIncludeUpcoming: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if upcoming bookings and sessions should prompt a warning when serving a visit',
				),
			maxWaiting: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Max number of parties allowed in WAITING state'),
			maxWaitingActive: z
				.boolean()
				.optional()
				.describe('Flag to indicate if max waiting is enforced'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
			openWaitlistOnlyAtMaxCapacity: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if waitlist should only be opened at max capacity',
				),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number in E.164 format'),
			publicLocales: z
				.array(
					z.enum([
						'ca-AD',
						'ar-AE',
						'ps-AF',
						'tk-AF',
						'uz-AF',
						'en-AG',
						'en-AI',
						'sq-AL',
						'hy-AM',
						'pt-AO',
						'en-AQ',
						'ru-AQ',
						'gn-AR',
						'es-AR',
						'en-AS',
						'sm-AS',
						'de-AT',
						'en-AU',
						'nl-AW',
						'pa-AW',
						'sv-AX',
						'az-AZ',
						'bs-BA',
						'hr-BA',
						'sr-BA',
						'en-BB',
						'bn-BD',
						'de-BE',
						'fr-BE',
						'nl-BE',
						'fr-BF',
						'ff-BF',
						'bg-BG',
						'ar-BH',
						'fr-BI',
						'rn-BI',
						'fr-BJ',
						'fr-BL',
						'en-BM',
						'ms-BN',
						'ay-BO',
						'qu-BO',
						'es-BO',
						'nl-BQ',
						'pt-BR',
						'en-BS',
						'dz-BT',
						'nn-BV',
						'nb-BV',
						'no-BV',
						'en-BW',
						'tn-BW',
						'be-BY',
						'ru-BY',
						'en-BZ',
						'es-BZ',
						'en-CA',
						'fr-CA',
						'en-CC',
						'fr-CD',
						'kg-CD',
						'ln-CD',
						'lu-CD',
						'sw-CD',
						'fr-CF',
						'sg-CF',
						'fr-CG',
						'ln-CG',
						'de-CH',
						'fr-CH',
						'it-CH',
						'rm-CH',
						'fr-CI',
						'en-CK',
						'rar-CK',
						'es-CL',
						'en-CM',
						'fr-CM',
						'zh-CN',
						'es-CO',
						'es-CR',
						'es-CU',
						'pt-CV',
						'en-CW',
						'nl-CW',
						'pa-CW',
						'en-CX',
						'el-CY',
						'hy-CY',
						'tr-CY',
						'cs-CZ',
						'sk-CZ',
						'de-DE',
						'ar-DJ',
						'fr-DJ',
						'da-DK',
						'en-DM',
						'es-DO',
						'ar-DZ',
						'es-EC',
						'et-EE',
						'ar-EG',
						'es-EH',
						'aa-ER',
						'ar-ER',
						'byn-ER',
						'en-ER',
						'kun-ER',
						'nrb-ER',
						'ssy-ER',
						'tig-ER',
						'ti-ER',
						'ca-ES',
						'es-ES',
						'eu-ES',
						'am-ET',
						'fi-FI',
						'sv-FI',
						'en-FJ',
						'fj-FJ',
						'hif-FJ',
						'rtm-FJ',
						'en-FK',
						'en-FM',
						'fo-FO',
						'fr-FR',
						'fr-GA',
						'en-GB',
						'en-GD',
						'ka-GE',
						'fr-GF',
						'en-GG',
						'fr-GG',
						'en-GH',
						'en-GI',
						'kl-GL',
						'en-GM',
						'fr-GN',
						'ff-GN',
						'fr-GP',
						'fan-GQ',
						'fr-GQ',
						'pt-GQ',
						'es-GQ',
						'el-GR',
						'en-GS',
						'es-GT',
						'ch-GU',
						'en-GU',
						'es-GU',
						'pt-GW',
						'en-GY',
						'en-HK',
						'zh-HK',
						'en-HM',
						'es-HN',
						'hr-HR',
						'fr-HT',
						'ht-HT',
						'hu-HU',
						'id-ID',
						'en-IE',
						'ga-IE',
						'ar-IL',
						'he-IL',
						'en-IM',
						'gv-IM',
						'en-IN',
						'hi-IN',
						'en-IO',
						'ar-IQ',
						'ku-IQ',
						'fa-IR',
						'is-IS',
						'it-IT',
						'en-JE',
						'fr-JE',
						'en-JM',
						'ar-JO',
						'ja-JP',
						'en-KE',
						'sw-KE',
						'ky-KG',
						'ru-KG',
						'km-KH',
						'en-KI',
						'ar-KM',
						'fr-KM',
						'en-KN',
						'ko-KP',
						'ko-KR',
						'ar-KW',
						'en-KY',
						'kk-KZ',
						'ru-KZ',
						'lo-LA',
						'ar-LB',
						'fr-LB',
						'en-LC',
						'de-LI',
						'si-LK',
						'ta-LK',
						'en-LR',
						'en-LS',
						'st-LS',
						'lt-LT',
						'de-LU',
						'fr-LU',
						'lb-LU',
						'lv-LV',
						'ar-LY',
						'ar-MA',
						'fr-MC',
						'ro-MD',
						'bs-ME',
						'hr-ME',
						'sq-ME',
						'sr-ME',
						'en-MF',
						'fr-MF',
						'nl-MF',
						'fr-MG',
						'mg-MG',
						'en-MH',
						'mh-MH',
						'mk-MK',
						'fr-ML',
						'my-MM',
						'mn-MN',
						'pt-MO',
						'zh-MO',
						'ch-MP',
						'en-MP',
						'fr-MQ',
						'ar-MR',
						'en-MS',
						'en-MT',
						'mt-MT',
						'en-MU',
						'dv-MV',
						'en-MW',
						'ny-MW',
						'es-MX',
						'ms-MY',
						'pt-MZ',
						'af-NA',
						'en-NA',
						'fr-NC',
						'fr-NE',
						'en-NF',
						'en-NG',
						'es-NI',
						'nl-NL',
						'nn-NO',
						'nb-NO',
						'no-NO',
						'ne-NP',
						'en-NR',
						'na-NR',
						'en-NU',
						'en-NZ',
						'mi-NZ',
						'ar-OM',
						'es-PA',
						'es-PE',
						'fr-PF',
						'en-PG',
						'en-PH',
						'en-PK',
						'ur-PK',
						'pl-PL',
						'fr-PM',
						'en-PN',
						'en-PR',
						'es-PR',
						'ar-PS',
						'pt-PT',
						'en-PW',
						'gn-PY',
						'es-PY',
						'ar-QA',
						'fr-RE',
						'ro-RO',
						'sr-RS',
						'ru-RU',
						'en-RW',
						'fr-RW',
						'rw-RW',
						'ar-SA',
						'en-SB',
						'en-SC',
						'fr-SC',
						'ar-SD',
						'en-SD',
						'sv-SE',
						'en-SG',
						'ms-SG',
						'ta-SG',
						'zh-SG',
						'en-SH',
						'sl-SI',
						'no-SJ',
						'sk-SK',
						'en-SL',
						'it-SM',
						'fr-SN',
						'ar-SO',
						'so-SO',
						'nl-SR',
						'en-SS',
						'pt-ST',
						'es-SV',
						'en-SX',
						'nl-SX',
						'ar-SY',
						'en-SZ',
						'ss-SZ',
						'en-TC',
						'ar-TD',
						'fr-TD',
						'fr-TF',
						'fr-TG',
						'th-TH',
						'ru-TJ',
						'tg-TJ',
						'en-TK',
						'pt-TL',
						'ru-TM',
						'tk-TM',
						'ar-TN',
						'en-TO',
						'to-TO',
						'tr-TR',
						'en-TT',
						'en-TV',
						'zh-TW',
						'en-TZ',
						'sw-TZ',
						'uk-UA',
						'en-UG',
						'sw-UG',
						'en-UM',
						'en-US',
						'es-UY',
						'ru-UZ',
						'uz-UZ',
						'de-VA',
						'fr-VA',
						'it-VA',
						'la-VA',
						'en-VC',
						'es-VE',
						'en-VG',
						'en-VI',
						'vi-VN',
						'bi-VU',
						'en-VU',
						'fr-VU',
						'fr-WF',
						'en-WS',
						'sm-WS',
						'sq-XK',
						'sr-XK',
						'ar-YE',
						'fr-YT',
						'af-ZA',
						'en-ZA',
						'nr-ZA',
						'st-ZA',
						'ss-ZA',
						'tn-ZA',
						'ts-ZA',
						've-ZA',
						'xh-ZA',
						'zu-ZA',
						'en-ZM',
						'en-ZW',
						'nd-ZW',
						'sn-ZW',
					]),
				)
				.min(1)
				.max(50)
				.optional()
				.describe('Locales available to choose from on public pages'),
			publicRegistrationHeaderContent: z
				.enum(['LOCATION_LOGO', 'ACCOUNT_NAME', 'LOCATION_NAME', 'NONE'])
				.optional(),
			publicTheme: publicThemeInput
				.nullable()
				.optional()
				.describe('Custom theme values used by public pages'),
			recaptchaIpAllowlist: z
				.array(z.string())
				.nullable()
				.optional()
				.describe(
					'IP addresses or CIDRs that are allowed to bypass recaptcha checks in public check-in',
				),
			recaptchaMinScore: z
				.number()
				.min(-1)
				.max(1)
				.nullable()
				.optional()
				.describe(
					'Required recaptcha score in public check-in, set to -1 to disable recaptcha check',
				),
			replyTriggers: z
				.array(replyTriggerInput)
				.max(4)
				.nullable()
				.optional()
				.describe('Reply triggers for incoming messages'),
			resourceCategoryDisplay: z
				.enum(['LIST', 'GROUPED', 'SEPARATED', 'CATEGORY-FIRST'])
				.nullable()
				.optional(),
			resourceCategoryOpenState: z
				.enum(['OPEN_FIRST', 'OPEN_NONE', 'OPEN_ALL'])
				.optional(),
			resourceItemLayout: z.enum(['LIST', 'CARD']).optional(),
			savedReplies: z
				.array(savedReplyInput)
				.max(20)
				.nullable()
				.optional()
				.describe('Saved message reply templates'),
			serviceCategoryDisplay: z
				.enum(['LIST', 'GROUPED', 'SEPARATED', 'CATEGORY-FIRST'])
				.nullable()
				.optional(),
			serviceCategoryOpenState: z
				.enum(['OPEN_FIRST', 'OPEN_NONE', 'OPEN_ALL'])
				.optional(),
			serviceItemLayout: z.enum(['LIST', 'CARD']).optional(),
			showEmailQrCode: z
				.boolean()
				.optional()
				.describe('Show QR code in visit email messages'),
			signUpTriggers: z
				.array(signUpTriggerInput)
				.max(1)
				.nullable()
				.optional()
				.describe('Sign up triggers for incoming messages'),
			smsSignupAction: z.enum(['ADD_TO_WAITLIST', 'SEND_MESSAGE']).optional(),
			theme: z
				.enum([
					'white',
					'black',
					'red',
					'blue',
					'green',
					'yellow',
					'brown',
					'purple',
					'pink',
					'custom',
				])
				.nullable()
				.optional()
				.describe('Preset theme for public pages'),
			ticketPrefix: z.string().optional().describe('Short string'),
			ticketPrefixMode: z.enum(['STATIC', 'SERVICE']).optional(),
			timezone: z
				.enum([
					'Africa/Abidjan',
					'Africa/Accra',
					'Africa/Addis_Ababa',
					'Africa/Algiers',
					'Africa/Asmara',
					'Africa/Asmera',
					'Africa/Bamako',
					'Africa/Bangui',
					'Africa/Banjul',
					'Africa/Bissau',
					'Africa/Blantyre',
					'Africa/Brazzaville',
					'Africa/Bujumbura',
					'Africa/Cairo',
					'Africa/Casablanca',
					'Africa/Ceuta',
					'Africa/Conakry',
					'Africa/Dakar',
					'Africa/Dar_es_Salaam',
					'Africa/Djibouti',
					'Africa/Douala',
					'Africa/El_Aaiun',
					'Africa/Freetown',
					'Africa/Gaborone',
					'Africa/Harare',
					'Africa/Johannesburg',
					'Africa/Juba',
					'Africa/Kampala',
					'Africa/Khartoum',
					'Africa/Kigali',
					'Africa/Kinshasa',
					'Africa/Lagos',
					'Africa/Libreville',
					'Africa/Lome',
					'Africa/Luanda',
					'Africa/Lubumbashi',
					'Africa/Lusaka',
					'Africa/Malabo',
					'Africa/Maputo',
					'Africa/Maseru',
					'Africa/Mbabane',
					'Africa/Mogadishu',
					'Africa/Monrovia',
					'Africa/Nairobi',
					'Africa/Ndjamena',
					'Africa/Niamey',
					'Africa/Nouakchott',
					'Africa/Ouagadougou',
					'Africa/Porto-Novo',
					'Africa/Sao_Tome',
					'Africa/Timbuktu',
					'Africa/Tripoli',
					'Africa/Tunis',
					'Africa/Windhoek',
					'America/Adak',
					'America/Anchorage',
					'America/Anguilla',
					'America/Antigua',
					'America/Araguaina',
					'America/Argentina/Buenos_Aires',
					'America/Argentina/Catamarca',
					'America/Argentina/ComodRivadavia',
					'America/Argentina/Cordoba',
					'America/Argentina/Jujuy',
					'America/Argentina/La_Rioja',
					'America/Argentina/Mendoza',
					'America/Argentina/Rio_Gallegos',
					'America/Argentina/Salta',
					'America/Argentina/San_Juan',
					'America/Argentina/San_Luis',
					'America/Argentina/Tucuman',
					'America/Argentina/Ushuaia',
					'America/Aruba',
					'America/Asuncion',
					'America/Atikokan',
					'America/Atka',
					'America/Bahia',
					'America/Bahia_Banderas',
					'America/Barbados',
					'America/Belem',
					'America/Belize',
					'America/Blanc-Sablon',
					'America/Boa_Vista',
					'America/Bogota',
					'America/Boise',
					'America/Buenos_Aires',
					'America/Cambridge_Bay',
					'America/Campo_Grande',
					'America/Cancun',
					'America/Caracas',
					'America/Catamarca',
					'America/Cayenne',
					'America/Cayman',
					'America/Chicago',
					'America/Chihuahua',
					'America/Ciudad_Juarez',
					'America/Coral_Harbour',
					'America/Cordoba',
					'America/Costa_Rica',
					'America/Coyhaique',
					'America/Creston',
					'America/Cuiaba',
					'America/Curacao',
					'America/Danmarkshavn',
					'America/Dawson',
					'America/Dawson_Creek',
					'America/Denver',
					'America/Detroit',
					'America/Dominica',
					'America/Edmonton',
					'America/Eirunepe',
					'America/El_Salvador',
					'America/Ensenada',
					'America/Fort_Nelson',
					'America/Fort_Wayne',
					'America/Fortaleza',
					'America/Glace_Bay',
					'America/Godthab',
					'America/Goose_Bay',
					'America/Grand_Turk',
					'America/Grenada',
					'America/Guadeloupe',
					'America/Guatemala',
					'America/Guayaquil',
					'America/Guyana',
					'America/Halifax',
					'America/Havana',
					'America/Hermosillo',
					'America/Indiana/Indianapolis',
					'America/Indiana/Knox',
					'America/Indiana/Marengo',
					'America/Indiana/Petersburg',
					'America/Indiana/Tell_City',
					'America/Indiana/Vevay',
					'America/Indiana/Vincennes',
					'America/Indiana/Winamac',
					'America/Indianapolis',
					'America/Inuvik',
					'America/Iqaluit',
					'America/Jamaica',
					'America/Jujuy',
					'America/Juneau',
					'America/Kentucky/Louisville',
					'America/Kentucky/Monticello',
					'America/Knox_IN',
					'America/Kralendijk',
					'America/La_Paz',
					'America/Lima',
					'America/Los_Angeles',
					'America/Louisville',
					'America/Lower_Princes',
					'America/Maceio',
					'America/Managua',
					'America/Manaus',
					'America/Marigot',
					'America/Martinique',
					'America/Matamoros',
					'America/Mazatlan',
					'America/Mendoza',
					'America/Menominee',
					'America/Merida',
					'America/Metlakatla',
					'America/Mexico_City',
					'America/Miquelon',
					'America/Moncton',
					'America/Monterrey',
					'America/Montevideo',
					'America/Montreal',
					'America/Montserrat',
					'America/Nassau',
					'America/New_York',
					'America/Nipigon',
					'America/Nome',
					'America/Noronha',
					'America/North_Dakota/Beulah',
					'America/North_Dakota/Center',
					'America/North_Dakota/New_Salem',
					'America/Nuuk',
					'America/Ojinaga',
					'America/Panama',
					'America/Pangnirtung',
					'America/Paramaribo',
					'America/Phoenix',
					'America/Port-au-Prince',
					'America/Port_of_Spain',
					'America/Porto_Acre',
					'America/Porto_Velho',
					'America/Puerto_Rico',
					'America/Punta_Arenas',
					'America/Rainy_River',
					'America/Rankin_Inlet',
					'America/Recife',
					'America/Regina',
					'America/Resolute',
					'America/Rio_Branco',
					'America/Rosario',
					'America/Santa_Isabel',
					'America/Santarem',
					'America/Santiago',
					'America/Santo_Domingo',
					'America/Sao_Paulo',
					'America/Scoresbysund',
					'America/Shiprock',
					'America/Sitka',
					'America/St_Barthelemy',
					'America/St_Johns',
					'America/St_Kitts',
					'America/St_Lucia',
					'America/St_Thomas',
					'America/St_Vincent',
					'America/Swift_Current',
					'America/Tegucigalpa',
					'America/Thule',
					'America/Thunder_Bay',
					'America/Tijuana',
					'America/Toronto',
					'America/Tortola',
					'America/Vancouver',
					'America/Virgin',
					'America/Whitehorse',
					'America/Winnipeg',
					'America/Yakutat',
					'America/Yellowknife',
					'Antarctica/Casey',
					'Antarctica/Davis',
					'Antarctica/DumontDUrville',
					'Antarctica/Macquarie',
					'Antarctica/Mawson',
					'Antarctica/McMurdo',
					'Antarctica/Palmer',
					'Antarctica/Rothera',
					'Antarctica/South_Pole',
					'Antarctica/Syowa',
					'Antarctica/Troll',
					'Antarctica/Vostok',
					'Arctic/Longyearbyen',
					'Asia/Aden',
					'Asia/Almaty',
					'Asia/Amman',
					'Asia/Anadyr',
					'Asia/Aqtau',
					'Asia/Aqtobe',
					'Asia/Ashgabat',
					'Asia/Ashkhabad',
					'Asia/Atyrau',
					'Asia/Baghdad',
					'Asia/Bahrain',
					'Asia/Baku',
					'Asia/Bangkok',
					'Asia/Barnaul',
					'Asia/Beirut',
					'Asia/Bishkek',
					'Asia/Brunei',
					'Asia/Calcutta',
					'Asia/Chita',
					'Asia/Choibalsan',
					'Asia/Chongqing',
					'Asia/Chungking',
					'Asia/Colombo',
					'Asia/Dacca',
					'Asia/Damascus',
					'Asia/Dhaka',
					'Asia/Dili',
					'Asia/Dubai',
					'Asia/Dushanbe',
					'Asia/Famagusta',
					'Asia/Gaza',
					'Asia/Harbin',
					'Asia/Hebron',
					'Asia/Ho_Chi_Minh',
					'Asia/Hong_Kong',
					'Asia/Hovd',
					'Asia/Irkutsk',
					'Asia/Istanbul',
					'Asia/Jakarta',
					'Asia/Jayapura',
					'Asia/Jerusalem',
					'Asia/Kabul',
					'Asia/Kamchatka',
					'Asia/Karachi',
					'Asia/Kashgar',
					'Asia/Kathmandu',
					'Asia/Katmandu',
					'Asia/Khandyga',
					'Asia/Kolkata',
					'Asia/Krasnoyarsk',
					'Asia/Kuala_Lumpur',
					'Asia/Kuching',
					'Asia/Kuwait',
					'Asia/Macao',
					'Asia/Macau',
					'Asia/Magadan',
					'Asia/Makassar',
					'Asia/Manila',
					'Asia/Muscat',
					'Asia/Nicosia',
					'Asia/Novokuznetsk',
					'Asia/Novosibirsk',
					'Asia/Omsk',
					'Asia/Oral',
					'Asia/Phnom_Penh',
					'Asia/Pontianak',
					'Asia/Pyongyang',
					'Asia/Qatar',
					'Asia/Qostanay',
					'Asia/Qyzylorda',
					'Asia/Rangoon',
					'Asia/Riyadh',
					'Asia/Saigon',
					'Asia/Sakhalin',
					'Asia/Samarkand',
					'Asia/Seoul',
					'Asia/Shanghai',
					'Asia/Singapore',
					'Asia/Srednekolymsk',
					'Asia/Taipei',
					'Asia/Tashkent',
					'Asia/Tbilisi',
					'Asia/Tehran',
					'Asia/Tel_Aviv',
					'Asia/Thimbu',
					'Asia/Thimphu',
					'Asia/Tokyo',
					'Asia/Tomsk',
					'Asia/Ujung_Pandang',
					'Asia/Ulaanbaatar',
					'Asia/Ulan_Bator',
					'Asia/Urumqi',
					'Asia/Ust-Nera',
					'Asia/Vientiane',
					'Asia/Vladivostok',
					'Asia/Yakutsk',
					'Asia/Yangon',
					'Asia/Yekaterinburg',
					'Asia/Yerevan',
					'Atlantic/Azores',
					'Atlantic/Bermuda',
					'Atlantic/Canary',
					'Atlantic/Cape_Verde',
					'Atlantic/Faeroe',
					'Atlantic/Faroe',
					'Atlantic/Jan_Mayen',
					'Atlantic/Madeira',
					'Atlantic/Reykjavik',
					'Atlantic/South_Georgia',
					'Atlantic/St_Helena',
					'Atlantic/Stanley',
					'Australia/ACT',
					'Australia/Adelaide',
					'Australia/Brisbane',
					'Australia/Broken_Hill',
					'Australia/Canberra',
					'Australia/Currie',
					'Australia/Darwin',
					'Australia/Eucla',
					'Australia/Hobart',
					'Australia/LHI',
					'Australia/Lindeman',
					'Australia/Lord_Howe',
					'Australia/Melbourne',
					'Australia/NSW',
					'Australia/North',
					'Australia/Perth',
					'Australia/Queensland',
					'Australia/South',
					'Australia/Sydney',
					'Australia/Tasmania',
					'Australia/Victoria',
					'Australia/West',
					'Australia/Yancowinna',
					'Brazil/Acre',
					'Brazil/DeNoronha',
					'Brazil/East',
					'Brazil/West',
					'CET',
					'CST6CDT',
					'Canada/Atlantic',
					'Canada/Central',
					'Canada/Eastern',
					'Canada/Mountain',
					'Canada/Newfoundland',
					'Canada/Pacific',
					'Canada/Saskatchewan',
					'Canada/Yukon',
					'Chile/Continental',
					'Chile/EasterIsland',
					'Cuba',
					'EET',
					'EST',
					'EST5EDT',
					'Egypt',
					'Eire',
					'Etc/GMT',
					'Etc/GMT+0',
					'Etc/GMT+1',
					'Etc/GMT+10',
					'Etc/GMT+11',
					'Etc/GMT+12',
					'Etc/GMT+2',
					'Etc/GMT+3',
					'Etc/GMT+4',
					'Etc/GMT+5',
					'Etc/GMT+6',
					'Etc/GMT+7',
					'Etc/GMT+8',
					'Etc/GMT+9',
					'Etc/GMT-0',
					'Etc/GMT-1',
					'Etc/GMT-10',
					'Etc/GMT-11',
					'Etc/GMT-12',
					'Etc/GMT-13',
					'Etc/GMT-14',
					'Etc/GMT-2',
					'Etc/GMT-3',
					'Etc/GMT-4',
					'Etc/GMT-5',
					'Etc/GMT-6',
					'Etc/GMT-7',
					'Etc/GMT-8',
					'Etc/GMT-9',
					'Etc/GMT0',
					'Etc/Greenwich',
					'Etc/UCT',
					'Etc/UTC',
					'Etc/Universal',
					'Etc/Zulu',
					'Europe/Amsterdam',
					'Europe/Andorra',
					'Europe/Astrakhan',
					'Europe/Athens',
					'Europe/Belfast',
					'Europe/Belgrade',
					'Europe/Berlin',
					'Europe/Bratislava',
					'Europe/Brussels',
					'Europe/Bucharest',
					'Europe/Budapest',
					'Europe/Busingen',
					'Europe/Chisinau',
					'Europe/Copenhagen',
					'Europe/Dublin',
					'Europe/Gibraltar',
					'Europe/Guernsey',
					'Europe/Helsinki',
					'Europe/Isle_of_Man',
					'Europe/Istanbul',
					'Europe/Jersey',
					'Europe/Kaliningrad',
					'Europe/Kiev',
					'Europe/Kirov',
					'Europe/Kyiv',
					'Europe/Lisbon',
					'Europe/Ljubljana',
					'Europe/London',
					'Europe/Luxembourg',
					'Europe/Madrid',
					'Europe/Malta',
					'Europe/Mariehamn',
					'Europe/Minsk',
					'Europe/Monaco',
					'Europe/Moscow',
					'Europe/Nicosia',
					'Europe/Oslo',
					'Europe/Paris',
					'Europe/Podgorica',
					'Europe/Prague',
					'Europe/Riga',
					'Europe/Rome',
					'Europe/Samara',
					'Europe/San_Marino',
					'Europe/Sarajevo',
					'Europe/Saratov',
					'Europe/Simferopol',
					'Europe/Skopje',
					'Europe/Sofia',
					'Europe/Stockholm',
					'Europe/Tallinn',
					'Europe/Tirane',
					'Europe/Tiraspol',
					'Europe/Ulyanovsk',
					'Europe/Uzhgorod',
					'Europe/Vaduz',
					'Europe/Vatican',
					'Europe/Vienna',
					'Europe/Vilnius',
					'Europe/Volgograd',
					'Europe/Warsaw',
					'Europe/Zagreb',
					'Europe/Zaporozhye',
					'Europe/Zurich',
					'GB',
					'GB-Eire',
					'GMT',
					'GMT+0',
					'GMT-0',
					'GMT0',
					'Greenwich',
					'HST',
					'Hongkong',
					'Iceland',
					'Indian/Antananarivo',
					'Indian/Chagos',
					'Indian/Christmas',
					'Indian/Cocos',
					'Indian/Comoro',
					'Indian/Kerguelen',
					'Indian/Mahe',
					'Indian/Maldives',
					'Indian/Mauritius',
					'Indian/Mayotte',
					'Indian/Reunion',
					'Iran',
					'Israel',
					'Jamaica',
					'Japan',
					'Kwajalein',
					'Libya',
					'MET',
					'MST',
					'MST7MDT',
					'Mexico/BajaNorte',
					'Mexico/BajaSur',
					'Mexico/General',
					'NZ',
					'NZ-CHAT',
					'Navajo',
					'PRC',
					'PST8PDT',
					'Pacific/Apia',
					'Pacific/Auckland',
					'Pacific/Bougainville',
					'Pacific/Chatham',
					'Pacific/Chuuk',
					'Pacific/Easter',
					'Pacific/Efate',
					'Pacific/Enderbury',
					'Pacific/Fakaofo',
					'Pacific/Fiji',
					'Pacific/Funafuti',
					'Pacific/Galapagos',
					'Pacific/Gambier',
					'Pacific/Guadalcanal',
					'Pacific/Guam',
					'Pacific/Honolulu',
					'Pacific/Johnston',
					'Pacific/Kanton',
					'Pacific/Kiritimati',
					'Pacific/Kosrae',
					'Pacific/Kwajalein',
					'Pacific/Majuro',
					'Pacific/Marquesas',
					'Pacific/Midway',
					'Pacific/Nauru',
					'Pacific/Niue',
					'Pacific/Norfolk',
					'Pacific/Noumea',
					'Pacific/Pago_Pago',
					'Pacific/Palau',
					'Pacific/Pitcairn',
					'Pacific/Pohnpei',
					'Pacific/Ponape',
					'Pacific/Port_Moresby',
					'Pacific/Rarotonga',
					'Pacific/Saipan',
					'Pacific/Samoa',
					'Pacific/Tahiti',
					'Pacific/Tarawa',
					'Pacific/Tongatapu',
					'Pacific/Truk',
					'Pacific/Wake',
					'Pacific/Wallis',
					'Pacific/Yap',
					'Poland',
					'Portugal',
					'ROC',
					'ROK',
					'Singapore',
					'Turkey',
					'UCT',
					'US/Alaska',
					'US/Aleutian',
					'US/Arizona',
					'US/Central',
					'US/East-Indiana',
					'US/Eastern',
					'US/Hawaii',
					'US/Indiana-Starke',
					'US/Michigan',
					'US/Mountain',
					'US/Pacific',
					'US/Samoa',
					'UTC',
					'Universal',
					'W-SU',
					'WET',
					'Zulu',
				])
				.optional()
				.describe('Timezone in IANA continent/city format'),
			visitLockDisabled: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if location lock is disabled when creating or updating visits',
				),
			visitQrCodeAction: z
				.enum(['SHOW-PUBLIC', 'SHOW-APP', 'SERVE-APP'])
				.optional()
				.describe('Action URL to encode in QR code'),
			quickVisitRules: quickVisitRulesInput
				.nullable()
				.optional()
				.describe(
					'Rules for what fields are required when serving a quick visit',
				),
			visitRules: open
				.optional()
				.describe('Send it in the form the matching read shows.'),
			visitSteps: visitStepsInput.nullable().optional(),
			visitTagRules: z
				.array(visitTagRuleInput)
				.max(3)
				.nullable()
				.optional()
				.describe(
					'Rules for automatically add tags to visits, like prioritized',
				),
			waitlistHours: hoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			waitlistHoursByDate: map
				.nullable()
				.optional()
				.describe(
					'Open hours by date in YYYYMMDD format, max 180 dates allowed',
				),
			waitlistRejectUnknownCustomers: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if only existing customers may add themselves to waitlists',
				),
			website: z.string().nullable().optional().describe('Public website'),
			customStyleUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'URL with http or https protocol, disallow private IP addresses',
				),
			externalId: id
				.optional()
				.describe(
					'An optional property to use for storing an ID for the location that is manages by some external system',
				),
			name: z.string().nullable().optional().describe('Name'),
			publicStyleUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Public stylesheet URL or (only if creating/updating) stylesheet contained in Base64-encoded data URI',
				),
			shortName: z.string().optional().describe('Short name for use in URLs'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'locations.delete': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		deleteOrphanedDataFields: z
			.boolean()
			.optional()
			.describe(
				'true also deletes data fields that no other location has. Left out, Waitwhile uses false.',
			),
		deleteOrphanedResources: z
			.boolean()
			.optional()
			.describe(
				'true also deletes resources that no other location has. Left out, Waitwhile uses false.',
			),
		deleteOrphanedServices: z
			.boolean()
			.optional()
			.describe(
				'true also deletes services that no other location has. Left out, Waitwhile uses false.',
			),
	}),
	'messageSettings.get': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment.describe('Custom message type'),
		includeLanguages: z.boolean().optional(),
	}),
	'messageSettings.set': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment.describe('Custom message type'),
		channels: z
			.array(z.enum(['EMAIL', 'SMS', 'APP']))
			.optional()
			.describe('Message channels'),
		conditions: open
			.optional()
			.describe('Send it in the form the matching read shows.'),
		trigger: triggerInput
			.nullable()
			.optional()
			.describe('Message trigger that determines when the message is sent'),
		scheduleTimes: z.array(z.number().int()).max(3).optional(),
	}),
	'messageSettings.delete': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment.describe('Custom message type'),
	}),
	'messageTexts.get': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment,
	}),
	'messageTexts.set': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment,
		short: z.string().optional().describe('Short body of message'),
		subject: z.string().optional().describe('Subject of message'),
		body: z.string().optional().describe('Body of message'),
		push: z.string().optional().describe('Push notification message'),
		pushTitle: z
			.string()
			.optional()
			.describe('Title of push notification message'),
		pushTapDestination: z
			.enum([
				'STATUS_PAGE',
				'REGISTRATION_PAGE',
				'SURVEY',
				'CUSTOM_URL',
				'NONE',
			])
			.nullable()
			.optional()
			.describe('A push notification tap destination'),
		pushTapCustomUrl: z
			.string()
			.optional()
			.describe(
				'A custom URL for push notification tap when tap destination is CUSTOM_URL',
			),
		whiteLabel: z.boolean().optional(),
	}),
	'messageTexts.delete': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment,
	}),
	'messageTexts.getTranslation': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment,
		language: z
			.enum([
				'ca',
				'ar',
				'ps',
				'tk',
				'uz',
				'en',
				'sq',
				'hy',
				'pt',
				'ru',
				'gn',
				'es',
				'sm',
				'de',
				'nl',
				'pa',
				'sv',
				'az',
				'bs',
				'hr',
				'sr',
				'bn',
				'fr',
				'ff',
				'bg',
				'rn',
				'ms',
				'ay',
				'qu',
				'dz',
				'nn',
				'nb',
				'no',
				'tn',
				'be',
				'kg',
				'ln',
				'lu',
				'sw',
				'sg',
				'it',
				'rm',
				'zh',
				'el',
				'tr',
				'cs',
				'sk',
				'da',
				'et',
				'aa',
				'ti',
				'eu',
				'am',
				'fi',
				'fj',
				'fo',
				'ka',
				'kl',
				'ch',
				'ht',
				'hu',
				'id',
				'ga',
				'he',
				'gv',
				'hi',
				'ku',
				'fa',
				'is',
				'ja',
				'ky',
				'km',
				'ko',
				'kk',
				'lo',
				'si',
				'ta',
				'st',
				'lt',
				'lb',
				'lv',
				'ro',
				'mg',
				'mh',
				'mk',
				'my',
				'mn',
				'mt',
				'dv',
				'ny',
				'af',
				'ne',
				'na',
				'mi',
				'ur',
				'pl',
				'rw',
				'sl',
				'so',
				'ss',
				'th',
				'tg',
				'to',
				'uk',
				'la',
				'vi',
				'bi',
				'nr',
				'ts',
				've',
				'xh',
				'zu',
				'nd',
				'sn',
				'default',
			])
			.describe('Language code in two character ISO 639-1 format'),
	}),
	'messageTexts.setTranslation': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment,
		language: z
			.enum([
				'ca',
				'ar',
				'ps',
				'tk',
				'uz',
				'en',
				'sq',
				'hy',
				'pt',
				'ru',
				'gn',
				'es',
				'sm',
				'de',
				'nl',
				'pa',
				'sv',
				'az',
				'bs',
				'hr',
				'sr',
				'bn',
				'fr',
				'ff',
				'bg',
				'rn',
				'ms',
				'ay',
				'qu',
				'dz',
				'nn',
				'nb',
				'no',
				'tn',
				'be',
				'kg',
				'ln',
				'lu',
				'sw',
				'sg',
				'it',
				'rm',
				'zh',
				'el',
				'tr',
				'cs',
				'sk',
				'da',
				'et',
				'aa',
				'ti',
				'eu',
				'am',
				'fi',
				'fj',
				'fo',
				'ka',
				'kl',
				'ch',
				'ht',
				'hu',
				'id',
				'ga',
				'he',
				'gv',
				'hi',
				'ku',
				'fa',
				'is',
				'ja',
				'ky',
				'km',
				'ko',
				'kk',
				'lo',
				'si',
				'ta',
				'st',
				'lt',
				'lb',
				'lv',
				'ro',
				'mg',
				'mh',
				'mk',
				'my',
				'mn',
				'mt',
				'dv',
				'ny',
				'af',
				'ne',
				'na',
				'mi',
				'ur',
				'pl',
				'rw',
				'sl',
				'so',
				'ss',
				'th',
				'tg',
				'to',
				'uk',
				'la',
				'vi',
				'bi',
				'nr',
				'ts',
				've',
				'xh',
				'zu',
				'nd',
				'sn',
				'default',
			])
			.describe('Language code in two character ISO 639-1 format'),
		short: z.string().optional().describe('Short body of message'),
		subject: z.string().optional().describe('Subject of message'),
		body: z.string().optional().describe('Body of message'),
		push: z.string().optional().describe('Push notification message'),
		pushTitle: z
			.string()
			.optional()
			.describe('Title of push notification message'),
		pushTapDestination: z
			.enum([
				'STATUS_PAGE',
				'REGISTRATION_PAGE',
				'SURVEY',
				'CUSTOM_URL',
				'NONE',
			])
			.nullable()
			.optional()
			.describe('A push notification tap destination'),
		pushTapCustomUrl: z
			.string()
			.optional()
			.describe(
				'A custom URL for push notification tap when tap destination is CUSTOM_URL',
			),
		whiteLabel: z.boolean().optional(),
	}),
	'messageTexts.deleteTranslation': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		messageType: segment,
		language: z
			.enum([
				'ca',
				'ar',
				'ps',
				'tk',
				'uz',
				'en',
				'sq',
				'hy',
				'pt',
				'ru',
				'gn',
				'es',
				'sm',
				'de',
				'nl',
				'pa',
				'sv',
				'az',
				'bs',
				'hr',
				'sr',
				'bn',
				'fr',
				'ff',
				'bg',
				'rn',
				'ms',
				'ay',
				'qu',
				'dz',
				'nn',
				'nb',
				'no',
				'tn',
				'be',
				'kg',
				'ln',
				'lu',
				'sw',
				'sg',
				'it',
				'rm',
				'zh',
				'el',
				'tr',
				'cs',
				'sk',
				'da',
				'et',
				'aa',
				'ti',
				'eu',
				'am',
				'fi',
				'fj',
				'fo',
				'ka',
				'kl',
				'ch',
				'ht',
				'hu',
				'id',
				'ga',
				'he',
				'gv',
				'hi',
				'ku',
				'fa',
				'is',
				'ja',
				'ky',
				'km',
				'ko',
				'kk',
				'lo',
				'si',
				'ta',
				'st',
				'lt',
				'lb',
				'lv',
				'ro',
				'mg',
				'mh',
				'mk',
				'my',
				'mn',
				'mt',
				'dv',
				'ny',
				'af',
				'ne',
				'na',
				'mi',
				'ur',
				'pl',
				'rw',
				'sl',
				'so',
				'ss',
				'th',
				'tg',
				'to',
				'uk',
				'la',
				'vi',
				'bi',
				'nr',
				'ts',
				've',
				'xh',
				'zu',
				'nd',
				'sn',
				'default',
			])
			.describe('Language code in two character ISO 639-1 format'),
	}),
	'resources.get': z.strictObject({
		resourceId: segment.describe('Identifier of resource'),
	}),
	'resources.update': z
		.strictObject({
			resourceId: segment.describe('Identifier of resource'),
			name: z.string().nullable().optional().describe('Name'),
			displayName: z
				.string()
				.nullable()
				.optional()
				.describe('Display name used in customer facing pages'),
			description: z.string().optional(),
			photoUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
				),
			color: z
				.string()
				.nullable()
				.optional()
				.describe('Color code in any valid CSS format'),
			locationIds: z
				.array(id)
				.min(1)
				.max(1200)
				.optional()
				.describe('Location identifiers'),
			isActiveWaitlist: z
				.boolean()
				.optional()
				.describe('Flag to indicate if available for waitlist'),
			isActiveBooking: z
				.boolean()
				.optional()
				.describe('Flag to indicate if available for booking'),
			isActive: z.boolean().optional().describe('Flag to indicate if active'),
			isPublic: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if available on public check-in (DEPRECATED, use "access" instead)',
				),
			externalId: id
				.nullable()
				.optional()
				.describe('External identifier, optionally provided by client'),
			access: z
				.enum(['PUBLIC', 'PUBLIC-DISPLAY', 'PRIVATE', 'HIDDEN'])
				.optional()
				.describe('Access mode for data-field'),
			order: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Order in the user interface, null means default order'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
			i18n: map
				.nullable()
				.optional()
				.describe('Resource/Service localizations'),
			type: z
				.enum(['RESOURCE', 'SERVICE', 'DATA-FIELD'])
				.optional()
				.describe('Left out, Waitwhile uses RESOURCE.'),
			parentId: id.optional().describe('Parent identifier'),
			isCategory: z
				.boolean()
				.optional()
				.describe('Flag to indicate if this is a category'),
			isRequired: z
				.boolean()
				.optional()
				.describe('Flag to indicate if required'),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number in E.164 format'),
			email: z.string().nullable().optional().describe('Email address'),
			location: z.string().nullable().optional().describe('Name'),
			url: z
				.string()
				.nullable()
				.optional()
				.describe(
					'URL with http or https protocol, disallow private IP addresses',
				),
			allowSharing: z.boolean().optional(),
			isAway: z
				.boolean()
				.optional()
				.describe('Flag to indicate if currently away'),
			isAwayFrom: z
				.union([instant, z.number().int()])
				.optional()
				.describe('Date and time resource was set away'),
			isAwayTo: z
				.union([instant, z.number().int()])
				.optional()
				.describe('Date and time resource is away until'),
			isAwayReason: z
				.string()
				.nullable()
				.optional()
				.describe('Optional message for away status'),
			enableAutoAway: z
				.boolean()
				.optional()
				.describe(
					'Automatically set resource as away at midnight (per location timezone)',
				),
			requireUserActiveOnLocation: z.boolean().optional(),
			isMale: z.boolean().optional().describe('Flag to indicate if male'),
			minServed: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Minimum served by this resource'),
			maxServed: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Maximum served by this resource'),
			bookingSpotsPerDay: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Maximum booking spots per day for this field'),
			minSelection: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Minimum services required in public checkin for this service',
				),
			maxSelection: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Maximum services required in public checkin for this service',
				),
			maxSelectionStaff: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Maximum resources staff can select for this resource category',
				),
			supportedServiceIds: z
				.array(id)
				.nullable()
				.optional()
				.describe(
					'Identifiers of supported services (not available for a category)',
				),
			serviceDurationModifier: z
				.number()
				.min(0.01)
				.optional()
				.describe('Service duration modifier for this resource'),
			firstAvailableDisplay: z
				.enum(['hidden', 'always'])
				.nullable()
				.optional()
				.describe('Short string'),
			hours: hoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			hoursByDate: map
				.nullable()
				.optional()
				.describe(
					'Open hours by date in YYYYMMDD format, max 180 dates allowed',
				),
			waitlistHours: hoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			waitlistHoursByDate: map
				.nullable()
				.optional()
				.describe(
					'Open hours by date in YYYYMMDD format, max 180 dates allowed',
				),
			bookingHours: resourceBookingHoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			bookingHoursByDate: map
				.nullable()
				.optional()
				.describe('Open hours by date in YYYYMMDD format'),
			addLocationIds: z.array(id).optional().describe('Unique identifiers'),
			removeLocationIds: z.array(id).optional().describe('Unique identifiers'),
			addSupportedServiceIds: z
				.array(id)
				.optional()
				.describe('Unique identifiers'),
			removeSupportedServiceIds: z
				.array(id)
				.optional()
				.describe('Unique identifiers'),
			alias: z
				.string()
				.nullable()
				.optional()
				.describe('Alias (used in SMS signup)'),
			includeInRestrictedMode: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if this category is included in Restricted Mode. If enabled, resources in Restricted Mode can book and view resources from this category',
				),
			staffPreSelectionModes: map
				.optional()
				.describe('How resource is pre-selected for this category in Staff UI'),
			includeInWaitEstimation: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if this category is included in wait estimation',
				),
			staffSelectionComponent: z
				.enum(['BUTTON', 'SELECT'])
				.nullable()
				.optional()
				.describe('Component type used by staff when selecting a value'),
			userId: id.nullable().optional().describe('Identifier of user'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'resources.delete': z.strictObject({
		resourceId: segment.describe('Identifier of resource'),
	}),
	'services.get': z.strictObject({
		serviceId: segment.describe('Identifier of service'),
	}),
	'services.update': z
		.strictObject({
			serviceId: segment.describe('Identifier of service'),
			name: z.string().nullable().optional().describe('Name'),
			displayName: z
				.string()
				.nullable()
				.optional()
				.describe('Display name used in customer facing pages'),
			description: z.string().optional(),
			photoUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
				),
			color: z
				.string()
				.nullable()
				.optional()
				.describe('Color code in any valid CSS format'),
			locationIds: z
				.array(id)
				.min(1)
				.max(1200)
				.optional()
				.describe('Location identifiers'),
			isActiveWaitlist: z
				.boolean()
				.optional()
				.describe('Flag to indicate if available for waitlist'),
			isActiveBooking: z
				.boolean()
				.optional()
				.describe('Flag to indicate if available for booking'),
			isActive: z.boolean().optional().describe('Flag to indicate if active'),
			isPublic: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if available on public check-in (DEPRECATED, use "access" instead)',
				),
			externalId: id
				.nullable()
				.optional()
				.describe('External identifier, optionally provided by client'),
			access: z
				.enum(['PUBLIC', 'PUBLIC-DISPLAY', 'PRIVATE', 'HIDDEN'])
				.optional()
				.describe('Access mode for data-field'),
			order: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Order in the user interface, null means default order'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
			i18n: map
				.nullable()
				.optional()
				.describe('Resource/Service localizations'),
			type: z
				.enum(['RESOURCE', 'SERVICE', 'DATA-FIELD'])
				.optional()
				.describe('Left out, Waitwhile uses SERVICE.'),
			parentId: id.optional().describe('Parent identifier'),
			isCategory: z
				.boolean()
				.optional()
				.describe('Flag to indicate if this is a category'),
			price: z.number().min(0).nullable().optional().describe('Service price'),
			orderValue: z
				.number()
				.min(0)
				.nullable()
				.optional()
				.describe('Order value for the service'),
			currency: z
				.string()
				.nullable()
				.optional()
				.describe('Currency in ISO 4217 format'),
			duration: z
				.number()
				.int()
				.min(0)
				.max(86400)
				.nullable()
				.optional()
				.describe('Service duration in seconds'),
			slotDuration: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Duration in seconds'),
			publicSlotDuration: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Duration in seconds'),
			bufferDuration: z
				.number()
				.int()
				.min(0)
				.max(86400)
				.nullable()
				.optional()
				.describe('Service buffer duration in seconds'),
			bookingSyncDisabled: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if bookings with this service should not sync to waitlist',
				),
			allowSharing: z.boolean().optional(),
			bookingSpotsPerDay: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Maximum booking spots per day for this field'),
			minSelection: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Minimum services required in public checkin for this service',
				),
			maxSelection: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Maximum services required in public checkin for this service',
				),
			hours: hoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			hoursByDate: map
				.nullable()
				.optional()
				.describe(
					'Open hours by date in YYYYMMDD format, max 180 dates allowed',
				),
			waitlistHours: hoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			waitlistHoursByDate: map
				.nullable()
				.optional()
				.describe(
					'Open hours by date in YYYYMMDD format, max 180 dates allowed',
				),
			bookingHours: serviceBookingHoursByDayInput
				.nullable()
				.optional()
				.describe('Hours by day of week'),
			bookingHoursByDate: map
				.nullable()
				.optional()
				.describe('Open hours by date in YYYYMMDD format'),
			sessions: z.array(sessionInput).max(50).nullable().optional(),
			addLocationIds: z.array(id).optional().describe('Unique identifiers'),
			removeLocationIds: z.array(id).optional().describe('Unique identifiers'),
			alias: z
				.string()
				.nullable()
				.optional()
				.describe('Alias (used in SMS signup)'),
			minBookingLeadDuration: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.optional()
				.describe('Service booking lead time in seconds'),
			maxBookingLeadDuration: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.optional()
				.describe('Service booking lead time in seconds'),
			staffSelectionComponent: z
				.enum(['BUTTON', 'SELECT'])
				.nullable()
				.optional()
				.describe('Component type used by staff when selecting a value'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'services.delete': z.strictObject({
		serviceId: segment.describe('Identifier of service'),
	}),
	'users.get': z.strictObject({
		userId: segment.describe('Identifier of user'),
	}),
	'users.update': z
		.strictObject({
			userId: segment.describe('Identifier of user'),
			defaultLocationId: id.optional().describe('Identifier of location'),
			locationIds: z.union([z.array(id).max(1200), z.enum(['ALL'])]).optional(),
			roles: z.array(z.string()).max(10).optional().describe('User roles'),
			jobLevel: z
				.enum([
					'MANAGER',
					'EMPLOYEE',
					'INTERN',
					'CONSULTANT',
					'CONTRACTOR',
					'VP_DIRECTOR',
					'OWNER',
					'OTHER',
				])
				.nullable()
				.optional()
				.describe('User job level'),
			reports: userReportsByIdInput.optional(),
			language: z
				.enum([
					'ar',
					'bg',
					'ca',
					'cs',
					'da',
					'de',
					'en',
					'es',
					'eu',
					'fi',
					'fr',
					'hi',
					'hr',
					'hu',
					'id',
					'it',
					'ja',
					'ka',
					'ko',
					'nb',
					'nl',
					'pl',
					'pt',
					'ro',
					'ru',
					'sv',
					'th',
					'tr',
					'zh',
				])
				.nullable()
				.optional()
				.describe('Language code in two character ISO 639-1 format'),
			locale: z
				.enum([
					'ar-AE',
					'ar-QA',
					'ar-SA',
					'bg-BG',
					'ca-ES',
					'cs-CZ',
					'da-DK',
					'de-AT',
					'de-CH',
					'de-DE',
					'en-AU',
					'en-CA',
					'en-GB',
					'en-IE',
					'en-IN',
					'en-PH',
					'en-SG',
					'en-US',
					'es-ES',
					'es-MX',
					'es-PE',
					'es-PR',
					'eu-ES',
					'fi-FI',
					'fr-BE',
					'fr-CA',
					'fr-CH',
					'fr-FR',
					'hi-IN',
					'hr-HR',
					'hu-HU',
					'id-ID',
					'it-CH',
					'it-IT',
					'ja-JP',
					'ka-GE',
					'ko-KR',
					'nb-NO',
					'nl-BE',
					'nl-NL',
					'pl-PL',
					'pt-BR',
					'pt-PT',
					'ro-RO',
					'ru-RU',
					'sv-SE',
					'th-TH',
					'tr-TR',
					'zh-CN',
				])
				.nullable()
				.optional()
				.describe(
					'Locale in xx-YY format, where the first part is language and second country code',
				),
			externalId: id
				.nullable()
				.optional()
				.describe('External identifier, optionally provided by client'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
			addLocationIds: z.array(id).optional().describe('Unique identifiers'),
			removeLocationIds: z.array(id).optional().describe('Unique identifiers'),
			addRoles: z.array(z.string()).max(10).optional().describe('User roles'),
			removeRoles: z
				.array(z.string())
				.max(10)
				.optional()
				.describe('User roles'),
			addLabels: z
				.array(labelNameValuePairInput)
				.max(10)
				.optional()
				.describe('Labels'),
			removeLabels: z
				.array(labelNameValuePairInput)
				.max(10)
				.optional()
				.describe('Labels'),
			removeAuthProviderIds: z
				.array(id)
				.max(10)
				.optional()
				.describe('List of auth provider IDs to remove from the user'),
			name: z.string().optional().describe('Name of user'),
			email: z.string().optional().describe('Email address'),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number in E.164 format'),
			photoUrl: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
				),
			resourceId: id.nullable().optional().describe('Identifier of resource'),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'users.delete': z.strictObject({
		userId: segment.describe('Identifier of user'),
	}),
	'visits.get': z.strictObject({
		visitId: segment.describe('Identifier of visit'),
	}),
	'visits.getPublicId': z.strictObject({
		visitId: segment.describe('Identifier of visit'),
	}),
	'visits.update': z
		.strictObject({
			visitId: segment.describe('Identifier of visit'),
			suppressMessages: z
				.boolean()
				.describe(
					'true keeps Waitwhile quiet. false lets it message the guest as the location is set up.',
				),
			resendMessages: z
				.boolean()
				.optional()
				.describe('true sends messages again that went out before.'),
			allowOverbooking: z
				.boolean()
				.optional()
				.describe(
					'Optional parameter that overrides the bookingAllowOverbooking setting on the location for this call',
				),
			slotMode: z
				.enum(['DEFAULT', 'MANUAL'])
				.optional()
				.describe(
					'Toggle between the standard slot duration and the finer-grained duration (5-min) used for bookings with manual start time. Left out, Waitwhile uses DEFAULT.',
				),
			isPublic: z
				.boolean()
				.optional()
				.describe(
					'Whether to apply public mode constraints to the request, e.g. max number of customer visits',
				),
			locationId: id.optional().describe('Identifier of location'),
			customerId: id
				.optional()
				.describe(
					'Identifier of customer, automatically derived from visitor contact information if not provided.',
				),
			externalCustomerId: id
				.nullable()
				.optional()
				.describe(
					'External customer identifier, optionally provided by client. Will take priority over other contact info when deriving customerId',
				),
			name: z.string().nullable().optional().describe('Name of customer'),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe('First name of customer'),
			lastName: z
				.string()
				.nullable()
				.optional()
				.describe('Last name of customer'),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number in E.164 format'),
			email: z.string().nullable().optional().describe('Email address'),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Optional notes - Deprecated please use notes on customer/notes',
				),
			addServiceIds: z
				.array(id)
				.optional()
				.describe('Adds specified service IDs to existing service IDs'),
			removeServiceIds: z
				.array(id)
				.optional()
				.describe('Removes specified service IDs from existing service IDs'),
			addResourceIds: z
				.array(id)
				.optional()
				.describe('Adds specified resource IDs to existing resource IDs'),
			removeResourceIds: z
				.array(id)
				.optional()
				.describe('Removes specified resource IDs from existing resource IDs'),
			sessionSeriesId: id.nullable().optional().describe('Unique identifier'),
			serviceIds: z
				.array(id)
				.nullable()
				.optional()
				.describe('Service identifiers'),
			resourceIds: z
				.array(id)
				.nullable()
				.optional()
				.describe('Resource identifiers'),
			dataFields: z
				.array(visitDataFieldInput)
				.nullable()
				.optional()
				.describe('Data-fields'),
			updateDataFields: map
				.optional()
				.describe(
					'Data fields to add or update without changing other data fields on the visit. A null value removes the data field',
				),
			partySize: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Party size'),
			quotedWaitDuration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('The wait the guest was told, in seconds.'),
			position: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Place in the line. 1 is the front.'),
			state: z
				.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE'])
				.optional()
				.describe('State of visit'),
			tags: z
				.array(z.string())
				.optional()
				.describe(
					'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
				),
			date: local
				.nullable()
				.optional()
				.describe('Local day and time, such as 2027-06-01T14:30.'),
			duration: z
				.number()
				.int()
				.min(0)
				.max(86400)
				.nullable()
				.optional()
				.describe('How long the visit takes, in seconds.'),
			isBlock: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if booking visit is used to block out calendar',
				),
			locale: z
				.enum([
					'ca-AD',
					'ar-AE',
					'ps-AF',
					'tk-AF',
					'uz-AF',
					'en-AG',
					'en-AI',
					'sq-AL',
					'hy-AM',
					'pt-AO',
					'en-AQ',
					'ru-AQ',
					'gn-AR',
					'es-AR',
					'en-AS',
					'sm-AS',
					'de-AT',
					'en-AU',
					'nl-AW',
					'pa-AW',
					'sv-AX',
					'az-AZ',
					'bs-BA',
					'hr-BA',
					'sr-BA',
					'en-BB',
					'bn-BD',
					'de-BE',
					'fr-BE',
					'nl-BE',
					'fr-BF',
					'ff-BF',
					'bg-BG',
					'ar-BH',
					'fr-BI',
					'rn-BI',
					'fr-BJ',
					'fr-BL',
					'en-BM',
					'ms-BN',
					'ay-BO',
					'qu-BO',
					'es-BO',
					'nl-BQ',
					'pt-BR',
					'en-BS',
					'dz-BT',
					'nn-BV',
					'nb-BV',
					'no-BV',
					'en-BW',
					'tn-BW',
					'be-BY',
					'ru-BY',
					'en-BZ',
					'es-BZ',
					'en-CA',
					'fr-CA',
					'en-CC',
					'fr-CD',
					'kg-CD',
					'ln-CD',
					'lu-CD',
					'sw-CD',
					'fr-CF',
					'sg-CF',
					'fr-CG',
					'ln-CG',
					'de-CH',
					'fr-CH',
					'it-CH',
					'rm-CH',
					'fr-CI',
					'en-CK',
					'rar-CK',
					'es-CL',
					'en-CM',
					'fr-CM',
					'zh-CN',
					'es-CO',
					'es-CR',
					'es-CU',
					'pt-CV',
					'en-CW',
					'nl-CW',
					'pa-CW',
					'en-CX',
					'el-CY',
					'hy-CY',
					'tr-CY',
					'cs-CZ',
					'sk-CZ',
					'de-DE',
					'ar-DJ',
					'fr-DJ',
					'da-DK',
					'en-DM',
					'es-DO',
					'ar-DZ',
					'es-EC',
					'et-EE',
					'ar-EG',
					'es-EH',
					'aa-ER',
					'ar-ER',
					'byn-ER',
					'en-ER',
					'kun-ER',
					'nrb-ER',
					'ssy-ER',
					'tig-ER',
					'ti-ER',
					'ca-ES',
					'es-ES',
					'eu-ES',
					'am-ET',
					'fi-FI',
					'sv-FI',
					'en-FJ',
					'fj-FJ',
					'hif-FJ',
					'rtm-FJ',
					'en-FK',
					'en-FM',
					'fo-FO',
					'fr-FR',
					'fr-GA',
					'en-GB',
					'en-GD',
					'ka-GE',
					'fr-GF',
					'en-GG',
					'fr-GG',
					'en-GH',
					'en-GI',
					'kl-GL',
					'en-GM',
					'fr-GN',
					'ff-GN',
					'fr-GP',
					'fan-GQ',
					'fr-GQ',
					'pt-GQ',
					'es-GQ',
					'el-GR',
					'en-GS',
					'es-GT',
					'ch-GU',
					'en-GU',
					'es-GU',
					'pt-GW',
					'en-GY',
					'en-HK',
					'zh-HK',
					'en-HM',
					'es-HN',
					'hr-HR',
					'fr-HT',
					'ht-HT',
					'hu-HU',
					'id-ID',
					'en-IE',
					'ga-IE',
					'ar-IL',
					'he-IL',
					'en-IM',
					'gv-IM',
					'en-IN',
					'hi-IN',
					'en-IO',
					'ar-IQ',
					'ku-IQ',
					'fa-IR',
					'is-IS',
					'it-IT',
					'en-JE',
					'fr-JE',
					'en-JM',
					'ar-JO',
					'ja-JP',
					'en-KE',
					'sw-KE',
					'ky-KG',
					'ru-KG',
					'km-KH',
					'en-KI',
					'ar-KM',
					'fr-KM',
					'en-KN',
					'ko-KP',
					'ko-KR',
					'ar-KW',
					'en-KY',
					'kk-KZ',
					'ru-KZ',
					'lo-LA',
					'ar-LB',
					'fr-LB',
					'en-LC',
					'de-LI',
					'si-LK',
					'ta-LK',
					'en-LR',
					'en-LS',
					'st-LS',
					'lt-LT',
					'de-LU',
					'fr-LU',
					'lb-LU',
					'lv-LV',
					'ar-LY',
					'ar-MA',
					'fr-MC',
					'ro-MD',
					'bs-ME',
					'hr-ME',
					'sq-ME',
					'sr-ME',
					'en-MF',
					'fr-MF',
					'nl-MF',
					'fr-MG',
					'mg-MG',
					'en-MH',
					'mh-MH',
					'mk-MK',
					'fr-ML',
					'my-MM',
					'mn-MN',
					'pt-MO',
					'zh-MO',
					'ch-MP',
					'en-MP',
					'fr-MQ',
					'ar-MR',
					'en-MS',
					'en-MT',
					'mt-MT',
					'en-MU',
					'dv-MV',
					'en-MW',
					'ny-MW',
					'es-MX',
					'ms-MY',
					'pt-MZ',
					'af-NA',
					'en-NA',
					'fr-NC',
					'fr-NE',
					'en-NF',
					'en-NG',
					'es-NI',
					'nl-NL',
					'nn-NO',
					'nb-NO',
					'no-NO',
					'ne-NP',
					'en-NR',
					'na-NR',
					'en-NU',
					'en-NZ',
					'mi-NZ',
					'ar-OM',
					'es-PA',
					'es-PE',
					'fr-PF',
					'en-PG',
					'en-PH',
					'en-PK',
					'ur-PK',
					'pl-PL',
					'fr-PM',
					'en-PN',
					'en-PR',
					'es-PR',
					'ar-PS',
					'pt-PT',
					'en-PW',
					'gn-PY',
					'es-PY',
					'ar-QA',
					'fr-RE',
					'ro-RO',
					'sr-RS',
					'ru-RU',
					'en-RW',
					'fr-RW',
					'rw-RW',
					'ar-SA',
					'en-SB',
					'en-SC',
					'fr-SC',
					'ar-SD',
					'en-SD',
					'sv-SE',
					'en-SG',
					'ms-SG',
					'ta-SG',
					'zh-SG',
					'en-SH',
					'sl-SI',
					'no-SJ',
					'sk-SK',
					'en-SL',
					'it-SM',
					'fr-SN',
					'ar-SO',
					'so-SO',
					'nl-SR',
					'en-SS',
					'pt-ST',
					'es-SV',
					'en-SX',
					'nl-SX',
					'ar-SY',
					'en-SZ',
					'ss-SZ',
					'en-TC',
					'ar-TD',
					'fr-TD',
					'fr-TF',
					'fr-TG',
					'th-TH',
					'ru-TJ',
					'tg-TJ',
					'en-TK',
					'pt-TL',
					'ru-TM',
					'tk-TM',
					'ar-TN',
					'en-TO',
					'to-TO',
					'tr-TR',
					'en-TT',
					'en-TV',
					'zh-TW',
					'en-TZ',
					'sw-TZ',
					'uk-UA',
					'en-UG',
					'sw-UG',
					'en-UM',
					'en-US',
					'es-UY',
					'ru-UZ',
					'uz-UZ',
					'de-VA',
					'fr-VA',
					'it-VA',
					'la-VA',
					'en-VC',
					'es-VE',
					'en-VG',
					'en-VI',
					'vi-VN',
					'bi-VU',
					'en-VU',
					'fr-VU',
					'fr-WF',
					'en-WS',
					'sm-WS',
					'sq-XK',
					'sr-XK',
					'ar-YE',
					'fr-YT',
					'af-ZA',
					'en-ZA',
					'nr-ZA',
					'st-ZA',
					'ss-ZA',
					'tn-ZA',
					'ts-ZA',
					've-ZA',
					'xh-ZA',
					'zu-ZA',
					'en-ZM',
					'en-ZW',
					'nd-ZW',
					'sn-ZW',
				])
				.optional()
				.describe(
					'Locale in xx-YY format, where the first part is language and second country code',
				),
			policyConsent: z
				.boolean()
				.optional()
				.describe('Flag to indicate if policy and terms has been accepted'),
			addTags: z.array(z.string()).optional().describe('Tags to add.'),
			removeTags: z.array(z.string()).optional().describe('Tags to take away.'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
			orderValue: orderValueInput
				.optional()
				.describe('The order value assigned to a visit'),
			stepId: z
				.union([
					z.enum([
						'PENDING',
						'DRAFT',
						'BOOKED',
						'WAITING',
						'SERVING',
						'COMPLETE',
					]),
					id,
				])
				.optional()
				.describe('Identifier of visit step'),
		})
		.refine(
			(value) =>
				Object.entries(value).filter(
					([name, item]) =>
						item !== undefined &&
						![
							'suppressMessages',
							'resendMessages',
							'allowOverbooking',
							'slotMode',
							'isPublic',
						].includes(name),
				).length > 1,
			'Give at least one value to change',
		)
		.refine(
			oneWish,
			'suppressMessages true goes with neither message nor resendMessages',
		),
	'visits.annotate': z
		.strictObject({
			visitId: segment.describe('Identifier of visit'),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Optional notes - Deprecated please use notes on customer/notes',
				),
			updateDataFields: map
				.optional()
				.describe(
					'Data fields to add or update without changing other data fields on the visit. A null value removes the data field',
				),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'visits.delete': z.strictObject({
		visitId: segment.describe('Identifier of visit'),
	}),
	'webhooks.get': z.strictObject({
		webhookId: segment.describe('Unique identifier'),
	}),
	'webhooks.update': z
		.strictObject({
			webhookId: segment.describe('Unique identifier'),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('An https address.'),
			customHeaders: map
				.optional()
				.describe('Custom headers to include in the webhook request'),
			secret: z
				.string()
				.regex(/^[a-zA-Z0-9]{24}$/)
				.optional()
				.describe('Signature secret for request verification'),
			eventTypes: z
				.array(
					z.enum([
						'location-status.updated',
						'visit.created',
						'visit.updated',
						'visit.removed',
						'message.created',
						'message.updated',
						'location.created',
						'location.updated',
						'location.removed',
					]),
				)
				.optional()
				.describe('Event types for trigger webhook for'),
			locationIds: z
				.array(id)
				.max(1200)
				.nullable()
				.optional()
				.describe('Location identifiers'),
			visitStates: z
				.array(
					z.enum([
						'PENDING',
						'DRAFT',
						'BOOKED',
						'WAITING',
						'SERVING',
						'COMPLETE',
					]),
				)
				.nullable()
				.optional()
				.describe('Only visits with one of these. Leave it out for all.'),
			isActive: z.boolean().optional(),
			authMethod: z
				.enum(['NONE', 'OAUTH_JWT_BEARER', 'OAUTH_CLIENT_CREDENTIALS'])
				.optional()
				.describe('Webhook authentication method'),
			oAuth: oAuthInput.nullable().optional(),
		})
		.refine(
			(value) =>
				Object.values(value).filter((item) => item !== undefined).length > 1,
			'Give at least one value to change',
		),
	'webhooks.delete': z.strictObject({
		webhookId: segment.describe('Unique identifier'),
	}),
	'analytics.getVisits': z.strictObject({
		locationId: id.optional().describe('Identifier of location'),
		fromDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
	}),
	'analytics.getVisitsByDate': z.strictObject({
		locationId: id.optional().describe('Identifier of location'),
		fromDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
	}),
	'apiKeys.list': z.strictObject({
		userId: id.optional().describe('Identifier of user'),
		includeUserInfo: z.boolean().optional(),
	}),
	'apiKeys.create': z.strictObject({
		userId: id.describe('Identifier of user'),
	}),
	'customerNotes.list': z.strictObject({
		customerId: segment.describe(
			'Identifier of customer, automatically derived from visitor contact information if not provided.',
		),
	}),
	'customerNotes.create': z.strictObject({
		customerId: segment.describe(
			'Identifier of customer, automatically derived from visitor contact information if not provided.',
		),
		content: z.string().nullable().describe('Optional notes'),
		locationId: id.optional().describe('Identifier of location'),
		visitId: id.optional().describe('Identifier of visit'),
	}),
	'customerNotes.get': z.strictObject({
		customerId: segment.describe(
			'Identifier of customer, automatically derived from visitor contact information if not provided.',
		),
		customerNoteId: segment.describe('Identifier of customer-note'),
	}),
	'customers.export': z.strictObject({
		format: z.enum(['CSV', 'JSON']).optional().describe('Export format'),
		locationId: id.optional().describe('Identifier of location'),
		fromDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		dateRangeField: z
			.enum(['created', 'updated'])
			.optional()
			.describe(
				'The type of date to filter customer on. The create date or the last date it was updated. Left out, Waitwhile uses updated.',
			),
	}),
	'dataFields.listTree': z.strictObject({
		locationId: id.optional().describe('Identifier of location'),
	}),
	'messageSettings.list': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		includeLanguages: z.boolean().optional(),
	}),
	'messageTexts.list': z.strictObject({
		locationId: segment.describe('Identifier of location'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		messageType: z
			.union([
				z.enum([
					'BOOKING-ALERT',
					'WAITLIST-ALERT',
					'BOOKING-RESCHEDULED',
					'WAITLIST-RESCHEDULED',
					'BOOKING-CANCEL',
					'WAITLIST-CANCEL',
					'BOOKING-COMPLETE',
					'WAITLIST-COMPLETE',
					'BOOKING-FOLLOW-UP',
					'WAITLIST-FOLLOW-UP',
					'BOOKING-CONFIRM',
					'WAITLIST-CONFIRM',
					'WAITLIST-NEXT',
					'BOOKING-NO-SHOW',
					'WAITLIST-NO-SHOW',
					'BOOKING-REMINDER',
					'BOOKING-SERVE',
					'WAITLIST-SERVE',
					'BOOKING-REJECTED',
					'BOOKING-REQUESTED',
					'USER-BOOKING-ARRIVED',
					'USER-WAITLIST-ARRIVED',
					'USER-BOOKING-CANCEL',
					'USER-WAITLIST-CANCEL',
					'USER-BOOKING-COMPLETE',
					'USER-WAITLIST-COMPLETE',
					'USER-BOOKING-CONFIRM',
					'USER-BOOKING-WAITING',
					'USER-WAITLIST-CONFIRM',
					'USER-BOOKING-NOSHOW',
					'USER-WAITLIST-NOSHOW',
					'USER-BOOKING-REMOVE',
					'USER-WAITLIST-REMOVE',
					'USER-BOOKING-SERVE',
					'USER-WAITLIST-SERVE',
					'USER-BOOKING-ALERTED',
					'USER-WAITLIST-ALERTED',
					'USER-BOOKING-DELAYED',
					'USER-WAITLIST-DELAYED',
					'USER-BOOKING-CONFIRMED',
					'USER-WAITLIST-CONFIRMED',
					'USER-INCOMING-MESSAGE',
					'USER-BOOKING-RESCHEDULED',
					'USER-WAITLIST-RESCHEDULED',
					'USER-BOOKING-REQUESTED',
					'USER-SURVEY-ANSWERED',
				]),
				z.string(),
			])
			.optional(),
		language: z
			.enum([
				'ca',
				'ar',
				'ps',
				'tk',
				'uz',
				'en',
				'sq',
				'hy',
				'pt',
				'ru',
				'gn',
				'es',
				'sm',
				'de',
				'nl',
				'pa',
				'sv',
				'az',
				'bs',
				'hr',
				'sr',
				'bn',
				'fr',
				'ff',
				'bg',
				'rn',
				'ms',
				'ay',
				'qu',
				'dz',
				'nn',
				'nb',
				'no',
				'tn',
				'be',
				'kg',
				'ln',
				'lu',
				'sw',
				'sg',
				'it',
				'rm',
				'zh',
				'el',
				'tr',
				'cs',
				'sk',
				'da',
				'et',
				'aa',
				'ti',
				'eu',
				'am',
				'fi',
				'fj',
				'fo',
				'ka',
				'kl',
				'ch',
				'ht',
				'hu',
				'id',
				'ga',
				'he',
				'gv',
				'hi',
				'ku',
				'fa',
				'is',
				'ja',
				'ky',
				'km',
				'ko',
				'kk',
				'lo',
				'si',
				'ta',
				'st',
				'lt',
				'lb',
				'lv',
				'ro',
				'mg',
				'mh',
				'mk',
				'my',
				'mn',
				'mt',
				'dv',
				'ny',
				'af',
				'ne',
				'na',
				'mi',
				'ur',
				'pl',
				'rw',
				'sl',
				'so',
				'ss',
				'th',
				'tg',
				'to',
				'uk',
				'la',
				'vi',
				'bi',
				'nr',
				'ts',
				've',
				'xh',
				'zu',
				'nd',
				'sn',
			])
			.optional()
			.describe('Language code in two character ISO 639-1 format'),
	}),
	'locations.get': z.strictObject({
		shortNameOrId: segment.describe('Short name or identifier'),
	}),
	'locationStatus.get': z.strictObject({
		locationId: segment.describe('Identifier of location'),
	}),
	'locationStatus.refresh': z.strictObject({
		locationId: segment.describe('Identifier of location'),
	}),
	'messages.get': z.strictObject({
		messageId: segment.describe('Unique identifier'),
	}),
	'messages.setRead': z.strictObject({
		messageId: segment.describe('Unique identifier'),
		isRead: z
			.boolean()
			.describe('Flag to indicate if message was read by recipient'),
	}),
	'resources.listAvailability': z.strictObject({
		locationId: id.describe('Identifier of location'),
		date: instant.optional().describe('Date in ISO-8601 format'),
		resourceIds: z.array(id).min(1).optional().describe('Resource identifiers'),
	}),
	'resources.listTree': z.strictObject({
		locationId: id.optional().describe('Identifier of location'),
	}),
	'services.listTree': z.strictObject({
		locationId: id.optional().describe('Identifier of location'),
	}),
	'users.search': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		email: z.string().describe('Search query using prefix match of email'),
	}),
	'visits.export': z.strictObject({
		format: z
			.enum(['CSV', 'FIXED-CSV', 'JSON'])
			.optional()
			.describe('Export format'),
		locationId: id.optional().describe('Identifier of location'),
		state: z
			.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE'])
			.optional()
			.describe('State of visit'),
		tag: z.string().optional().describe('Tag associated with visit'),
		serviceId: id.optional().describe('Identifier of service'),
		resourceId: id.optional().describe('Identifier of resource'),
		fromTime: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toTime: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		dateRangeField: z
			.enum(['date', 'created', 'updated'])
			.optional()
			.describe(
				'The type of date to filter visits on. The create date for visit, the last date it was updated or the date of the booking. A booking might have been created long before the customer had their appointment. Left out, Waitwhile uses updated.',
			),
	}),
	'visits.listFirstFreeDates': z.strictObject({
		locationId: id.describe('Identifier of location'),
		fromDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		toDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		maxNumDates: z
			.number()
			.int()
			.min(1)
			.max(366)
			.optional()
			.describe('Max number of booking dates to return'),
		resourceIds: z.array(id).min(1).optional().describe('Resource identifiers'),
		serviceIds: z.array(id).min(1).optional().describe('Service identifiers'),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Show only dates available to public users. Left out, Waitwhile uses false.',
			),
	}),
	'visits.listFirstFreeSlots': z.strictObject({
		locationId: id.describe('Identifier of location'),
		fromDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		toDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		maxNumSlots: z
			.number()
			.int()
			.min(1)
			.max(150)
			.optional()
			.describe('Max number of booking slots to return'),
		partySize: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Party size'),
		resourceIds: z.array(id).min(1).optional().describe('Resource identifiers'),
		serviceIds: z.array(id).min(1).optional().describe('Service identifiers'),
		showBookings: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses true.'),
		showDetails: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses true.'),
		ignoreVisitId: id.optional().describe('Identifier of visit'),
		serviceDuration: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.optional()
			.describe('Service duration in seconds'),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Show only slots available to public users. Left out, Waitwhile uses false.',
			),
		slotMode: z
			.enum(['DEFAULT', 'MANUAL'])
			.optional()
			.describe(
				'Toggle between the standard slot duration and the finer-grained duration (5-min) used for bookings with manual start time. Left out, Waitwhile uses DEFAULT.',
			),
	}),
	'visits.search': z.strictObject({
		locationId: id.optional().describe('Identifier of location'),
		state: z
			.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE'])
			.optional()
			.describe('State of visit'),
		tag: z.string().optional().describe('Tag associated with visit'),
		excludeTags: z
			.array(z.string())
			.min(1)
			.optional()
			.describe('Tags to exclude'),
		q: z
			.string()
			.optional()
			.describe(
				'Search query, prefix match on name, phone, email or customer identifier',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number. Left out, Waitwhile uses 1.'),
	}),
	'sessions.list': z.strictObject({
		locationId: id.describe('Identifier of location'),
		fromDate: local.describe('Local day and time, such as 2027-06-01T14:30.'),
		toDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		resourceIds: z.array(id).min(1).optional().describe('Resource identifiers'),
		serviceIds: z.array(id).min(1).optional().describe('Service identifiers'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
	}),
	'sessions.listAvailability': z.strictObject({
		locationId: id.describe('Identifier of location'),
		fromDate: local.describe('Local day and time, such as 2027-06-01T14:30.'),
		toDate: local.describe('Local day and time, such as 2027-06-01T14:30.'),
		resourceIds: z.array(id).min(1).optional().describe('Resource identifiers'),
		serviceIds: z.array(id).min(1).optional().describe('Service identifiers'),
		showMinSpots: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Show slots with at least this many spots available'),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Show only sessions available to public users. Left out, Waitwhile uses false.',
			),
		showBookings: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses false.'),
	}),
	'audits.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		locationId: id.optional().describe('Identifier of location'),
		event: z.string().optional().describe('Audit-entry event type'),
		type: z
			.enum([
				'ACCOUNT',
				'API_KEY',
				'CUSTOMER',
				'DATA-FIELD',
				'INVITE',
				'LOCATION',
				'MESSAGE',
				'MESSAGE-TEMPLATE',
				'PLUGIN',
				'REPORT_TEMPLATE',
				'REPORT_RUN',
				'RESOURCE',
				'SERVICE',
				'SHORTENED-LINK',
				'SURVEY',
				'SURVEY-ANSWER',
				'USER',
				'VISIT',
				'WEBHOOK',
			])
			.optional()
			.describe('Audit-entry entity type'),
		entityId: id.optional().describe('Identifier of object'),
		fromDate: instant.optional().describe('Date in ISO-8601 format'),
		toDate: instant.optional().describe('Date in ISO-8601 format'),
	}),
	'visits.listFreeSlots': z.strictObject({
		locationId: id.describe('Identifier of location'),
		fromDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		toDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		showOffHours: z.boolean().optional(),
		showRemoved: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses true.'),
		showPending: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses true.'),
		showDraft: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses false.'),
		showRejected: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses false.'),
		resourceIds: z.array(id).min(1).optional().describe('Resource identifiers'),
		serviceIds: z.array(id).min(1).optional().describe('Service identifiers'),
		showBookings: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses true.'),
		showServices: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses true.'),
		showDetails: z
			.boolean()
			.optional()
			.describe('Left out, Waitwhile uses true.'),
		ignoreVisitId: id.optional().describe('Identifier of visit'),
		serviceDuration: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.optional()
			.describe('Service duration in seconds'),
		showMinSpots: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Show slots with at least this many spots available'),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Show only booking slots available to public users. Left out, Waitwhile uses false.',
			),
		slotMode: z
			.enum(['DEFAULT', 'MANUAL'])
			.optional()
			.describe(
				'Toggle between the standard slot duration and the finer-grained duration (5-min) used for bookings with manual start time. Left out, Waitwhile uses DEFAULT.',
			),
		enableTracing: z
			.boolean()
			.optional()
			.describe('Enable availability tracing information in the response'),
	}),
	'customers.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		locationId: id.optional().describe('Identifier of location'),
		externalId: id
			.optional()
			.describe('External identifier, optionally provided by client'),
		fromDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
	}),
	'customers.create': z.strictObject({
		name: z.string().nullable().optional().describe('Name'),
		firstName: z
			.string()
			.nullable()
			.optional()
			.describe('First name of customer'),
		lastName: z
			.string()
			.nullable()
			.optional()
			.describe('Last name of customer'),
		phone: z
			.string()
			.nullable()
			.optional()
			.describe('Phone number in E.164 format'),
		email: z.string().nullable().optional().describe('Email address'),
		tags: z
			.array(z.string())
			.optional()
			.describe(
				'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
			),
		locationIds: z
			.array(id)
			.max(1200)
			.optional()
			.describe('Location identifiers'),
		metadata: map
			.nullable()
			.optional()
			.describe(
				'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
			),
		externalId: id
			.nullable()
			.optional()
			.describe(
				'External customer identifier, optionally provided by client. Will take priority over other contact info when deriving customerId',
			),
	}),
	'dataFields.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		externalId: id
			.optional()
			.describe('External identifier, optionally provided by client'),
		label: z.array(z.string()).max(30).min(1).optional(),
		locationId: z
			.array(id)
			.max(30)
			.min(1)
			.optional()
			.describe('Location identifiers'),
		q: z
			.string()
			.optional()
			.describe('Search query, prefix match on name or display name'),
	}),
	'dataFields.create': z.strictObject({
		displayName: z
			.string()
			.nullable()
			.optional()
			.describe('Display name used in customer facing pages'),
		description: z.string().optional(),
		photoUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
			),
		color: z
			.string()
			.nullable()
			.optional()
			.describe('Color code in any valid CSS format'),
		isActiveWaitlist: z
			.boolean()
			.optional()
			.describe('Flag to indicate if available for waitlist'),
		isActiveBooking: z
			.boolean()
			.optional()
			.describe('Flag to indicate if available for booking'),
		isActive: z.boolean().optional().describe('Flag to indicate if active'),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if available on public check-in (DEPRECATED, use "access" instead)',
			),
		externalId: id
			.nullable()
			.optional()
			.describe('External identifier, optionally provided by client'),
		access: z
			.enum(['PUBLIC', 'PUBLIC-DISPLAY', 'PRIVATE', 'HIDDEN'])
			.optional()
			.describe('Access mode for data-field'),
		order: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Order in the user interface, null means default order'),
		metadata: map
			.nullable()
			.optional()
			.describe(
				'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
			),
		type: z
			.enum(['RESOURCE', 'SERVICE', 'DATA-FIELD'])
			.optional()
			.describe('Left out, Waitwhile uses DATA-FIELD.'),
		isRequired: z.boolean().optional().describe('Flag to indicate if required'),
		isRequiredPublic: z
			.boolean()
			.optional()
			.describe('Flag to indicate if required in public pages'),
		inputType: z
			.enum([
				'TEXT',
				'TEXTAREA',
				'NUMBER',
				'CHOICE',
				'CHECKBOX',
				'DATE',
				'URL',
				'COLOR',
				'POLICY',
				'LEAD-TIME-ANCHOR-DATE',
			])
			.optional()
			.describe('Input form field type'),
		inputOptions: z
			.array(z.string())
			.min(1)
			.nullable()
			.optional()
			.describe('Available data-field values'),
		inputOptionsUrl: z
			.string()
			.nullable()
			.optional()
			.describe('URL to fetch available data-field options'),
		isMultiple: z
			.boolean()
			.optional()
			.describe('Flag to indicate if multiple choices is allowed'),
		placeholder: z
			.string()
			.nullable()
			.optional()
			.describe('Placeholder to show in input field'),
		showOtherOption: z
			.boolean()
			.nullable()
			.optional()
			.describe('Flag to indicate if other value is allowed'),
		validation: z
			.string()
			.nullable()
			.optional()
			.describe('Optional regular expression validation of input'),
		defaultValue: z
			.string()
			.nullable()
			.optional()
			.describe('Default value for field'),
		isSensitive: z
			.boolean()
			.optional()
			.describe('Flag to indicate if data is sensitive'),
		minValue: z.string().nullable().optional().describe('Min value for field'),
		maxValue: z.string().nullable().optional().describe('Max value for field'),
		supportedServiceIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Identifiers of supported services (not available for a category)',
			),
		addLocationIds: z.array(id).optional().describe('Unique identifiers'),
		removeLocationIds: z.array(id).optional().describe('Unique identifiers'),
		addSupportedServiceIds: z
			.array(id)
			.optional()
			.describe('Unique identifiers'),
		removeSupportedServiceIds: z
			.array(id)
			.optional()
			.describe('Unique identifiers'),
		i18n: map.nullable().optional().describe('Data-field localizations'),
		staffSelectionComponent: z
			.enum(['BUTTON', 'SELECT'])
			.nullable()
			.optional()
			.describe('Component type used by staff when selecting a value'),
		name: z.string().nullable().describe('Name'),
		locationIds: z.array(id).min(1).max(1200).describe('Location identifiers'),
	}),
	'invites.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		locationId: id.optional().describe('Identifier of location'),
	}),
	'invites.create': z.strictObject({
		sendInvitationEmail: z
			.boolean()
			.describe('Whether Waitwhile emails the invitation.'),
		name: z.string().describe('Name of user'),
		email: z.string().describe('Email address'),
		phone: z
			.string()
			.nullable()
			.optional()
			.describe('Phone number in E.164 format'),
		defaultLocationId: id
			.nullable()
			.optional()
			.describe('Identifier of location'),
		locationIds: z
			.array(id)
			.min(1)
			.max(1200)
			.optional()
			.describe('Location identifiers'),
		roles: z
			.array(z.string())
			.min(1)
			.max(10)
			.optional()
			.describe('User roles for invite'),
		resourceId: id.nullable().optional().describe('Identifier of resource'),
	}),
	'locations.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		externalId: id
			.optional()
			.describe('External identifier, optionally provided by client'),
		countryCode: z.string().optional().describe('Country code'),
	}),
	'locations.create': z.strictObject({
		copyLocationId: id.optional().describe('Identifier of location'),
		includeUsers: z
			.boolean()
			.optional()
			.describe('Whether to copy the users of copyLocationId too.'),
		includeResources: z
			.union([z.boolean(), z.enum(['NONE', 'ASSIGN', 'COPY'])])
			.optional()
			.describe(
				'Whether to copy the resources of copyLocationId too. Left out, Waitwhile uses NONE.',
			),
		includeServices: z
			.union([z.boolean(), z.enum(['NONE', 'ASSIGN', 'COPY'])])
			.optional()
			.describe(
				'Whether to copy the services of copyLocationId too. Left out, Waitwhile uses NONE.',
			),
		includeDataFields: z
			.union([z.boolean(), z.enum(['NONE', 'ASSIGN', 'COPY'])])
			.optional()
			.describe(
				'Whether to copy the data fields of copyLocationId too. Left out, Waitwhile uses NONE.',
			),
		includeLabels: z
			.boolean()
			.optional()
			.describe('Whether to copy the labels of copyLocationId too.'),
		makeDefault: z
			.boolean()
			.optional()
			.describe('Whether the new location becomes the standard one.'),
		address: address1Input.nullable().optional(),
		allowEstWaitToExceedHours: z
			.boolean()
			.optional()
			.describe(
				'Allow estimated wait to exceed location hours, if false estimated wait will be set to N/A when outside of hours',
			),
		assignedPlugins: z.array(model34Input).nullable().optional(),
		bookingAllowOverbooking: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if logged-in users are allowed to overbook slots',
			),
		bookingHours: hoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		bookingHoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format, max 180 dates allowed'),
		bookingRejectUnknownCustomers: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if only existing customers may schedule a booking',
			),
		bookingSlotColor: z
			.enum(['DEFAULT', 'RESOURCE', 'SERVICE'])
			.nullable()
			.optional(),
		bookingWaitlistOrder: z.enum(['FIRST', 'LAST']).optional(),
		businessName: z
			.string()
			.optional()
			.describe('Name of company or organization'),
		businessType: z
			.enum([
				'ANIMAL',
				'APP',
				'AUTOMOTIVE',
				'BAR',
				'CAFE',
				'DENTAL',
				'DOCTOR',
				'FINANCE',
				'ENTERTAINMENT',
				'EVENT',
				'GOVERNMENT',
				'HAIRDRESSER',
				'HEALTH',
				'INDIVIDUAL',
				'IT',
				'LEGAL',
				'LODGING',
				'LOGISTICS',
				'OTHER',
				'PHARMACY',
				'REAL-ESTATE',
				'RENTAL',
				'RESTAURANT',
				'RETAIL',
				'SALON',
				'SCHOOL',
				'SPA',
				'TRAVEL',
			])
			.optional()
			.describe('Type of business or organization (DEPRECATED)'),
		coordinates: coordinates1Input.optional(),
		currency: z
			.string()
			.nullable()
			.optional()
			.describe('Currency in ISO 4217 format'),
		customerSearchMethod: z.enum(['TYPEAHEAD', 'EXPLICIT']).optional(),
		customerSessionOverlapMode: z
			.enum(['ALLOW', 'DISALLOW', 'WARN'])
			.optional(),
		defaultNumServers: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.nullable()
			.optional()
			.describe('Default number of servers'),
		defaultVisitOrderValue: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe('Default order value per served visit'),
		defaultServeDuration: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Default serve duration for serving one visit'),
		displayName: z
			.string()
			.nullable()
			.optional()
			.describe('Display name used in customer facing pages'),
		email: z.string().nullable().optional().describe('Email address'),
		emailReplyToAddress: z
			.string()
			.optional()
			.describe('Email reply-to address, in addition to default reply-to'),
		enableResourceAutoAway: z
			.boolean()
			.optional()
			.describe(
				'Automatically set all location resources as away at midnight (per location timezone)',
			),
		enableResourceAwayAtLogout: z
			.boolean()
			.optional()
			.describe('Automatically set resources as away when they log out'),
		expiryRules: visitExpiryRulesInput
			.nullable()
			.optional()
			.describe('Rules for auto completing and expiring visits'),
		externalCustomerIdValidation: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Optional regular expression validation of external customer id',
			),
		goals: z.array(goalMetricTargetPairInput).optional().describe('Goals'),
		addGoals: z.array(goalMetricTargetPairInput).optional().describe('Goals'),
		removeGoals: z
			.array(goalMetricTargetPairInput)
			.optional()
			.describe('Goals'),
		hours: hoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		hoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format, max 180 dates allowed'),
		i18n: map.nullable().optional().describe('Location localizations'),
		isActive: z.boolean().optional().describe('Flag to indicate if active'),
		isForceClosed: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if waitlist is closed overriding other settings',
			),
		isForceOpen: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if waitlist is open overriding other settings',
			),
		isGoogleWaitlist: z
			.boolean()
			.optional()
			.describe('Flag to indicate if available on RwG'),
		isMaxCapacityActive: z
			.boolean()
			.optional()
			.describe('Flag to indicate if capacity management is enabled'),
		isPublicBooking: z
			.boolean()
			.optional()
			.describe('Flag to indicate if booking check-in is open to public'),
		isPublicCheckIn: z
			.boolean()
			.optional()
			.describe('Flag to indicate if waitlist check-in is open to public'),
		isPublicIndexed: z
			.boolean()
			.optional()
			.describe('Flag to indicate if location is indexable by search engines'),
		isPublicSearch: z
			.boolean()
			.optional()
			.describe('Flag to indicate if location is searchable'),
		isPublicWaitlist: z
			.boolean()
			.optional()
			.describe('Flag to indicate if waitlist is open to public'),
		logoUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'URL to logo image or (only if creating/updating) image contained in Base64-encoded data URI',
			),
		publicLogoUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'URL to public-facing location logo or (only if creating/updating) image contained in Base64-encoded data URI',
			),
		labels: z
			.array(labelNameValuePairInput)
			.max(10)
			.optional()
			.describe('Labels'),
		addLabels: z
			.array(labelNameValuePairInput)
			.max(10)
			.optional()
			.describe('Labels'),
		removeLabels: z
			.array(labelNameValuePairInput)
			.max(10)
			.optional()
			.describe('Labels'),
		maxPartySize: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.nullable()
			.optional()
			.describe('Max party size'),
		maxPartySizeBookings: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.nullable()
			.optional()
			.describe('Max party size for bookings'),
		maxServing: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Max number of parties allowed in SERVING state'),
		maxServingActive: z
			.boolean()
			.optional()
			.describe('Flag to indicate if max serving is enforced'),
		maxServingIncludeUpcoming: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if upcoming bookings and sessions should prompt a warning when serving a visit',
			),
		maxWaiting: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Max number of parties allowed in WAITING state'),
		maxWaitingActive: z
			.boolean()
			.optional()
			.describe('Flag to indicate if max waiting is enforced'),
		metadata: map
			.nullable()
			.optional()
			.describe(
				'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
			),
		openWaitlistOnlyAtMaxCapacity: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if waitlist should only be opened at max capacity',
			),
		phone: z
			.string()
			.nullable()
			.optional()
			.describe('Phone number in E.164 format'),
		publicLocales: z
			.array(
				z.enum([
					'ca-AD',
					'ar-AE',
					'ps-AF',
					'tk-AF',
					'uz-AF',
					'en-AG',
					'en-AI',
					'sq-AL',
					'hy-AM',
					'pt-AO',
					'en-AQ',
					'ru-AQ',
					'gn-AR',
					'es-AR',
					'en-AS',
					'sm-AS',
					'de-AT',
					'en-AU',
					'nl-AW',
					'pa-AW',
					'sv-AX',
					'az-AZ',
					'bs-BA',
					'hr-BA',
					'sr-BA',
					'en-BB',
					'bn-BD',
					'de-BE',
					'fr-BE',
					'nl-BE',
					'fr-BF',
					'ff-BF',
					'bg-BG',
					'ar-BH',
					'fr-BI',
					'rn-BI',
					'fr-BJ',
					'fr-BL',
					'en-BM',
					'ms-BN',
					'ay-BO',
					'qu-BO',
					'es-BO',
					'nl-BQ',
					'pt-BR',
					'en-BS',
					'dz-BT',
					'nn-BV',
					'nb-BV',
					'no-BV',
					'en-BW',
					'tn-BW',
					'be-BY',
					'ru-BY',
					'en-BZ',
					'es-BZ',
					'en-CA',
					'fr-CA',
					'en-CC',
					'fr-CD',
					'kg-CD',
					'ln-CD',
					'lu-CD',
					'sw-CD',
					'fr-CF',
					'sg-CF',
					'fr-CG',
					'ln-CG',
					'de-CH',
					'fr-CH',
					'it-CH',
					'rm-CH',
					'fr-CI',
					'en-CK',
					'rar-CK',
					'es-CL',
					'en-CM',
					'fr-CM',
					'zh-CN',
					'es-CO',
					'es-CR',
					'es-CU',
					'pt-CV',
					'en-CW',
					'nl-CW',
					'pa-CW',
					'en-CX',
					'el-CY',
					'hy-CY',
					'tr-CY',
					'cs-CZ',
					'sk-CZ',
					'de-DE',
					'ar-DJ',
					'fr-DJ',
					'da-DK',
					'en-DM',
					'es-DO',
					'ar-DZ',
					'es-EC',
					'et-EE',
					'ar-EG',
					'es-EH',
					'aa-ER',
					'ar-ER',
					'byn-ER',
					'en-ER',
					'kun-ER',
					'nrb-ER',
					'ssy-ER',
					'tig-ER',
					'ti-ER',
					'ca-ES',
					'es-ES',
					'eu-ES',
					'am-ET',
					'fi-FI',
					'sv-FI',
					'en-FJ',
					'fj-FJ',
					'hif-FJ',
					'rtm-FJ',
					'en-FK',
					'en-FM',
					'fo-FO',
					'fr-FR',
					'fr-GA',
					'en-GB',
					'en-GD',
					'ka-GE',
					'fr-GF',
					'en-GG',
					'fr-GG',
					'en-GH',
					'en-GI',
					'kl-GL',
					'en-GM',
					'fr-GN',
					'ff-GN',
					'fr-GP',
					'fan-GQ',
					'fr-GQ',
					'pt-GQ',
					'es-GQ',
					'el-GR',
					'en-GS',
					'es-GT',
					'ch-GU',
					'en-GU',
					'es-GU',
					'pt-GW',
					'en-GY',
					'en-HK',
					'zh-HK',
					'en-HM',
					'es-HN',
					'hr-HR',
					'fr-HT',
					'ht-HT',
					'hu-HU',
					'id-ID',
					'en-IE',
					'ga-IE',
					'ar-IL',
					'he-IL',
					'en-IM',
					'gv-IM',
					'en-IN',
					'hi-IN',
					'en-IO',
					'ar-IQ',
					'ku-IQ',
					'fa-IR',
					'is-IS',
					'it-IT',
					'en-JE',
					'fr-JE',
					'en-JM',
					'ar-JO',
					'ja-JP',
					'en-KE',
					'sw-KE',
					'ky-KG',
					'ru-KG',
					'km-KH',
					'en-KI',
					'ar-KM',
					'fr-KM',
					'en-KN',
					'ko-KP',
					'ko-KR',
					'ar-KW',
					'en-KY',
					'kk-KZ',
					'ru-KZ',
					'lo-LA',
					'ar-LB',
					'fr-LB',
					'en-LC',
					'de-LI',
					'si-LK',
					'ta-LK',
					'en-LR',
					'en-LS',
					'st-LS',
					'lt-LT',
					'de-LU',
					'fr-LU',
					'lb-LU',
					'lv-LV',
					'ar-LY',
					'ar-MA',
					'fr-MC',
					'ro-MD',
					'bs-ME',
					'hr-ME',
					'sq-ME',
					'sr-ME',
					'en-MF',
					'fr-MF',
					'nl-MF',
					'fr-MG',
					'mg-MG',
					'en-MH',
					'mh-MH',
					'mk-MK',
					'fr-ML',
					'my-MM',
					'mn-MN',
					'pt-MO',
					'zh-MO',
					'ch-MP',
					'en-MP',
					'fr-MQ',
					'ar-MR',
					'en-MS',
					'en-MT',
					'mt-MT',
					'en-MU',
					'dv-MV',
					'en-MW',
					'ny-MW',
					'es-MX',
					'ms-MY',
					'pt-MZ',
					'af-NA',
					'en-NA',
					'fr-NC',
					'fr-NE',
					'en-NF',
					'en-NG',
					'es-NI',
					'nl-NL',
					'nn-NO',
					'nb-NO',
					'no-NO',
					'ne-NP',
					'en-NR',
					'na-NR',
					'en-NU',
					'en-NZ',
					'mi-NZ',
					'ar-OM',
					'es-PA',
					'es-PE',
					'fr-PF',
					'en-PG',
					'en-PH',
					'en-PK',
					'ur-PK',
					'pl-PL',
					'fr-PM',
					'en-PN',
					'en-PR',
					'es-PR',
					'ar-PS',
					'pt-PT',
					'en-PW',
					'gn-PY',
					'es-PY',
					'ar-QA',
					'fr-RE',
					'ro-RO',
					'sr-RS',
					'ru-RU',
					'en-RW',
					'fr-RW',
					'rw-RW',
					'ar-SA',
					'en-SB',
					'en-SC',
					'fr-SC',
					'ar-SD',
					'en-SD',
					'sv-SE',
					'en-SG',
					'ms-SG',
					'ta-SG',
					'zh-SG',
					'en-SH',
					'sl-SI',
					'no-SJ',
					'sk-SK',
					'en-SL',
					'it-SM',
					'fr-SN',
					'ar-SO',
					'so-SO',
					'nl-SR',
					'en-SS',
					'pt-ST',
					'es-SV',
					'en-SX',
					'nl-SX',
					'ar-SY',
					'en-SZ',
					'ss-SZ',
					'en-TC',
					'ar-TD',
					'fr-TD',
					'fr-TF',
					'fr-TG',
					'th-TH',
					'ru-TJ',
					'tg-TJ',
					'en-TK',
					'pt-TL',
					'ru-TM',
					'tk-TM',
					'ar-TN',
					'en-TO',
					'to-TO',
					'tr-TR',
					'en-TT',
					'en-TV',
					'zh-TW',
					'en-TZ',
					'sw-TZ',
					'uk-UA',
					'en-UG',
					'sw-UG',
					'en-UM',
					'en-US',
					'es-UY',
					'ru-UZ',
					'uz-UZ',
					'de-VA',
					'fr-VA',
					'it-VA',
					'la-VA',
					'en-VC',
					'es-VE',
					'en-VG',
					'en-VI',
					'vi-VN',
					'bi-VU',
					'en-VU',
					'fr-VU',
					'fr-WF',
					'en-WS',
					'sm-WS',
					'sq-XK',
					'sr-XK',
					'ar-YE',
					'fr-YT',
					'af-ZA',
					'en-ZA',
					'nr-ZA',
					'st-ZA',
					'ss-ZA',
					'tn-ZA',
					'ts-ZA',
					've-ZA',
					'xh-ZA',
					'zu-ZA',
					'en-ZM',
					'en-ZW',
					'nd-ZW',
					'sn-ZW',
				]),
			)
			.min(1)
			.max(50)
			.optional()
			.describe('Locales available to choose from on public pages'),
		publicRegistrationHeaderContent: z
			.enum(['LOCATION_LOGO', 'ACCOUNT_NAME', 'LOCATION_NAME', 'NONE'])
			.optional(),
		publicTheme: publicThemeInput
			.nullable()
			.optional()
			.describe('Custom theme values used by public pages'),
		recaptchaIpAllowlist: z
			.array(z.string())
			.nullable()
			.optional()
			.describe(
				'IP addresses or CIDRs that are allowed to bypass recaptcha checks in public check-in',
			),
		recaptchaMinScore: z
			.number()
			.min(-1)
			.max(1)
			.nullable()
			.optional()
			.describe(
				'Required recaptcha score in public check-in, set to -1 to disable recaptcha check',
			),
		replyTriggers: z
			.array(replyTriggerInput)
			.max(4)
			.nullable()
			.optional()
			.describe('Reply triggers for incoming messages'),
		resourceCategoryDisplay: z
			.enum(['LIST', 'GROUPED', 'SEPARATED', 'CATEGORY-FIRST'])
			.nullable()
			.optional(),
		resourceCategoryOpenState: z
			.enum(['OPEN_FIRST', 'OPEN_NONE', 'OPEN_ALL'])
			.optional(),
		resourceItemLayout: z.enum(['LIST', 'CARD']).optional(),
		savedReplies: z
			.array(savedReplyInput)
			.max(20)
			.nullable()
			.optional()
			.describe('Saved message reply templates'),
		serviceCategoryDisplay: z
			.enum(['LIST', 'GROUPED', 'SEPARATED', 'CATEGORY-FIRST'])
			.nullable()
			.optional(),
		serviceCategoryOpenState: z
			.enum(['OPEN_FIRST', 'OPEN_NONE', 'OPEN_ALL'])
			.optional(),
		serviceItemLayout: z.enum(['LIST', 'CARD']).optional(),
		showEmailQrCode: z
			.boolean()
			.optional()
			.describe('Show QR code in visit email messages'),
		signUpTriggers: z
			.array(signUpTriggerInput)
			.max(1)
			.nullable()
			.optional()
			.describe('Sign up triggers for incoming messages'),
		smsSignupAction: z.enum(['ADD_TO_WAITLIST', 'SEND_MESSAGE']).optional(),
		theme: z
			.enum([
				'white',
				'black',
				'red',
				'blue',
				'green',
				'yellow',
				'brown',
				'purple',
				'pink',
				'custom',
			])
			.nullable()
			.optional()
			.describe('Preset theme for public pages'),
		ticketPrefix: z.string().optional().describe('Short string'),
		ticketPrefixMode: z.enum(['STATIC', 'SERVICE']).optional(),
		timezone: z
			.enum([
				'Africa/Abidjan',
				'Africa/Accra',
				'Africa/Addis_Ababa',
				'Africa/Algiers',
				'Africa/Asmara',
				'Africa/Asmera',
				'Africa/Bamako',
				'Africa/Bangui',
				'Africa/Banjul',
				'Africa/Bissau',
				'Africa/Blantyre',
				'Africa/Brazzaville',
				'Africa/Bujumbura',
				'Africa/Cairo',
				'Africa/Casablanca',
				'Africa/Ceuta',
				'Africa/Conakry',
				'Africa/Dakar',
				'Africa/Dar_es_Salaam',
				'Africa/Djibouti',
				'Africa/Douala',
				'Africa/El_Aaiun',
				'Africa/Freetown',
				'Africa/Gaborone',
				'Africa/Harare',
				'Africa/Johannesburg',
				'Africa/Juba',
				'Africa/Kampala',
				'Africa/Khartoum',
				'Africa/Kigali',
				'Africa/Kinshasa',
				'Africa/Lagos',
				'Africa/Libreville',
				'Africa/Lome',
				'Africa/Luanda',
				'Africa/Lubumbashi',
				'Africa/Lusaka',
				'Africa/Malabo',
				'Africa/Maputo',
				'Africa/Maseru',
				'Africa/Mbabane',
				'Africa/Mogadishu',
				'Africa/Monrovia',
				'Africa/Nairobi',
				'Africa/Ndjamena',
				'Africa/Niamey',
				'Africa/Nouakchott',
				'Africa/Ouagadougou',
				'Africa/Porto-Novo',
				'Africa/Sao_Tome',
				'Africa/Timbuktu',
				'Africa/Tripoli',
				'Africa/Tunis',
				'Africa/Windhoek',
				'America/Adak',
				'America/Anchorage',
				'America/Anguilla',
				'America/Antigua',
				'America/Araguaina',
				'America/Argentina/Buenos_Aires',
				'America/Argentina/Catamarca',
				'America/Argentina/ComodRivadavia',
				'America/Argentina/Cordoba',
				'America/Argentina/Jujuy',
				'America/Argentina/La_Rioja',
				'America/Argentina/Mendoza',
				'America/Argentina/Rio_Gallegos',
				'America/Argentina/Salta',
				'America/Argentina/San_Juan',
				'America/Argentina/San_Luis',
				'America/Argentina/Tucuman',
				'America/Argentina/Ushuaia',
				'America/Aruba',
				'America/Asuncion',
				'America/Atikokan',
				'America/Atka',
				'America/Bahia',
				'America/Bahia_Banderas',
				'America/Barbados',
				'America/Belem',
				'America/Belize',
				'America/Blanc-Sablon',
				'America/Boa_Vista',
				'America/Bogota',
				'America/Boise',
				'America/Buenos_Aires',
				'America/Cambridge_Bay',
				'America/Campo_Grande',
				'America/Cancun',
				'America/Caracas',
				'America/Catamarca',
				'America/Cayenne',
				'America/Cayman',
				'America/Chicago',
				'America/Chihuahua',
				'America/Ciudad_Juarez',
				'America/Coral_Harbour',
				'America/Cordoba',
				'America/Costa_Rica',
				'America/Coyhaique',
				'America/Creston',
				'America/Cuiaba',
				'America/Curacao',
				'America/Danmarkshavn',
				'America/Dawson',
				'America/Dawson_Creek',
				'America/Denver',
				'America/Detroit',
				'America/Dominica',
				'America/Edmonton',
				'America/Eirunepe',
				'America/El_Salvador',
				'America/Ensenada',
				'America/Fort_Nelson',
				'America/Fort_Wayne',
				'America/Fortaleza',
				'America/Glace_Bay',
				'America/Godthab',
				'America/Goose_Bay',
				'America/Grand_Turk',
				'America/Grenada',
				'America/Guadeloupe',
				'America/Guatemala',
				'America/Guayaquil',
				'America/Guyana',
				'America/Halifax',
				'America/Havana',
				'America/Hermosillo',
				'America/Indiana/Indianapolis',
				'America/Indiana/Knox',
				'America/Indiana/Marengo',
				'America/Indiana/Petersburg',
				'America/Indiana/Tell_City',
				'America/Indiana/Vevay',
				'America/Indiana/Vincennes',
				'America/Indiana/Winamac',
				'America/Indianapolis',
				'America/Inuvik',
				'America/Iqaluit',
				'America/Jamaica',
				'America/Jujuy',
				'America/Juneau',
				'America/Kentucky/Louisville',
				'America/Kentucky/Monticello',
				'America/Knox_IN',
				'America/Kralendijk',
				'America/La_Paz',
				'America/Lima',
				'America/Los_Angeles',
				'America/Louisville',
				'America/Lower_Princes',
				'America/Maceio',
				'America/Managua',
				'America/Manaus',
				'America/Marigot',
				'America/Martinique',
				'America/Matamoros',
				'America/Mazatlan',
				'America/Mendoza',
				'America/Menominee',
				'America/Merida',
				'America/Metlakatla',
				'America/Mexico_City',
				'America/Miquelon',
				'America/Moncton',
				'America/Monterrey',
				'America/Montevideo',
				'America/Montreal',
				'America/Montserrat',
				'America/Nassau',
				'America/New_York',
				'America/Nipigon',
				'America/Nome',
				'America/Noronha',
				'America/North_Dakota/Beulah',
				'America/North_Dakota/Center',
				'America/North_Dakota/New_Salem',
				'America/Nuuk',
				'America/Ojinaga',
				'America/Panama',
				'America/Pangnirtung',
				'America/Paramaribo',
				'America/Phoenix',
				'America/Port-au-Prince',
				'America/Port_of_Spain',
				'America/Porto_Acre',
				'America/Porto_Velho',
				'America/Puerto_Rico',
				'America/Punta_Arenas',
				'America/Rainy_River',
				'America/Rankin_Inlet',
				'America/Recife',
				'America/Regina',
				'America/Resolute',
				'America/Rio_Branco',
				'America/Rosario',
				'America/Santa_Isabel',
				'America/Santarem',
				'America/Santiago',
				'America/Santo_Domingo',
				'America/Sao_Paulo',
				'America/Scoresbysund',
				'America/Shiprock',
				'America/Sitka',
				'America/St_Barthelemy',
				'America/St_Johns',
				'America/St_Kitts',
				'America/St_Lucia',
				'America/St_Thomas',
				'America/St_Vincent',
				'America/Swift_Current',
				'America/Tegucigalpa',
				'America/Thule',
				'America/Thunder_Bay',
				'America/Tijuana',
				'America/Toronto',
				'America/Tortola',
				'America/Vancouver',
				'America/Virgin',
				'America/Whitehorse',
				'America/Winnipeg',
				'America/Yakutat',
				'America/Yellowknife',
				'Antarctica/Casey',
				'Antarctica/Davis',
				'Antarctica/DumontDUrville',
				'Antarctica/Macquarie',
				'Antarctica/Mawson',
				'Antarctica/McMurdo',
				'Antarctica/Palmer',
				'Antarctica/Rothera',
				'Antarctica/South_Pole',
				'Antarctica/Syowa',
				'Antarctica/Troll',
				'Antarctica/Vostok',
				'Arctic/Longyearbyen',
				'Asia/Aden',
				'Asia/Almaty',
				'Asia/Amman',
				'Asia/Anadyr',
				'Asia/Aqtau',
				'Asia/Aqtobe',
				'Asia/Ashgabat',
				'Asia/Ashkhabad',
				'Asia/Atyrau',
				'Asia/Baghdad',
				'Asia/Bahrain',
				'Asia/Baku',
				'Asia/Bangkok',
				'Asia/Barnaul',
				'Asia/Beirut',
				'Asia/Bishkek',
				'Asia/Brunei',
				'Asia/Calcutta',
				'Asia/Chita',
				'Asia/Choibalsan',
				'Asia/Chongqing',
				'Asia/Chungking',
				'Asia/Colombo',
				'Asia/Dacca',
				'Asia/Damascus',
				'Asia/Dhaka',
				'Asia/Dili',
				'Asia/Dubai',
				'Asia/Dushanbe',
				'Asia/Famagusta',
				'Asia/Gaza',
				'Asia/Harbin',
				'Asia/Hebron',
				'Asia/Ho_Chi_Minh',
				'Asia/Hong_Kong',
				'Asia/Hovd',
				'Asia/Irkutsk',
				'Asia/Istanbul',
				'Asia/Jakarta',
				'Asia/Jayapura',
				'Asia/Jerusalem',
				'Asia/Kabul',
				'Asia/Kamchatka',
				'Asia/Karachi',
				'Asia/Kashgar',
				'Asia/Kathmandu',
				'Asia/Katmandu',
				'Asia/Khandyga',
				'Asia/Kolkata',
				'Asia/Krasnoyarsk',
				'Asia/Kuala_Lumpur',
				'Asia/Kuching',
				'Asia/Kuwait',
				'Asia/Macao',
				'Asia/Macau',
				'Asia/Magadan',
				'Asia/Makassar',
				'Asia/Manila',
				'Asia/Muscat',
				'Asia/Nicosia',
				'Asia/Novokuznetsk',
				'Asia/Novosibirsk',
				'Asia/Omsk',
				'Asia/Oral',
				'Asia/Phnom_Penh',
				'Asia/Pontianak',
				'Asia/Pyongyang',
				'Asia/Qatar',
				'Asia/Qostanay',
				'Asia/Qyzylorda',
				'Asia/Rangoon',
				'Asia/Riyadh',
				'Asia/Saigon',
				'Asia/Sakhalin',
				'Asia/Samarkand',
				'Asia/Seoul',
				'Asia/Shanghai',
				'Asia/Singapore',
				'Asia/Srednekolymsk',
				'Asia/Taipei',
				'Asia/Tashkent',
				'Asia/Tbilisi',
				'Asia/Tehran',
				'Asia/Tel_Aviv',
				'Asia/Thimbu',
				'Asia/Thimphu',
				'Asia/Tokyo',
				'Asia/Tomsk',
				'Asia/Ujung_Pandang',
				'Asia/Ulaanbaatar',
				'Asia/Ulan_Bator',
				'Asia/Urumqi',
				'Asia/Ust-Nera',
				'Asia/Vientiane',
				'Asia/Vladivostok',
				'Asia/Yakutsk',
				'Asia/Yangon',
				'Asia/Yekaterinburg',
				'Asia/Yerevan',
				'Atlantic/Azores',
				'Atlantic/Bermuda',
				'Atlantic/Canary',
				'Atlantic/Cape_Verde',
				'Atlantic/Faeroe',
				'Atlantic/Faroe',
				'Atlantic/Jan_Mayen',
				'Atlantic/Madeira',
				'Atlantic/Reykjavik',
				'Atlantic/South_Georgia',
				'Atlantic/St_Helena',
				'Atlantic/Stanley',
				'Australia/ACT',
				'Australia/Adelaide',
				'Australia/Brisbane',
				'Australia/Broken_Hill',
				'Australia/Canberra',
				'Australia/Currie',
				'Australia/Darwin',
				'Australia/Eucla',
				'Australia/Hobart',
				'Australia/LHI',
				'Australia/Lindeman',
				'Australia/Lord_Howe',
				'Australia/Melbourne',
				'Australia/NSW',
				'Australia/North',
				'Australia/Perth',
				'Australia/Queensland',
				'Australia/South',
				'Australia/Sydney',
				'Australia/Tasmania',
				'Australia/Victoria',
				'Australia/West',
				'Australia/Yancowinna',
				'Brazil/Acre',
				'Brazil/DeNoronha',
				'Brazil/East',
				'Brazil/West',
				'CET',
				'CST6CDT',
				'Canada/Atlantic',
				'Canada/Central',
				'Canada/Eastern',
				'Canada/Mountain',
				'Canada/Newfoundland',
				'Canada/Pacific',
				'Canada/Saskatchewan',
				'Canada/Yukon',
				'Chile/Continental',
				'Chile/EasterIsland',
				'Cuba',
				'EET',
				'EST',
				'EST5EDT',
				'Egypt',
				'Eire',
				'Etc/GMT',
				'Etc/GMT+0',
				'Etc/GMT+1',
				'Etc/GMT+10',
				'Etc/GMT+11',
				'Etc/GMT+12',
				'Etc/GMT+2',
				'Etc/GMT+3',
				'Etc/GMT+4',
				'Etc/GMT+5',
				'Etc/GMT+6',
				'Etc/GMT+7',
				'Etc/GMT+8',
				'Etc/GMT+9',
				'Etc/GMT-0',
				'Etc/GMT-1',
				'Etc/GMT-10',
				'Etc/GMT-11',
				'Etc/GMT-12',
				'Etc/GMT-13',
				'Etc/GMT-14',
				'Etc/GMT-2',
				'Etc/GMT-3',
				'Etc/GMT-4',
				'Etc/GMT-5',
				'Etc/GMT-6',
				'Etc/GMT-7',
				'Etc/GMT-8',
				'Etc/GMT-9',
				'Etc/GMT0',
				'Etc/Greenwich',
				'Etc/UCT',
				'Etc/UTC',
				'Etc/Universal',
				'Etc/Zulu',
				'Europe/Amsterdam',
				'Europe/Andorra',
				'Europe/Astrakhan',
				'Europe/Athens',
				'Europe/Belfast',
				'Europe/Belgrade',
				'Europe/Berlin',
				'Europe/Bratislava',
				'Europe/Brussels',
				'Europe/Bucharest',
				'Europe/Budapest',
				'Europe/Busingen',
				'Europe/Chisinau',
				'Europe/Copenhagen',
				'Europe/Dublin',
				'Europe/Gibraltar',
				'Europe/Guernsey',
				'Europe/Helsinki',
				'Europe/Isle_of_Man',
				'Europe/Istanbul',
				'Europe/Jersey',
				'Europe/Kaliningrad',
				'Europe/Kiev',
				'Europe/Kirov',
				'Europe/Kyiv',
				'Europe/Lisbon',
				'Europe/Ljubljana',
				'Europe/London',
				'Europe/Luxembourg',
				'Europe/Madrid',
				'Europe/Malta',
				'Europe/Mariehamn',
				'Europe/Minsk',
				'Europe/Monaco',
				'Europe/Moscow',
				'Europe/Nicosia',
				'Europe/Oslo',
				'Europe/Paris',
				'Europe/Podgorica',
				'Europe/Prague',
				'Europe/Riga',
				'Europe/Rome',
				'Europe/Samara',
				'Europe/San_Marino',
				'Europe/Sarajevo',
				'Europe/Saratov',
				'Europe/Simferopol',
				'Europe/Skopje',
				'Europe/Sofia',
				'Europe/Stockholm',
				'Europe/Tallinn',
				'Europe/Tirane',
				'Europe/Tiraspol',
				'Europe/Ulyanovsk',
				'Europe/Uzhgorod',
				'Europe/Vaduz',
				'Europe/Vatican',
				'Europe/Vienna',
				'Europe/Vilnius',
				'Europe/Volgograd',
				'Europe/Warsaw',
				'Europe/Zagreb',
				'Europe/Zaporozhye',
				'Europe/Zurich',
				'GB',
				'GB-Eire',
				'GMT',
				'GMT+0',
				'GMT-0',
				'GMT0',
				'Greenwich',
				'HST',
				'Hongkong',
				'Iceland',
				'Indian/Antananarivo',
				'Indian/Chagos',
				'Indian/Christmas',
				'Indian/Cocos',
				'Indian/Comoro',
				'Indian/Kerguelen',
				'Indian/Mahe',
				'Indian/Maldives',
				'Indian/Mauritius',
				'Indian/Mayotte',
				'Indian/Reunion',
				'Iran',
				'Israel',
				'Jamaica',
				'Japan',
				'Kwajalein',
				'Libya',
				'MET',
				'MST',
				'MST7MDT',
				'Mexico/BajaNorte',
				'Mexico/BajaSur',
				'Mexico/General',
				'NZ',
				'NZ-CHAT',
				'Navajo',
				'PRC',
				'PST8PDT',
				'Pacific/Apia',
				'Pacific/Auckland',
				'Pacific/Bougainville',
				'Pacific/Chatham',
				'Pacific/Chuuk',
				'Pacific/Easter',
				'Pacific/Efate',
				'Pacific/Enderbury',
				'Pacific/Fakaofo',
				'Pacific/Fiji',
				'Pacific/Funafuti',
				'Pacific/Galapagos',
				'Pacific/Gambier',
				'Pacific/Guadalcanal',
				'Pacific/Guam',
				'Pacific/Honolulu',
				'Pacific/Johnston',
				'Pacific/Kanton',
				'Pacific/Kiritimati',
				'Pacific/Kosrae',
				'Pacific/Kwajalein',
				'Pacific/Majuro',
				'Pacific/Marquesas',
				'Pacific/Midway',
				'Pacific/Nauru',
				'Pacific/Niue',
				'Pacific/Norfolk',
				'Pacific/Noumea',
				'Pacific/Pago_Pago',
				'Pacific/Palau',
				'Pacific/Pitcairn',
				'Pacific/Pohnpei',
				'Pacific/Ponape',
				'Pacific/Port_Moresby',
				'Pacific/Rarotonga',
				'Pacific/Saipan',
				'Pacific/Samoa',
				'Pacific/Tahiti',
				'Pacific/Tarawa',
				'Pacific/Tongatapu',
				'Pacific/Truk',
				'Pacific/Wake',
				'Pacific/Wallis',
				'Pacific/Yap',
				'Poland',
				'Portugal',
				'ROC',
				'ROK',
				'Singapore',
				'Turkey',
				'UCT',
				'US/Alaska',
				'US/Aleutian',
				'US/Arizona',
				'US/Central',
				'US/East-Indiana',
				'US/Eastern',
				'US/Hawaii',
				'US/Indiana-Starke',
				'US/Michigan',
				'US/Mountain',
				'US/Pacific',
				'US/Samoa',
				'UTC',
				'Universal',
				'W-SU',
				'WET',
				'Zulu',
			])
			.optional()
			.describe('Timezone in IANA continent/city format'),
		visitLockDisabled: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if location lock is disabled when creating or updating visits',
			),
		visitQrCodeAction: z
			.enum(['SHOW-PUBLIC', 'SHOW-APP', 'SERVE-APP'])
			.optional()
			.describe('Action URL to encode in QR code'),
		quickVisitRules: quickVisitRulesInput
			.nullable()
			.optional()
			.describe(
				'Rules for what fields are required when serving a quick visit',
			),
		visitRules: open
			.optional()
			.describe('Send it in the form the matching read shows.'),
		visitSteps: visitStepsInput.nullable().optional(),
		visitTagRules: z
			.array(visitTagRuleInput)
			.max(3)
			.nullable()
			.optional()
			.describe('Rules for automatically add tags to visits, like prioritized'),
		waitlistHours: hoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		waitlistHoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format, max 180 dates allowed'),
		waitlistRejectUnknownCustomers: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if only existing customers may add themselves to waitlists',
			),
		website: z.string().nullable().optional().describe('Public website'),
		customStyleUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'URL with http or https protocol, disallow private IP addresses',
			),
		externalId: id
			.optional()
			.describe(
				'An optional property to use for storing an ID for the location that is manages by some external system',
			),
		publicStyleUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Public stylesheet URL or (only if creating/updating) stylesheet contained in Base64-encoded data URI',
			),
		shortName: z.string().optional().describe('Short name for use in URLs'),
		name: z.string().describe('Name'),
	}),
	'locationStatus.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
	}),
	'messages.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		locationId: id.optional().describe('Identifier of location'),
		state: z
			.enum([
				'PENDING',
				'BLOCKED',
				'FAILED',
				'DELIVERED',
				'UNCONFIRMED',
				'RECEIVED',
			])
			.optional()
			.describe('Current state of message'),
		visitId: id.optional().describe('Identifier of visit'),
		customerId: id
			.optional()
			.describe(
				'Identifier of customer, automatically derived from visitor contact information if not provided.',
			),
		externalCustomerId: id
			.optional()
			.describe(
				'External customer identifier, optionally provided by client. Will take priority over other contact info when deriving customerId',
			),
		fromDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
	}),
	'resources.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		externalId: id
			.optional()
			.describe('External identifier, optionally provided by client'),
		label: z.array(z.string()).max(30).min(1).optional(),
		locationId: z
			.array(id)
			.max(30)
			.min(1)
			.optional()
			.describe('Location identifiers'),
		q: z
			.string()
			.optional()
			.describe('Search query, prefix match on name or display name'),
		isCategory: z.boolean().optional(),
		parentId: id.optional().describe('Parent identifier'),
		email: z.string().optional().describe('Email address'),
	}),
	'resources.create': z.strictObject({
		displayName: z
			.string()
			.nullable()
			.optional()
			.describe('Display name used in customer facing pages'),
		description: z.string().optional(),
		photoUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
			),
		color: z
			.string()
			.nullable()
			.optional()
			.describe('Color code in any valid CSS format'),
		isActiveWaitlist: z
			.boolean()
			.optional()
			.describe('Flag to indicate if available for waitlist'),
		isActiveBooking: z
			.boolean()
			.optional()
			.describe('Flag to indicate if available for booking'),
		isActive: z.boolean().optional().describe('Flag to indicate if active'),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if available on public check-in (DEPRECATED, use "access" instead)',
			),
		externalId: id
			.nullable()
			.optional()
			.describe('External identifier, optionally provided by client'),
		access: z
			.enum(['PUBLIC', 'PUBLIC-DISPLAY', 'PRIVATE', 'HIDDEN'])
			.optional()
			.describe('Access mode for data-field'),
		order: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Order in the user interface, null means default order'),
		metadata: map
			.nullable()
			.optional()
			.describe(
				'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
			),
		i18n: map.nullable().optional().describe('Resource/Service localizations'),
		type: z
			.enum(['RESOURCE', 'SERVICE', 'DATA-FIELD'])
			.optional()
			.describe('Left out, Waitwhile uses RESOURCE.'),
		parentId: id.optional().describe('Parent identifier'),
		isCategory: z
			.boolean()
			.optional()
			.describe('Flag to indicate if this is a category'),
		isRequired: z.boolean().optional().describe('Flag to indicate if required'),
		phone: z
			.string()
			.nullable()
			.optional()
			.describe('Phone number in E.164 format'),
		email: z.string().nullable().optional().describe('Email address'),
		location: z.string().nullable().optional().describe('Name'),
		url: z
			.string()
			.nullable()
			.optional()
			.describe(
				'URL with http or https protocol, disallow private IP addresses',
			),
		allowSharing: z.boolean().optional(),
		isAway: z
			.boolean()
			.optional()
			.describe('Flag to indicate if currently away'),
		isAwayFrom: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time resource was set away'),
		isAwayTo: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time resource is away until'),
		isAwayReason: z
			.string()
			.nullable()
			.optional()
			.describe('Optional message for away status'),
		enableAutoAway: z
			.boolean()
			.optional()
			.describe(
				'Automatically set resource as away at midnight (per location timezone)',
			),
		requireUserActiveOnLocation: z.boolean().optional(),
		isMale: z.boolean().optional().describe('Flag to indicate if male'),
		minServed: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Minimum served by this resource'),
		maxServed: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Maximum served by this resource'),
		bookingSpotsPerDay: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Maximum booking spots per day for this field'),
		minSelection: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Minimum services required in public checkin for this service'),
		maxSelection: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Maximum services required in public checkin for this service'),
		maxSelectionStaff: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe(
				'Maximum resources staff can select for this resource category',
			),
		supportedServiceIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'Identifiers of supported services (not available for a category)',
			),
		serviceDurationModifier: z
			.number()
			.min(0.01)
			.optional()
			.describe('Service duration modifier for this resource'),
		firstAvailableDisplay: z
			.enum(['hidden', 'always'])
			.nullable()
			.optional()
			.describe('Short string'),
		hours: hoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		hoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format, max 180 dates allowed'),
		waitlistHours: hoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		waitlistHoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format, max 180 dates allowed'),
		bookingHours: resourceBookingHoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		bookingHoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format'),
		addLocationIds: z.array(id).optional().describe('Unique identifiers'),
		removeLocationIds: z.array(id).optional().describe('Unique identifiers'),
		addSupportedServiceIds: z
			.array(id)
			.optional()
			.describe('Unique identifiers'),
		removeSupportedServiceIds: z
			.array(id)
			.optional()
			.describe('Unique identifiers'),
		alias: z
			.string()
			.nullable()
			.optional()
			.describe('Alias (used in SMS signup)'),
		includeInRestrictedMode: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if this category is included in Restricted Mode. If enabled, resources in Restricted Mode can book and view resources from this category',
			),
		staffPreSelectionModes: map
			.optional()
			.describe('How resource is pre-selected for this category in Staff UI'),
		includeInWaitEstimation: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if this category is included in wait estimation',
			),
		staffSelectionComponent: z
			.enum(['BUTTON', 'SELECT'])
			.nullable()
			.optional()
			.describe('Component type used by staff when selecting a value'),
		userId: id.nullable().optional().describe('Identifier of user'),
		name: z.string().nullable().describe('Name'),
		locationIds: z.array(id).min(1).max(1200).describe('Location identifiers'),
	}),
	'services.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		externalId: id
			.optional()
			.describe('External identifier, optionally provided by client'),
		label: z.array(z.string()).max(30).min(1).optional(),
		locationId: z
			.array(id)
			.max(30)
			.min(1)
			.optional()
			.describe('Location identifiers'),
		q: z
			.string()
			.optional()
			.describe('Search query, prefix match on name or display name'),
		isCategory: z.boolean().optional(),
		parentId: id.optional().describe('Parent identifier'),
	}),
	'services.create': z.strictObject({
		autoAssignResources: z
			.boolean()
			.optional()
			.describe(
				'Enables automatic assignment of the created service to resources on the same locations. Left out, Waitwhile uses true.',
			),
		displayName: z
			.string()
			.nullable()
			.optional()
			.describe('Display name used in customer facing pages'),
		description: z.string().optional(),
		photoUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
			),
		color: z
			.string()
			.nullable()
			.optional()
			.describe('Color code in any valid CSS format'),
		isActiveWaitlist: z
			.boolean()
			.optional()
			.describe('Flag to indicate if available for waitlist'),
		isActiveBooking: z
			.boolean()
			.optional()
			.describe('Flag to indicate if available for booking'),
		isActive: z.boolean().optional().describe('Flag to indicate if active'),
		isPublic: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if available on public check-in (DEPRECATED, use "access" instead)',
			),
		externalId: id
			.nullable()
			.optional()
			.describe('External identifier, optionally provided by client'),
		access: z
			.enum(['PUBLIC', 'PUBLIC-DISPLAY', 'PRIVATE', 'HIDDEN'])
			.optional()
			.describe('Access mode for data-field'),
		order: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Order in the user interface, null means default order'),
		metadata: map
			.nullable()
			.optional()
			.describe(
				'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
			),
		i18n: map.nullable().optional().describe('Resource/Service localizations'),
		type: z
			.enum(['RESOURCE', 'SERVICE', 'DATA-FIELD'])
			.optional()
			.describe('Left out, Waitwhile uses SERVICE.'),
		parentId: id.optional().describe('Parent identifier'),
		isCategory: z
			.boolean()
			.optional()
			.describe('Flag to indicate if this is a category'),
		price: z.number().min(0).nullable().optional().describe('Service price'),
		orderValue: z
			.number()
			.min(0)
			.nullable()
			.optional()
			.describe('Order value for the service'),
		currency: z
			.string()
			.nullable()
			.optional()
			.describe('Currency in ISO 4217 format'),
		duration: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.nullable()
			.optional()
			.describe('Service duration in seconds'),
		slotDuration: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Duration in seconds'),
		publicSlotDuration: z
			.number()
			.int()
			.min(0)
			.nullable()
			.optional()
			.describe('Duration in seconds'),
		bufferDuration: z
			.number()
			.int()
			.min(0)
			.max(86400)
			.nullable()
			.optional()
			.describe('Service buffer duration in seconds'),
		bookingSyncDisabled: z
			.boolean()
			.optional()
			.describe(
				'Flag to indicate if bookings with this service should not sync to waitlist',
			),
		allowSharing: z.boolean().optional(),
		bookingSpotsPerDay: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Maximum booking spots per day for this field'),
		minSelection: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Minimum services required in public checkin for this service'),
		maxSelection: z
			.number()
			.int()
			.min(1)
			.nullable()
			.optional()
			.describe('Maximum services required in public checkin for this service'),
		hours: hoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		hoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format, max 180 dates allowed'),
		waitlistHours: hoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		waitlistHoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format, max 180 dates allowed'),
		bookingHours: serviceBookingHoursByDayInput
			.nullable()
			.optional()
			.describe('Hours by day of week'),
		bookingHoursByDate: map
			.nullable()
			.optional()
			.describe('Open hours by date in YYYYMMDD format'),
		sessions: z.array(sessionInput).max(50).nullable().optional(),
		addLocationIds: z.array(id).optional().describe('Unique identifiers'),
		removeLocationIds: z.array(id).optional().describe('Unique identifiers'),
		alias: z
			.string()
			.nullable()
			.optional()
			.describe('Alias (used in SMS signup)'),
		minBookingLeadDuration: z
			.number()
			.int()
			.min(0)
			.max(31536000)
			.optional()
			.describe('Service booking lead time in seconds'),
		maxBookingLeadDuration: z
			.number()
			.int()
			.min(0)
			.max(31536000)
			.optional()
			.describe('Service booking lead time in seconds'),
		staffSelectionComponent: z
			.enum(['BUTTON', 'SELECT'])
			.nullable()
			.optional()
			.describe('Component type used by staff when selecting a value'),
		name: z.string().nullable().describe('Name'),
		locationIds: z.array(id).min(1).max(1200).describe('Location identifiers'),
		schedulingMode: z
			.enum(['HOURS', 'SESSIONS'])
			.optional()
			.describe('Left out, Waitwhile uses HOURS.'),
	}),
	'users.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		locationId: z
			.array(id)
			.max(30)
			.min(1)
			.optional()
			.describe('Location identifiers'),
		label: z.array(z.string()).max(30).min(1).optional(),
		role: z.array(z.string()).max(30).min(1).optional(),
		externalId: id
			.optional()
			.describe('External identifier, optionally provided by client'),
		resourceCategoryId: z.array(id).max(30).min(1).optional(),
		q: z
			.string()
			.optional()
			.describe('Search query, prefix match on name or display name'),
	}),
	'users.create': z.strictObject({
		userId: id.optional().describe('Identifier of user'),
		name: z.string().optional().describe('Name of user'),
		email: z.string().describe('Email address'),
		phone: z
			.string()
			.nullable()
			.optional()
			.describe('Phone number in E.164 format'),
		photoUrl: z
			.string()
			.nullable()
			.optional()
			.describe(
				'Photo URL or (only if creating/updating) image contained in Base64-encoded data URI',
			),
		defaultLocationId: id.optional().describe('Identifier of location'),
		locationIds: z
			.array(id)
			.max(1200)
			.optional()
			.describe('Location identifiers'),
		roles: z.array(z.string()).max(10).describe('User roles'),
		jobLevel: z
			.enum([
				'MANAGER',
				'EMPLOYEE',
				'INTERN',
				'CONSULTANT',
				'CONTRACTOR',
				'VP_DIRECTOR',
				'OWNER',
				'OTHER',
			])
			.optional()
			.describe('User job level'),
		reports: userReportsByIdInput.optional(),
		language: z
			.enum([
				'ar',
				'bg',
				'ca',
				'cs',
				'da',
				'de',
				'en',
				'es',
				'eu',
				'fi',
				'fr',
				'hi',
				'hr',
				'hu',
				'id',
				'it',
				'ja',
				'ka',
				'ko',
				'nb',
				'nl',
				'pl',
				'pt',
				'ro',
				'ru',
				'sv',
				'th',
				'tr',
				'zh',
			])
			.nullable()
			.optional()
			.describe('Language code in two character ISO 639-1 format'),
		locale: z
			.enum([
				'ar-AE',
				'ar-QA',
				'ar-SA',
				'bg-BG',
				'ca-ES',
				'cs-CZ',
				'da-DK',
				'de-AT',
				'de-CH',
				'de-DE',
				'en-AU',
				'en-CA',
				'en-GB',
				'en-IE',
				'en-IN',
				'en-PH',
				'en-SG',
				'en-US',
				'es-ES',
				'es-MX',
				'es-PE',
				'es-PR',
				'eu-ES',
				'fi-FI',
				'fr-BE',
				'fr-CA',
				'fr-CH',
				'fr-FR',
				'hi-IN',
				'hr-HR',
				'hu-HU',
				'id-ID',
				'it-CH',
				'it-IT',
				'ja-JP',
				'ka-GE',
				'ko-KR',
				'nb-NO',
				'nl-BE',
				'nl-NL',
				'pl-PL',
				'pt-BR',
				'pt-PT',
				'ro-RO',
				'ru-RU',
				'sv-SE',
				'th-TH',
				'tr-TR',
				'zh-CN',
			])
			.optional()
			.describe(
				'Locale in xx-YY format, where the first part is language and second country code',
			),
		externalId: id
			.nullable()
			.optional()
			.describe('External identifier, optionally provided by client'),
		metadata: map
			.nullable()
			.optional()
			.describe(
				'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
			),
	}),
	'visits.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		locationId: id.optional().describe('Identifier of location'),
		state: z
			.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE'])
			.optional()
			.describe('State of visit'),
		tag: z.string().optional().describe('Tag associated with visit'),
		customerId: id
			.optional()
			.describe(
				'Identifier of customer, automatically derived from visitor contact information if not provided.',
			),
		externalCustomerId: id
			.optional()
			.describe(
				'External customer identifier, optionally provided by client. Will take priority over other contact info when deriving customerId',
			),
		serviceId: id.optional().describe('Identifier of service'),
		resourceId: id.optional().describe('Identifier of resource'),
		fromBookingDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		toBookingDate: local
			.optional()
			.describe('Local day and time, such as 2027-06-01T14:30.'),
		fromDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
	}),
	'visits.create': z
		.strictObject({
			suppressMessages: z
				.boolean()
				.describe(
					'true keeps Waitwhile quiet. false lets it message the guest as the location is set up.',
				),
			allowOverbooking: z
				.boolean()
				.optional()
				.describe(
					'Optional parameter that overrides the bookingAllowOverbooking setting on the location for this call',
				),
			slotMode: z
				.enum(['DEFAULT', 'MANUAL'])
				.optional()
				.describe(
					'Toggle between the standard slot duration and the finer-grained duration (5-min) used for bookings with manual start time. Left out, Waitwhile uses DEFAULT.',
				),
			isPublic: z
				.boolean()
				.optional()
				.describe(
					'Whether to apply public mode constraints to the request, e.g. max number of customer visits',
				),
			locationId: id.describe('Identifier of location'),
			customerId: id
				.optional()
				.describe(
					'Identifier of customer, automatically derived from visitor contact information if not provided.',
				),
			externalCustomerId: id
				.nullable()
				.optional()
				.describe(
					'External customer identifier, optionally provided by client. Will take priority over other contact info when deriving customerId',
				),
			name: z.string().nullable().optional().describe('Name of customer'),
			firstName: z
				.string()
				.nullable()
				.optional()
				.describe('First name of customer'),
			lastName: z
				.string()
				.nullable()
				.optional()
				.describe('Last name of customer'),
			phone: z
				.string()
				.nullable()
				.optional()
				.describe('Phone number in E.164 format'),
			email: z.string().nullable().optional().describe('Email address'),
			notes: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Optional notes - Deprecated please use notes on customer/notes',
				),
			addServiceIds: z
				.array(id)
				.optional()
				.describe('Adds specified service IDs to existing service IDs'),
			addResourceIds: z
				.array(id)
				.optional()
				.describe('Adds specified resource IDs to existing resource IDs'),
			sessionSeriesId: id.nullable().optional().describe('Unique identifier'),
			serviceIds: z
				.array(id)
				.nullable()
				.optional()
				.describe('Service identifiers'),
			resourceIds: z
				.array(id)
				.nullable()
				.optional()
				.describe('Resource identifiers'),
			dataFields: z
				.array(visitDataFieldInput)
				.nullable()
				.optional()
				.describe('Data-fields'),
			updateDataFields: map
				.optional()
				.describe(
					'Data fields to add or update without changing other data fields on the visit. A null value removes the data field',
				),
			partySize: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Party size'),
			quotedWaitDuration: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('The wait the guest was told, in seconds.'),
			position: z
				.number()
				.int()
				.min(1)
				.nullable()
				.optional()
				.describe('Place in the line. 1 is the front.'),
			state: z
				.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE'])
				.describe(
					'WAITING puts the guest on the waitlist, BOOKED needs a date.',
				),
			tags: z
				.array(z.string())
				.optional()
				.describe(
					'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
				),
			date: local
				.nullable()
				.optional()
				.describe('Local day and time, such as 2027-06-01T14:30.'),
			duration: z
				.number()
				.int()
				.min(0)
				.max(86400)
				.nullable()
				.optional()
				.describe('How long the visit takes, in seconds.'),
			isBlock: z
				.boolean()
				.optional()
				.describe(
					'Flag to indicate if booking visit is used to block out calendar',
				),
			locale: z
				.enum([
					'ca-AD',
					'ar-AE',
					'ps-AF',
					'tk-AF',
					'uz-AF',
					'en-AG',
					'en-AI',
					'sq-AL',
					'hy-AM',
					'pt-AO',
					'en-AQ',
					'ru-AQ',
					'gn-AR',
					'es-AR',
					'en-AS',
					'sm-AS',
					'de-AT',
					'en-AU',
					'nl-AW',
					'pa-AW',
					'sv-AX',
					'az-AZ',
					'bs-BA',
					'hr-BA',
					'sr-BA',
					'en-BB',
					'bn-BD',
					'de-BE',
					'fr-BE',
					'nl-BE',
					'fr-BF',
					'ff-BF',
					'bg-BG',
					'ar-BH',
					'fr-BI',
					'rn-BI',
					'fr-BJ',
					'fr-BL',
					'en-BM',
					'ms-BN',
					'ay-BO',
					'qu-BO',
					'es-BO',
					'nl-BQ',
					'pt-BR',
					'en-BS',
					'dz-BT',
					'nn-BV',
					'nb-BV',
					'no-BV',
					'en-BW',
					'tn-BW',
					'be-BY',
					'ru-BY',
					'en-BZ',
					'es-BZ',
					'en-CA',
					'fr-CA',
					'en-CC',
					'fr-CD',
					'kg-CD',
					'ln-CD',
					'lu-CD',
					'sw-CD',
					'fr-CF',
					'sg-CF',
					'fr-CG',
					'ln-CG',
					'de-CH',
					'fr-CH',
					'it-CH',
					'rm-CH',
					'fr-CI',
					'en-CK',
					'rar-CK',
					'es-CL',
					'en-CM',
					'fr-CM',
					'zh-CN',
					'es-CO',
					'es-CR',
					'es-CU',
					'pt-CV',
					'en-CW',
					'nl-CW',
					'pa-CW',
					'en-CX',
					'el-CY',
					'hy-CY',
					'tr-CY',
					'cs-CZ',
					'sk-CZ',
					'de-DE',
					'ar-DJ',
					'fr-DJ',
					'da-DK',
					'en-DM',
					'es-DO',
					'ar-DZ',
					'es-EC',
					'et-EE',
					'ar-EG',
					'es-EH',
					'aa-ER',
					'ar-ER',
					'byn-ER',
					'en-ER',
					'kun-ER',
					'nrb-ER',
					'ssy-ER',
					'tig-ER',
					'ti-ER',
					'ca-ES',
					'es-ES',
					'eu-ES',
					'am-ET',
					'fi-FI',
					'sv-FI',
					'en-FJ',
					'fj-FJ',
					'hif-FJ',
					'rtm-FJ',
					'en-FK',
					'en-FM',
					'fo-FO',
					'fr-FR',
					'fr-GA',
					'en-GB',
					'en-GD',
					'ka-GE',
					'fr-GF',
					'en-GG',
					'fr-GG',
					'en-GH',
					'en-GI',
					'kl-GL',
					'en-GM',
					'fr-GN',
					'ff-GN',
					'fr-GP',
					'fan-GQ',
					'fr-GQ',
					'pt-GQ',
					'es-GQ',
					'el-GR',
					'en-GS',
					'es-GT',
					'ch-GU',
					'en-GU',
					'es-GU',
					'pt-GW',
					'en-GY',
					'en-HK',
					'zh-HK',
					'en-HM',
					'es-HN',
					'hr-HR',
					'fr-HT',
					'ht-HT',
					'hu-HU',
					'id-ID',
					'en-IE',
					'ga-IE',
					'ar-IL',
					'he-IL',
					'en-IM',
					'gv-IM',
					'en-IN',
					'hi-IN',
					'en-IO',
					'ar-IQ',
					'ku-IQ',
					'fa-IR',
					'is-IS',
					'it-IT',
					'en-JE',
					'fr-JE',
					'en-JM',
					'ar-JO',
					'ja-JP',
					'en-KE',
					'sw-KE',
					'ky-KG',
					'ru-KG',
					'km-KH',
					'en-KI',
					'ar-KM',
					'fr-KM',
					'en-KN',
					'ko-KP',
					'ko-KR',
					'ar-KW',
					'en-KY',
					'kk-KZ',
					'ru-KZ',
					'lo-LA',
					'ar-LB',
					'fr-LB',
					'en-LC',
					'de-LI',
					'si-LK',
					'ta-LK',
					'en-LR',
					'en-LS',
					'st-LS',
					'lt-LT',
					'de-LU',
					'fr-LU',
					'lb-LU',
					'lv-LV',
					'ar-LY',
					'ar-MA',
					'fr-MC',
					'ro-MD',
					'bs-ME',
					'hr-ME',
					'sq-ME',
					'sr-ME',
					'en-MF',
					'fr-MF',
					'nl-MF',
					'fr-MG',
					'mg-MG',
					'en-MH',
					'mh-MH',
					'mk-MK',
					'fr-ML',
					'my-MM',
					'mn-MN',
					'pt-MO',
					'zh-MO',
					'ch-MP',
					'en-MP',
					'fr-MQ',
					'ar-MR',
					'en-MS',
					'en-MT',
					'mt-MT',
					'en-MU',
					'dv-MV',
					'en-MW',
					'ny-MW',
					'es-MX',
					'ms-MY',
					'pt-MZ',
					'af-NA',
					'en-NA',
					'fr-NC',
					'fr-NE',
					'en-NF',
					'en-NG',
					'es-NI',
					'nl-NL',
					'nn-NO',
					'nb-NO',
					'no-NO',
					'ne-NP',
					'en-NR',
					'na-NR',
					'en-NU',
					'en-NZ',
					'mi-NZ',
					'ar-OM',
					'es-PA',
					'es-PE',
					'fr-PF',
					'en-PG',
					'en-PH',
					'en-PK',
					'ur-PK',
					'pl-PL',
					'fr-PM',
					'en-PN',
					'en-PR',
					'es-PR',
					'ar-PS',
					'pt-PT',
					'en-PW',
					'gn-PY',
					'es-PY',
					'ar-QA',
					'fr-RE',
					'ro-RO',
					'sr-RS',
					'ru-RU',
					'en-RW',
					'fr-RW',
					'rw-RW',
					'ar-SA',
					'en-SB',
					'en-SC',
					'fr-SC',
					'ar-SD',
					'en-SD',
					'sv-SE',
					'en-SG',
					'ms-SG',
					'ta-SG',
					'zh-SG',
					'en-SH',
					'sl-SI',
					'no-SJ',
					'sk-SK',
					'en-SL',
					'it-SM',
					'fr-SN',
					'ar-SO',
					'so-SO',
					'nl-SR',
					'en-SS',
					'pt-ST',
					'es-SV',
					'en-SX',
					'nl-SX',
					'ar-SY',
					'en-SZ',
					'ss-SZ',
					'en-TC',
					'ar-TD',
					'fr-TD',
					'fr-TF',
					'fr-TG',
					'th-TH',
					'ru-TJ',
					'tg-TJ',
					'en-TK',
					'pt-TL',
					'ru-TM',
					'tk-TM',
					'ar-TN',
					'en-TO',
					'to-TO',
					'tr-TR',
					'en-TT',
					'en-TV',
					'zh-TW',
					'en-TZ',
					'sw-TZ',
					'uk-UA',
					'en-UG',
					'sw-UG',
					'en-UM',
					'en-US',
					'es-UY',
					'ru-UZ',
					'uz-UZ',
					'de-VA',
					'fr-VA',
					'it-VA',
					'la-VA',
					'en-VC',
					'es-VE',
					'en-VG',
					'en-VI',
					'vi-VN',
					'bi-VU',
					'en-VU',
					'fr-VU',
					'fr-WF',
					'en-WS',
					'sm-WS',
					'sq-XK',
					'sr-XK',
					'ar-YE',
					'fr-YT',
					'af-ZA',
					'en-ZA',
					'nr-ZA',
					'st-ZA',
					'ss-ZA',
					'tn-ZA',
					'ts-ZA',
					've-ZA',
					'xh-ZA',
					'zu-ZA',
					'en-ZM',
					'en-ZW',
					'nd-ZW',
					'sn-ZW',
				])
				.optional()
				.describe(
					'Locale in xx-YY format, where the first part is language and second country code',
				),
			policyConsent: z
				.boolean()
				.optional()
				.describe('Flag to indicate if policy and terms has been accepted'),
			addTags: z.array(z.string()).optional().describe('Tags to add.'),
			metadata: map
				.nullable()
				.optional()
				.describe(
					'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
				),
			orderValue: orderValueInput
				.optional()
				.describe('The order value assigned to a visit'),
			stepId: z
				.union([
					z.enum([
						'PENDING',
						'DRAFT',
						'BOOKED',
						'WAITING',
						'SERVING',
						'COMPLETE',
					]),
					id,
				])
				.optional()
				.describe('Identifier of visit step'),
			pluginData: z.string().optional(),
		})
		.refine(
			(value) => value.state !== 'BOOKED' || Boolean(value.date),
			'A booking needs a date',
		),
	'webhooks.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		startAfter: z.string().optional().describe('endAt of the page before.'),
		desc: z.boolean().optional().describe('Newest or highest first.'),
		locationId: id.optional().describe('Identifier of location'),
	}),
	'webhooks.create': z.strictObject({
		customHeaders: map
			.optional()
			.describe('Custom headers to include in the webhook request'),
		secret: z
			.string()
			.regex(/^[a-zA-Z0-9]{24}$/)
			.optional()
			.describe('The key that signs events: 24 letters and digits.'),
		eventTypes: z
			.array(
				z.enum([
					'location-status.updated',
					'visit.created',
					'visit.updated',
					'visit.removed',
					'message.created',
					'message.updated',
					'location.created',
					'location.updated',
					'location.removed',
				]),
			)
			.describe('Event types for trigger webhook for'),
		locationIds: z
			.array(id)
			.max(1200)
			.nullable()
			.optional()
			.describe('Location identifiers'),
		visitStates: z
			.array(model42Input)
			.nullable()
			.optional()
			.describe('Only visits with one of these. Leave it out for all.'),
		isActive: z.boolean().optional(),
		oAuth: oAuthInput.nullable().optional(),
		url: z.url({ protocol: /^https$/ }).describe('An https address.'),
		authMethod: z
			.enum(['NONE', 'OAUTH_JWT_BEARER', 'OAUTH_CLIENT_CREDENTIALS'])
			.optional()
			.describe(
				'Webhook authentication method. Left out, Waitwhile uses NONE.',
			),
	}),
	'dataFields.duplicate': z.strictObject({
		dataFieldId: segment.describe('Identifier of data-field'),
	}),
	'invites.resend': z.strictObject({
		inviteId: segment.describe('Unique identifier'),
	}),
	'locations.setOpen': z
		.strictObject({
			locationId: segment.describe('Identifier of location'),
			isForceOpen: z
				.boolean()
				.describe(
					'Flag to indicate if waitlist is open overriding other settings',
				),
			isForceClosed: z
				.boolean()
				.describe(
					'Flag to indicate if waitlist is closed overriding other settings',
				),
		})
		.refine(
			(value) => !(value.isForceOpen && value.isForceClosed),
			'A location cannot be both open and closed',
		),
	'locations.resetData': z
		.strictObject({
			locationId: segment.describe('Identifier of location'),
			clearWaiting: z
				.boolean()
				.optional()
				.describe('Deletes everyone who waits.'),
			clearBooked: z.boolean().optional().describe('Deletes all bookings.'),
			clearServing: z
				.boolean()
				.optional()
				.describe('Deletes everyone who is being served.'),
			clearComplete: z
				.boolean()
				.optional()
				.describe('Deletes all past visits.'),
			clearCustomers: z
				.boolean()
				.optional()
				.describe(
					'Deletes the customers. A customer can belong to several locations, and Waitwhile does not say whether they go everywhere.',
				),
			clearAnalytics: z.boolean().optional().describe('Deletes the analytics.'),
			resetSettings: z
				.boolean()
				.optional()
				.describe('Puts the settings back to the standard ones.'),
			resetWaitEstimation: z
				.boolean()
				.optional()
				.describe('Starts the estimate of waiting times again.'),
		})
		.refine(
			({ locationId: _id, ...parts }) => Object.values(parts).includes(true),
			'Name at least one part with true',
		),
	'locationStatus.refreshCounters': z.strictObject({
		locationId: segment.describe('Identifier of location'),
	}),
	'resources.setAway': z.strictObject({
		resourceId: segment.describe('Identifier of resource'),
		isAway: z.boolean().describe('Flag to indicate if currently away'),
		isAwayTo: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Until when, as a moment such as 2027-06-01T12:00:00Z.'),
		isAwayReason: z
			.string()
			.nullable()
			.optional()
			.describe('Optional message for away status'),
	}),
	'resources.duplicate': z.strictObject({
		resourceId: segment.describe('Identifier of resource'),
	}),
	'services.duplicate': z.strictObject({
		serviceId: segment.describe('Identifier of service'),
	}),
	'visits.cancelMany': z
		.strictObject({
			suppressMessages: z
				.boolean()
				.describe(
					'true keeps Waitwhile quiet. false lets it message the guest as the location is set up.',
				),
			resendMessages: z
				.boolean()
				.optional()
				.describe('true sends messages again that went out before.'),
			visitIds: z.array(id).min(1).max(200).describe('Unique identifiers'),
			message: messageInput.optional(),
		})
		.refine(
			oneWish,
			'suppressMessages true goes with neither message nor resendMessages',
		),
	'visits.copy': z
		.strictObject({
			suppressMessages: z
				.boolean()
				.describe(
					'true keeps Waitwhile quiet. false lets it message the guest as the location is set up.',
				),
			resendMessages: z
				.boolean()
				.optional()
				.describe('true sends messages again that went out before.'),
			targetVisit: z
				.strictObject({
					locationId: id.describe('The location the copies go to.'),
					customerId: id
						.optional()
						.describe(
							'Identifier of customer, automatically derived from visitor contact information if not provided.',
						),
					externalCustomerId: id
						.nullable()
						.optional()
						.describe(
							'External customer identifier, optionally provided by client. Will take priority over other contact info when deriving customerId',
						),
					name: z.string().nullable().optional().describe('Name of customer'),
					firstName: z
						.string()
						.nullable()
						.optional()
						.describe('First name of customer'),
					lastName: z
						.string()
						.nullable()
						.optional()
						.describe('Last name of customer'),
					phone: z
						.string()
						.nullable()
						.optional()
						.describe('Phone number in E.164 format'),
					email: z.string().nullable().optional().describe('Email address'),
					sessionSeriesId: id
						.nullable()
						.optional()
						.describe('Unique identifier'),
					serviceIds: z
						.array(id)
						.nullable()
						.optional()
						.describe('Service identifiers'),
					resourceIds: z
						.array(id)
						.nullable()
						.optional()
						.describe('Resource identifiers'),
					dataFields: z
						.array(visitDataFieldInput)
						.nullable()
						.optional()
						.describe('Data-fields'),
					partySize: z
						.number()
						.int()
						.min(1)
						.max(100)
						.optional()
						.describe('Party size'),
					quotedWaitDuration: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Wait duration estimated by client'),
					position: z
						.number()
						.int()
						.min(1)
						.nullable()
						.optional()
						.describe('Current position in line'),
					state: z
						.enum([
							'PENDING',
							'DRAFT',
							'BOOKED',
							'WAITING',
							'SERVING',
							'COMPLETE',
						])
						.optional()
						.describe('The state of the copies.'),
					tags: z
						.array(z.string())
						.optional()
						.describe(
							'The whole list of tags. Waitwhile has its own, such as ARRIVED, DELAYED, NO-SHOW or CANCELLED.',
						),
					date: local
						.nullable()
						.optional()
						.describe('Local day and time, such as 2027-06-01T14:30.'),
					duration: z
						.number()
						.int()
						.min(0)
						.max(86400)
						.nullable()
						.optional()
						.describe('Duration of booking in seconds'),
					locale: z
						.enum([
							'ca-AD',
							'ar-AE',
							'ps-AF',
							'tk-AF',
							'uz-AF',
							'en-AG',
							'en-AI',
							'sq-AL',
							'hy-AM',
							'pt-AO',
							'en-AQ',
							'ru-AQ',
							'gn-AR',
							'es-AR',
							'en-AS',
							'sm-AS',
							'de-AT',
							'en-AU',
							'nl-AW',
							'pa-AW',
							'sv-AX',
							'az-AZ',
							'bs-BA',
							'hr-BA',
							'sr-BA',
							'en-BB',
							'bn-BD',
							'de-BE',
							'fr-BE',
							'nl-BE',
							'fr-BF',
							'ff-BF',
							'bg-BG',
							'ar-BH',
							'fr-BI',
							'rn-BI',
							'fr-BJ',
							'fr-BL',
							'en-BM',
							'ms-BN',
							'ay-BO',
							'qu-BO',
							'es-BO',
							'nl-BQ',
							'pt-BR',
							'en-BS',
							'dz-BT',
							'nn-BV',
							'nb-BV',
							'no-BV',
							'en-BW',
							'tn-BW',
							'be-BY',
							'ru-BY',
							'en-BZ',
							'es-BZ',
							'en-CA',
							'fr-CA',
							'en-CC',
							'fr-CD',
							'kg-CD',
							'ln-CD',
							'lu-CD',
							'sw-CD',
							'fr-CF',
							'sg-CF',
							'fr-CG',
							'ln-CG',
							'de-CH',
							'fr-CH',
							'it-CH',
							'rm-CH',
							'fr-CI',
							'en-CK',
							'rar-CK',
							'es-CL',
							'en-CM',
							'fr-CM',
							'zh-CN',
							'es-CO',
							'es-CR',
							'es-CU',
							'pt-CV',
							'en-CW',
							'nl-CW',
							'pa-CW',
							'en-CX',
							'el-CY',
							'hy-CY',
							'tr-CY',
							'cs-CZ',
							'sk-CZ',
							'de-DE',
							'ar-DJ',
							'fr-DJ',
							'da-DK',
							'en-DM',
							'es-DO',
							'ar-DZ',
							'es-EC',
							'et-EE',
							'ar-EG',
							'es-EH',
							'aa-ER',
							'ar-ER',
							'byn-ER',
							'en-ER',
							'kun-ER',
							'nrb-ER',
							'ssy-ER',
							'tig-ER',
							'ti-ER',
							'ca-ES',
							'es-ES',
							'eu-ES',
							'am-ET',
							'fi-FI',
							'sv-FI',
							'en-FJ',
							'fj-FJ',
							'hif-FJ',
							'rtm-FJ',
							'en-FK',
							'en-FM',
							'fo-FO',
							'fr-FR',
							'fr-GA',
							'en-GB',
							'en-GD',
							'ka-GE',
							'fr-GF',
							'en-GG',
							'fr-GG',
							'en-GH',
							'en-GI',
							'kl-GL',
							'en-GM',
							'fr-GN',
							'ff-GN',
							'fr-GP',
							'fan-GQ',
							'fr-GQ',
							'pt-GQ',
							'es-GQ',
							'el-GR',
							'en-GS',
							'es-GT',
							'ch-GU',
							'en-GU',
							'es-GU',
							'pt-GW',
							'en-GY',
							'en-HK',
							'zh-HK',
							'en-HM',
							'es-HN',
							'hr-HR',
							'fr-HT',
							'ht-HT',
							'hu-HU',
							'id-ID',
							'en-IE',
							'ga-IE',
							'ar-IL',
							'he-IL',
							'en-IM',
							'gv-IM',
							'en-IN',
							'hi-IN',
							'en-IO',
							'ar-IQ',
							'ku-IQ',
							'fa-IR',
							'is-IS',
							'it-IT',
							'en-JE',
							'fr-JE',
							'en-JM',
							'ar-JO',
							'ja-JP',
							'en-KE',
							'sw-KE',
							'ky-KG',
							'ru-KG',
							'km-KH',
							'en-KI',
							'ar-KM',
							'fr-KM',
							'en-KN',
							'ko-KP',
							'ko-KR',
							'ar-KW',
							'en-KY',
							'kk-KZ',
							'ru-KZ',
							'lo-LA',
							'ar-LB',
							'fr-LB',
							'en-LC',
							'de-LI',
							'si-LK',
							'ta-LK',
							'en-LR',
							'en-LS',
							'st-LS',
							'lt-LT',
							'de-LU',
							'fr-LU',
							'lb-LU',
							'lv-LV',
							'ar-LY',
							'ar-MA',
							'fr-MC',
							'ro-MD',
							'bs-ME',
							'hr-ME',
							'sq-ME',
							'sr-ME',
							'en-MF',
							'fr-MF',
							'nl-MF',
							'fr-MG',
							'mg-MG',
							'en-MH',
							'mh-MH',
							'mk-MK',
							'fr-ML',
							'my-MM',
							'mn-MN',
							'pt-MO',
							'zh-MO',
							'ch-MP',
							'en-MP',
							'fr-MQ',
							'ar-MR',
							'en-MS',
							'en-MT',
							'mt-MT',
							'en-MU',
							'dv-MV',
							'en-MW',
							'ny-MW',
							'es-MX',
							'ms-MY',
							'pt-MZ',
							'af-NA',
							'en-NA',
							'fr-NC',
							'fr-NE',
							'en-NF',
							'en-NG',
							'es-NI',
							'nl-NL',
							'nn-NO',
							'nb-NO',
							'no-NO',
							'ne-NP',
							'en-NR',
							'na-NR',
							'en-NU',
							'en-NZ',
							'mi-NZ',
							'ar-OM',
							'es-PA',
							'es-PE',
							'fr-PF',
							'en-PG',
							'en-PH',
							'en-PK',
							'ur-PK',
							'pl-PL',
							'fr-PM',
							'en-PN',
							'en-PR',
							'es-PR',
							'ar-PS',
							'pt-PT',
							'en-PW',
							'gn-PY',
							'es-PY',
							'ar-QA',
							'fr-RE',
							'ro-RO',
							'sr-RS',
							'ru-RU',
							'en-RW',
							'fr-RW',
							'rw-RW',
							'ar-SA',
							'en-SB',
							'en-SC',
							'fr-SC',
							'ar-SD',
							'en-SD',
							'sv-SE',
							'en-SG',
							'ms-SG',
							'ta-SG',
							'zh-SG',
							'en-SH',
							'sl-SI',
							'no-SJ',
							'sk-SK',
							'en-SL',
							'it-SM',
							'fr-SN',
							'ar-SO',
							'so-SO',
							'nl-SR',
							'en-SS',
							'pt-ST',
							'es-SV',
							'en-SX',
							'nl-SX',
							'ar-SY',
							'en-SZ',
							'ss-SZ',
							'en-TC',
							'ar-TD',
							'fr-TD',
							'fr-TF',
							'fr-TG',
							'th-TH',
							'ru-TJ',
							'tg-TJ',
							'en-TK',
							'pt-TL',
							'ru-TM',
							'tk-TM',
							'ar-TN',
							'en-TO',
							'to-TO',
							'tr-TR',
							'en-TT',
							'en-TV',
							'zh-TW',
							'en-TZ',
							'sw-TZ',
							'uk-UA',
							'en-UG',
							'sw-UG',
							'en-UM',
							'en-US',
							'es-UY',
							'ru-UZ',
							'uz-UZ',
							'de-VA',
							'fr-VA',
							'it-VA',
							'la-VA',
							'en-VC',
							'es-VE',
							'en-VG',
							'en-VI',
							'vi-VN',
							'bi-VU',
							'en-VU',
							'fr-VU',
							'fr-WF',
							'en-WS',
							'sm-WS',
							'sq-XK',
							'sr-XK',
							'ar-YE',
							'fr-YT',
							'af-ZA',
							'en-ZA',
							'nr-ZA',
							'st-ZA',
							'ss-ZA',
							'tn-ZA',
							'ts-ZA',
							've-ZA',
							'xh-ZA',
							'zu-ZA',
							'en-ZM',
							'en-ZW',
							'nd-ZW',
							'sn-ZW',
						])
						.optional()
						.describe(
							'Locale in xx-YY format, where the first part is language and second country code',
						),
					policyConsent: z
						.boolean()
						.optional()
						.describe('Flag to indicate if policy and terms has been accepted'),
					metadata: map
						.nullable()
						.optional()
						.describe(
							'Named texts of your own: at most 20, of 500 characters each. New ones are added to the old ones, and null deletes one.',
						),
					orderValue: orderValueInput
						.optional()
						.describe('The order value assigned to a visit'),
					stepId: z
						.union([
							z.enum([
								'PENDING',
								'DRAFT',
								'BOOKED',
								'WAITING',
								'SERVING',
								'COMPLETE',
							]),
							id,
						])
						.optional()
						.describe('Identifier of visit step'),
				})
				.describe('What the copies have in place of the values of the visits.'),
			completeOriginalVisit: z
				.boolean()
				.describe(
					'true completes the visits where they are. With false the guest stands in both lines.',
				),
			ids: z.array(id).min(1).describe('The visits to copy.'),
		})
		.refine(
			oneWish,
			'suppressMessages true goes with neither message nor resendMessages',
		),
	'visits.deleteMany': z.strictObject({
		body: z.array(z.string().min(1)).min(1).max(200),
	}),
	'visits.expirePending': z.strictObject({
		visitIds: z.array(id).min(1).max(10).describe('Unique identifiers'),
	}),
	'visits.cancel': z
		.strictObject({
			visitId: segment.describe('Identifier of visit'),
			suppressMessages: z
				.boolean()
				.describe(
					'true keeps Waitwhile quiet. false lets it message the guest as the location is set up.',
				),
			resendMessages: z
				.boolean()
				.optional()
				.describe('true sends messages again that went out before.'),
			message: messageInput.optional(),
		})
		.refine(
			oneWish,
			'suppressMessages true goes with neither message nor resendMessages',
		),
	'customers.search': z.strictObject({
		locationId: id.optional().describe('Identifier of location'),
		state: z
			.enum(['PENDING', 'DRAFT', 'BOOKED', 'WAITING', 'SERVING', 'COMPLETE'])
			.optional()
			.describe('State of visit'),
		tag: z.string().optional().describe('Tag associated with visit'),
		q: z
			.string()
			.optional()
			.describe(
				'Search query, prefix match on name, phone, email or customer identifier',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('Records per page, at most 100. Default: 20.'),
		page: z
			.number()
			.int()
			.min(1)
			.max(1000000)
			.optional()
			.describe('Page number. Left out, Waitwhile uses 1.'),
		fromDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
		toDate: z
			.union([instant, z.number().int()])
			.optional()
			.describe('Date and time in ISO-8601 format or milliseconds from epoch'),
	}),
};

export const waitwhileEndpointOutputSchemas = {
	'apiKeys.get': z.looseObject({
		id: text,
		accountId: text.nullish(),
		organizationId: text.nullish(),
		userId: text.nullish(),
		key: text.nullish(),
		created: text.nullish(),
		lastActive: text.nullish(),
		userInfo: userInfoReply.nullish(),
	}),
	'apiKeys.delete': finished.nullable(),
	'customers.get': z.looseObject({
		id: text,
		externalId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		notes: text.nullish(),
		tags: z.array(text).nullish(),
		locationIds: z.array(text).nullish(),
		states: map.nullish(),
		lastVisits: map.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		metadata: map.nullish(),
		isAnonymized: flag.nullish(),
	}),
	'customers.update': z.looseObject({
		id: text,
		externalId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		notes: text.nullish(),
		tags: z.array(text).nullish(),
		locationIds: z.array(text).nullish(),
		states: map.nullish(),
		lastVisits: map.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		metadata: map.nullish(),
		isAnonymized: flag.nullish(),
	}),
	'customers.delete': finished.nullable(),
	'customerNotes.update': z.looseObject({
		id: text,
		locationId: text.nullish(),
		visitId: text.nullish(),
		content: text.nullish(),
		createdBy: text.nullish(),
		createdByName: text.nullish(),
		updatedBy: text.nullish(),
		updatedByName: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
	}),
	'customerNotes.delete': finished.nullable(),
	'dataFields.get': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		type: text.nullish(),
		isRequired: flag.nullish(),
		isRequiredPublic: flag.nullish(),
		inputOptions: z.array(text).nullish(),
		inputOptionsUrl: text.nullish(),
		isMultiple: flag.nullish(),
		placeholder: text.nullish(),
		showOtherOption: flag.nullish(),
		validation: text.nullish(),
		defaultValue: text.nullish(),
		isSensitive: flag.nullish(),
		minValue: text.nullish(),
		maxValue: text.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		i18n: map.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		inputType: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'dataFields.update': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		type: text.nullish(),
		isRequired: flag.nullish(),
		isRequiredPublic: flag.nullish(),
		inputOptions: z.array(text).nullish(),
		inputOptionsUrl: text.nullish(),
		isMultiple: flag.nullish(),
		placeholder: text.nullish(),
		showOtherOption: flag.nullish(),
		validation: text.nullish(),
		defaultValue: text.nullish(),
		isSensitive: flag.nullish(),
		minValue: text.nullish(),
		maxValue: text.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		i18n: map.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		inputType: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'dataFields.delete': finished.nullable(),
	'invites.get': z.looseObject({
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		defaultLocationId: text.nullish(),
		locationIds: z.union([z.array(text), text]).nullish(),
		roles: z.array(text).nullish(),
		resourceId: text.nullish(),
		id: text,
		businessName: text.nullish(),
		accountId: text.nullish(),
		created: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
	}),
	'invites.delete': finished.nullable(),
	'locations.update': z.looseObject({
		address: address1Reply.nullish(),
		allowEstWaitToExceedHours: flag.nullish(),
		assignedPlugins: z.array(model34Reply).nullish(),
		bookingAllowOverbooking: flag.nullish(),
		bookingHours: hoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		bookingRejectUnknownCustomers: flag.nullish(),
		bookingSlotColor: text.nullish(),
		bookingWaitlistOrder: text.nullish(),
		businessName: text.nullish(),
		businessType: text.nullish(),
		currency: text.nullish(),
		customerSearchMethod: text.nullish(),
		customerSessionOverlapMode: text.nullish(),
		defaultNumServers: count.nullish(),
		defaultVisitOrderValue: count.nullish(),
		defaultServeDuration: count.nullish(),
		displayName: text.nullish(),
		email: text.nullish(),
		emailReplyToAddress: text.nullish(),
		enableResourceAutoAway: flag.nullish(),
		enableResourceAwayAtLogout: flag.nullish(),
		expiryRules: visitExpiryRulesReply.nullish(),
		externalCustomerIdValidation: text.nullish(),
		goals: z.array(goalMetricTargetPairReply).nullish(),
		addGoals: z.array(goalMetricTargetPairReply).nullish(),
		removeGoals: z.array(goalMetricTargetPairReply).nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		i18n: map.nullish(),
		isActive: flag.nullish(),
		isForceClosed: flag.nullish(),
		isForceOpen: flag.nullish(),
		isGoogleWaitlist: flag.nullish(),
		isMaxCapacityActive: flag.nullish(),
		isPublicBooking: flag.nullish(),
		isPublicCheckIn: flag.nullish(),
		isPublicIndexed: flag.nullish(),
		isPublicSearch: flag.nullish(),
		isPublicWaitlist: flag.nullish(),
		logoUrl: text.nullish(),
		publicLogoUrl: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		addLabels: z.array(labelNameValuePairReply).nullish(),
		removeLabels: z.array(labelNameValuePairReply).nullish(),
		maxPartySize: count.nullish(),
		maxPartySizeBookings: count.nullish(),
		maxServing: count.nullish(),
		maxServingActive: flag.nullish(),
		maxServingIncludeUpcoming: flag.nullish(),
		maxWaiting: count.nullish(),
		maxWaitingActive: flag.nullish(),
		metadata: map.nullish(),
		openWaitlistOnlyAtMaxCapacity: flag.nullish(),
		phone: text.nullish(),
		publicLocales: z.array(text).nullish(),
		publicRegistrationHeaderContent: text.nullish(),
		publicTheme: publicThemeReply.nullish(),
		recaptchaIpAllowlist: z.array(text).nullish(),
		recaptchaMinScore: count.nullish(),
		replyTriggers: z.array(replyTriggerReply).nullish(),
		resourceCategoryDisplay: text.nullish(),
		resourceCategoryOpenState: text.nullish(),
		resourceItemLayout: text.nullish(),
		savedReplies: z.array(savedReplyReply).nullish(),
		serviceCategoryDisplay: text.nullish(),
		serviceCategoryOpenState: text.nullish(),
		serviceItemLayout: text.nullish(),
		showEmailQrCode: flag.nullish(),
		signUpTriggers: z.array(signUpTriggerReply).nullish(),
		smsSignupAction: text.nullish(),
		theme: text.nullish(),
		ticketPrefix: text.nullish(),
		ticketPrefixMode: text.nullish(),
		visitLockDisabled: flag.nullish(),
		visitQrCodeAction: text.nullish(),
		quickVisitRules: quickVisitRulesReply.nullish(),
		visitRules: open.nullish(),
		visitSteps: visitStepsReply.nullish(),
		visitTagRules: z.array(visitTagRuleReply).nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		waitlistRejectUnknownCustomers: flag.nullish(),
		website: text.nullish(),
		customStyleUrl: text.nullish(),
		externalId: text.nullish(),
		name: text.nullish(),
		publicStyleUrl: text.nullish(),
		shortName: text.nullish(),
		id: text,
		timezone: text.nullish(),
		coordinates: coordinatesReply.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
	}),
	'locations.delete': finished.nullable(),
	'messageSettings.get': messageConfigResponseReply,
	'messageSettings.set': z.looseObject({
		channels: z.array(model242Reply).nullish(),
		conditions: open.nullish(),
		trigger: triggerReply.nullish(),
		scheduleTimes: z.array(count).nullish(),
		type: text,
		languages: languagesReply.nullish(),
	}),
	'messageSettings.delete': finished.nullable(),
	'messageTexts.get': z.looseObject({
		short: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		push: text.nullish(),
		pushTitle: text.nullish(),
		pushTapDestination: text.nullish(),
		pushTapCustomUrl: text.nullish(),
		whiteLabel: flag.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		locationId: text.nullish(),
		messageType: text.nullish(),
		language: text.nullish(),
	}),
	'messageTexts.set': z.looseObject({
		short: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		push: text.nullish(),
		pushTitle: text.nullish(),
		pushTapDestination: text.nullish(),
		pushTapCustomUrl: text.nullish(),
		whiteLabel: flag.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		locationId: text.nullish(),
		messageType: text.nullish(),
		language: text.nullish(),
	}),
	'messageTexts.delete': finished.nullable(),
	'messageTexts.getTranslation': z.looseObject({
		short: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		push: text.nullish(),
		pushTitle: text.nullish(),
		pushTapDestination: text.nullish(),
		pushTapCustomUrl: text.nullish(),
		whiteLabel: flag.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		locationId: text.nullish(),
		messageType: text.nullish(),
		language: text.nullish(),
	}),
	'messageTexts.setTranslation': z.looseObject({
		short: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		push: text.nullish(),
		pushTitle: text.nullish(),
		pushTapDestination: text.nullish(),
		pushTapCustomUrl: text.nullish(),
		whiteLabel: flag.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		locationId: text.nullish(),
		messageType: text.nullish(),
		language: text.nullish(),
	}),
	'messageTexts.deleteTranslation': finished.nullable(),
	'resources.get': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		isRequired: flag.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		location: text.nullish(),
		url: text.nullish(),
		allowSharing: flag.nullish(),
		isAway: flag.nullish(),
		isAwayFrom: z.union([text, count]).nullish(),
		isAwayTo: z.union([text, count]).nullish(),
		isAwayReason: text.nullish(),
		enableAutoAway: flag.nullish(),
		requireUserActiveOnLocation: flag.nullish(),
		isMale: flag.nullish(),
		minServed: count.nullish(),
		maxServed: count.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		maxSelectionStaff: count.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		serviceDurationModifier: count.nullish(),
		firstAvailableDisplay: text.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: resourceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		alias: text.nullish(),
		includeInRestrictedMode: flag.nullish(),
		staffPreSelectionModes: map.nullish(),
		includeInWaitEstimation: flag.nullish(),
		staffSelectionComponent: text.nullish(),
		userId: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'resources.update': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		isRequired: flag.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		location: text.nullish(),
		url: text.nullish(),
		allowSharing: flag.nullish(),
		isAway: flag.nullish(),
		isAwayFrom: z.union([text, count]).nullish(),
		isAwayTo: z.union([text, count]).nullish(),
		isAwayReason: text.nullish(),
		enableAutoAway: flag.nullish(),
		requireUserActiveOnLocation: flag.nullish(),
		isMale: flag.nullish(),
		minServed: count.nullish(),
		maxServed: count.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		maxSelectionStaff: count.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		serviceDurationModifier: count.nullish(),
		firstAvailableDisplay: text.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: resourceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		alias: text.nullish(),
		includeInRestrictedMode: flag.nullish(),
		staffPreSelectionModes: map.nullish(),
		includeInWaitEstimation: flag.nullish(),
		staffSelectionComponent: text.nullish(),
		userId: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'resources.delete': finished.nullable(),
	'services.get': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		price: count.nullish(),
		orderValue: count.nullish(),
		currency: text.nullish(),
		duration: count.nullish(),
		slotDuration: count.nullish(),
		publicSlotDuration: count.nullish(),
		bufferDuration: count.nullish(),
		bookingSyncDisabled: flag.nullish(),
		allowSharing: flag.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: serviceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		sessions: z.array(sessionReply).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		alias: text.nullish(),
		minBookingLeadDuration: count.nullish(),
		maxBookingLeadDuration: count.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		schedulingMode: text.nullish(),
	}),
	'services.update': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		price: count.nullish(),
		orderValue: count.nullish(),
		currency: text.nullish(),
		duration: count.nullish(),
		slotDuration: count.nullish(),
		publicSlotDuration: count.nullish(),
		bufferDuration: count.nullish(),
		bookingSyncDisabled: flag.nullish(),
		allowSharing: flag.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: serviceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		sessions: z.array(sessionReply).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		alias: text.nullish(),
		minBookingLeadDuration: count.nullish(),
		maxBookingLeadDuration: count.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		schedulingMode: text.nullish(),
	}),
	'services.delete': finished.nullable(),
	'users.get': z.looseObject({
		id: text,
		accountId: text.nullish(),
		organizationId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		photoUrl: text.nullish(),
		defaultLocationId: text.nullish(),
		locationIds: z.union([z.array(text), text]).nullish(),
		roles: z.array(text).nullish(),
		password: text.nullish(),
		reports: userReportsByIdReply.nullish(),
		messagingTokens: z.array(model242Reply).nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		rateLimitMax: count.nullish(),
		rateLimitDuration: count.nullish(),
		language: text.nullish(),
		locale: text.nullish(),
		authTokensRevoked: text.nullish(),
		skipOnboarding: flag.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		externalId: text.nullish(),
		metadata: map.nullish(),
		resourceId: text.nullish(),
		resourceCategoryId: text.nullish(),
	}),
	'users.update': z.looseObject({
		id: text,
		accountId: text.nullish(),
		organizationId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		photoUrl: text.nullish(),
		defaultLocationId: text.nullish(),
		locationIds: z.union([z.array(text), text]).nullish(),
		roles: z.array(text).nullish(),
		password: text.nullish(),
		reports: userReportsByIdReply.nullish(),
		messagingTokens: z.array(model242Reply).nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		rateLimitMax: count.nullish(),
		rateLimitDuration: count.nullish(),
		language: text.nullish(),
		locale: text.nullish(),
		authTokensRevoked: text.nullish(),
		skipOnboarding: flag.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		externalId: text.nullish(),
		metadata: map.nullish(),
		resourceId: text.nullish(),
		resourceCategoryId: text.nullish(),
	}),
	'users.delete': finished.nullable(),
	'visits.get': z.looseObject({
		id: text,
		locationId: text.nullish(),
		type: text.nullish(),
		customerId: text.nullish(),
		externalId: text.nullish(),
		externalCustomerId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		messagingTokens: z.array(model252Reply).nullish(),
		liveActivityToken: liveActivityToken2Reply.nullish(),
		notes: text.nullish(),
		sessionSeriesId: text.nullish(),
		serviceIds: z.array(text).nullish(),
		resourceIds: z.array(text).nullish(),
		dataFields: z.array(visitDataFieldReply).nullish(),
		partySize: count.nullish(),
		quotedWaitDuration: count.nullish(),
		position: count.nullish(),
		state: text.nullish(),
		tags: z.array(text).nullish(),
		date: text.nullish(),
		duration: count.nullish(),
		isBlock: flag.nullish(),
		source: text.nullish(),
		locale: text.nullish(),
		publicId: text.nullish(),
		ticket: text.nullish(),
		originalPosition: count.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		pendingTime: text.nullish(),
		draftTime: text.nullish(),
		bookingTime: text.nullish(),
		waitlistTime: text.nullish(),
		serveTime: text.nullish(),
		completedTime: text.nullish(),
		cancelTime: text.nullish(),
		removedTime: text.nullish(),
		noShowTime: text.nullish(),
		confirmedTime: text.nullish(),
		arrivedTime: text.nullish(),
		prioritizedTime: text.nullish(),
		expiredTime: text.nullish(),
		flaggedTime: text.nullish(),
		delayedTime: text.nullish(),
		importedTime: text.nullish(),
		nextInLineTime: text.nullish(),
		nextInLineTriggerTime: text.nullish(),
		rejectedTime: text.nullish(),
		alertedTime: text.nullish(),
		lastAlertedTime: text.nullish(),
		pendingExpireTime: text.nullish(),
		surveyTime: text.nullish(),
		triggeredSurveys: z.array(text).nullish(),
		waitDuration: count.nullish(),
		serveDuration: count.nullish(),
		estWaitDuration: count.nullish(),
		originalEstWaitDuration: count.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		isAnonymized: flag.nullish(),
		orderValue: orderValueReply.nullish(),
		metadata: map.nullish(),
		stepId: text.nullish(),
	}),
	'visits.getPublicId': z.looseObject({
		id: text,
		locationId: text.nullish(),
		type: text.nullish(),
		customerId: text.nullish(),
		externalId: text.nullish(),
		externalCustomerId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		messagingTokens: z.array(model252Reply).nullish(),
		liveActivityToken: liveActivityToken2Reply.nullish(),
		notes: text.nullish(),
		sessionSeriesId: text.nullish(),
		serviceIds: z.array(text).nullish(),
		resourceIds: z.array(text).nullish(),
		dataFields: z.array(visitDataFieldReply).nullish(),
		partySize: count.nullish(),
		quotedWaitDuration: count.nullish(),
		position: count.nullish(),
		state: text.nullish(),
		tags: z.array(text).nullish(),
		date: text.nullish(),
		duration: count.nullish(),
		isBlock: flag.nullish(),
		source: text.nullish(),
		locale: text.nullish(),
		publicId: text.nullish(),
		ticket: text.nullish(),
		originalPosition: count.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		pendingTime: text.nullish(),
		draftTime: text.nullish(),
		bookingTime: text.nullish(),
		waitlistTime: text.nullish(),
		serveTime: text.nullish(),
		completedTime: text.nullish(),
		cancelTime: text.nullish(),
		removedTime: text.nullish(),
		noShowTime: text.nullish(),
		confirmedTime: text.nullish(),
		arrivedTime: text.nullish(),
		prioritizedTime: text.nullish(),
		expiredTime: text.nullish(),
		flaggedTime: text.nullish(),
		delayedTime: text.nullish(),
		importedTime: text.nullish(),
		nextInLineTime: text.nullish(),
		nextInLineTriggerTime: text.nullish(),
		rejectedTime: text.nullish(),
		alertedTime: text.nullish(),
		lastAlertedTime: text.nullish(),
		pendingExpireTime: text.nullish(),
		surveyTime: text.nullish(),
		triggeredSurveys: z.array(text).nullish(),
		waitDuration: count.nullish(),
		serveDuration: count.nullish(),
		estWaitDuration: count.nullish(),
		originalEstWaitDuration: count.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		isAnonymized: flag.nullish(),
		orderValue: orderValueReply.nullish(),
		metadata: map.nullish(),
		stepId: text.nullish(),
	}),
	'visits.update': z.looseObject({
		id: text,
		locationId: text.nullish(),
		type: text.nullish(),
		customerId: text.nullish(),
		externalId: text.nullish(),
		externalCustomerId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		messagingTokens: z.array(model252Reply).nullish(),
		liveActivityToken: liveActivityToken2Reply.nullish(),
		notes: text.nullish(),
		sessionSeriesId: text.nullish(),
		serviceIds: z.array(text).nullish(),
		resourceIds: z.array(text).nullish(),
		dataFields: z.array(visitDataFieldReply).nullish(),
		partySize: count.nullish(),
		quotedWaitDuration: count.nullish(),
		position: count.nullish(),
		state: text.nullish(),
		tags: z.array(text).nullish(),
		date: text.nullish(),
		duration: count.nullish(),
		isBlock: flag.nullish(),
		source: text.nullish(),
		locale: text.nullish(),
		publicId: text.nullish(),
		ticket: text.nullish(),
		originalPosition: count.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		pendingTime: text.nullish(),
		draftTime: text.nullish(),
		bookingTime: text.nullish(),
		waitlistTime: text.nullish(),
		serveTime: text.nullish(),
		completedTime: text.nullish(),
		cancelTime: text.nullish(),
		removedTime: text.nullish(),
		noShowTime: text.nullish(),
		confirmedTime: text.nullish(),
		arrivedTime: text.nullish(),
		prioritizedTime: text.nullish(),
		expiredTime: text.nullish(),
		flaggedTime: text.nullish(),
		delayedTime: text.nullish(),
		importedTime: text.nullish(),
		nextInLineTime: text.nullish(),
		nextInLineTriggerTime: text.nullish(),
		rejectedTime: text.nullish(),
		alertedTime: text.nullish(),
		lastAlertedTime: text.nullish(),
		pendingExpireTime: text.nullish(),
		surveyTime: text.nullish(),
		triggeredSurveys: z.array(text).nullish(),
		waitDuration: count.nullish(),
		serveDuration: count.nullish(),
		estWaitDuration: count.nullish(),
		originalEstWaitDuration: count.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		isAnonymized: flag.nullish(),
		orderValue: orderValueReply.nullish(),
		metadata: map.nullish(),
		stepId: text.nullish(),
	}),
	'visits.annotate': z.looseObject({
		id: text,
		locationId: text.nullish(),
		type: text.nullish(),
		customerId: text.nullish(),
		externalId: text.nullish(),
		externalCustomerId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		messagingTokens: z.array(model252Reply).nullish(),
		liveActivityToken: liveActivityToken2Reply.nullish(),
		notes: text.nullish(),
		sessionSeriesId: text.nullish(),
		serviceIds: z.array(text).nullish(),
		resourceIds: z.array(text).nullish(),
		dataFields: z.array(visitDataFieldReply).nullish(),
		partySize: count.nullish(),
		quotedWaitDuration: count.nullish(),
		position: count.nullish(),
		state: text.nullish(),
		tags: z.array(text).nullish(),
		date: text.nullish(),
		duration: count.nullish(),
		isBlock: flag.nullish(),
		source: text.nullish(),
		locale: text.nullish(),
		publicId: text.nullish(),
		ticket: text.nullish(),
		originalPosition: count.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		pendingTime: text.nullish(),
		draftTime: text.nullish(),
		bookingTime: text.nullish(),
		waitlistTime: text.nullish(),
		serveTime: text.nullish(),
		completedTime: text.nullish(),
		cancelTime: text.nullish(),
		removedTime: text.nullish(),
		noShowTime: text.nullish(),
		confirmedTime: text.nullish(),
		arrivedTime: text.nullish(),
		prioritizedTime: text.nullish(),
		expiredTime: text.nullish(),
		flaggedTime: text.nullish(),
		delayedTime: text.nullish(),
		importedTime: text.nullish(),
		nextInLineTime: text.nullish(),
		nextInLineTriggerTime: text.nullish(),
		rejectedTime: text.nullish(),
		alertedTime: text.nullish(),
		lastAlertedTime: text.nullish(),
		pendingExpireTime: text.nullish(),
		surveyTime: text.nullish(),
		triggeredSurveys: z.array(text).nullish(),
		waitDuration: count.nullish(),
		serveDuration: count.nullish(),
		estWaitDuration: count.nullish(),
		originalEstWaitDuration: count.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		isAnonymized: flag.nullish(),
		orderValue: orderValueReply.nullish(),
		metadata: map.nullish(),
		stepId: text.nullish(),
	}),
	'visits.delete': finished.nullable(),
	'webhooks.get': z.looseObject({
		url: text.nullish(),
		customHeaders: map.nullish(),
		secret: text.nullish(),
		eventTypes: z.array(text).nullish(),
		locationIds: z.array(text).nullish(),
		visitStates: z.array(text).nullish(),
		isActive: flag.nullish(),
		authMethod: text.nullish(),
		oAuth: oAuthReply.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		numRequests: count.nullish(),
		failError: text.nullish(),
		failFirst: text.nullish(),
		failLast: text.nullish(),
	}),
	'webhooks.update': z.looseObject({
		url: text.nullish(),
		customHeaders: map.nullish(),
		secret: text.nullish(),
		eventTypes: z.array(text).nullish(),
		locationIds: z.array(text).nullish(),
		visitStates: z.array(text).nullish(),
		isActive: flag.nullish(),
		authMethod: text.nullish(),
		oAuth: oAuthReply.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		numRequests: count.nullish(),
		failError: text.nullish(),
		failFirst: text.nullish(),
		failLast: text.nullish(),
	}),
	'webhooks.delete': finished.nullable(),
	'analytics.getVisits': z.looseObject({
		locationIds: z.array(text),
		fromDate: text.nullish(),
		toDate: text.nullish(),
		timezone: text.nullish(),
		overall: visitAnalyticsStatsReply.nullish(),
		locations: z.array(visitAnalyticsGroupByReply).nullish(),
		resources: z.array(visitAnalyticsGroupByReply).nullish(),
		services: z.array(visitAnalyticsGroupByReply).nullish(),
		dataFields: z.array(visitAnalyticsGroupByReply).nullish(),
		partySizes: z.array(visitAnalyticsGroupByReply).nullish(),
		users: z.array(visitAnalyticsGroupByReply).nullish(),
	}),
	'analytics.getVisitsByDate': z.looseObject({
		locationIds: z.array(text),
		fromDate: text.nullish(),
		toDate: text.nullish(),
		timezone: text.nullish(),
		dates: z.array(visitAnalyticsStats2Reply).nullish(),
	}),
	'apiKeys.list': z.array(apiKeyResponseReply),
	'apiKeys.create': z.looseObject({
		id: text,
		accountId: text.nullish(),
		organizationId: text.nullish(),
		userId: text.nullish(),
		key: text.nullish(),
		created: text.nullish(),
		lastActive: text.nullish(),
		userInfo: userInfoReply.nullish(),
	}),
	'customerNotes.list': z.looseObject({ and: z.array(text) }),
	'customerNotes.create': z.looseObject({
		id: text,
		locationId: text.nullish(),
		visitId: text.nullish(),
		content: text.nullish(),
		createdBy: text.nullish(),
		createdByName: text.nullish(),
		updatedBy: text.nullish(),
		updatedByName: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
	}),
	'customerNotes.get': z.looseObject({
		id: text,
		locationId: text.nullish(),
		visitId: text.nullish(),
		content: text.nullish(),
		createdBy: text.nullish(),
		createdByName: text.nullish(),
		updatedBy: text.nullish(),
		updatedByName: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
	}),
	'customers.export': z.string(),
	'dataFields.listTree': z.array(dataFieldResponseReply),
	'messageSettings.list': z.array(messageConfigResponseReply),
	'messageTexts.list': z.looseObject({
		results: z.array(messageTemplateResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'locations.get': z.looseObject({
		address: address1Reply.nullish(),
		allowEstWaitToExceedHours: flag.nullish(),
		assignedPlugins: z.array(model34Reply).nullish(),
		bookingAllowOverbooking: flag.nullish(),
		bookingHours: hoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		bookingRejectUnknownCustomers: flag.nullish(),
		bookingSlotColor: text.nullish(),
		bookingWaitlistOrder: text.nullish(),
		businessName: text.nullish(),
		businessType: text.nullish(),
		currency: text.nullish(),
		customerSearchMethod: text.nullish(),
		customerSessionOverlapMode: text.nullish(),
		defaultNumServers: count.nullish(),
		defaultVisitOrderValue: count.nullish(),
		defaultServeDuration: count.nullish(),
		displayName: text.nullish(),
		email: text.nullish(),
		emailReplyToAddress: text.nullish(),
		enableResourceAutoAway: flag.nullish(),
		enableResourceAwayAtLogout: flag.nullish(),
		expiryRules: visitExpiryRulesReply.nullish(),
		externalCustomerIdValidation: text.nullish(),
		goals: z.array(goalMetricTargetPairReply).nullish(),
		addGoals: z.array(goalMetricTargetPairReply).nullish(),
		removeGoals: z.array(goalMetricTargetPairReply).nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		i18n: map.nullish(),
		isActive: flag.nullish(),
		isForceClosed: flag.nullish(),
		isForceOpen: flag.nullish(),
		isGoogleWaitlist: flag.nullish(),
		isMaxCapacityActive: flag.nullish(),
		isPublicBooking: flag.nullish(),
		isPublicCheckIn: flag.nullish(),
		isPublicIndexed: flag.nullish(),
		isPublicSearch: flag.nullish(),
		isPublicWaitlist: flag.nullish(),
		logoUrl: text.nullish(),
		publicLogoUrl: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		addLabels: z.array(labelNameValuePairReply).nullish(),
		removeLabels: z.array(labelNameValuePairReply).nullish(),
		maxPartySize: count.nullish(),
		maxPartySizeBookings: count.nullish(),
		maxServing: count.nullish(),
		maxServingActive: flag.nullish(),
		maxServingIncludeUpcoming: flag.nullish(),
		maxWaiting: count.nullish(),
		maxWaitingActive: flag.nullish(),
		metadata: map.nullish(),
		openWaitlistOnlyAtMaxCapacity: flag.nullish(),
		phone: text.nullish(),
		publicLocales: z.array(text).nullish(),
		publicRegistrationHeaderContent: text.nullish(),
		publicTheme: publicThemeReply.nullish(),
		recaptchaIpAllowlist: z.array(text).nullish(),
		recaptchaMinScore: count.nullish(),
		replyTriggers: z.array(replyTriggerReply).nullish(),
		resourceCategoryDisplay: text.nullish(),
		resourceCategoryOpenState: text.nullish(),
		resourceItemLayout: text.nullish(),
		savedReplies: z.array(savedReplyReply).nullish(),
		serviceCategoryDisplay: text.nullish(),
		serviceCategoryOpenState: text.nullish(),
		serviceItemLayout: text.nullish(),
		showEmailQrCode: flag.nullish(),
		signUpTriggers: z.array(signUpTriggerReply).nullish(),
		smsSignupAction: text.nullish(),
		theme: text.nullish(),
		ticketPrefix: text.nullish(),
		ticketPrefixMode: text.nullish(),
		visitLockDisabled: flag.nullish(),
		visitQrCodeAction: text.nullish(),
		quickVisitRules: quickVisitRulesReply.nullish(),
		visitRules: open.nullish(),
		visitSteps: visitStepsReply.nullish(),
		visitTagRules: z.array(visitTagRuleReply).nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		waitlistRejectUnknownCustomers: flag.nullish(),
		website: text.nullish(),
		customStyleUrl: text.nullish(),
		externalId: text.nullish(),
		name: text.nullish(),
		publicStyleUrl: text.nullish(),
		shortName: text.nullish(),
		id: text,
		timezone: text.nullish(),
		coordinates: coordinatesReply.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
	}),
	'locationStatus.get': z.looseObject({
		id: text,
		accountId: text.nullish(),
		name: text.nullish(),
		displayName: text.nullish(),
		shortName: text.nullish(),
		businessName: text.nullish(),
		businessType: text.nullish(),
		address: addressReply.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		timezone: text.nullish(),
		currency: text.nullish(),
		publicLocales: z.array(map).nullish(),
		logoUrl: text.nullish(),
		publicLogoUrl: text.nullish(),
		maxPartySize: count.nullish(),
		maxPartySizeBookings: count.nullish(),
		accountShortName: text.nullish(),
		accountBusinessName: text.nullish(),
		accountDisplayName: text.nullish(),
		isFreeAccount: flag.nullish(),
		publicPagesExperiments: z.array(text).nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		isActive: flag.nullish(),
		isWaitlistActive: flag.nullish(),
		isBookingActive: flag.nullish(),
		isPublicSearch: flag.nullish(),
		isPublicBooking: flag.nullish(),
		isPublicWaitlist: flag.nullish(),
		isPublicCheckIn: flag.nullish(),
		isOpen: flag.nullish(),
		isWaitlistOpen: flag.nullish(),
		isBookingOpen: flag.nullish(),
		isForceOpen: flag.nullish(),
		isForceClosed: flag.nullish(),
		isWaitlistFull: flag.nullish(),
		isServingFull: flag.nullish(),
		showCheckInWelcome: flag.nullish(),
		allowSMSSignup: flag.nullish(),
		allowIncomingMessages: flag.nullish(),
		resources: z.array(text).nullish(),
		services: z.array(text).nullish(),
		activeResources: z.array(text).nullish(),
		activeServices: z.array(text).nullish(),
		availabilityStateByResource: z
			.looseObject({ array: text.nullish() })
			.nullish(),
		availableWaitlistResourceIds: z.array(text).nullish(),
		availableWaitlistServiceIds: z.array(text).nullish(),
		availableBookingResourceIds: z.array(text).nullish(),
		availableBookingServiceIds: z.array(text).nullish(),
		hasCapacitySinceByResource: z
			.looseObject({ array: text.nullish() })
			.nullish(),
		numServers: count.nullish(),
		numWaitingByResource: map.nullish(),
		numServingByResource: map.nullish(),
		numWaitingGuestsByResource: map.nullish(),
		numServingGuestsByResource: map.nullish(),
		numWaitingByPartySize: map.nullish(),
		numServingByPartySize: map.nullish(),
		numWaitingByService: map.nullish(),
		numServingByService: map.nullish(),
		numPendingWaiting: count.nullish(),
		numDraftWaiting: count.nullish(),
		numDraftBooked: count.nullish(),
		numWaiting: count.nullish(),
		numServing: count.nullish(),
		numBooked: count.nullish(),
		numPendingWaitingGuests: count.nullish(),
		numDraftWaitingGuests: count.nullish(),
		numDraftBookedGuests: count.nullish(),
		numWaitingGuests: count.nullish(),
		numServingGuests: count.nullish(),
		numBookedGuests: count.nullish(),
		nextTicket: count.nullish(),
		waitEstimationMethodInfo: waitEstimationMethodInfoReply.nullish(),
		openDuration: count.nullish(),
		wait: count.nullish(),
		waitByPartySize: map.nullish(),
		waitByResource: map.nullish(),
		waitByService: map.nullish(),
		naEstWaitReason: text.nullish(),
		smsProviderNumbers: z.array(text).nullish(),
		lastBookingUpdate: text.nullish(),
		lastActive: text.nullish(),
		updated: text.nullish(),
	}),
	'locationStatus.refresh': z.looseObject({
		id: text,
		accountId: text.nullish(),
		name: text.nullish(),
		displayName: text.nullish(),
		shortName: text.nullish(),
		businessName: text.nullish(),
		businessType: text.nullish(),
		address: addressReply.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		timezone: text.nullish(),
		currency: text.nullish(),
		publicLocales: z.array(map).nullish(),
		logoUrl: text.nullish(),
		publicLogoUrl: text.nullish(),
		maxPartySize: count.nullish(),
		maxPartySizeBookings: count.nullish(),
		accountShortName: text.nullish(),
		accountBusinessName: text.nullish(),
		accountDisplayName: text.nullish(),
		isFreeAccount: flag.nullish(),
		publicPagesExperiments: z.array(text).nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		isActive: flag.nullish(),
		isWaitlistActive: flag.nullish(),
		isBookingActive: flag.nullish(),
		isPublicSearch: flag.nullish(),
		isPublicBooking: flag.nullish(),
		isPublicWaitlist: flag.nullish(),
		isPublicCheckIn: flag.nullish(),
		isOpen: flag.nullish(),
		isWaitlistOpen: flag.nullish(),
		isBookingOpen: flag.nullish(),
		isForceOpen: flag.nullish(),
		isForceClosed: flag.nullish(),
		isWaitlistFull: flag.nullish(),
		isServingFull: flag.nullish(),
		showCheckInWelcome: flag.nullish(),
		allowSMSSignup: flag.nullish(),
		allowIncomingMessages: flag.nullish(),
		resources: z.array(text).nullish(),
		services: z.array(text).nullish(),
		activeResources: z.array(text).nullish(),
		activeServices: z.array(text).nullish(),
		availabilityStateByResource: z
			.looseObject({ array: text.nullish() })
			.nullish(),
		availableWaitlistResourceIds: z.array(text).nullish(),
		availableWaitlistServiceIds: z.array(text).nullish(),
		availableBookingResourceIds: z.array(text).nullish(),
		availableBookingServiceIds: z.array(text).nullish(),
		hasCapacitySinceByResource: z
			.looseObject({ array: text.nullish() })
			.nullish(),
		numServers: count.nullish(),
		numWaitingByResource: map.nullish(),
		numServingByResource: map.nullish(),
		numWaitingGuestsByResource: map.nullish(),
		numServingGuestsByResource: map.nullish(),
		numWaitingByPartySize: map.nullish(),
		numServingByPartySize: map.nullish(),
		numWaitingByService: map.nullish(),
		numServingByService: map.nullish(),
		numPendingWaiting: count.nullish(),
		numDraftWaiting: count.nullish(),
		numDraftBooked: count.nullish(),
		numWaiting: count.nullish(),
		numServing: count.nullish(),
		numBooked: count.nullish(),
		numPendingWaitingGuests: count.nullish(),
		numDraftWaitingGuests: count.nullish(),
		numDraftBookedGuests: count.nullish(),
		numWaitingGuests: count.nullish(),
		numServingGuests: count.nullish(),
		numBookedGuests: count.nullish(),
		nextTicket: count.nullish(),
		waitEstimationMethodInfo: waitEstimationMethodInfoReply.nullish(),
		openDuration: count.nullish(),
		wait: count.nullish(),
		waitByPartySize: map.nullish(),
		waitByResource: map.nullish(),
		waitByService: map.nullish(),
		naEstWaitReason: text.nullish(),
		smsProviderNumbers: z.array(text).nullish(),
		lastBookingUpdate: text.nullish(),
		lastActive: text.nullish(),
		updated: text.nullish(),
	}),
	'messages.get': z.looseObject({
		id: text,
		type: text.nullish(),
		channel: text.nullish(),
		isIncoming: flag.nullish(),
		sender: text.nullish(),
		recipient: text.nullish(),
		senderName: text.nullish(),
		recipientName: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		substitutions: map.nullish(),
		templateId: text.nullish(),
		locationId: text.nullish(),
		customerId: text.nullish(),
		visitId: text.nullish(),
		externalId: text.nullish(),
		providerId: text.nullish(),
		state: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		errorCode: text.nullish(),
		errorMessage: text.nullish(),
		isAnonymized: flag.nullish(),
		isRead: flag.nullish(),
	}),
	'messages.setRead': z.looseObject({
		id: text,
		type: text.nullish(),
		channel: text.nullish(),
		isIncoming: flag.nullish(),
		sender: text.nullish(),
		recipient: text.nullish(),
		senderName: text.nullish(),
		recipientName: text.nullish(),
		subject: text.nullish(),
		body: text.nullish(),
		substitutions: map.nullish(),
		templateId: text.nullish(),
		locationId: text.nullish(),
		customerId: text.nullish(),
		visitId: text.nullish(),
		externalId: text.nullish(),
		providerId: text.nullish(),
		state: text.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		errorCode: text.nullish(),
		errorMessage: text.nullish(),
		isAnonymized: flag.nullish(),
		isRead: flag.nullish(),
	}),
	'resources.listAvailability': z.array(model29Reply),
	'resources.listTree': z.array(resourceResponse1Reply),
	'services.listTree': z.array(serviceResponse1Reply),
	'users.search': z.looseObject({
		results: z.array(userResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'visits.export': z.string().nullable(),
	'visits.listFirstFreeDates': z.array(text),
	'visits.listFirstFreeSlots': z.array(bookingAvailabilityReply),
	'visits.search': z.looseObject({
		results: z.array(visitResponseReply),
		limit: count.nullish(),
		page: count.nullish(),
	}),
	'sessions.list': z.looseObject({
		results: z.array(sessionListItemResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'sessions.listAvailability': z.union([model34Reply, z.array(model34Reply)]),
	'audits.list': z.looseObject({
		results: z.array(auditEntryResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'visits.listFreeSlots': z.array(bookingAvailabilityReply),
	'customers.list': z.looseObject({
		results: z.array(customerResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'customers.create': z.looseObject({
		id: text,
		externalId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		notes: text.nullish(),
		tags: z.array(text).nullish(),
		locationIds: z.array(text).nullish(),
		states: map.nullish(),
		lastVisits: map.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		metadata: map.nullish(),
		isAnonymized: flag.nullish(),
	}),
	'dataFields.list': z.looseObject({
		results: z.array(dataFieldResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'dataFields.create': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		type: text.nullish(),
		isRequired: flag.nullish(),
		isRequiredPublic: flag.nullish(),
		inputOptions: z.array(text).nullish(),
		inputOptionsUrl: text.nullish(),
		isMultiple: flag.nullish(),
		placeholder: text.nullish(),
		showOtherOption: flag.nullish(),
		validation: text.nullish(),
		defaultValue: text.nullish(),
		isSensitive: flag.nullish(),
		minValue: text.nullish(),
		maxValue: text.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		i18n: map.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		inputType: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'invites.list': z.looseObject({
		results: z.array(inviteResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'invites.create': z.looseObject({
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		defaultLocationId: text.nullish(),
		locationIds: z.union([z.array(text), text]).nullish(),
		roles: z.array(text).nullish(),
		resourceId: text.nullish(),
		id: text,
		businessName: text.nullish(),
		accountId: text.nullish(),
		created: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
	}),
	'locations.list': z.looseObject({
		results: z.array(locationResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'locations.create': z.looseObject({
		address: address1Reply.nullish(),
		allowEstWaitToExceedHours: flag.nullish(),
		assignedPlugins: z.array(model34Reply).nullish(),
		bookingAllowOverbooking: flag.nullish(),
		bookingHours: hoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		bookingRejectUnknownCustomers: flag.nullish(),
		bookingSlotColor: text.nullish(),
		bookingWaitlistOrder: text.nullish(),
		businessName: text.nullish(),
		businessType: text.nullish(),
		currency: text.nullish(),
		customerSearchMethod: text.nullish(),
		customerSessionOverlapMode: text.nullish(),
		defaultNumServers: count.nullish(),
		defaultVisitOrderValue: count.nullish(),
		defaultServeDuration: count.nullish(),
		displayName: text.nullish(),
		email: text.nullish(),
		emailReplyToAddress: text.nullish(),
		enableResourceAutoAway: flag.nullish(),
		enableResourceAwayAtLogout: flag.nullish(),
		expiryRules: visitExpiryRulesReply.nullish(),
		externalCustomerIdValidation: text.nullish(),
		goals: z.array(goalMetricTargetPairReply).nullish(),
		addGoals: z.array(goalMetricTargetPairReply).nullish(),
		removeGoals: z.array(goalMetricTargetPairReply).nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		i18n: map.nullish(),
		isActive: flag.nullish(),
		isForceClosed: flag.nullish(),
		isForceOpen: flag.nullish(),
		isGoogleWaitlist: flag.nullish(),
		isMaxCapacityActive: flag.nullish(),
		isPublicBooking: flag.nullish(),
		isPublicCheckIn: flag.nullish(),
		isPublicIndexed: flag.nullish(),
		isPublicSearch: flag.nullish(),
		isPublicWaitlist: flag.nullish(),
		logoUrl: text.nullish(),
		publicLogoUrl: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		addLabels: z.array(labelNameValuePairReply).nullish(),
		removeLabels: z.array(labelNameValuePairReply).nullish(),
		maxPartySize: count.nullish(),
		maxPartySizeBookings: count.nullish(),
		maxServing: count.nullish(),
		maxServingActive: flag.nullish(),
		maxServingIncludeUpcoming: flag.nullish(),
		maxWaiting: count.nullish(),
		maxWaitingActive: flag.nullish(),
		metadata: map.nullish(),
		openWaitlistOnlyAtMaxCapacity: flag.nullish(),
		phone: text.nullish(),
		publicLocales: z.array(text).nullish(),
		publicRegistrationHeaderContent: text.nullish(),
		publicTheme: publicThemeReply.nullish(),
		recaptchaIpAllowlist: z.array(text).nullish(),
		recaptchaMinScore: count.nullish(),
		replyTriggers: z.array(replyTriggerReply).nullish(),
		resourceCategoryDisplay: text.nullish(),
		resourceCategoryOpenState: text.nullish(),
		resourceItemLayout: text.nullish(),
		savedReplies: z.array(savedReplyReply).nullish(),
		serviceCategoryDisplay: text.nullish(),
		serviceCategoryOpenState: text.nullish(),
		serviceItemLayout: text.nullish(),
		showEmailQrCode: flag.nullish(),
		signUpTriggers: z.array(signUpTriggerReply).nullish(),
		smsSignupAction: text.nullish(),
		theme: text.nullish(),
		ticketPrefix: text.nullish(),
		ticketPrefixMode: text.nullish(),
		visitLockDisabled: flag.nullish(),
		visitQrCodeAction: text.nullish(),
		quickVisitRules: quickVisitRulesReply.nullish(),
		visitRules: open.nullish(),
		visitSteps: visitStepsReply.nullish(),
		visitTagRules: z.array(visitTagRuleReply).nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		waitlistRejectUnknownCustomers: flag.nullish(),
		website: text.nullish(),
		customStyleUrl: text.nullish(),
		externalId: text.nullish(),
		name: text.nullish(),
		publicStyleUrl: text.nullish(),
		shortName: text.nullish(),
		id: text,
		timezone: text.nullish(),
		coordinates: coordinatesReply.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
	}),
	'locationStatus.list': z.looseObject({
		results: z.array(locationStatusResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'messages.list': z.looseObject({
		results: z.array(messageResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'resources.list': z.looseObject({
		results: z.array(resourceResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'resources.create': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		isRequired: flag.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		location: text.nullish(),
		url: text.nullish(),
		allowSharing: flag.nullish(),
		isAway: flag.nullish(),
		isAwayFrom: z.union([text, count]).nullish(),
		isAwayTo: z.union([text, count]).nullish(),
		isAwayReason: text.nullish(),
		enableAutoAway: flag.nullish(),
		requireUserActiveOnLocation: flag.nullish(),
		isMale: flag.nullish(),
		minServed: count.nullish(),
		maxServed: count.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		maxSelectionStaff: count.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		serviceDurationModifier: count.nullish(),
		firstAvailableDisplay: text.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: resourceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		alias: text.nullish(),
		includeInRestrictedMode: flag.nullish(),
		staffPreSelectionModes: map.nullish(),
		includeInWaitEstimation: flag.nullish(),
		staffSelectionComponent: text.nullish(),
		userId: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'services.list': z.looseObject({
		results: z.array(serviceResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'services.create': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		price: count.nullish(),
		orderValue: count.nullish(),
		currency: text.nullish(),
		duration: count.nullish(),
		slotDuration: count.nullish(),
		publicSlotDuration: count.nullish(),
		bufferDuration: count.nullish(),
		bookingSyncDisabled: flag.nullish(),
		allowSharing: flag.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: serviceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		sessions: z.array(sessionReply).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		alias: text.nullish(),
		minBookingLeadDuration: count.nullish(),
		maxBookingLeadDuration: count.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		schedulingMode: text.nullish(),
	}),
	'users.list': z.looseObject({
		results: z.array(userResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'users.create': z.looseObject({
		id: text,
		accountId: text.nullish(),
		organizationId: text.nullish(),
		name: text.nullish(),
		email: text.nullish(),
		phone: text.nullish(),
		photoUrl: text.nullish(),
		defaultLocationId: text.nullish(),
		locationIds: z.union([z.array(text), text]).nullish(),
		roles: z.array(text).nullish(),
		password: text.nullish(),
		reports: userReportsByIdReply.nullish(),
		messagingTokens: z.array(model242Reply).nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		rateLimitMax: count.nullish(),
		rateLimitDuration: count.nullish(),
		language: text.nullish(),
		locale: text.nullish(),
		authTokensRevoked: text.nullish(),
		skipOnboarding: flag.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		externalId: text.nullish(),
		metadata: map.nullish(),
		resourceId: text.nullish(),
		resourceCategoryId: text.nullish(),
	}),
	'visits.list': z.looseObject({
		results: z.array(visitResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'visits.create': z.looseObject({
		id: text,
		locationId: text.nullish(),
		type: text.nullish(),
		customerId: text.nullish(),
		externalId: text.nullish(),
		externalCustomerId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		messagingTokens: z.array(model252Reply).nullish(),
		liveActivityToken: liveActivityToken2Reply.nullish(),
		notes: text.nullish(),
		sessionSeriesId: text.nullish(),
		serviceIds: z.array(text).nullish(),
		resourceIds: z.array(text).nullish(),
		dataFields: z.array(visitDataFieldReply).nullish(),
		partySize: count.nullish(),
		quotedWaitDuration: count.nullish(),
		position: count.nullish(),
		state: text.nullish(),
		tags: z.array(text).nullish(),
		date: text.nullish(),
		duration: count.nullish(),
		isBlock: flag.nullish(),
		source: text.nullish(),
		locale: text.nullish(),
		publicId: text.nullish(),
		ticket: text.nullish(),
		originalPosition: count.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		pendingTime: text.nullish(),
		draftTime: text.nullish(),
		bookingTime: text.nullish(),
		waitlistTime: text.nullish(),
		serveTime: text.nullish(),
		completedTime: text.nullish(),
		cancelTime: text.nullish(),
		removedTime: text.nullish(),
		noShowTime: text.nullish(),
		confirmedTime: text.nullish(),
		arrivedTime: text.nullish(),
		prioritizedTime: text.nullish(),
		expiredTime: text.nullish(),
		flaggedTime: text.nullish(),
		delayedTime: text.nullish(),
		importedTime: text.nullish(),
		nextInLineTime: text.nullish(),
		nextInLineTriggerTime: text.nullish(),
		rejectedTime: text.nullish(),
		alertedTime: text.nullish(),
		lastAlertedTime: text.nullish(),
		pendingExpireTime: text.nullish(),
		surveyTime: text.nullish(),
		triggeredSurveys: z.array(text).nullish(),
		waitDuration: count.nullish(),
		serveDuration: count.nullish(),
		estWaitDuration: count.nullish(),
		originalEstWaitDuration: count.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		isAnonymized: flag.nullish(),
		orderValue: orderValueReply.nullish(),
		metadata: map.nullish(),
		stepId: text.nullish(),
	}),
	'webhooks.list': z.looseObject({
		results: z.array(webhookResponseReply),
		limit: count.nullish(),
		startAt: text.nullish(),
		endAt: text.nullish(),
	}),
	'webhooks.create': z.looseObject({
		url: text.nullish(),
		customHeaders: map.nullish(),
		secret: text.nullish(),
		eventTypes: z.array(text).nullish(),
		locationIds: z.array(text).nullish(),
		visitStates: z.array(text).nullish(),
		isActive: flag.nullish(),
		authMethod: text.nullish(),
		oAuth: oAuthReply.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		numRequests: count.nullish(),
		failError: text.nullish(),
		failFirst: text.nullish(),
		failLast: text.nullish(),
	}),
	'dataFields.duplicate': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		type: text.nullish(),
		isRequired: flag.nullish(),
		isRequiredPublic: flag.nullish(),
		inputOptions: z.array(text).nullish(),
		inputOptionsUrl: text.nullish(),
		isMultiple: flag.nullish(),
		placeholder: text.nullish(),
		showOtherOption: flag.nullish(),
		validation: text.nullish(),
		defaultValue: text.nullish(),
		isSensitive: flag.nullish(),
		minValue: text.nullish(),
		maxValue: text.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		i18n: map.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		inputType: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'invites.resend': finished.nullable(),
	'locations.setOpen': z.looseObject({
		address: address1Reply.nullish(),
		allowEstWaitToExceedHours: flag.nullish(),
		assignedPlugins: z.array(model34Reply).nullish(),
		bookingAllowOverbooking: flag.nullish(),
		bookingHours: hoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		bookingRejectUnknownCustomers: flag.nullish(),
		bookingSlotColor: text.nullish(),
		bookingWaitlistOrder: text.nullish(),
		businessName: text.nullish(),
		businessType: text.nullish(),
		currency: text.nullish(),
		customerSearchMethod: text.nullish(),
		customerSessionOverlapMode: text.nullish(),
		defaultNumServers: count.nullish(),
		defaultVisitOrderValue: count.nullish(),
		defaultServeDuration: count.nullish(),
		displayName: text.nullish(),
		email: text.nullish(),
		emailReplyToAddress: text.nullish(),
		enableResourceAutoAway: flag.nullish(),
		enableResourceAwayAtLogout: flag.nullish(),
		expiryRules: visitExpiryRulesReply.nullish(),
		externalCustomerIdValidation: text.nullish(),
		goals: z.array(goalMetricTargetPairReply).nullish(),
		addGoals: z.array(goalMetricTargetPairReply).nullish(),
		removeGoals: z.array(goalMetricTargetPairReply).nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		i18n: map.nullish(),
		isActive: flag.nullish(),
		isForceClosed: flag.nullish(),
		isForceOpen: flag.nullish(),
		isGoogleWaitlist: flag.nullish(),
		isMaxCapacityActive: flag.nullish(),
		isPublicBooking: flag.nullish(),
		isPublicCheckIn: flag.nullish(),
		isPublicIndexed: flag.nullish(),
		isPublicSearch: flag.nullish(),
		isPublicWaitlist: flag.nullish(),
		logoUrl: text.nullish(),
		publicLogoUrl: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		addLabels: z.array(labelNameValuePairReply).nullish(),
		removeLabels: z.array(labelNameValuePairReply).nullish(),
		maxPartySize: count.nullish(),
		maxPartySizeBookings: count.nullish(),
		maxServing: count.nullish(),
		maxServingActive: flag.nullish(),
		maxServingIncludeUpcoming: flag.nullish(),
		maxWaiting: count.nullish(),
		maxWaitingActive: flag.nullish(),
		metadata: map.nullish(),
		openWaitlistOnlyAtMaxCapacity: flag.nullish(),
		phone: text.nullish(),
		publicLocales: z.array(text).nullish(),
		publicRegistrationHeaderContent: text.nullish(),
		publicTheme: publicThemeReply.nullish(),
		recaptchaIpAllowlist: z.array(text).nullish(),
		recaptchaMinScore: count.nullish(),
		replyTriggers: z.array(replyTriggerReply).nullish(),
		resourceCategoryDisplay: text.nullish(),
		resourceCategoryOpenState: text.nullish(),
		resourceItemLayout: text.nullish(),
		savedReplies: z.array(savedReplyReply).nullish(),
		serviceCategoryDisplay: text.nullish(),
		serviceCategoryOpenState: text.nullish(),
		serviceItemLayout: text.nullish(),
		showEmailQrCode: flag.nullish(),
		signUpTriggers: z.array(signUpTriggerReply).nullish(),
		smsSignupAction: text.nullish(),
		theme: text.nullish(),
		ticketPrefix: text.nullish(),
		ticketPrefixMode: text.nullish(),
		visitLockDisabled: flag.nullish(),
		visitQrCodeAction: text.nullish(),
		quickVisitRules: quickVisitRulesReply.nullish(),
		visitRules: open.nullish(),
		visitSteps: visitStepsReply.nullish(),
		visitTagRules: z.array(visitTagRuleReply).nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		waitlistRejectUnknownCustomers: flag.nullish(),
		website: text.nullish(),
		customStyleUrl: text.nullish(),
		externalId: text.nullish(),
		name: text.nullish(),
		publicStyleUrl: text.nullish(),
		shortName: text.nullish(),
		id: text,
		timezone: text.nullish(),
		coordinates: coordinatesReply.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
	}),
	'locations.resetData': finished.nullable(),
	'locationStatus.refreshCounters': z.looseObject({
		id: text,
		accountId: text.nullish(),
		name: text.nullish(),
		displayName: text.nullish(),
		shortName: text.nullish(),
		businessName: text.nullish(),
		businessType: text.nullish(),
		address: addressReply.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		timezone: text.nullish(),
		currency: text.nullish(),
		publicLocales: z.array(map).nullish(),
		logoUrl: text.nullish(),
		publicLogoUrl: text.nullish(),
		maxPartySize: count.nullish(),
		maxPartySizeBookings: count.nullish(),
		accountShortName: text.nullish(),
		accountBusinessName: text.nullish(),
		accountDisplayName: text.nullish(),
		isFreeAccount: flag.nullish(),
		publicPagesExperiments: z.array(text).nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		isActive: flag.nullish(),
		isWaitlistActive: flag.nullish(),
		isBookingActive: flag.nullish(),
		isPublicSearch: flag.nullish(),
		isPublicBooking: flag.nullish(),
		isPublicWaitlist: flag.nullish(),
		isPublicCheckIn: flag.nullish(),
		isOpen: flag.nullish(),
		isWaitlistOpen: flag.nullish(),
		isBookingOpen: flag.nullish(),
		isForceOpen: flag.nullish(),
		isForceClosed: flag.nullish(),
		isWaitlistFull: flag.nullish(),
		isServingFull: flag.nullish(),
		showCheckInWelcome: flag.nullish(),
		allowSMSSignup: flag.nullish(),
		allowIncomingMessages: flag.nullish(),
		resources: z.array(text).nullish(),
		services: z.array(text).nullish(),
		activeResources: z.array(text).nullish(),
		activeServices: z.array(text).nullish(),
		availabilityStateByResource: z
			.looseObject({ array: text.nullish() })
			.nullish(),
		availableWaitlistResourceIds: z.array(text).nullish(),
		availableWaitlistServiceIds: z.array(text).nullish(),
		availableBookingResourceIds: z.array(text).nullish(),
		availableBookingServiceIds: z.array(text).nullish(),
		hasCapacitySinceByResource: z
			.looseObject({ array: text.nullish() })
			.nullish(),
		numServers: count.nullish(),
		numWaitingByResource: map.nullish(),
		numServingByResource: map.nullish(),
		numWaitingGuestsByResource: map.nullish(),
		numServingGuestsByResource: map.nullish(),
		numWaitingByPartySize: map.nullish(),
		numServingByPartySize: map.nullish(),
		numWaitingByService: map.nullish(),
		numServingByService: map.nullish(),
		numPendingWaiting: count.nullish(),
		numDraftWaiting: count.nullish(),
		numDraftBooked: count.nullish(),
		numWaiting: count.nullish(),
		numServing: count.nullish(),
		numBooked: count.nullish(),
		numPendingWaitingGuests: count.nullish(),
		numDraftWaitingGuests: count.nullish(),
		numDraftBookedGuests: count.nullish(),
		numWaitingGuests: count.nullish(),
		numServingGuests: count.nullish(),
		numBookedGuests: count.nullish(),
		nextTicket: count.nullish(),
		waitEstimationMethodInfo: waitEstimationMethodInfoReply.nullish(),
		openDuration: count.nullish(),
		wait: count.nullish(),
		waitByPartySize: map.nullish(),
		waitByResource: map.nullish(),
		waitByService: map.nullish(),
		naEstWaitReason: text.nullish(),
		smsProviderNumbers: z.array(text).nullish(),
		lastBookingUpdate: text.nullish(),
		lastActive: text.nullish(),
		updated: text.nullish(),
	}),
	'resources.setAway': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		isRequired: flag.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		location: text.nullish(),
		url: text.nullish(),
		allowSharing: flag.nullish(),
		isAway: flag.nullish(),
		isAwayFrom: z.union([text, count]).nullish(),
		isAwayTo: z.union([text, count]).nullish(),
		isAwayReason: text.nullish(),
		enableAutoAway: flag.nullish(),
		requireUserActiveOnLocation: flag.nullish(),
		isMale: flag.nullish(),
		minServed: count.nullish(),
		maxServed: count.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		maxSelectionStaff: count.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		serviceDurationModifier: count.nullish(),
		firstAvailableDisplay: text.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: resourceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		alias: text.nullish(),
		includeInRestrictedMode: flag.nullish(),
		staffPreSelectionModes: map.nullish(),
		includeInWaitEstimation: flag.nullish(),
		staffSelectionComponent: text.nullish(),
		userId: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'resources.duplicate': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		isRequired: flag.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		location: text.nullish(),
		url: text.nullish(),
		allowSharing: flag.nullish(),
		isAway: flag.nullish(),
		isAwayFrom: z.union([text, count]).nullish(),
		isAwayTo: z.union([text, count]).nullish(),
		isAwayReason: text.nullish(),
		enableAutoAway: flag.nullish(),
		requireUserActiveOnLocation: flag.nullish(),
		isMale: flag.nullish(),
		minServed: count.nullish(),
		maxServed: count.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		maxSelectionStaff: count.nullish(),
		supportedServiceIds: z.array(text).nullish(),
		serviceDurationModifier: count.nullish(),
		firstAvailableDisplay: text.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: resourceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		addSupportedServiceIds: z.array(text).nullish(),
		removeSupportedServiceIds: z.array(text).nullish(),
		alias: text.nullish(),
		includeInRestrictedMode: flag.nullish(),
		staffPreSelectionModes: map.nullish(),
		includeInWaitEstimation: flag.nullish(),
		staffSelectionComponent: text.nullish(),
		userId: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
	}),
	'services.duplicate': z.looseObject({
		name: text.nullish(),
		displayName: text.nullish(),
		description: text.nullish(),
		photoUrl: text.nullish(),
		color: text.nullish(),
		locationIds: z.array(text).nullish(),
		isActiveWaitlist: flag.nullish(),
		isActiveBooking: flag.nullish(),
		isActive: flag.nullish(),
		isPublic: flag.nullish(),
		externalId: text.nullish(),
		access: text.nullish(),
		order: count.nullish(),
		metadata: map.nullish(),
		i18n: map.nullish(),
		type: text.nullish(),
		parentId: text.nullish(),
		isCategory: flag.nullish(),
		price: count.nullish(),
		orderValue: count.nullish(),
		currency: text.nullish(),
		duration: count.nullish(),
		slotDuration: count.nullish(),
		publicSlotDuration: count.nullish(),
		bufferDuration: count.nullish(),
		bookingSyncDisabled: flag.nullish(),
		allowSharing: flag.nullish(),
		bookingSpotsPerDay: count.nullish(),
		minSelection: count.nullish(),
		maxSelection: count.nullish(),
		hours: hoursByDayReply.nullish(),
		hoursByDate: map.nullish(),
		waitlistHours: hoursByDayReply.nullish(),
		waitlistHoursByDate: map.nullish(),
		bookingHours: serviceBookingHoursByDayReply.nullish(),
		bookingHoursByDate: map.nullish(),
		sessions: z.array(sessionReply).nullish(),
		addLocationIds: z.array(text).nullish(),
		removeLocationIds: z.array(text).nullish(),
		alias: text.nullish(),
		minBookingLeadDuration: count.nullish(),
		maxBookingLeadDuration: count.nullish(),
		staffSelectionComponent: text.nullish(),
		id: text,
		created: text.nullish(),
		updated: text.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		labels: z.array(labelNameValuePairReply).nullish(),
		schedulingMode: text.nullish(),
	}),
	'visits.cancelMany': z
		.union([visitResponseReply, z.array(visitResponseReply)])
		.refine(
			(reply) =>
				[reply].flat().length > 0 &&
				[reply].flat().every((visit) => Boolean(visit.id)),
			'No id of a visit',
		),
	'visits.copy': z
		.union([visitResponseReply, z.array(visitResponseReply)])
		.refine(
			(reply) =>
				[reply].flat().length > 0 &&
				[reply].flat().every((visit) => Boolean(visit.id)),
			'No id of a visit',
		),
	'visits.deleteMany': finished.nullable(),
	'visits.expirePending': finished.nullable(),
	'visits.cancel': z.looseObject({
		id: text,
		locationId: text.nullish(),
		type: text.nullish(),
		customerId: text.nullish(),
		externalId: text.nullish(),
		externalCustomerId: text.nullish(),
		name: text.nullish(),
		firstName: text.nullish(),
		lastName: text.nullish(),
		phone: text.nullish(),
		email: text.nullish(),
		messagingTokens: z.array(model252Reply).nullish(),
		liveActivityToken: liveActivityToken2Reply.nullish(),
		notes: text.nullish(),
		sessionSeriesId: text.nullish(),
		serviceIds: z.array(text).nullish(),
		resourceIds: z.array(text).nullish(),
		dataFields: z.array(visitDataFieldReply).nullish(),
		partySize: count.nullish(),
		quotedWaitDuration: count.nullish(),
		position: count.nullish(),
		state: text.nullish(),
		tags: z.array(text).nullish(),
		date: text.nullish(),
		duration: count.nullish(),
		isBlock: flag.nullish(),
		source: text.nullish(),
		locale: text.nullish(),
		publicId: text.nullish(),
		ticket: text.nullish(),
		originalPosition: count.nullish(),
		created: text.nullish(),
		updated: text.nullish(),
		pendingTime: text.nullish(),
		draftTime: text.nullish(),
		bookingTime: text.nullish(),
		waitlistTime: text.nullish(),
		serveTime: text.nullish(),
		completedTime: text.nullish(),
		cancelTime: text.nullish(),
		removedTime: text.nullish(),
		noShowTime: text.nullish(),
		confirmedTime: text.nullish(),
		arrivedTime: text.nullish(),
		prioritizedTime: text.nullish(),
		expiredTime: text.nullish(),
		flaggedTime: text.nullish(),
		delayedTime: text.nullish(),
		importedTime: text.nullish(),
		nextInLineTime: text.nullish(),
		nextInLineTriggerTime: text.nullish(),
		rejectedTime: text.nullish(),
		alertedTime: text.nullish(),
		lastAlertedTime: text.nullish(),
		pendingExpireTime: text.nullish(),
		surveyTime: text.nullish(),
		triggeredSurveys: z.array(text).nullish(),
		waitDuration: count.nullish(),
		serveDuration: count.nullish(),
		estWaitDuration: count.nullish(),
		originalEstWaitDuration: count.nullish(),
		createdBy: text.nullish(),
		updatedBy: text.nullish(),
		isAnonymized: flag.nullish(),
		orderValue: orderValueReply.nullish(),
		metadata: map.nullish(),
		stepId: text.nullish(),
	}),
	'customers.search': z.looseObject({
		results: z.array(customerResponseReply),
		limit: count.nullish(),
		page: count.nullish(),
	}),
};
