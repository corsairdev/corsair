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
// The API reference leaves these open.
const open = z.json();
// The API reference does not say what comes back. false, 0 or a word is not taken for a finished change.
const done = z.union([
	z.record(z.string(), z.json()),
	z.array(z.json()),
	z.literal(true),
]);
// Named values the API reference does not list.
const map = z.record(z.string(), z.json());

/** A day or a moment. A moment without a time zone is allowed: the field says which zone HYROS then takes. */
const moment = z.union(
	[
		z.iso.date(),
		z.iso.datetime({ offset: true, local: true }),
		z.iso.datetime({ local: true, precision: -1 }),
	],
	{ error: 'Give a day or a time, such as 2026-08-27T14:00:00-05:00' },
);
/** Some dates take nothing finer than a second. */
const second = z.union(
	[z.iso.date(), z.iso.datetime({ offset: true, local: true, precision: 0 })],
	{
		error:
			'Give a day or a time without fractions of a second, such as 2026-08-27T14:00:00-05:00',
	},
);
/** Tags that record a sale start with $, and have an operation of their own. */
const plainTag = z
	.string()
	.min(1)
	.refine(
		(value) => !value.trim().startsWith('$'),
		'A tag that starts with $ records a sale: use leads.addSaleTags',
	);
/** A value in a list that HYROS reads from the address, where a quote ends it. */
const listed = z
	.string()
	.min(1)
	.refine(
		(value) => !value.includes('"'),
		'A value cannot hold a double quote',
	);
/** HYROS and Meta take no budget of 0. */
const above = z.number().positive('Give an amount above 0');
const amount = z.number().min(0);
/** A tag in the address. It can hold spaces, but nothing that leaves its place: no slash, no part of dots alone, nothing encoded already. */
const named = z
	.string()
	.refine(
		(value) =>
			!/^\s*(\.{1,2})?\s*$|[\\/\u0000-\u001f\u007f]|%[0-9a-f]{2}/i.test(value),
		'Not a valid tag',
	);

const itemInput = z.strictObject({
	name: z.string().describe('Name of the product.'),
	price: z
		.number()
		.min(0)
		.describe('Product price per unit (costOfGoods included).'),
	externalId: id
		.optional()
		.describe('Unique identifier from the external integration.'),
	quantity: z
		.number()
		.min(0)
		.optional()
		.describe('Number of copies purchased. Defaults to 1.'),
	sku: z.string().optional().describe('Unique product reference code.'),
	costOfGoods: z
		.number()
		.min(0)
		.optional()
		.describe(
			'Cost per unit of manufacture. Must be included in the price. Defaults to 0.',
		),
	taxes: z
		.number()
		.min(0)
		.optional()
		.describe('Taxes applied to the item per unit. Defaults to 0.'),
	itemDiscount: z
		.number()
		.min(0)
		.optional()
		.describe('Discount applied to this specific line item.'),
	packages: z
		.array(z.string())
		.optional()
		.describe(
			'Product packages this item belongs to (used for recurring sales attribution).',
		),
	isRebill: z
		.boolean()
		.optional()
		.describe(
			"true marks the sale as recurring, even the first one. Send the payment's own date with every installment: a rebill without date, or with a date in the future, for an item that is already on the order is NOT recorded. With a date more than a day from every sale of that item it is a new installment, within a day it is read as a repeat and ignored.",
		),
	tag: z.string().optional().describe('Tag to create for the sale item.'),
	categoryName: z
		.string()
		.optional()
		.describe('Links the sale to a product category.'),
});
const urlRuleScoreInput = z.strictObject({
	keywords: z
		.array(z.string())
		.min(1)
		.describe(
			'All of these keywords must be present in the matched URL for the entry to apply. Matching is case-insensitive. Every entry needs at least one non-empty keyword; an entry with none is rejected with Invalid field: every entry in scores must contain at least one non-empty keyword.',
		),
	score: z
		.number()
		.optional()
		.describe(
			'Score assigned to the sale attributed to the matched click. Defaults to 0 (unqualified) when omitted, matching the UI. If several entries match, the highest score wins.',
		),
});
const cartItemInput = z.strictObject({
	name: z.string(),
	price: z.number().min(0),
	externalId: id.optional(),
	quantity: z.number().min(0).optional().describe('Left out, HYROS uses 1.'),
	sku: z.string().optional().describe('Unique product reference code.'),
	isRebill: z
		.boolean()
		.optional()
		.describe(
			"If true, the sale is marked as recurring even if it's the first one.",
		),
});
const providerReply = z.looseObject({
	id: text.nullish(),
	integration: z
		.looseObject({
			name: text.nullish(),
			type: text.nullish(),
			id: text.nullish(),
		})
		.nullish(),
});
const adSourceReply = z.looseObject({
	adSourceId: text.nullish(),
	adAccountId: text.nullish(),
	platform: text.nullish(),
});
const sourceLinkAdReply = z.looseObject({
	name: text.nullish(),
	adSourceId: text.nullish(),
});
const trafficSourceReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const goalReply = z.looseObject({ id: text.nullish(), name: text.nullish() });
const categoryReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
});
const attributionReplySchema = z.looseObject({
	sourceLinkId: text.nullish(),
	name: text.nullish(),
	tag: text.nullish(),
	disregarded: flag.nullish(),
	organic: flag.nullish(),
	clickDate: text.nullish(),
	clickId: text.nullish(),
	adSource: adSourceReply.nullish(),
	sourceLinkAd: sourceLinkAdReply.nullish(),
	trafficSource: trafficSourceReply.nullish(),
	goal: goalReply.nullish(),
	category: categoryReply.nullish(),
	gclId: text.nullish(),
	gbraId: text.nullish(),
	wbraId: text.nullish(),
});
export interface AttributionReply
	extends z.infer<typeof attributionReplySchema> {}
const attributionReply: z.ZodType<AttributionReply> = attributionReplySchema;
const leadReply = z.looseObject({
	email: text.nullish(),
	id: text.nullish(),
	creationDate: text.nullish(),
	lastUpdatedDate: text.nullish(),
	tags: z.array(text).nullish(),
	ips: z.array(text).nullish(),
	phoneNumbers: z.array(text).nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	provider: providerReply.nullish(),
	firstSource: attributionReply.nullish(),
	lastSource: attributionReply.nullish(),
	originLead: open.nullish(),
	isOriginLead: flag.nullish(),
});
const leadStageReply = z.looseObject({
	name: text.nullish(),
	date: text.nullish(),
});
const leadWithStageReplySchema = z.looseObject({
	email: text.nullish(),
	id: text.nullish(),
	creationDate: text.nullish(),
	lastUpdatedDate: text.nullish(),
	tags: z.array(text).nullish(),
	ips: z.array(text).nullish(),
	phoneNumbers: z.array(text).nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	provider: providerReply.nullish(),
	firstSource: attributionReply.nullish(),
	lastSource: attributionReply.nullish(),
	originLead: leadReply.nullish(),
	isOriginLead: flag.nullish(),
	adOptimizationConsent: text.nullish(),
	currentStage: leadStageReply.nullish(),
});
export interface LeadWithStageReply
	extends z.infer<typeof leadWithStageReplySchema> {}
const leadWithStageReply: z.ZodType<LeadWithStageReply> =
	leadWithStageReplySchema;
const successResponseReply = z.looseObject({
	request_id: text.nullish(),
	result: text.nullish(),
});
const priceReply = z.looseObject({
	currency: text.nullish(),
	price: count.nullish(),
	discount: count.nullish(),
	hardCost: count.nullish(),
	refunded: count.nullish(),
});
const saleProductReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	tag: text.nullish(),
	sku: text.nullish(),
	category: categoryReply.nullish(),
	provider: providerReply.nullish(),
});
const saleReplySchema = z.looseObject({
	id: text.nullish(),
	orderId: text.nullish(),
	creationDate: text.nullish(),
	refundDate: text.nullish(),
	lastUpdatedDate: text.nullish(),
	qualified: flag.nullish(),
	score: count.nullish(),
	recurring: flag.nullish(),
	quantity: count.nullish(),
	lead: leadReply.nullish(),
	firstSource: attributionReply.nullish(),
	lastSource: attributionReply.nullish(),
	price: priceReply.nullish(),
	product: saleProductReply.nullish(),
	provider: providerReply.nullish(),
});
export interface SaleReply extends z.infer<typeof saleReplySchema> {}
const saleReply: z.ZodType<SaleReply> = saleReplySchema;
const callReplySchema = z.looseObject({
	id: text.nullish(),
	tag: text.nullish(),
	qualified: flag.nullish(),
	name: text.nullish(),
	externalId: text.nullish(),
	score: count.nullish(),
	creationDate: text.nullish(),
	lastUpdatedDate: text.nullish(),
	state: text.nullish(),
	qualification: z
		.looseObject({ name: text.nullish(), oldName: text.nullish() })
		.nullish(),
	lead: leadReply.nullish(),
	firstSource: attributionReply.nullish(),
	lastSource: attributionReply.nullish(),
});
export interface CallReply extends z.infer<typeof callReplySchema> {}
const callReply: z.ZodType<CallReply> = callReplySchema;
const subscriptionReplySchema = z.looseObject({
	id: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	cancelAtDate: text.nullish(),
	trialStartDate: text.nullish(),
	trialEndDate: text.nullish(),
	lastUpdatedDate: text.nullish(),
	price: count.nullish(),
	status: text.nullish(),
	periodicity: text.nullish(),
	planId: text.nullish(),
	tag: text.nullish(),
	name: text.nullish(),
	lead: leadReply.nullish(),
	firstSource: attributionReply.nullish(),
	lastSource: attributionReply.nullish(),
	category: categoryReply.nullish(),
	provider: providerReply.nullish(),
});
export interface SubscriptionReply
	extends z.infer<typeof subscriptionReplySchema> {}
const subscriptionReply: z.ZodType<SubscriptionReply> = subscriptionReplySchema;
const adHierarchyLevelReply = z.looseObject({
	name: text.nullish(),
	adSourceId: text.nullish(),
});
const journeyEventReplySchema = z.looseObject({
	type: text.nullish(),
	id: text.nullish(),
	date: text.nullish(),
	extra: text.nullish(),
	tag: text.nullish(),
	name: text.nullish(),
	keyword: text.nullish(),
	integrationProvider: text.nullish(),
	currencySymbol: text.nullish(),
	emailSource: flag.nullish(),
	subNames: z.array(text).nullish(),
	trafficSource: trafficSourceReply.nullish(),
	category: categoryReply.nullish(),
	adAccount: adHierarchyLevelReply.nullish(),
	campaign: adHierarchyLevelReply.nullish(),
	adSet: adHierarchyLevelReply.nullish(),
	ad: adHierarchyLevelReply.nullish(),
});
export interface JourneyEventReply
	extends z.infer<typeof journeyEventReplySchema> {}
const journeyEventReply: z.ZodType<JourneyEventReply> = journeyEventReplySchema;
const leadJourneyReplySchema = z.looseObject({
	lead: leadWithStageReply.nullish(),
	sales: z.array(saleReply).nullish(),
	calls: z.array(callReply).nullish(),
	carts: z
		.array(
			z.looseObject({
				id: text.nullish(),
				orderId: text.nullish(),
				creationDate: text.nullish(),
				events: count.nullish(),
				provider: providerReply.nullish(),
				products: z.array(saleProductReply).nullish(),
				firstSource: attributionReply.nullish(),
				lastSource: attributionReply.nullish(),
			}),
		)
		.nullish(),
	subscriptions: z.array(subscriptionReply).nullish(),
	linkedLeads: z.array(leadWithStageReply).nullish(),
	journey: z.array(journeyEventReply).nullish(),
});
export interface LeadJourneyReply
	extends z.infer<typeof leadJourneyReplySchema> {}
const leadJourneyReply: z.ZodType<LeadJourneyReply> = leadJourneyReplySchema;
const sourceAggregationDetailsReply = z.looseObject({
	name: text.nullish(),
	organic: flag.nullish(),
	disregarded: flag.nullish(),
	trafficSource: trafficSourceReply.nullish(),
	category: categoryReply.nullish(),
	goal: goalReply.nullish(),
	adSource: adSourceReply.nullish(),
});
const aggregationResultReply = z.looseObject({
	groups: z
		.array(
			z.looseObject({
				key: text.nullish(),
				count: count.nullish(),
				details: sourceAggregationDetailsReply.nullish(),
			}),
		)
		.nullish(),
	remainingCount: count.nullish(),
	totalCount: count.nullish(),
});
const clickReplySchema = z.looseObject({
	id: text.nullish(),
	leadId: text.nullish(),
	email: text.nullish(),
	date: text.nullish(),
	trackedUrl: text.nullish(),
	page: text.nullish(),
	previousUrl: text.nullish(),
	adspendType: text.nullish(),
	sourceLinkName: text.nullish(),
	ip: text.nullish(),
	agent: text.nullish(),
	cartId: text.nullish(),
	deduplicationParams: map.nullish(),
	adSpendId: text.nullish(),
	parsedParameters: map.nullish(),
});
export interface ClickReply extends z.infer<typeof clickReplySchema> {}
const clickReply: z.ZodType<ClickReply> = clickReplySchema;
const conversionPathReply = z.looseObject({
	id: text.nullish(),
	leadId: text.nullish(),
	orderId: text.nullish(),
	creationDate: text.nullish(),
	price: priceReply.nullish(),
	usdPrice: priceReply.nullish(),
	firstSale: flag.nullish(),
	path: z.array(attributionReply).nullish(),
});
const productReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	tag: text.nullish(),
	sku: text.nullish(),
	price: count.nullish(),
	customCost: count.nullish(),
	recurring: flag.nullish(),
	callProduct: flag.nullish(),
	category: text.nullish(),
});
const sourceReply = z.looseObject({
	name: text.nullish(),
	tag: text.nullish(),
	disregarded: flag.nullish(),
	organic: flag.nullish(),
	adSource: adSourceReply.nullish(),
	trafficSource: trafficSourceReply.nullish(),
	goal: goalReply.nullish(),
	category: categoryReply.nullish(),
	creationDate: count.nullish(),
});
const urlRuleScoreReply = z.looseObject({
	keywords: z.array(text).nullish(),
	score: count.nullish(),
});
const urlRuleReplySchema = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	tag: text.nullish(),
	wordsToMatch: z.array(text).nullish(),
	wordsNotToMatch: z.array(text).nullish(),
	sourceRuleTypes: z.array(text).nullish(),
	applyBaseDomain: flag.nullish(),
	disregardSource: flag.nullish(),
	trafficSourceToMatch: z.array(text).nullish(),
	sourceCategoryToMatch: z.array(text).nullish(),
	trafficSourceCategory: text.nullish(),
	sourceCategory: text.nullish(),
	scores: z.array(urlRuleScoreReply).nullish(),
	urlRuleActionType: text.nullish(),
	urlRuleType: text.nullish(),
	isEnabled: flag.nullish(),
	createLeadStage: flag.nullish(),
	creationDate: text.nullish(),
});
export interface UrlRuleReply extends z.infer<typeof urlRuleReplySchema> {}
const urlRuleReply: z.ZodType<UrlRuleReply> = urlRuleReplySchema;
const customCostReply = z.looseObject({
	id: text.nullish(),
	name: text.nullish(),
	cost: count.nullish(),
	frequency: text.nullish(),
	startDate: text.nullish(),
	endDate: text.nullish(),
	tags: z.array(text).nullish(),
});
const leadWithConsentReplySchema = z.looseObject({
	email: text.nullish(),
	id: text.nullish(),
	creationDate: text.nullish(),
	lastUpdatedDate: text.nullish(),
	tags: z.array(text).nullish(),
	ips: z.array(text).nullish(),
	phoneNumbers: z.array(text).nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	provider: providerReply.nullish(),
	firstSource: attributionReply.nullish(),
	lastSource: attributionReply.nullish(),
	originLead: leadReply.nullish(),
	isOriginLead: flag.nullish(),
	adOptimizationConsent: text.nullish(),
});
export interface LeadWithConsentReply
	extends z.infer<typeof leadWithConsentReplySchema> {}
const leadWithConsentReply: z.ZodType<LeadWithConsentReply> =
	leadWithConsentReplySchema;
const cartReply = z.looseObject({
	id: text.nullish(),
	orderId: text.nullish(),
	creationDate: text.nullish(),
	events: count.nullish(),
	lead: leadWithConsentReply.nullish(),
	provider: providerReply.nullish(),
	products: z.array(productReply).nullish(),
	firstSource: attributionReply.nullish(),
	lastSource: attributionReply.nullish(),
});
const webhookSubscriptionReply = z.looseObject({
	externalId: text.nullish(),
	name: text.nullish(),
	targetUrl: text.nullish(),
	eventTypes: z.array(text).nullish(),
	state: text.nullish(),
	secretKey: text.nullish(),
	creationDate: text.nullish(),
	lastDeliveryDate: text.nullish(),
});
const requestStatusReply = z.looseObject({
	requestId: text.nullish(),
	status: text.nullish(),
	eventType: text.nullish(),
	errorMessage: text.nullish(),
	createdAt: text.nullish(),
	processedAt: text.nullish(),
	result: z
		.union([
			leadWithStageReply,
			cartReply,
			sourceReply,
			customCostReply,
			productReply,
			callReply,
			subscriptionReply,
			clickReply,
			z.array(saleReply),
			z.array(callReply),
			z.array(subscriptionReply),
		])
		.nullish(),
});

export const hyrosEndpointInputSchemas = {
	'leads.list': z.strictObject({
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of lead ids. Maximum of 50 ids.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of emails or email prefixes. Maximum of 50 emails.'),
		phones: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of phone numbers. Maximum of 50 phones.'),
		tags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of tag names. Leads matching any of the provided tags will be retrieved. Tags are matched exactly, including any prefix (e.g. !Tag1). Maximum of 50 tags.',
			),
		tagFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads that had a tag applied on or after this date will be retrieved. Combined with tags it returns the leads that received one of those tags inside the period, so a lead tagged before it is left out even if it still holds the tag; on its own it matches any tag applied in the period. Leads whose tag assignment has no recorded date are not retrieved. A tagFromDate later than tagToDate is rejected with 400 Bad Request. Cannot be later than tagToDate.',
			),
		tagToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads that had a tag applied on or before this date will be retrieved. Cannot be earlier than tagFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		stage: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of stage names. Leads matching any of the provided stages will be retrieved. Stage names are matched case-insensitively. Maximum of 50 stages.',
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads whose join date is more recent than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads whose join date is older than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		updatedFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads updated on or after this date will be retrieved. Use it to fetch just the leads that changed since your last request. Cannot be later than updatedToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		updatedToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads updated on or before this date will be retrieved. Cannot be earlier than updatedFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Maximum number of leads per page. Range 1-250.'),
		pageId: id
			.optional()
			.describe(
				'ID of the next page, taken from the nextPageId of a previous response. Omit it to fetch the first page. An invalid or expired pagination cursor is rejected with 400 Bad Request.',
			),
	}),
	'leads.create': z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe(
					"Email of the lead. Required if no phone number is provided. If only a phone number is provided, a placeholder email @hyrosapi.com is generated and returned as the lead's email.",
				),
			parentEmail: z
				.string()
				.optional()
				.describe(
					"Email of an existing lead to set as the origin lead of this lead. Ignored when no lead has that email, when this lead already has an origin lead or children of its own, or when the email of that lead is blocked. Sending the lead's own email creates the lead without an origin lead. The origin lead is always the older of the two leads: if this lead is older, the lead parentEmail names becomes its child instead, unless that lead already has children, in which case nothing changes.",
				),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			tags: z
				.array(z.string())
				.optional()
				.describe('Tags to apply to the lead.'),
			tagsDate: second
				.optional()
				.describe(
					'Optional ISO-8601 date (2023-05-01T10:00:00-03:00) applied as the assignment date of every tag in tags, to backdate historical tags during imports, migrations or CRM syncs. Defaults to the current time when omitted. Cannot be in the future. To assign tags with different dates, send one request per date. If a tag generates a sale or a source attribution, those are backdated too. Without a time zone offset the date is stored as UTC.',
				),
			leadIps: z
				.array(z.string())
				.optional()
				.describe('IPs of the lead for ad attribution.'),
			phoneNumbers: z
				.array(z.string())
				.optional()
				.describe(
					'Phone numbers of the lead. Required if no email is provided. On an existing lead this replaces the stored numbers.',
				),
			stage: z
				.string()
				.optional()
				.describe(
					'Stage to apply to the lead. On create the stage is a plain string; on update (PUT /leads) it is set via the leadStage object ({name, date}) instead.',
				),
			adOptimizationConsent: z
				.enum(['GRANTED', 'DENIED', 'UNSPECIFIED'])
				.optional()
				.describe(
					'Optional. Omitted, a new lead starts as UNSPECIFIED and an existing lead keeps the value it already had.',
				),
		})
		.refine(
			(value) => value.email || value.phoneNumbers?.length,
			'Give email or phoneNumbers',
		)
		.refine(
			(value) => value.tags !== undefined || value.tagsDate === undefined,
			'tagsDate needs tags',
		),
	'leads.update': z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe('Email used to search for the lead to update.'),
			id: id.optional().describe('ID used to search for the lead to update.'),
			phone: z
				.string()
				.optional()
				.describe('Phone used to search for the lead to update.'),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			tags: z
				.array(plainTag)
				.min(1)
				.optional()
				.describe('Tags to add to the lead.'),
			tagsDate: second
				.optional()
				.describe(
					'Optional ISO-8601 date applied as the assignment date of every tag in tags (defaults to now, cannot be in the future). Tags the lead already has are ignored, not re-dated. For tags with different dates, send one request per date. Without a time zone offset the date is stored as UTC.',
				),
			removeTags: z
				.array(plainTag)
				.min(1)
				.optional()
				.describe(
					'Tags to remove from the lead. A tag that starts with $ is refused: HYROS does not say what happens to its sale, and adding it again records a second one.',
				),
			leadIps: z.array(z.string()).optional(),
			phoneNumbers: z
				.array(z.string())
				.optional()
				.describe(
					'Phone numbers to add to the lead. Existing numbers are kept.',
				),
			leadStage: z
				.strictObject({
					name: z
						.string()
						.describe(
							'Stage name to apply. Required and cannot be empty or blank; the value is trimmed, and a missing, empty or whitespace-only name is rejected with 400 Bad Request and message The lead stage name cannot be empty.',
						),
					date: second
						.optional()
						.describe(
							'When the stage began, without fractions of a second. Without a time zone it is UTC.',
						),
				})
				.optional()
				.describe(
					'Stage to apply to the lead on update. Create (POST /leads) uses a plain stage string instead.',
				),
			removeLeadStages: z
				.array(z.string())
				.optional()
				.describe(
					'Names of the stages to remove from the lead. Unknown names reject the request; stages the lead does not hold are ignored.',
				),
		})
		.refine(
			(value) =>
				[value.email, value.id, value.phone].filter(
					(part) => part !== undefined,
				).length === 1,
			'Give exactly one of email, id, phone',
		)
		.refine(
			(value) => value.tags !== undefined || value.tagsDate === undefined,
			'tagsDate needs tags',
		)
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'leads.setIdentity': z
		.strictObject({
			id: id.describe('ID used to search for the lead to update.'),
			newEmail: z.string().optional().describe('New email of the lead.'),
			parentEmail: z
				.string()
				.optional()
				.describe('Email of the lead this one came from.'),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'leads.setAdConsent': z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe('Email used to search for the lead to update.'),
			id: id.optional().describe('ID used to search for the lead to update.'),
			phone: z
				.string()
				.optional()
				.describe('Phone used to search for the lead to update.'),
			adOptimizationConsent: z
				.enum(['GRANTED', 'DENIED', 'UNSPECIFIED'])
				.describe('GRANTED, DENIED or UNSPECIFIED.'),
		})
		.refine(
			(value) =>
				[value.email, value.id, value.phone].filter(
					(part) => part !== undefined,
				).length === 1,
			'Give exactly one of email, id, phone',
		),
	'leads.delete': z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe('Email used to search for the lead to delete.'),
			id: id.optional().describe('ID used to search for the lead to delete.'),
		})
		.refine(
			(value) =>
				[value.email, value.id].filter((part) => part !== undefined).length ===
				1,
			'Give exactly one of email, id',
		),
	'leads.addTags': z
		.strictObject({
			ids: z
				.array(id)
				.max(50)
				.optional()
				.describe(
					'Ids of the leads to tag, as GET /leads returns them. Maximum of 50 ids.',
				),
			emails: z
				.array(z.string())
				.max(50)
				.optional()
				.describe(
					'Emails of the leads to tag, matched exactly. Maximum of 50 emails.',
				),
			tags: z
				.array(plainTag)
				.min(1)
				.describe(
					'Tags to apply to every selected lead. A name prefixed with $ is a sale tag, with @ a source tag and with ! an action tag; a name with no prefix defaults to an action tag. Maximum of 50 tags.',
				),
			tagsDate: second
				.optional()
				.describe(
					'Optional ISO-8601 date applied as the assignment date of every tag in this request, to backdate historical tags (defaults to now, cannot be in the future). Unlike PUT /leads, action tags (!) a lead already carries are re-dated to this date, so an existing assignment date is corrected; sale ($) and source (@) tags it already carries are left untouched. For tags with different dates, send one request per date. Without a time zone offset the date is stored as UTC.',
				),
		})
		.refine(
			(value) => value.ids?.length || value.emails?.length,
			'Give ids or emails',
		),
	'leads.addSaleTags': z
		.strictObject({
			ids: z
				.array(id)
				.max(50)
				.optional()
				.describe(
					'Ids of the leads to tag, as GET /leads returns them. Maximum of 50 ids.',
				),
			emails: z
				.array(z.string())
				.max(50)
				.optional()
				.describe(
					'Emails of the leads to tag, matched exactly. Maximum of 50 emails.',
				),
			tags: z
				.array(z.string().regex(/^\$\S/, 'A sale tag starts with $'))
				.min(1)
				.describe(
					'Tags to apply to every selected lead. A name prefixed with $ is a sale tag, with @ a source tag and with ! an action tag; a name with no prefix defaults to an action tag. Maximum of 50 tags.',
				),
			tagsDate: second
				.optional()
				.describe(
					'Optional ISO-8601 date applied as the assignment date of every tag in this request, to backdate historical tags (defaults to now, cannot be in the future). Unlike PUT /leads, action tags (!) a lead already carries are re-dated to this date, so an existing assignment date is corrected; sale ($) and source (@) tags it already carries are left untouched. For tags with different dates, send one request per date. Without a time zone offset the date is stored as UTC.',
				),
		})
		.refine(
			(value) => value.ids?.length || value.emails?.length,
			'Give ids or emails',
		),
	'leads.getJourneys': z.strictObject({
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of lead ids. Maximum of 50 ids.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of lead emails, matched exactly (case-insensitive). Maximum of 50 emails.',
			),
		includeEvents: z
			.boolean()
			.optional()
			.describe(
				"When true, each returned journey includes a journey array with every event in the lead's timeline, in chronological order: source-link clicks, stage changes, sales, calls, carts, subscriptions, action (!) tags, opt-ins and emails (sends and opens). Source click events also carry the ad hierarchy they belong to. Defaults to false. Asking for journey in fields does the same.",
			),
		fields: z
			.array(
				z.enum([
					'lead',
					'sales',
					'calls',
					'carts',
					'subscriptions',
					'linkedLeads',
					'journey',
				]),
			)
			.min(1)
			.optional()
			.describe(
				'Fields to include in each result. If omitted, every field except journey is returned. lead is always included, since it identifies whose journey the entry is. A field that is requested but holds no data is returned empty, and one that is not requested is not retrieved either, so a narrower selection answers faster.',
			),
	}),
	'leads.countBy': z.strictObject({
		attribute: z
			.enum(['TAG', 'STAGE', 'FIRST_SOURCE_TAG', 'LAST_SOURCE_TAG'])
			.describe(
				"The attribute to group the leads by. - TAG, groups by tag name; a lead is counted once per tag it holds. - STAGE, groups by the lead's current stage. The group key is the stage name; a stage deleted after the lead was indexed is reported by its id instead. - FIRST_SOURCE_TAG, groups by the tag of the first source link the lead was seen through. Each group carries the source it belongs to under details.source. - LAST_SOURCE_TAG, groups by the tag of the last source link the lead was seen through.",
			),
		groupsLimit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'The maximum number of groups to return, the ones with the most leads first. A group is one value of the attribute. Must be between 1 and 1000. Left out, HYROS uses 250.',
			),
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of lead ids to filter by. At most 50 can be provided.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of emails or email prefixes to filter leads by. At most 50 can be provided.',
			),
		phones: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of phone numbers to filter leads by. Matching is done on the last digits, so formatting, spaces and country/area codes are tolerated. At most 50 can be provided.',
			),
		tags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Comma-separated tag names. Leads holding ANY of them are counted. Names are matched exactly, including their prefix. This filter narrows which leads are counted, not which groups come back. At most 50 can be provided.',
			),
		tagFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads that had a tag applied on or after this date are counted. Cannot be later than tagToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		tagToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads that had a tag applied on or before this date are counted. Cannot be earlier than tagFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		stage: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Comma-separated stage names. Leads whose current stage matches ANY of them are counted. A name that matches no stage of the account is not an error, and the result comes back empty rather than unfiltered. At most 50 can be provided.',
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads whose join date is more recent than this are counted. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads whose join date is older than this are counted. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		updatedFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads updated on or after this date are counted. Cannot be later than updatedToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		updatedToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only leads updated on or before this date are counted. Cannot be earlier than updatedFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
	}),
	'leads.listClicks': z.strictObject({
		leadId: id.optional().describe('A single lead id.'),
		leadIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of lead ids. Maximum of 50 lead ids.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of lead emails, matched exactly (case-insensitive). Maximum of 50 emails. An email may resolve to more than one lead, in which case the clicks of every matched lead are returned.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Maximum number of clicks per page. Between 1 and 250.'),
		pageId: id.optional().describe('ID of the next page.'),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only clicks dated after this will be retrieved. When omitted, the search starts 90 days before the earliest join date among the selected leads, the age at which unassigned clicks are deleted, or has no lower bound when a selected lead has no join date. Providing it is recommended when selecting many leads, as it bounds the amount of data searched. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only clicks dated before this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
	}),
	'sales.list': z.strictObject({
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of sales ids. Maximum of 50 ids.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of emails or prefixes. Maximum of 50 emails.'),
		leadIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of leadIds. Maximum of 50 lead ids.'),
		productTags: z
			.array(listed)
			.min(1)
			.max(20)
			.optional()
			.describe('List of product tags. Maximum of 20 product tags.'),
		firstSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter sales by. Only sales whose first source has any of these tags are returned. Tags must match exactly. When lastSourceTags is also provided, a sale must match both. Maximum of 50 source tags.',
			),
		lastSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter sales by. Only sales whose last source has any of these tags are returned. Tags must match exactly. When firstSourceTags is also provided, a sale must match both. Maximum of 50 source tags.',
			),
		isRecurringSale: z
			.enum(['RECURRING', 'NON_RECURRING', 'ALL'])
			.optional()
			.describe('Filter by recurring status. Left out, HYROS uses ALL.'),
		saleRefundedState: z
			.enum(['REFUNDED', 'NON_REFUNDED', 'ALL'])
			.optional()
			.describe('Filter by refund status. Left out, HYROS uses ALL.'),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales after this date will be retrieved. Bounds the date the sale was made, never the date of its refund. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales before this date will be retrieved. Bounds the date the sale was made, never the date of its refund. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		updatedFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales modified on or after this date will be retrieved. Use it to fetch just the sales that changed since your last request. A sale is considered modified when one of its own fields changes: price, quantity, date, refund state, attribution or conversion state; changes to the lead it belongs to, such as its tags, do not count. Cannot be later than updatedToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		updatedToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales modified on or before this date will be retrieved. Cannot be earlier than updatedFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Maximum number of sales per page. Range 1-250.'),
		pageId: id
			.optional()
			.describe(
				'ID of the next page, taken from the nextPageId of a previous response. Omit it to fetch the first page. An invalid or expired pagination cursor is rejected with 400 Bad Request.',
			),
	}),
	'sales.update': z
		.strictObject({
			ids: z
				.array(listed)
				.min(1)
				.max(50)
				.describe('List of sales ids. Maximum of 50 ids.'),
			isRecurringSale: z
				.boolean()
				.optional()
				.describe('Indicates if the sales will be recurring or not.'),
			isRefunded: z
				.boolean()
				.optional()
				.describe('Indicates if the sales will be refunded or not.'),
			refundedDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Optional even when isRefunded is true; if omitted, the refunded date is set to the present date. Without a time zone offset the date is stored as UTC.',
				),
			refundedAmount: z
				.string()
				.regex(/^\d+(\.\d+)?$/, 'Give an amount such as 49.90')
				.refine((value) => Number(value) > 0, 'Give an amount above 0')
				.optional()
				.describe(
					'Amount to be refunded, for one sale at a time. HYROS does not name its currency.',
				),
		})
		.refine(
			(value) =>
				value.isRecurringSale !== undefined || value.isRefunded !== undefined,
			'Give isRecurringSale or isRefunded',
		)
		.refine(
			(value) =>
				value.isRefunded === true ||
				(value.refundedDate === undefined &&
					value.refundedAmount === undefined),
			'refundedDate and refundedAmount need isRefunded true',
		)
		.refine(
			(value) => value.refundedAmount === undefined || value.ids.length === 1,
			'Give refundedAmount for one sale at a time: HYROS does not say whether it counts for each or for all',
		),
	'sales.countBySource': z.strictObject({
		attribute: z
			.enum(['FIRST_SOURCE_TAG', 'LAST_SOURCE_TAG'])
			.describe(
				'The attribute to group the sales by. - FIRST_SOURCE_TAG, groups by the tag of the first source the sale was attributed to. Each group carries the source it belongs to under details.source. - LAST_SOURCE_TAG, groups by the tag of the last source the sale was attributed to. Each group carries the source it belongs to under details.source.',
			),
		groupsLimit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'The maximum number of groups to return, the ones with the most sales first. A group is one value of the attribute. Must be between 1 and 1000. Left out, HYROS uses 250.',
			),
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of sales ids to count. At most 50 can be provided.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of emails or email prefixes to filter sales by. At most 50 can be provided.',
			),
		leadIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of lead ids to filter sales by. At most 50 can be provided.',
			),
		productTags: z
			.array(listed)
			.min(1)
			.max(20)
			.optional()
			.describe(
				'List of product tags to filter sales by. At most 20 can be provided.',
			),
		firstSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter sales by. Only sales whose first source has any of these tags are counted. Tags must match exactly. When lastSourceTags is also provided, a sale must match both. Maximum of 50 source tags.',
			),
		lastSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter sales by. Only sales whose last source has any of these tags are counted. Tags must match exactly. When firstSourceTags is also provided, a sale must match both. Maximum of 50 source tags.',
			),
		isRecurringSale: z
			.enum(['RECURRING', 'NON_RECURRING', 'ALL'])
			.optional()
			.describe(
				'Count only recurring sales, only non-recurring ones, or both. Left out, HYROS uses ALL.',
			),
		saleRefundedState: z
			.enum(['REFUNDED', 'NON_REFUNDED', 'ALL'])
			.optional()
			.describe(
				'Count only refunded sales, only non-refunded ones, or both. It reads the state the sale is in today, not when it was refunded. Left out, HYROS uses ALL.',
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales made on or after this date are counted. Bounds the date the sale was made, never the date of its refund. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales made on or before this date are counted. Bounds the date the sale was made, never the date of its refund. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		updatedFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales modified on or after this date are counted. Cannot be later than updatedToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		updatedToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only sales modified on or before this date are counted. Cannot be earlier than updatedFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
	}),
	'sales.delete': z.strictObject({
		id: segment.describe('Sale id to be deleted.'),
	}),
	'orders.create': z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe(
					'Email associated with the lead. Required if no phone number is provided.',
				),
			parentEmail: z
				.string()
				.optional()
				.describe(
					'Email of the origin lead. If present, the sale will be attributed to the origin lead.',
				),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			leadIps: z
				.array(z.string())
				.max(3)
				.optional()
				.describe(
					'IPs of the customer that made the purchase for ad attribution. Maximum of 3 ips.',
				),
			stage: z.string().optional(),
			phoneNumbers: z
				.array(z.string())
				.optional()
				.describe('Required if no email is provided.'),
			orderId: id
				.optional()
				.describe(
					'Identifier by which sales will be grouped. Only letters, numbers, underscores, hyphens, periods, and colons. No spaces.',
				),
			externalSubscriptionId: id.optional(),
			cartId: id.optional(),
			provider: z
				.string()
				.optional()
				.describe(
					"Integration the order's sales are recorded under (e.g. STRIPE, SHOPIFY, KONNEKTIVE, API), the same values integrationType takes in Update Order. Case-sensitive. A value that is not an integration name is not rejected; the sales are recorded under API, as when the field is omitted. Left out, HYROS uses API.",
				),
			date: moment
				.optional()
				.describe(
					'ISO 8601 date when the transaction was processed. Defaults to current date. Without a time zone offset the date is stored as UTC.',
				),
			shippingCost: z
				.number()
				.min(0)
				.optional()
				.describe('Shipping cost distributed across items. Default is 0.'),
			taxes: z
				.number()
				.min(0)
				.optional()
				.describe('Order taxes distributed across items. Default is 0.'),
			orderDiscount: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Discount applied to the complete order, distributed evenly across all line items.',
				),
			hardCost: z
				.number()
				.min(0)
				.optional()
				.describe(
					'A cost the merchant pays out of the order total, typically payment-processor fees (e.g. Stripe). Distributed evenly across the line items and reported as part of the sale hard cost, lowering net profit. Unlike taxes and shippingCost it is not added to the order revenue, because the buyer did not pay it. Must not be negative. Default is 0.',
				),
			priceFormat: z
				.enum(['DECIMAL'])
				.optional()
				.describe(
					'Prices are decimals, such as 49.90. HYROS has another format that it does not explain, so it is not offered. Left out, HYROS uses DECIMAL.',
				),
			currency: z
				.string()
				.optional()
				.describe('Currency code (e.g. EUR). Defaults to Hyros account setup.'),
			items: z.array(itemInput).min(1),
		})
		.refine(
			(value) => value.email || value.phoneNumbers?.length,
			'Give email or phoneNumbers',
		),
	'orders.update': z.strictObject({
		id: segment.describe(
			"Identifier of the order to update. By default this is the order id used during creation. When integrationType is provided in the body, this value is matched against the externalId of any item belonging to the order (the id of its sale events, as returned by GET /api/v1.0/leads/journey with includeEvents=true), or against the order id when no item of that integration carries it. Either way, only the order's sales from that integration are updated.",
		),
		integrationType: z
			.string()
			.optional()
			.describe(
				"External integration the order belongs to (e.g. STRIPE, SHOPIFY, KONNEKTIVE, API). Case-sensitive: any other value is rejected. When present, the path id is matched against an item externalId for that integration, or against the order id when no item matches, and only that integration's sales of the order are updated. When omitted, the path id is matched against the order id; if the order holds sales from more than one integration the request is rejected, and integrationType must be sent to choose one.",
			),
		stage: z
			.string()
			.optional()
			.describe("Stage to apply to the customer's lead."),
		externalSubscriptionId: id.optional(),
		cartId: id.optional(),
		shippingCost: z
			.number()
			.min(0)
			.optional()
			.describe('Shipping cost distributed across items. Default is 0.'),
		taxes: z
			.number()
			.min(0)
			.optional()
			.describe('Order taxes distributed across items. Default is 0.'),
		orderDiscount: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Discount applied to the complete order, distributed evenly across all line items.',
			),
		hardCost: z
			.number()
			.min(0)
			.optional()
			.describe(
				"A cost the merchant pays out of the order total, typically payment-processor fees (e.g. Stripe). Distributed evenly across the line items and reported as part of the sale hard cost, lowering net profit; it is not added to the order revenue. If omitted, the value already stored on the order's sales is kept, so a later call can attach the fee without resending it. Send 0 to clear it. Must not be negative.",
			),
		priceFormat: z
			.enum(['DECIMAL'])
			.optional()
			.describe(
				'Prices are decimals, such as 49.90. HYROS has another format that it does not explain, so it is not offered. Left out, HYROS uses DECIMAL.',
			),
		currency: z
			.string()
			.optional()
			.describe('Currency code (e.g. EUR). Defaults to Hyros account setup.'),
		items: z
			.array(itemInput)
			.min(1)
			.describe(
				'New items list. The existing items of the order will be replaced by this list.',
			),
	}),
	'orders.refund': z.strictObject({
		id: segment.describe('Order id to be refunded.'),
		refundedAmount: z
			.string()
			.regex(/^\d+(\.\d+)?$/, 'Give an amount such as 49.90')
			.refine((value) => Number(value) > 0, 'Give an amount above 0')
			.optional()
			.describe('Amount to be refunded.'),
	}),
	'calls.list': z.strictObject({
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of call ids. Maximum of 50 ids.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of emails or prefixes. Maximum of 50 emails.'),
		leadIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of leadIds. Maximum of 50 lead ids.'),
		productTags: z
			.array(listed)
			.min(1)
			.max(20)
			.optional()
			.describe('List of product tags. Maximum of 20 product tags.'),
		firstSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter calls by. Only calls whose first source has any of these tags are returned. Tags must match exactly. When lastSourceTags is also provided, a call must match both. Maximum of 50 source tags.',
			),
		lastSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter calls by. Only calls whose last source has any of these tags are returned. Tags must match exactly. When firstSourceTags is also provided, a call must match both. Maximum of 50 source tags.',
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls after this date will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls before this date will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		updatedFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls modified on or after this date will be retrieved. Use it to fetch just the calls that changed since your last request. A call is considered modified when one of its own fields changes: its date, qualification, attribution or conversion state; changes to the lead it belongs to, such as its tags, do not count. Cannot be later than updatedToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		updatedToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls modified on or before this date will be retrieved. Cannot be earlier than updatedFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Maximum number of calls per page. Range 1-250.'),
		pageId: id
			.optional()
			.describe(
				'ID of the next page, taken from the nextPageId of a previous response. Omit it to fetch the first page. An invalid or expired pagination cursor is rejected with 400 Bad Request.',
			),
		qualified: z.boolean().optional().describe('Filter by qualified status.'),
		qualificationStages: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of qualification stage names. Maximum of 50 qualification stages.',
			),
	}),
	'calls.create': z.strictObject({
		name: z.string().describe('Name of the call.'),
		email: z.string().describe('Email associated with the lead.'),
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		leadIps: z.array(z.string()).optional(),
		stage: z.string().optional(),
		phoneNumbers: z.array(z.string()).optional(),
		externalId: id
			.optional()
			.describe(
				'Unique identifier from the external integration. If a call with the same externalId exists, it will be updated.',
			),
		date: moment
			.optional()
			.describe(
				'ISO 8601 date when the call was processed. Without a time zone offset the date is stored as UTC.',
			),
		qualification: z
			.string()
			.optional()
			.describe('Custom name of the qualification to apply to the call.'),
		state: z
			.enum(['QUALIFIED', 'UNQUALIFIED', 'CANCELLED', 'NO_SHOW'])
			.optional()
			.describe(
				'State to assign to the call. An empty value is treated as if the field was not sent, leaving the state unset.',
			),
	}),
	'calls.update': z
		.strictObject({
			ids: z
				.array(listed)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'List of call ids to update. Provide either ids or externalIds, not both. Maximum of 50 ids.',
				),
			externalIds: z
				.array(listed)
				.min(1)
				.max(50)
				.optional()
				.describe(
					'List of call externalIds to update. Provide either ids or externalIds, not both. Maximum of 50 external ids.',
				),
			name: z.string().describe('Call name to assign.'),
			qualification: z
				.string()
				.optional()
				.describe('Call qualification to assign.'),
			state: z
				.enum(['QUALIFIED', 'UNQUALIFIED', 'CANCELLED', 'NO_SHOW'])
				.optional()
				.describe('Call state to assign.'),
		})
		.refine(
			(value) =>
				[value.ids, value.externalIds].filter((part) => part !== undefined)
					.length === 1,
			'Give exactly one of ids, externalIds',
		),
	'calls.countBySource': z.strictObject({
		attribute: z
			.enum(['FIRST_SOURCE_TAG', 'LAST_SOURCE_TAG', 'CALL_QUALIFICATION'])
			.describe(
				"The attribute to group the calls by. - FIRST_SOURCE_TAG, groups by the tag of the first source the call was attributed to. Each group carries the source it belongs to under details.source. - LAST_SOURCE_TAG, groups by the tag of the last source the call was attributed to. Each group carries the source it belongs to under details.source. - CALL_QUALIFICATION, groups by the call's qualification stage.",
			),
		groupsLimit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'The maximum number of groups to return, the ones with the most calls first. A group is one value of the attribute. Must be between 1 and 1000. Left out, HYROS uses 250.',
			),
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of calls ids to count. At most 50 can be provided.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of emails or email prefixes to filter calls by. At most 50 can be provided.',
			),
		leadIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of lead ids to filter calls by. At most 50 can be provided.',
			),
		productTags: z
			.array(listed)
			.min(1)
			.max(20)
			.optional()
			.describe(
				'List of product tags to filter calls by. At most 20 can be provided.',
			),
		firstSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter calls by. Only calls whose first source has any of these tags are counted. Tags must match exactly. When lastSourceTags is also provided, a call must match both. Maximum of 50 source tags.',
			),
		lastSourceTags: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of source tags to filter calls by. Only calls whose last source has any of these tags are counted. Tags must match exactly. When firstSourceTags is also provided, a call must match both. Maximum of 50 source tags.',
			),
		qualified: z
			.boolean()
			.optional()
			.describe(
				'Count only qualified calls (true) or only non-qualified ones (false).',
			),
		qualificationStages: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of qualification stage names. Calls whose stage matches ANY of them are counted. A name that matches no stage of the account is not an error, and the result comes back empty rather than unfiltered. At most 50 can be provided.',
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls made on or after this date are counted. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls made on or before this date are counted. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		updatedFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls modified on or after this date are counted. Cannot be later than updatedToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		updatedToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only calls modified on or before this date are counted. Cannot be earlier than updatedFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
	}),
	'calls.delete': z.strictObject({
		id: segment.describe('Call id to be deleted.'),
	}),
	'attribution.getConversionPaths': z.strictObject({
		conversionType: z
			.enum(['SALE', 'CALL', 'LEAD'])
			.describe(
				'The kind of conversion to return. The date range applies to the sale date for SALE and CALL, and to the join date for LEAD.',
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date, either yyyy-MM-dd or a full timestamp. Only conversions more recent than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date, either yyyy-MM-dd or a full timestamp. Only conversions older than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		windowAttributionDaysRange: z
			.number()
			.int()
			.min(0)
			.max(365)
			.optional()
			.describe(
				"Attribution window in days (0-365, default 0 = no window). A touch that happened more than this many days before the conversion is left out of path. The stored path already reflects the account's attribution timeframe at tracking time, so the window can only narrow it.",
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Maximum number of conversions per page. Range 1-250. Left out, HYROS uses 50.',
			),
		pageId: id
			.optional()
			.describe(
				'ID of the next page, taken from the nextPageId of a previous response. Omit it to fetch the first page. An invalid or expired pagination cursor is rejected with 400 Bad Request.',
			),
	}),
	'attribution.getAdReport': z
		.strictObject({
			attributionModel: z
				.enum(['last_click', 'scientific', 'first_click'])
				.describe('Attribution model.'),
			startDate: second.describe(
				'An ISO 8601 formatted date. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it.',
			),
			endDate: second.describe(
				'An ISO 8601 formatted date. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it.',
			),
			level: z
				.enum([
					'google_campaign',
					'google_v2_campaign',
					'google_adgroup',
					'google_v2_adgroup',
					'google_ad',
					'google_v2_ad',
					'google_keyword',
					'google_v2_keyword',
					'facebook_adset',
					'facebook_campaign',
					'tiktok_adgroup',
					'snapchat_adsquad',
					'pinterest_adgroup',
					'twitter_adgroup',
					'bing_adgroup',
					'linkedin_campaign',
					'facebook_ad',
					'tiktok_ad',
					'snapchat_ad',
					'pinterest_ad',
					'twitter_ad',
					'bing_ad',
					'linkedin_ad',
				])
				.describe(
					'Attribution level for the report. google_adgroup, google_v2_adgroup, google_keyword and google_v2_keyword are only available on accounts with the Google v2 integration.',
				),
			fields: z
				.array(z.string().min(1))
				.min(1)
				.describe(
					'Fields to include in the report. Available values: sales, revenue, calls, total_revenue, recurring_revenue, refund, unique_sales, leads, new_leads, cost, profit, roi, roas, refund_count, refund_sales_percentage, refund_revenue_percentage, cost_per_call, cost_per_lead, cost_per_sale, cost_per_new_lead, cost_per_unique_sale, unique_customers, unique_customers_revenue, cost_per_unique_customer, net_profit, hard_costs, qualified_calls, unqualified_calls, cost_per_qualified_call, time_of_sale_attribution…',
				),
			ids: z
				.array(id)
				.min(1)
				.optional()
				.describe(
					'Ids based on the level. They must exist at the given level; the ones that do not are skipped. Can be an ad account id when isAdAccountId is true (only one allowed). Maximum of 50 ids. Not required at the keyword level, where the ids reported on are derived from keywordsIds.',
				),
			keywordsIds: id
				.optional()
				.describe(
					'Map of ad group ids and keywords. Required for the google_keyword and google_v2_keyword levels, and only used by them. At those levels the ids reported on are derived from it.',
				),
			currency: z
				.enum(['usd', 'user_currency'])
				.optional()
				.describe('Left out, HYROS uses user_currency.'),
			dayOfAttribution: z
				.boolean()
				.optional()
				.describe(
					'If true, filters by click date instead of sale date. Left out, HYROS uses false.',
				),
			scientificDaysRange: z
				.number()
				.int()
				.min(1)
				.max(30)
				.optional()
				.describe(
					'Day range (1-30) for first ad attribution. Used with scientific model. Left out, HYROS uses 30.',
				),
			sourceConfiguration: z
				.enum([
					'all_sources',
					'only_organic',
					'only_paid',
					'prioritize_organic',
					'prioritize_paid',
				])
				.optional()
				.describe(
					'How organic and paid sources are handled. prioritize_paid, the default, discards organic clicks before attributing, so a sale closed by an organic click is credited to its previous paid click. all_sources credits the source that closed the sale, organic or paid.',
				),
			excludeHardCosts: z
				.boolean()
				.optional()
				.describe(
					'When true, hard costs (taxes, shipping and cost of goods) are subtracted from the reported revenue, the way the report screens in the app do when they exclude hard costs. When false, revenue is reported before hard costs. Left out, HYROS uses false.',
				),
			reportSourceVisibility: z
				.boolean()
				.optional()
				.describe(
					'When true, deleted source links are left out: campaign rows exclude their deleted ad sets, and ad rows exclude ads whose ad set was deleted. Ad set rows exclude deleted ad sets either way. When false, campaign and ad rows count them. Left out, HYROS uses false.',
				),
			ignoreRecurringSales: z
				.boolean()
				.optional()
				.describe('Left out, HYROS uses false.'),
			isAdAccountId: z
				.boolean()
				.optional()
				.describe(
					'If true, the id in ids is an ad account ID. All sources of that account will be paginated and reported on at the selected level. Not supported at the google_keyword and google_v2_keyword levels. Left out, HYROS uses false.',
				),
			forecastingOption: z
				.enum(['first_sale', 'total_sales'])
				.optional()
				.describe('Left out, HYROS uses first_sale.'),
			windowAttributionDaysRange: z
				.number()
				.int()
				.min(0)
				.max(365)
				.optional()
				.describe(
					'Days range for discard attribution (0-365). Left out, HYROS uses 0.',
				),
			newCustomerConfiguration: z
				.enum([
					'all_customers',
					'only_returning_customers',
					'only_unique_customers',
				])
				.optional()
				.describe(
					"Filters the report's sales by whether the sale is the customer's first purchase. only_unique_customers keeps only those first purchases, only_returning_customers keeps everything else, and the default all_customers counts both. Sales, revenue and ROAS are narrowed by it, ad spend and leads are not, so under only_unique_customers ROAS divides filtered revenue by full spend. It keys on the first-purchase flag alone, so unlike the unique_customers metric it does not exclude leads marked as existing customers.",
				),
			status: z
				.enum(['active', 'paused'])
				.optional()
				.describe(
					'Filter ad spend by status. Only supported when timeGroupingOption is source_link.',
				),
			timeGroupingOption: z
				.enum(['source_link', 'day', 'week', 'month', 'year'])
				.optional()
				.describe(
					"Defines how the response will be grouped. With source_link every row is one of the requested sources. With day, week, month or year the report is segmented by date instead: each row is a date bucket covering every requested source, identified by id (the bucket's date, YYYY-MM-DD), start_date and end_date, and labelled by name. Left out, HYROS uses source_link.",
				),
			lead_stage: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					"Filters the report to the leads and sales whose lead's current stage is any of the given account lead stages, by stage name (case-insensitive) (e.g. mql,sql,customer), so a lead that has since moved on no longer counts. Leads, sales, revenue and ROAS are all narrowed by it, ad spend is not, so cost per lead and cost per acquisition rise against the filtered counts. An unknown stage name returns a 400 listing the account's stage names, which GET /stages also lists.",
				),
			newestFirst: z
				.boolean()
				.optional()
				.describe(
					"Reads the ad account's sources newest first, ordering them by creation, so the first page holds the most recently created sources instead of the oldest ones. Only applies when isAdAccountId is true. Left out, HYROS uses false.",
				),
			pageSize: z
				.number()
				.int()
				.min(1)
				.max(250)
				.optional()
				.describe('Maximum number of sources per page. Range 1-250.'),
			pageId: id.optional(),
		})
		.refine(
			(value) =>
				['google_keyword', 'google_v2_keyword'].includes(value.level)
					? value.keywordsIds !== undefined
					: value.ids !== undefined,
			'Give ids, or keywordsIds for the keyword levels',
		),
	'attribution.getRoas': z.strictObject({
		id: id.describe(
			'Id of the entity to report on, as the ad platform issues it. It must belong to the given level.',
		),
		level: z
			.enum(['ad', 'source_link', 'campaign', 'account'])
			.describe(
				'Granularity the id refers to. - ad: a single ad. - source_link: an ad set on Meta, an ad group elsewhere. The level most tracked data sits at. - campaign: a campaign, whose contained ads are resolved and aggregated. - account: a whole ad account.',
			),
		startDate: second.describe(
			'An ISO 8601 formatted date. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it.',
		),
		endDate: second.describe(
			'An ISO 8601 formatted date. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it.',
		),
		basis: z
			.enum(['click_date', 'sale_date'])
			.optional()
			.describe(
				'Which date the range filters on. - click_date: credits the clicks made inside the range, however long their sales took to land afterwards. Since the endpoint measures under last_click, the click it dates a sale by is the last one before the purchase. - sale_date: counts only the revenue collected inside the range. Left out, HYROS uses click_date.',
			),
	}),
	'attribution.getMarginalCac': z.strictObject({
		id: id.describe(
			'Id of the entity to report on, as the ad platform issues it. It must belong to the given level.',
		),
		level: z
			.enum(['ad', 'source_link', 'campaign', 'account'])
			.describe(
				'Granularity the id refers to. - ad: a single ad. - source_link: an ad set on Meta, an ad group elsewhere. The level most tracked data sits at. - campaign: a campaign, whose contained ads are resolved and aggregated. - account: a whole ad account. Day-grouped ranges are capped at 90 days on this level.',
			),
		startDate: second
			.optional()
			.describe(
				'ISO 8601 starting date of the history. Defaults to 90 days before endDate. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it. A defaulted bound never carries an offset, so send both bounds when you send one.',
			),
		endDate: second
			.optional()
			.describe(
				'ISO 8601 ending date of the history. Defaults to today. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it. A defaulted bound never carries an offset, so send both bounds when you send one.',
			),
		ltvWindow: z
			.enum(['30_days', '60_days', '90_days', '6_months', '1_year'])
			.optional()
			.describe(
				'Realized LTV window used as the break-even ceiling when cacCeiling is absent. Rejected at the account level, which carries no LTV: provide cacCeiling there instead. Left out, HYROS uses 90_days.',
			),
		cacCeiling: z
			.number()
			.optional()
			.describe(
				'Maximum acceptable cost to acquire one customer, chosen by the caller (e.g. a fraction of LTV that preserves margin). Overrides the LTV break-even ceiling. Must be zero or positive.',
			),
		attributionModel: z
			.enum(['first_click', 'last_click'])
			.optional()
			.describe(
				'Which model credits a customer to the entity. - first_click: the customer belongs to the first ad that touched them, a cost-of-acquisition curve, and the way to read prospecting entities. - last_click: the customer belongs to the click that immediately preceded the purchase, a cost-of-closing curve, and the way to read retargeting and bottom-of-funnel entities. Left out, HYROS uses first_click.',
			),
	}),
	'attribution.getAdAccountReport': z.strictObject({
		attributionModel: z.enum(['last_click', 'scientific', 'first_click']),
		startDate: second.describe(
			'An ISO 8601 formatted date. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it.',
		),
		endDate: second.describe(
			'An ISO 8601 formatted date. If the date does not include a timezone, the configured account timezone will be assumed. Both bounds must either carry an offset or both omit it.',
		),
		fields: z
			.array(z.string().min(1))
			.min(1)
			.describe(
				"Fields to include in the report (same set as Ad Attribution endpoint). unique_customers counts the distinct leads whose purchase in the row is their first ever, the metric the account's report screens call New Customers. A repeat buyer, a subscription rebill and a lead imported as an existing customer all bring revenue without raising it, while revenue carries no first-purchase condition, so a row can report revenue with unique_customers at 0.",
			),
		ids: z.string().describe('The Ad Account id. Maximum of 1 id.'),
		currency: z
			.enum(['usd', 'user_currency'])
			.optional()
			.describe('Left out, HYROS uses user_currency.'),
		dayOfAttribution: z
			.boolean()
			.optional()
			.describe('Left out, HYROS uses false.'),
		scientificDaysRange: z
			.number()
			.int()
			.min(1)
			.max(30)
			.optional()
			.describe('Left out, HYROS uses 30.'),
		sourceConfiguration: z
			.enum([
				'all_sources',
				'only_organic',
				'only_paid',
				'prioritize_organic',
				'prioritize_paid',
			])
			.optional()
			.describe(
				'How organic and paid sources are handled. prioritize_paid, the default, discards organic clicks before attributing, so a sale closed by an organic click is credited to its previous paid click. all_sources credits the source that closed the sale, organic or paid.',
			),
		adLevelDateGroupingOption: z
			.enum(['ad_account', 'day', 'week', 'month', 'year'])
			.optional()
			.describe(
				"Defines how the response will be grouped. With ad_account, the default, the response is a single row covering the whole date range. With day, week, month or year the report is segmented by date instead: each row is a date bucket identified by id (the bucket's date, YYYY-MM-DD), start_date and end_date, all in your account's timezone, and labelled by name.",
			),
		excludeHardCosts: z
			.boolean()
			.optional()
			.describe(
				'When true, hard costs (taxes, shipping and cost of goods) are subtracted from the reported revenue, the way the report screens in the app do when they exclude hard costs. When false, revenue is reported before hard costs. Left out, HYROS uses false.',
			),
		reportSourceVisibility: z
			.boolean()
			.optional()
			.describe(
				"When true, the account's source links are resolved with the visibility rules the report screens in the app use: deleted source links are excluded and, under the scientific model, link activity is evaluated from scientificDaysRange days before startDate. When false, deleted links count and activity is evaluated over the raw date range. Left out, HYROS uses false.",
			),
		ignoreRecurringSales: z
			.boolean()
			.optional()
			.describe('Left out, HYROS uses false.'),
		forecastingOption: z
			.enum(['first_sale', 'total_sales'])
			.optional()
			.describe('Left out, HYROS uses first_sale.'),
		windowAttributionDaysRange: z
			.number()
			.int()
			.min(0)
			.max(365)
			.optional()
			.describe('Left out, HYROS uses 0.'),
		newCustomerConfiguration: z
			.enum([
				'all_customers',
				'only_returning_customers',
				'only_unique_customers',
			])
			.optional()
			.describe(
				"Filters the report's sales by whether the sale is the customer's first purchase. only_unique_customers keeps only those first purchases, only_returning_customers keeps everything else, and the default all_customers counts both. Sales, revenue and ROAS are narrowed by it, ad spend and leads are not, so under only_unique_customers ROAS divides filtered revenue by full spend. It keys on the first-purchase flag alone, so unlike the unique_customers metric it does not exclude leads marked as existing customers.",
			),
	}),
	'adAccounts.list': z.strictObject({
		ids: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'Ad account ids to filter by. If omitted, all connected ad accounts are returned. Maximum of 50 ids.',
			),
		fields: z
			.array(z.enum(['name', 'type']))
			.min(1)
			.optional()
			.describe(
				'Fields to include in each result. If omitted, all fields are returned.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'The maximum number of ad accounts to return in a single page. Defaults to 50.',
			),
		pageId: id
			.optional()
			.describe(
				'The id of the next page to retrieve, taken from the nextPageId of a previous response. Any change to the other parameters resets pagination.',
			),
	}),
	'products.list': z.strictObject({
		name: z
			.string()
			.optional()
			.describe('Filter products whose name equals this value (exact match).'),
		tag: z
			.string()
			.optional()
			.describe(
				'Filter products whose tag equals this value (exact match). The sale prefix "$" is added automatically when omitted.',
			),
		category: z
			.string()
			.optional()
			.describe('Filter products by the name of their category.'),
		isRecurringSale: z
			.enum(['RECURRING', 'NON_RECURRING', 'ALL'])
			.optional()
			.describe('Filter by recurring status. Left out, HYROS uses ALL.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Maximum number of products per page. Range 1-250. Left out, HYROS uses 50.',
			),
		pageId: id
			.optional()
			.describe(
				'ID of the next page. Returned in nextPageId of each response.',
			),
	}),
	'products.create': z.strictObject({
		name: z
			.string()
			.describe('Name of the product. Must have at least 3 characters.'),
		price: z
			.number()
			.min(0)
			.describe(
				'Plain number only: up to 8 digits before the decimal point and up to 2 after (max 99999999.99). Currency symbols and separators are not accepted.',
			),
		category: z.string().optional(),
		packages: z
			.array(z.string())
			.optional()
			.describe('Product packages (used for recurring sales attribution).'),
	}),
	'products.update': z
		.strictObject({
			id: segment.describe(
				'Product id (its tracking pixel, as returned by the products listing).',
			),
			name: z
				.string()
				.optional()
				.describe('Name of the product. Must have at least 3 characters.'),
			price: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Plain number only: up to 8 digits before the decimal point and up to 2 after (max 99999999.99). Currency symbols and separators are not accepted.',
				),
			customCost: z
				.number()
				.optional()
				.describe(
					'Cost of goods of the product, used in profit and ROAS reporting.',
				),
			tag: z.string().optional(),
			sku: z.string().optional(),
			category: z.string().optional(),
			isRecurringSale: z
				.boolean()
				.optional()
				.describe(
					'Whether the product is a recurring sale. A product cannot be both a recurring sale and a call product.',
				),
			callProduct: z
				.boolean()
				.optional()
				.describe(
					'Whether the product is a call product. A product cannot be both a recurring sale and a call product.',
				),
			packages: z
				.array(z.string())
				.optional()
				.describe(
					'Product packages (used for recurring sales attribution). Omit to keep the current packages unchanged; send an empty array to remove the product from all packages.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'products.setCostForAllSales': z.strictObject({
		id: segment.describe(
			'Product id (its tracking pixel, as returned by the products listing).',
		),
		customCost: z
			.number()
			.describe(
				'Cost of goods of the product, used in profit and ROAS reporting.',
			),
	}),
	'products.delete': z.strictObject({
		id: segment.describe(
			'Product id (its tracking pixel, as returned by the products listing) to be deleted.',
		),
	}),
	'tags.count': z.strictObject({
		name: z.string().optional().describe('Exact tag name to filter by.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Range 1-250.'),
		pageId: id.optional(),
	}),
	'sources.list': z.strictObject({
		adSourceIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of ad source ids to retrieve. Maximum of 50 ad source ids.',
			),
		includeOrganic: z
			.boolean()
			.optional()
			.describe(
				'Whether to include the sources flagged organic. Defaults to true, so an unfiltered response contains them. Note that the hyros_get_sources MCP tool defaults this to false instead.',
			),
		includeDisregarded: z
			.boolean()
			.optional()
			.describe(
				'Whether to include disregarded sources. Defaults to true, so an unfiltered response contains them. Note that the hyros_get_sources MCP tool defaults this to false instead.',
			),
		integrationType: z
			.enum([
				'FACEBOOK',
				'GOOGLE',
				'GOOGLE_V2',
				'TIKTOK',
				'SNAPCHAT',
				'LINKEDIN',
				'TWITTER',
				'PINTEREST',
				'BING',
				'REDDIT',
				'APPLOVIN',
				'WHOP_ADS',
			])
			.optional(),
		name: z
			.string()
			.optional()
			.describe(
				'Source name, matched in full and ignoring case. Partial names do not match. Combined with tag, both have to match.',
			),
		tag: z
			.string()
			.optional()
			.describe(
				'Source tag, matched in full and ignoring case. A tag is unique within the account, so at most one source is returned. Combined with name, both have to match.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Between 1 and 250.'),
		pageId: id.optional(),
	}),
	'sources.create': z.strictObject({
		name: z.string(),
		category: z
			.string()
			.optional()
			.describe(
				'Name of the source category, matched to an existing one ignoring case (an exact-case match takes precedence). Created if it does not exist. If several categories match and none can be told apart by case, a category with exactly that name that is not linked to an ad campaign is used, or created if there is none. With integrationType FACEBOOK, the name must instead match exactly a category linked to campaignId or to no campaign; otherwise one is created linked to campaignId.',
			),
		goal: z.string().optional(),
		trafficSource: z.string().optional(),
		isDisregard: z
			.boolean()
			.optional()
			.describe(
				"Marks the source as disregarded, so it is de-prioritized when a sale is attributed: a non-disregarded source seen shortly before takes the credit instead. The source still appears on the lead's journey. Left out, HYROS uses false.",
			),
		isOrganic: z
			.boolean()
			.optional()
			.describe(
				'Marks the source as organic, the same flag the Sources screen sets with "Mark as organic". It is independent of ad spend: leaving it false does not make the source paid, it only leaves it unflagged. Left out, HYROS uses false.',
			),
		integrationType: z
			.enum(['GOOGLE', 'FACEBOOK', 'TIKTOK', 'SNAPCHAT', 'LINKEDIN'])
			.optional()
			.describe('Subset of AdspendType accepted when creating a source.'),
		adSourceId: id
			.optional()
			.describe(
				'Id of the ad. Required if integrationType is present. - Facebook: adset id - Google: campaign id - TikTok: ad group id - Snapchat: ad squad id - LinkedIn: campaign id',
			),
		accountId: id
			.optional()
			.describe(
				'Id of the ad account. Required if integrationType is present.',
			),
		adspendSubType: z
			.enum(['DISPLAY', 'VIDEO'])
			.optional()
			.describe('Required when integrationType is GOOGLE.'),
		campaignId: id
			.optional()
			.describe('Required when integrationType is FACEBOOK.'),
	}),
	'sources.update': z
		.strictObject({
			tag: named,
			name: z.string().optional().describe('New name of the source.'),
			category: z
				.string()
				.optional()
				.describe(
					'Name of the source category, matched to an existing one ignoring case (an exact-case match takes precedence). Created if it does not exist. If several categories match and none can be told apart by case, a category with exactly that name that is not linked to an ad campaign is used, or created if there is none.',
				),
			goal: z
				.string()
				.optional()
				.describe('Name of the goal. Created if it does not exist.'),
			trafficSource: z
				.string()
				.optional()
				.describe('Name of the traffic source. Created if it does not exist.'),
			isDisregard: z
				.boolean()
				.optional()
				.describe(
					"Marks the source as disregarded, so it is de-prioritized when a sale is attributed: a non-disregarded source seen shortly before takes the credit instead. The source still appears on the lead's journey.",
				),
			isOrganic: z
				.boolean()
				.optional()
				.describe(
					'Marks the source as organic, the same flag the Sources screen sets with "Mark as organic". It is independent of ad spend: setting it to false does not make the source paid, it only leaves it unflagged.',
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'sources.delete': z.strictObject({
		tag: named.describe(
			'The tag of the source to delete, as returned by GET /api/v1.0/sources.',
		),
	}),
	'ads.list': z.strictObject({
		integrationType: z
			.enum([
				'FACEBOOK',
				'GOOGLE',
				'GOOGLE_V2',
				'TIKTOK',
				'SNAPCHAT',
				'LINKEDIN',
				'TWITTER',
				'PINTEREST',
				'BING',
				'REDDIT',
				'APPLOVIN',
				'WHOP_ADS',
			])
			.optional(),
		adSourceIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of ad source ids to retrieve. Maximum of 50 ad source ids.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Between 1 and 250.'),
		pageId: id.optional(),
	}),
	'ads.getOnPlatform': z.strictObject({
		adSourceIds: z
			.array(id)
			.min(1)
			.describe(
				'The adSource.adSourceId of the ads to read, as returned by GET /api/v1.0/sources or GET /api/v1.0/ads. Each must belong to a Meta source of the account. Maximum of 50 ids; a repeated id is read once.',
			),
	}),
	'ads.updateOnPlatform': z.strictObject({
		ads: z
			.array(
				z.strictObject({
					adSourceId: id.describe(
						'The adSource.adSourceId of the ad, as returned by GET /api/v1.0/sources or GET /api/v1.0/ads. It must belong to a Meta source of the account.',
					),
					status: z
						.enum(['ACTIVE', 'PAUSED'])
						.describe(
							"The status to set. Always required: to change only the budget, send the ad's current status.",
						),
					dailyBudget: above
						.optional()
						.describe(
							"The daily budget to set, in the ad account's currency, greater than zero. It applies only to ad sets with a daily budget of their own: for an ad set whose campaign holds the budget, Meta declines the whole item, status included. When omitted, the budget is not changed.",
						),
				}),
			)
			.min(1)
			.max(50)
			.describe('The ads to update. Maximum of 50 ads.'),
	}),
	'urlRules.list': z.strictObject({
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe(
				'List of opaque URL rule ids (as returned in the id field, e.g. ur- ) to filter by. Maximum of 50 ids. An id not matching that format is rejected with Invalid field format: ids.',
			),
		tag: z
			.string()
			.optional()
			.describe(
				'Return only the rule carrying this exact tag, including its prefix.',
			),
		urlRuleActionType: z
			.enum([
				'ACTION',
				'SOURCE_LINK',
				'SALE',
				'SUBSCRIPTION',
				'LEAD_STAGE',
				'CALL_QUALIFICATION',
			])
			.optional()
			.describe(
				"Return only rules of this flavor. An unrecognized value is rejected with Invalid urlRuleActionType ' '. Accepted values: ACTION, SOURCE_LINK, SALE, SUBSCRIPTION, LEAD_STAGE, CALL_QUALIFICATION.",
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only rules created on or after this date are retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only rules created on or before this date are retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Maximum number of rules per page. Range 1-250. Defaults to 50.',
			),
		pageId: id
			.optional()
			.describe(
				'ID of the next page, returned as nextPageId in each response. Changing any other parameter resets pagination. A cursor that is unknown or has expired is rejected with The provided pageId is invalid or has expired rather than silently returning the first page.',
			),
	}),
	'urlRules.create': z
		.strictObject({
			name: z
				.string()
				.max(255)
				.describe(
					'A descriptive label for the rule. At most 255 characters. Cannot be blank: sending "" is rejected with Missing required field: name, on PUT as well as on POST.',
				),
			tag: z
				.string()
				.describe(
					"The tag applied when the rule matches. Its prefix sets the rule flavor and must be one of ! (action tag), @ (source tag), $ (sale tag) or # (subscription tag). A tag with a missing or unrecognized prefix is rejected with Invalid tag: it must start with '!' (action tag), '$' (sale tag), '@' (source tag) or '#' (subscription tag). To create a lead-stage rule, send a tag without a prefix and set createLeadStage=true.",
				),
			wordsToMatch: z
				.array(z.string())
				.min(1)
				.describe(
					'The rule matches when the URL contains any one of these words/substrings. Matching is case-insensitive. Must contain at least one non-empty value, otherwise the request is rejected with Invalid field: wordsToMatch must contain at least one non-empty value. A value cannot contain a comma: these are persisted comma-separated, so a comma would split one value into several. On PUT it replaces the stored list, which cannot be left empty.',
				),
			wordsNotToMatch: z
				.array(z.string())
				.optional()
				.describe(
					'If the URL contains any of these words/substrings, the rule does not match. Matching is case-insensitive. A value cannot contain a comma, for the same reason as wordsToMatch. On PUT it replaces the stored list; send [] to clear it.',
				),
			sourceRuleTypes: z
				.array(z.enum(['PREVIOUS_URL', 'REFERRER_URL']))
				.min(1)
				.describe(
					"Which URL(s) to inspect. An unrecognized value is rejected with Invalid sourceRuleTypes ' '. Accepted values: PREVIOUS_URL, REFERRER_URL. Must contain at least one value, otherwise the request is rejected with Invalid field: sourceRuleTypes must contain at least one value. On PUT it replaces the stored list, which cannot be left empty.",
				),
			applyBaseDomain: z
				.boolean()
				.optional()
				.describe(
					'Match against the base domain only instead of the complete URL. Defaults to false on create.',
				),
			disregardSource: z
				.boolean()
				.optional()
				.describe(
					'Mark matched traffic as low priority so it does not override an existing source ("disregard source"). Defaults to false on create.',
				),
			trafficSourceToMatch: z
				.array(z.string())
				.max(1)
				.optional()
				.describe(
					'URL parameter to read the traffic source from dynamically, e.g. utm_source ("Dynamic Source Traffic Parameter"). Maximum of 1 item; more than one is rejected with Invalid field: trafficSourceToMatch accepts at most one value. The value cannot contain a comma and is limited to 255 characters. Mutually exclusive with trafficSourceCategory: on PUT, sending a value here clears a traffic source category the rule already has; send [] to clear the parameter, which leaves the category alone.',
				),
			trafficSourceCategory: z
				.string()
				.optional()
				.describe(
					'Assign a fixed traffic source category by name ("Set manual Traffic Source"). The category is created if it does not exist. Mutually exclusive with trafficSourceToMatch; sending both is rejected with Provide either trafficSourceToMatch (dynamic URL parameter) or trafficSourceCategory (manual category), not both. On PUT, a name clears any trafficSourceToMatch the rule has; send "" to remove the category, which leaves that parameter alone.',
				),
			sourceCategoryToMatch: z
				.array(z.string())
				.max(1)
				.optional()
				.describe(
					'URL parameter to read the source category from dynamically ("Dynamic Source Category Parameter"). Maximum of 1 item; more than one is rejected with Invalid field: sourceCategoryToMatch accepts at most one value. The value cannot contain a comma and is limited to 255 characters. Mutually exclusive with sourceCategory: on PUT, sending a value here clears a manual source category the rule already has; send [] to clear the parameter, which leaves the category alone.',
				),
			sourceCategory: z
				.string()
				.optional()
				.describe(
					'Assign a fixed source category by name ("Set manual Source Category"). The category is created if it does not exist. Mutually exclusive with sourceCategoryToMatch; sending both is rejected with Provide either sourceCategoryToMatch (dynamic URL parameter) or sourceCategory (manual category), not both. On PUT, a name clears any sourceCategoryToMatch the rule has; send "" to remove the category, which leaves that parameter alone.',
				),
			scores: z
				.array(urlRuleScoreInput)
				.optional()
				.describe(
					'Keyword groups that score the sale attributed to a matched click; with the default score of 0 they mark it as unqualified ("Keywords to mark sale as unqualified" in the UI). On PUT they replace the stored groups; send [] to clear them.',
				),
			isEnabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the rule is active. Defaults to true on create. On PUT, send false to pause the rule and true to resume it; omitting it leaves the current state untouched.',
				),
			createLeadStage: z
				.boolean()
				.optional()
				.describe(
					"Marks a lead-stage rule. When true, send a prefix-less tag: it becomes the lead stage name, the backend creates the stage, and the rule flavor is stamped as LEAD_STAGE. Defaults to false on create. On PUT it is not a stored flag but the rule's flavor, so omitting it keeps the rule as it is: a lead-stage rule stays one, prefix-less tag included.",
				),
		})
		.refine(
			(value) =>
				!(value.trafficSourceToMatch?.length && value.trafficSourceCategory) &&
				!(value.sourceCategoryToMatch?.length && value.sourceCategory),
			'Give either the parameter to read or the fixed category, not both',
		),
	'urlRules.get': z.strictObject({
		id: segment.describe(
			'Opaque id of the URL rule to retrieve (e.g. ur- ), as returned by GET /api/v1.0/url-rules.',
		),
	}),
	'urlRules.update': z
		.strictObject({
			id: segment.describe(
				'Opaque id of the URL rule to update (e.g. ur- ), as returned by GET /api/v1.0/url-rules.',
			),
			name: z
				.string()
				.max(255)
				.optional()
				.describe(
					'A descriptive label for the rule. At most 255 characters. Cannot be blank: sending "" is rejected with Missing required field: name, on PUT as well as on POST.',
				),
			tag: z
				.string()
				.optional()
				.describe(
					"The tag applied when the rule matches. Its prefix sets the rule flavor and must be one of ! (action tag), @ (source tag), $ (sale tag) or # (subscription tag). A tag with a missing or unrecognized prefix is rejected with Invalid tag: it must start with '!' (action tag), '$' (sale tag), '@' (source tag) or '#' (subscription tag). To create a lead-stage rule, send a tag without a prefix and set createLeadStage=true.",
				),
			wordsToMatch: z
				.array(z.string())
				.min(1)
				.optional()
				.describe(
					'The rule matches when the URL contains any one of these words/substrings. Matching is case-insensitive. Must contain at least one non-empty value, otherwise the request is rejected with Invalid field: wordsToMatch must contain at least one non-empty value. A value cannot contain a comma: these are persisted comma-separated, so a comma would split one value into several. On PUT it replaces the stored list, which cannot be left empty.',
				),
			wordsNotToMatch: z
				.array(z.string())
				.optional()
				.describe(
					'If the URL contains any of these words/substrings, the rule does not match. Matching is case-insensitive. A value cannot contain a comma, for the same reason as wordsToMatch. On PUT it replaces the stored list; send [] to clear it.',
				),
			sourceRuleTypes: z
				.array(z.enum(['PREVIOUS_URL', 'REFERRER_URL']))
				.min(1)
				.optional()
				.describe(
					"Which URL(s) to inspect. An unrecognized value is rejected with Invalid sourceRuleTypes ' '. Accepted values: PREVIOUS_URL, REFERRER_URL. Must contain at least one value, otherwise the request is rejected with Invalid field: sourceRuleTypes must contain at least one value. On PUT it replaces the stored list, which cannot be left empty.",
				),
			applyBaseDomain: z
				.boolean()
				.optional()
				.describe(
					'Match against the base domain only instead of the complete URL. Defaults to false on create.',
				),
			disregardSource: z
				.boolean()
				.optional()
				.describe(
					'Mark matched traffic as low priority so it does not override an existing source ("disregard source"). Defaults to false on create.',
				),
			trafficSourceToMatch: z
				.array(z.string())
				.max(1)
				.optional()
				.describe(
					'URL parameter to read the traffic source from dynamically, e.g. utm_source ("Dynamic Source Traffic Parameter"). Maximum of 1 item; more than one is rejected with Invalid field: trafficSourceToMatch accepts at most one value. The value cannot contain a comma and is limited to 255 characters. Mutually exclusive with trafficSourceCategory: on PUT, sending a value here clears a traffic source category the rule already has; send [] to clear the parameter, which leaves the category alone.',
				),
			trafficSourceCategory: z
				.string()
				.optional()
				.describe(
					'Assign a fixed traffic source category by name ("Set manual Traffic Source"). The category is created if it does not exist. Mutually exclusive with trafficSourceToMatch; sending both is rejected with Provide either trafficSourceToMatch (dynamic URL parameter) or trafficSourceCategory (manual category), not both. On PUT, a name clears any trafficSourceToMatch the rule has; send "" to remove the category, which leaves that parameter alone.',
				),
			sourceCategoryToMatch: z
				.array(z.string())
				.max(1)
				.optional()
				.describe(
					'URL parameter to read the source category from dynamically ("Dynamic Source Category Parameter"). Maximum of 1 item; more than one is rejected with Invalid field: sourceCategoryToMatch accepts at most one value. The value cannot contain a comma and is limited to 255 characters. Mutually exclusive with sourceCategory: on PUT, sending a value here clears a manual source category the rule already has; send [] to clear the parameter, which leaves the category alone.',
				),
			sourceCategory: z
				.string()
				.optional()
				.describe(
					'Assign a fixed source category by name ("Set manual Source Category"). The category is created if it does not exist. Mutually exclusive with sourceCategoryToMatch; sending both is rejected with Provide either sourceCategoryToMatch (dynamic URL parameter) or sourceCategory (manual category), not both. On PUT, a name clears any sourceCategoryToMatch the rule has; send "" to remove the category, which leaves that parameter alone.',
				),
			scores: z
				.array(urlRuleScoreInput)
				.optional()
				.describe(
					'Keyword groups that score the sale attributed to a matched click; with the default score of 0 they mark it as unqualified ("Keywords to mark sale as unqualified" in the UI). On PUT they replace the stored groups; send [] to clear them.',
				),
			isEnabled: z
				.boolean()
				.optional()
				.describe(
					'Whether the rule is active. Defaults to true on create. On PUT, send false to pause the rule and true to resume it; omitting it leaves the current state untouched.',
				),
			createLeadStage: z
				.boolean()
				.optional()
				.describe(
					"Marks a lead-stage rule. When true, send a prefix-less tag: it becomes the lead stage name, the backend creates the stage, and the rule flavor is stamped as LEAD_STAGE. Defaults to false on create. On PUT it is not a stored flag but the rule's flavor, so omitting it keeps the rule as it is: a lead-stage rule stays one, prefix-less tag included.",
				),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		)
		.refine(
			(value) =>
				!(value.trafficSourceToMatch?.length && value.trafficSourceCategory) &&
				!(value.sourceCategoryToMatch?.length && value.sourceCategory),
			'Give either the parameter to read or the fixed category, not both',
		),
	'urlRules.delete': z.strictObject({
		id: segment.describe(
			'Opaque id of the URL rule to delete (e.g. ur- ), as returned by GET /api/v1.0/url-rules.',
		),
	}),
	'customCosts.list': z.strictObject({
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of custom cost ids. Maximum of 50 ids.'),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only costs active on or after this date will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only costs active on or before this date will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe(
				'Maximum number of custom costs per page. Range 1-250. Defaults to 50.',
			),
		pageId: id.optional().describe('ID of the next page.'),
	}),
	'customCosts.create': z.strictObject({
		name: z.string().optional().describe('Descriptive label for the cost.'),
		startDate: moment.describe(
			'Start date in ISO 8601 format. If no time is provided, the start of the day is used. The time zone offset is discarded rather than converted, so the date is stored exactly as written.',
		),
		endDate: moment
			.optional()
			.describe(
				'Last day of a DAILY cost. HYROS does not say when that ends without one, so give it. A ONE_TIME cost ends on its start date. The time zone offset is discarded rather than converted, so the date is stored exactly as written.',
			),
		frequency: z.enum(['DAILY', 'ONE_TIME']),
		cost: above.describe(
			'Must be greater than zero. Currency matches Hyros account settings.',
		),
		tags: z
			.array(z.string())
			.min(1)
			.max(10)
			.describe('Source tags to assign the costs to. Maximum of 10 tags.'),
	}),
	'customCosts.replace': z.strictObject({
		id: segment.describe('Id of the custom cost to update.'),
		name: z.string().optional().describe('Descriptive label for the cost.'),
		startDate: moment.describe(
			'Start date in ISO 8601 format. If no time is provided, the start of the day is used. The time zone offset is discarded rather than converted, so the date is stored exactly as written.',
		),
		endDate: moment
			.optional()
			.describe(
				'Last day of a DAILY cost. HYROS does not say when that ends without one, so give it. A ONE_TIME cost ends on its start date. The time zone offset is discarded rather than converted, so the date is stored exactly as written.',
			),
		frequency: z.enum(['DAILY', 'ONE_TIME']),
		cost: above.describe(
			'Must be greater than zero. Currency matches Hyros account settings.',
		),
		tags: z
			.array(z.string())
			.min(1)
			.max(10)
			.describe('Source tags to assign the costs to. Maximum of 10 tags.'),
	}),
	'customCosts.delete': z.strictObject({
		id: segment.describe('Custom cost id to be deleted.'),
	}),
	'clicks.create': z.strictObject({
		referrerUrl: z.string().describe('The URL for the click.'),
		sessionId: id
			.optional()
			.describe('Unique string representing the lead session.'),
		previousUrl: z.string().optional(),
		userAgent: z.string().optional(),
		ip: z.string().optional(),
		sourceLinkTag: z
			.string()
			.optional()
			.describe('A @tag representing the ad. Must start with @.'),
		isOrganic: z
			.boolean()
			.optional()
			.describe(
				'Marks the source this click is attributed to as organic: the same flag as isOrganic when creating a source. Normally paired with sourceLinkTag for an organic link. Left out, HYROS uses false.',
			),
		integrationType: z
			.enum([
				'GOOGLE',
				'GOOGLE_V2',
				'FACEBOOK',
				'TIKTOK',
				'SNAPCHAT',
				'LINKEDIN',
				'TWITTER',
				'PINTEREST',
				'BING',
			])
			.optional()
			.describe('Subset of AdspendType accepted when creating a click.'),
		adSourceId: id
			.optional()
			.describe(
				'Id of the group of ads. Required if integrationType is present. - Facebook: adset id · Google: campaign id · TikTok: ad group id · Snapchat: ad squad id · LinkedIn: campaign id',
			),
		adspendAdId: id
			.optional()
			.describe('Id of the ad. Only for Facebook and Google.'),
		adSourceClickId: id
			.optional()
			.describe(
				'Click id in the ad platform. Used for offline conversions (Facebook, Google, TikTok, Snapchat).',
			),
		email: z.string().optional(),
		phones: z.array(z.string()).optional(),
		tag: plainTag.optional().describe('Tag to apply to the lead.'),
		date: moment
			.optional()
			.describe(
				'Date when the click was made. Allowed formats: yyyy-MM-ddTHH:mm:ssZ, yyyy-MM-ddTHH:mmZ, yyyy-MM-ddTHH:mm:ss+HH:mm, yyyy-MM-ddTHH:mm+HH:mm, yyyy-MM-ddTHH:mm:ss, yyyy-MM-ddTHH:mm, yyyy-MM-dd Without a time zone offset the date is stored as UTC.',
			),
	}),
	'carts.list': z.strictObject({
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of emails or prefixes. Maximum of 50 emails.'),
		leadIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of leadIds. Maximum of 50 lead ids.'),
		purchased: z
			.boolean()
			.optional()
			.describe(
				'Filter by purchased state. true returns only purchased carts (with orderId); false returns carts without orderId.',
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only carts whose creation date is more recent than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only carts whose creation date is older than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Maximum number of carts per page. Range 1-250.'),
		pageId: id
			.optional()
			.describe(
				'ID of the next page, taken from the nextPageId of a previous response. Omit it to fetch the first page. An invalid or expired pagination cursor is rejected with 400 Bad Request.',
			),
	}),
	'carts.create': z.strictObject({
		cartId: id
			.optional()
			.describe(
				'ID of the cart. A default one will be created if not included.',
			),
		email: z.string().optional(),
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		leadIps: z
			.array(z.string())
			.max(3)
			.optional()
			.describe(
				'IPs of the customer that owns the cart for ad attribution. Maximum of 3 ips.',
			),
		phoneNumbers: z.array(z.string()).optional(),
		date: moment
			.optional()
			.describe(
				'ISO 8601 date. Timezone recommended. Without a time zone offset the date is stored as UTC.',
			),
		priceFormat: z
			.enum(['DECIMAL'])
			.optional()
			.describe(
				'Prices are decimals, such as 49.90. HYROS has another format that it does not explain, so it is not offered. Left out, HYROS uses DECIMAL.',
			),
		currency: z.string().optional(),
		items: z.array(cartItemInput).min(1),
	}),
	'carts.update': z.strictObject({
		cartId: id.describe('ID of the cart to update.'),
		items: z.array(cartItemInput).min(1),
		date: moment
			.optional()
			.describe(
				'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
			),
		priceFormat: z
			.enum(['DECIMAL'])
			.optional()
			.describe(
				'Prices are decimals, such as 49.90. HYROS has another format that it does not explain, so it is not offered. Left out, HYROS uses DECIMAL.',
			),
		currency: z.string().optional(),
	}),
	'account.get': z.strictObject({}),
	'keywords.list': z.strictObject({
		adgroupId: id.optional().describe('The ad group id.'),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Between 1 and 250.'),
		pageId: id.optional(),
	}),
	'subscriptions.list': z.strictObject({
		ids: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of subscription ids. Maximum of 50 ids.'),
		emails: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of emails or prefixes. Maximum of 50 emails.'),
		leadIds: z
			.array(listed)
			.min(1)
			.max(50)
			.optional()
			.describe('List of leadIds. Maximum of 50 lead ids.'),
		productTags: z
			.array(listed)
			.min(1)
			.max(20)
			.optional()
			.describe('List of product tags. Maximum of 20 product tags.'),
		subscriptionStates: z
			.array(
				z.enum([
					'ACTIVE',
					'TRIALING',
					'CANCELED',
					'PAST_DUE',
					'INCOMPLETE',
					'INCOMPLETE_EXPIRED',
					'UNPAID',
					'COMPLETED',
					'PAUSED',
					'UNKNOWN',
				]),
			)
			.min(1)
			.optional()
			.describe(
				"Filter by subscription status, comma separated. Defaults to all states. An unrecognized value is rejected with Invalid subscriptionStates ' '. Accepted values: ACTIVE, TRIALING, CANCELED, PAST_DUE, INCOMPLETE, INCOMPLETE_EXPIRED, UNPAID, COMPLETED, PAUSED, UNKNOWN.",
			),
		fromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only subscriptions whose join date is more recent than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or later than toDate.',
			),
		toDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only subscriptions whose join date is older than this will be retrieved. If the date does not include a timezone, the configured account timezone will be assumed. Cannot be in a future month, or earlier than fromDate.',
			),
		updatedFromDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only subscriptions updated on or after this date will be retrieved. Use it to fetch just the subscriptions that changed since your last request. Cannot be later than updatedToDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		updatedToDate: moment
			.optional()
			.describe(
				'ISO 8601 date. Only subscriptions updated on or before this date will be retrieved. Cannot be earlier than updatedFromDate. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Range 1-250.'),
		pageId: id
			.optional()
			.describe(
				'ID of the next page, taken from the nextPageId of a previous response. Omit it to fetch the first page. An invalid or expired pagination cursor is rejected with 400 Bad Request.',
			),
	}),
	'subscriptions.create': z
		.strictObject({
			email: z
				.string()
				.optional()
				.describe('Required if no phone number is provided.'),
			parentEmail: z
				.string()
				.optional()
				.describe(
					'Email of the origin lead. If present, the lead with this email is assigned as origin lead of the lead that owns the subscription, and the subscription is attributed to the origin lead.',
				),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			leadIps: z.array(z.string()).optional(),
			stage: z.string().optional(),
			phoneNumbers: z
				.array(z.string())
				.optional()
				.describe('Required if no email is provided.'),
			subscriptionId: id.optional(),
			name: z.string().optional(),
			status: z
				.enum([
					'ACTIVE',
					'TRIALING',
					'CANCELED',
					'PAST_DUE',
					'INCOMPLETE',
					'INCOMPLETE_EXPIRED',
					'UNPAID',
					'COMPLETED',
					'PAUSED',
				])
				.describe(
					'The statuses a write accepts, which is every status except the UNKNOWN sentinel Hyros stores for a status it does not model.',
				),
			startDate: moment.describe(
				'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
			),
			endDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			cancelAtDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			trialStartDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			trialEndDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			planId: id.optional(),
			price: z.number().min(0),
			periodicity: z.enum(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR']),
			provider: z
				.string()
				.optional()
				.describe(
					'Integration the subscription is recorded under (e.g. STRIPE, SHOPIFY, KONNEKTIVE, API). Case-sensitive. A value that is not an integration name is not rejected; the subscription is recorded under API, as when the field is omitted. Left out, HYROS uses API.',
				),
		})
		.refine(
			(value) => value.email || value.phoneNumbers?.length,
			'Give email or phoneNumbers',
		),
	'subscriptions.update': z
		.strictObject({
			ids: z
				.array(id)
				.max(50)
				.describe('Array of subscription ids. Maximum of 50 ids.'),
			name: z.string().optional(),
			status: z
				.enum([
					'ACTIVE',
					'TRIALING',
					'CANCELED',
					'PAST_DUE',
					'INCOMPLETE',
					'INCOMPLETE_EXPIRED',
					'UNPAID',
					'COMPLETED',
					'PAUSED',
				])
				.optional()
				.describe(
					'The statuses a write accepts, which is every status except the UNKNOWN sentinel Hyros stores for a status it does not model.',
				),
			startDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			endDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			cancelAtDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			trialStartDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			trialEndDate: moment
				.optional()
				.describe(
					'ISO 8601 date. Without a time zone offset the date is stored as UTC.',
				),
			price: z.number().min(0).optional(),
		})
		.refine(
			(value) => Object.keys(value).length > 1,
			'Give at least one value to change',
		),
	'account.getTrackingScript': z.strictObject({
		domain: z
			.string()
			.optional()
			.describe('Domain for which to retrieve the tracking script.'),
		spa: z
			.boolean()
			.optional()
			.describe(
				'Enables tracking of clicks and emails on URL change for Single Page Applications (SPA). Defaults to false.',
			),
		ignorePrevUrl: z
			.boolean()
			.optional()
			.describe(
				'When true, ignores sources from the previous URL during attribution. Defaults to false.',
			),
		embed: z
			.boolean()
			.optional()
			.describe(
				'When true, embeds the Universal script on iframes. Defaults to false.',
			),
		deleteTrackingScriptParams: z
			.boolean()
			.optional()
			.describe(
				'When true, the Universal Script will automatically hide the tracking parameters in the URL after use. This setting is persisted as user metadata.',
			),
	}),
	'account.listDomains': z.strictObject({}),
	'stages.list': z.strictObject({
		name: z.string().optional().describe('Name to search stages by.'),
		stageFromDate: moment
			.optional()
			.describe(
				'An ISO 8601 formatted date. Only the leads the stage was applied to on or after this date are counted. The stages returned are unaffected, so a stage nobody entered inside the period is still listed, with an amount of 0. A lead whose stage was later removed is not counted, even if it was applied inside the period. Counts above roughly 40,000 leads in a period are close estimates rather than exact totals; the default count is always exact.',
			),
		stageToDate: moment
			.optional()
			.describe(
				'An ISO 8601 formatted date. Only the leads the stage was applied to on or before this date are counted. If the date does not include a timezone, the configured account timezone will be assumed.',
			),
		pageSize: z
			.number()
			.int()
			.min(1)
			.max(250)
			.optional()
			.describe('Range 1-250.'),
		pageId: id.optional(),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.create': z.strictObject({
		name: z.string().describe('Name of the subscription.'),
		targetUrl: z
			.url({ protocol: /^https$/ })
			.describe(
				'URL where the event payloads are sent. Must be a public https address and cannot contain template placeholders like {{placeholder}}. Non-HTTP schemes and internal/private hosts (loopback, link-local, private RFC-1918 ranges, wildcard, multicast, and cloud-metadata addresses) are rejected.',
			),
		eventTypes: z
			.array(
				z.enum([
					'sale.attributed',
					'sale.refunded',
					'call.attributed',
					'lead.opted.in',
					'lead.opted.in.first.time',
					'lead.origin.assigned',
					'lead.stage.changed',
					'lead.tag.added',
					'lead.tag.removed',
					'subscription.created',
					'subscription.status.changed',
				]),
			)
			.min(1)
			.describe(
				'Event types to subscribe to. Must contain at least one known event type.',
			),
	}),
	'webhooks.delete': z.strictObject({
		externalId: segment.describe(
			'Opaque identifier of the subscription to delete.',
		),
	}),
	'reports.generate': z.strictObject({
		configuration: z.strictObject({
			groupBy: z
				.enum([
					'SOURCE',
					'SOURCE_CATEGORY',
					'TRAFFIC_SOURCE',
					'AD_ACCOUNT',
					'GOAL',
					'AD',
					'CREATIVE',
					'KEYWORD',
					'SALE_ITEM_LTV',
					'SALE_ITEM_TOTAL',
					'COUNTRY',
					'REGION',
					'CITY',
					'DEVICE_TYPE',
					'DEVICE_PLATFORM',
					'REFERRER_DOMAIN',
					'REFERRER_URL',
					'JOURNEY',
					'COHORT',
				])
				.describe(
					'Report family. Determines what a row is and which options apply. A COHORT row carries one ROI per period in cohortRoi, and every one of them has no value when the row has no ad spend, so a 0 there always reflects real spend.',
				),
			startDate: z
				.string()
				.describe(
					'Start date, inclusive, as ISO 8601 yyyy-MM-dd. Cannot be in a future month.',
				),
			endDate: z
				.string()
				.describe(
					'End date, inclusive, as ISO 8601 yyyy-MM-dd. Cannot be before startDate, nor in a future month.',
				),
			timeZone: z
				.string()
				.optional()
				.describe(
					"Requester's UTC offset as +HH:mm / -HH:mm. Start and end dates resolve against it; when omitted the account's own time zone is used.",
				),
			options: z
				.strictObject({
					journeyKeyMetric: z
						.enum(['TOTAL_REVENUE', 'SALES', 'CALLS', 'CUSTOMERS'])
						.optional()
						.describe(
							'What a lead journey report measures. Defaults to TOTAL_REVENUE.',
						),
					ltvDays: z
						.number()
						.int()
						.optional()
						.describe(
							'LTV window in days: only sales made within this many days of the lead joining are counted. Defaults to 30. Applies only to SALE_ITEM_LTV.',
						),
					creativeGroupType: z
						.enum([
							'CREATIVE',
							'IMAGE',
							'VIDEO',
							'HEADLINE',
							'CONTENT',
							'AD_NAME',
						])
						.optional()
						.describe(
							'Attribute creatives are grouped by. Defaults to CREATIVE. Applies only to CREATIVE.',
						),
					creativeViewType: z
						.enum(['GALLERY', 'TABLE'])
						.optional()
						.describe(
							'Layout creatives are returned in. Defaults to GALLERY. Applies only to CREATIVE.',
						),
					excludeLeadsWithoutSales: z
						.boolean()
						.optional()
						.describe(
							'Leaves out leads that produced no sale. Applies to SALE_ITEM_LTV and COHORT.',
						),
					onlyIncludeSourcelinksOfProducts: z
						.boolean()
						.optional()
						.describe(
							"Limits the report to sources with sales in the report's date range. When the product filter sets included tags or categories, or excluded tags, only sales of the products it selects count; its other fields, such as SKUs or included tag prefixes, are ignored. If no source has such sales, the report is not narrowed. Accounts exempt from the limit on sources per report ignore it.",
						),
					totalSalesCallOption: z
						.enum(['ONLY_SALES', 'ONLY_CALLS', 'SALES_AND_CALLS'])
						.optional()
						.describe(
							'Counts sales, calls, or both. Defaults to ONLY_SALES. Applies to SALE_ITEM_TOTAL and SALE_ITEM_LTV.',
						),
					segment: z
						.strictObject({
							origin: z
								.enum(['SOURCE', 'SALE'])
								.optional()
								.describe(
									"How leads are selected. SOURCE: by the source they first opted in through. SALE: by the tags the lead had at their first purchase, which include that product's tag. Defaults to SOURCE.",
								),
							initialSources: z
								.array(z.string())
								.optional()
								.describe(
									"Tags that select the leads: source tags, such as @my-source, when 'origin' is SOURCE; product tags, such as $my-product, when 'origin' is SALE. Tags must be complete; source tags ignore letter case, product tags do not. If no tag matches, the report returns no rows.",
								),
							salesRelatedToSourceTags: z
								.array(z.string())
								.optional()
								.describe(
									'Source tags. Only sales linked to these sources are counted; if none of the tags matches a source, every sale is counted.',
								),
						})
						.optional()
						.describe(
							'Limits an LTV report to a group of leads. Applies only to SALE_ITEM_LTV.',
						),
					comparison: z
						.strictObject({
							enabled: z
								.boolean()
								.optional()
								.describe(
									'Turns the comparison on. Must be true; otherwise the comparison settings are ignored.',
								),
							compareBy: z
								.enum(['DATES', 'TAGS'])
								.optional()
								.describe(
									"What differs between the two groups. DATES: each group covers its own date range, set by its 'start' and 'end'. The report's startDate and endDate are used only as defaults. TAGS: both groups cover the report's date range, and each group applies its own tag filters. Defaults to DATES.",
								),
							groupA: z
								.strictObject({
									start: z
										.string()
										.optional()
										.describe(
											"Start of the group's date range, yyyy-MM-dd. Used only when compareBy is DATES, and only together with 'end'. When either is missing, the group uses its default range: the report's date range for group A, and the period of the same length just before it for group B.",
										),
									end: z
										.string()
										.optional()
										.describe(
											"End of the group's date range, yyyy-MM-dd. Used only when compareBy is DATES, and only together with 'start'. For the default, see 'start'.",
										),
									leadTags: z
										.array(z.string())
										.optional()
										.describe(
											'Lead tags to include. Used only when compareBy is TAGS.',
										),
									notLeadTags: z
										.array(z.string())
										.optional()
										.describe(
											'Lead tags to exclude. Used only when compareBy is TAGS.',
										),
									productTags: z
										.array(z.string())
										.optional()
										.describe(
											'Product tags to include. Used only when compareBy is TAGS.',
										),
									noSaleItemTags: z
										.array(z.string())
										.optional()
										.describe(
											'Product tags to exclude. Used only when compareBy is TAGS.',
										),
									categoryIds: z
										.array(id)
										.optional()
										.describe(
											'Product category ids to include. Used only when compareBy is TAGS.',
										),
									ignoreRecurringSales: z
										.boolean()
										.optional()
										.describe(
											'Ignore recurring sales. Used only when compareBy is TAGS.',
										),
									excludeHardCosts: z
										.boolean()
										.optional()
										.describe(
											'Exclude hard costs. Used only when compareBy is TAGS.',
										),
									excludeRefunds: z
										.boolean()
										.optional()
										.describe(
											'Exclude refunds. Used only when compareBy is TAGS.',
										),
									leadTagSearchType: z
										.enum([
											'ANY_OF_THEM',
											'ALL_OF_THEM',
											'NO_ANY_OF_THEM',
											'NO_ALL_OF_THEM',
										])
										.optional()
										.describe(
											"How 'leadTags' match. Used only when compareBy is TAGS.",
										),
									notLeadTagSearchType: z
										.enum([
											'ANY_OF_THEM',
											'ALL_OF_THEM',
											'NO_ANY_OF_THEM',
											'NO_ALL_OF_THEM',
										])
										.optional()
										.describe(
											"How 'notLeadTags' match. Used only when compareBy is TAGS.",
										),
								})
								.optional()
								.describe(
									"First group. Its results fill the report rows and totals. Required when 'enabled' is true; a request without it is rejected.",
								),
							groupB: map
								.optional()
								.describe(
									"Second group. Its results appear in the comparison field of each row and of the totals. Required when 'enabled' is true; a request without it is rejected. Takes the same fields as 'groupA'.",
								),
						})
						.optional()
						.describe(
							"Compares two groups of sales in one report. Rows include every product sold in either group. Applies only to SALE_ITEM_TOTAL, and only when 'enabled' is true.",
						),
					referrerDomains: z
						.array(z.string())
						.optional()
						.describe(
							'Referrer domains to include, such as google.com. Exact, case-sensitive match. Applies to REFERRER_DOMAIN and REFERRER_URL.',
						),
					baseReferrerUrls: z
						.array(z.string())
						.optional()
						.describe(
							'Referrer URLs to include, without the query string, such as https://google.com/search. Exact match. Applies only to REFERRER_URL; with REFERRER_DOMAIN, the report returns no rows.',
						),
					normalizedReferrerUrls: z
						.array(z.string())
						.optional()
						.describe(
							'Full referrer URLs to include, as shown in the name of REFERRER_URL rows. Exact match. Applies only to REFERRER_URL; with REFERRER_DOMAIN, the report returns no rows.',
						),
				})
				.optional()
				.describe(
					'Settings for specific report families. Report families that do not use an option ignore it, unless its description says otherwise.',
				),
			pagination: z
				.strictObject({
					alreadyProcessedJourneyIds: z
						.array(id)
						.optional()
						.describe(
							'Journey ids returned by previous pages, excluded from this one. A journey report answers 30 journeys at a time.',
						),
				})
				.optional()
				.describe(
					'Lead journey report state carried over from previous pages.',
				),
			reportAttribution: map
				.optional()
				.describe(
					'Attribution model and its options; required for attribution-based groupings. attributionModel accepts FIRST_CLICK, LAST_CLICK, SCIENTIFIC, LINEAR, DEPRECIATION and U_SHAPED. U_SHAPED gives 40% of a sale to the first click, 40% to the last and splits the remaining 20% across the clicks in between; it is supported for the SOURCE, SOURCE_CATEGORY, TRAFFIC_SOURCE, AD_ACCOUNT, GOAL and AD groupings. Multi-touch models (LINEAR, DEPRECIATION, U_SHAPED) do not support timeSegmentation.',
				),
			filters: z
				.strictObject({
					sourceFilters: z
						.strictObject({
							includeSourceFilters: z
								.strictObject({
									sourceLinkIds: z
										.array(id)
										.optional()
										.describe('Source link ids.'),
									sourceLinkAdIds: z.array(id).optional().describe('Ad ids.'),
									sourceCategoryIds: z
										.array(id)
										.optional()
										.describe('Source category ids.'),
									trafficSourceCategoryIds: z
										.array(id)
										.optional()
										.describe('Traffic source ids.'),
									goalCategoryIds: z.array(id).optional().describe('Goal ids.'),
									customerIds: z
										.array(id)
										.optional()
										.describe('Ad account ids.'),
									externalIntegrationIds: z
										.array(id)
										.optional()
										.describe('Integration ids.'),
									namePrefixes: z
										.array(z.string())
										.optional()
										.describe(
											'Sources whose name starts with any of these. Include only.',
										),
									nameSubstrings: z
										.array(z.string())
										.optional()
										.describe(
											'Sources whose name contains any of these. Include only.',
										),
									adNamePrefixes: z
										.array(z.string())
										.optional()
										.describe(
											'Ads whose name starts with any of these. Include only.',
										),
									adNameSubstrings: z
										.array(z.string())
										.optional()
										.describe(
											'Ads whose name contains any of these. Include only.',
										),
								})
								.optional()
								.describe('Only count these sources.'),
							excludeSourceFilters: z
								.strictObject({
									sourceLinkIds: z.array(id).optional(),
									sourceLinkAdIds: z.array(id).optional(),
									sourceLinkCategoryIds: z
										.array(id)
										.optional()
										.describe('Source category ids.'),
									trafficSourceCategoryIds: z.array(id).optional(),
									goalCategoryIds: z.array(id).optional(),
									customerIds: z.array(id).optional(),
									externalIntegrationIds: z.array(id).optional(),
								})
								.optional()
								.describe(
									'Leave these sources out. Takes the id fields of includeSourceFilters but none of the name fields, and names the source category ids sourceLinkCategoryIds rather than sourceCategoryIds.',
								),
						})
						.optional()
						.describe('Which sources the report counts.'),
					productFilters: z
						.strictObject({
							includeProductFilters: z
								.strictObject({
									categoryIds: z
										.array(id)
										.optional()
										.describe('Product category ids.'),
									skus: z
										.array(z.string())
										.optional()
										.describe('Product SKUs.'),
									tags: z
										.array(z.string())
										.optional()
										.describe('Product tags.'),
									tagPrefixes: z
										.array(z.string())
										.optional()
										.describe('Product tags starting with any of these.'),
									tagSubstrings: z
										.array(z.string())
										.optional()
										.describe('Product tags containing any of these.'),
									packageIds: z.array(id).optional().describe('Package ids.'),
									subscriptionTags: z
										.array(z.string())
										.optional()
										.describe('Subscription tags.'),
									subscriptionTagPrefixes: z
										.array(z.string())
										.optional()
										.describe(
											'Subscription tags starting with any of these. Include only.',
										),
								})
								.optional()
								.describe('Only count sales of these products.'),
							excludeProductFilters: z
								.strictObject({
									categoryIds: z.array(id).optional(),
									skus: z.array(z.string()).optional(),
									tags: z.array(z.string()).optional(),
									tagPrefixes: z.array(z.string()).optional(),
									tagSubstrings: z.array(z.string()).optional(),
									packageIds: z.array(id).optional(),
									subscriptionTags: z.array(z.string()).optional(),
								})
								.optional()
								.describe(
									'Leave out sales of these products. Takes every field of includeProductFilters except subscriptionTagPrefixes.',
								),
						})
						.optional()
						.describe('Which sales the report counts, by what was sold.'),
					leadFilters: z
						.strictObject({
							leadIncludeFilters: z
								.strictObject({
									tags: z.array(z.string()).optional().describe('Lead tags.'),
									tagSearchType: z
										.enum(['ANY_OF_THEM', 'ALL_OF_THEM'])
										.optional()
										.describe(
											'How tags is matched. ANY_OF_THEM (the default) keeps a lead holding at least one of the tags, ALL_OF_THEM a lead holding every one of them.',
										),
									tagPrefixes: z
										.array(z.string())
										.optional()
										.describe(
											'Leads holding a tag that starts with any of these. Include only.',
										),
									tagSubstrings: z
										.array(z.string())
										.optional()
										.describe(
											'Leads holding a tag that contains the given text. Include only.',
										),
									stageIds: z
										.array(id)
										.optional()
										.describe(
											'Leads whose current stage is any of these lead stage ids.',
										),
								})
								.optional()
								.describe('Only count these leads.'),
							leadExcludeFilters: z
								.strictObject({
									tags: z.array(z.string()).optional().describe('Lead tags.'),
									tagSearchType: z
										.enum(['NO_ANY_OF_THEM', 'NO_ALL_OF_THEM'])
										.optional()
										.describe(
											'How tags is matched. NO_ANY_OF_THEM (the default) leaves out a lead holding any of the tags, NO_ALL_OF_THEM only a lead holding every one of them at once.',
										),
									stageIds: z
										.array(id)
										.optional()
										.describe(
											'Leads whose current stage is any of these lead stage ids.',
										),
								})
								.optional()
								.describe('Leave these leads out.'),
						})
						.optional()
						.describe(
							'Which leads the report counts. Leads, sales and revenue are narrowed to the matching leads; ad spend is not, so cost per lead, cost per acquisition and ROAS read against the filtered counts.',
						),
				})
				.optional()
				.describe(
					'Narrows the report by source, product and lead. It has three groups, sourceFilters, productFilters and leadFilters, and each holds an include object and an exclude object. Every field is optional; the conditions you set all have to hold together, and a field left out does not narrow the report. Field names are not checked: one the object does not take, such as a field that is only accepted on the include side sent on the exclude side, is silently ignored, and the report is generated without that filter.',
				),
			fields: z
				.array(z.string())
				.optional()
				.describe(
					'Metrics to include as columns; omit to get every metric that carries a value. A metric asked for is always present and reads null where the report found no value for it; one that was not asked for is left out. CAC is null when the row has spend but no unique customers. A 0 means the customers came without ad spend. ROAS, NEW_CUSTOMERS_ROAS and ROI have no value when the row has no ad spend, so they read null when asked for and are left out when fields is omitted. A 0 on any of them always reflects real spend.',
				),
			customMetricIds: z
				.array(id)
				.optional()
				.describe(
					"Ids of the custom metrics to include. Omit it to get all of the account's custom metrics, such as its lead stages and the cost-per-stage formulas built on them. They come back in customMetrics, on each row and on the totals. Only the FIRST_CLICK, LAST_CLICK and SCIENTIFIC models calculate them; with any other model the report returns none, without an error.",
				),
			settings: map
				.optional()
				.describe(
					'Calculation settings: recurring sales, refunds, hard costs.',
				),
			sorting: map
				.optional()
				.describe(
					"Field and order to sort rows by. Traffic, cohort, journey and sale-item reports keep the engine's own order and ignore it.",
				),
			timeSegmentation: map
				.optional()
				.describe(
					'Splits metrics into time buckets, by interval or window. Only the source family supports it.',
				),
		}),
	}),
	'reports.get': z.strictObject({
		externalId: segment.describe('Report id answered by the generate call.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'Rows per page. Range 1-250. Omit to get every row of the report.',
			),
		pageOffset: z
			.number()
			.int()
			.optional()
			.describe(
				'Zero-based index of the page to read. There are more pages while (pageOffset + 1) pageSize is below totalRows.',
			),
	}),
	'requests.get': z.strictObject({
		request_id: segment.describe(
			'The request_id returned when the original write request was accepted.',
		),
	}),
};

export const hyrosEndpointOutputSchemas = {
	'leads.list': z.looseObject({
		result: z.array(leadWithStageReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'leads.create': successResponseReply,
	'leads.update': successResponseReply,
	'leads.setIdentity': successResponseReply,
	'leads.setAdConsent': successResponseReply,
	'leads.delete': successResponseReply,
	'leads.addTags': successResponseReply,
	'leads.addSaleTags': successResponseReply,
	'leads.getJourneys': z.looseObject({
		result: z.array(leadJourneyReply).nullish(),
		request_id: text.nullish(),
	}),
	'leads.countBy': z.looseObject({
		result: aggregationResultReply.nullish(),
		request_id: text.nullish(),
	}),
	'leads.listClicks': z.looseObject({
		result: z.array(clickReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'sales.list': z.looseObject({
		result: z.array(saleReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'sales.update': successResponseReply,
	'sales.countBySource': z.looseObject({
		result: aggregationResultReply.nullish(),
		request_id: text.nullish(),
	}),
	'sales.delete': successResponseReply,
	'orders.create': successResponseReply,
	'orders.update': successResponseReply,
	'orders.refund': successResponseReply,
	'calls.list': z.looseObject({
		result: z.array(callReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'calls.create': successResponseReply,
	'calls.update': successResponseReply,
	'calls.countBySource': z.looseObject({
		result: aggregationResultReply.nullish(),
		request_id: text.nullish(),
	}),
	'calls.delete': successResponseReply,
	'attribution.getConversionPaths': z.looseObject({
		result: z.array(conversionPathReply).nullish(),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'attribution.getAdReport': z.looseObject({
		request_id: text.nullish(),
		result: z.array(map).nullish(),
	}),
	'attribution.getRoas': z.looseObject({
		request_id: text.nullish(),
		result: map.nullish(),
	}),
	'attribution.getMarginalCac': z.looseObject({
		request_id: text.nullish(),
		result: map.nullish(),
	}),
	'attribution.getAdAccountReport': z.looseObject({
		result: z.array(map).nullish(),
		request_id: text.nullish(),
	}),
	'adAccounts.list': z.looseObject({
		request_id: text.nullish(),
		nextPageId: text.nullish(),
		result: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
			}),
		),
	}),
	'products.list': z.looseObject({
		result: z.array(productReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'products.create': successResponseReply,
	'products.update': successResponseReply,
	'products.setCostForAllSales': successResponseReply,
	'products.delete': successResponseReply,
	'tags.count': z.looseObject({
		result: z.array(
			z.looseObject({ name: text.nullish(), amount: count.nullish() }),
		),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'sources.list': z.looseObject({
		result: z.array(sourceReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'sources.create': successResponseReply,
	'sources.update': successResponseReply,
	'sources.delete': successResponseReply,
	'ads.list': z.looseObject({
		result: z.array(
			z.looseObject({
				name: text.nullish(),
				adSource: adSourceReply.nullish(),
				source: sourceReply.nullish(),
				creationDate: count.nullish(),
			}),
		),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'ads.getOnPlatform': z.looseObject({
		request_id: text.nullish(),
		result: z
			.array(
				z.looseObject({
					adSourceId: text.nullish(),
					status: text.nullish(),
					dailyBudget: count.nullish(),
					todaySpend: count.nullish(),
					currency: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'ads.updateOnPlatform': successResponseReply,
	'urlRules.list': z.looseObject({
		result: z.array(urlRuleReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'urlRules.create': z.looseObject({
		request_id: text.nullish(),
		result: text.nullish(),
	}),
	'urlRules.get': z.looseObject({
		result: z.array(urlRuleReply).nullish(),
		request_id: text.nullish(),
	}),
	'urlRules.update': successResponseReply,
	'urlRules.delete': successResponseReply,
	'customCosts.list': z.looseObject({
		result: z.array(customCostReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'customCosts.create': successResponseReply,
	'customCosts.replace': successResponseReply,
	'customCosts.delete': successResponseReply,
	'clicks.create': successResponseReply,
	'carts.list': z.looseObject({
		result: z.array(cartReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'carts.create': z.looseObject({
		request_id: text.nullish(),
		result: text.nullish(),
		message: z.array(text).nullish(),
	}),
	'carts.update': successResponseReply,
	'account.get': z.looseObject({
		result: z
			.looseObject({
				userProfile: z
					.looseObject({
						accountId: text.nullish(),
						email: text.nullish(),
						firstName: text.nullish(),
						lastName: text.nullish(),
						phoneNumber: count.nullish(),
						companyName: text.nullish(),
						profilePicture: text.nullish(),
						vat: text.nullish(),
						helpNotes: flag.nullish(),
						notificationsEnabled: text.nullish(),
						timezone: text.nullish(),
						userAddress: z
							.looseObject({
								street: text.nullish(),
								city: text.nullish(),
								state: text.nullish(),
								zipCode: text.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				allowedAccounts: z
					.array(
						z.looseObject({
							firstName: text.nullish(),
							lastName: text.nullish(),
							companyName: text.nullish(),
							email: text.nullish(),
							pictureUrl: text.nullish(),
							status: text.nullish(),
						}),
					)
					.nullish(),
				accessibleAccounts: z
					.array(
						z.looseObject({
							accountId: text.nullish(),
							firstName: text.nullish(),
							lastName: text.nullish(),
							companyName: text.nullish(),
							email: text.nullish(),
							pictureUrl: text.nullish(),
							status: text.nullish(),
							active: flag.nullish(),
						}),
					)
					.nullish(),
				trueTrackingData: z.record(z.string(), text).nullish(),
			})
			.nullish(),
		request_id: text.nullish(),
	}),
	'keywords.list': z.looseObject({
		result: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				adGroupId: text.nullish(),
				adGroupName: text.nullish(),
			}),
		),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'subscriptions.list': z.looseObject({
		result: z.array(subscriptionReply),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'subscriptions.create': successResponseReply,
	'subscriptions.update': successResponseReply,
	'account.getTrackingScript': text,
	'account.listDomains': z.array(text),
	'stages.list': z.looseObject({
		result: z.array(
			z.looseObject({ name: text.nullish(), amount: count.nullish() }),
		),
		nextPageId: text.nullish(),
		request_id: text.nullish(),
	}),
	'webhooks.list': z.looseObject({
		result: z.array(webhookSubscriptionReply),
		request_id: text.nullish(),
	}),
	'webhooks.create': z.looseObject({
		result: webhookSubscriptionReply.nullish(),
		request_id: text.nullish(),
	}),
	'webhooks.delete': successResponseReply,
	'reports.generate': z.looseObject({
		request_id: text.nullish(),
		result: text.nullish(),
	}),
	'reports.get': z.looseObject({
		request_id: text.nullish(),
		result: z
			.looseObject({
				status: text.nullish(),
				report: z
					.looseObject({
						rows: z
							.array(
								z.looseObject({
									customMetrics: z
										.array(
											z.looseObject({
												metricDTO: open.nullish(),
												result: open.nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
						totals: map.nullish(),
						totalRows: count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
	}),
	'requests.get': z.looseObject({
		result: requestStatusReply.nullish(),
		request_id: text.nullish(),
	}),
};
