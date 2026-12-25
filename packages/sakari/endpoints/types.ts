import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const phone = () =>
	z
		.string()
		.regex(
			/^\+[1-9]\d{6,14}$/,
			'Give the number in the international form, such as +13125550123',
		);
/** Settings of a workflow step. Each kind has its own, and Sakari adds kinds. */
const settings = z.record(z.string(), z.json());
const nodeType = z.looseObject({
	id: z.string().min(1),
	type: z.string().min(1).optional(),
	name: z.string().min(1),
});
const node = z.looseObject({
	id: z.string().min(1),
	type: nodeType,
	config: settings,
});
const edge = z.strictObject({
	id: z.string().min(1),
	type: z.enum(['standard', 'timeout', 'error']),
	source: z.string().min(1),
	target: z.string().nullish(),
	value: z.union([z.string(), z.boolean(), z.number()]).nullish(),
});
/** What a reply holds beside the values that can be written. It is not sent back. */
const asRead = z.record(z.string(), z.json()).nullish();
const properties = z
	.array(
		z.strictObject({
			name: z.string().min(1),
			dataType: z.enum(['string', 'number', 'boolean', 'date']),
			created: asRead,
		}),
	)
	.nullish();
const definition = z.strictObject({
	nodes: z.array(node).min(1).max(500),
	edges: z.array(edge).max(1000),
	properties,
});
// These take a drip campaign the way dripCampaigns.get shows it, empty places included.
/** A list or group as it was read. Only these two are sent back. */
const named = z.looseObject({ id: z.string(), name: z.string().nullish() });
const wait = z.strictObject({
	days: z.number().min(0),
	hours: z.number().min(0),
	minutes: z.number().min(0),
});
const dripTrigger = z.strictObject({
	type: z.string(),
	message: z.string().nullish(),
	groups: z.array(named).nullish(),
	list: named.nullish(),
	group: named.nullish(),
	delay: wait.describe('How long to wait after it'),
});
const dripMessages = z
	.array(
		z
			.strictObject({
				id: z
					.union([z.string().min(1), z.number()])
					.nullish()
					.describe('Id of a message that is already there'),
				message: z.string(),
				media: z
					.array(
						z.strictObject({
							url: z.url({ protocol: /^https$/ }),
							type: z.string().nullish(),
							name: z.string().nullish(),
							filename: z.string().nullish(),
						}),
					)
					.max(10)
					.nullish(),
				delay: wait.describe('How long to wait before it'),
				stats: asRead,
			})
			.refine(
				({ message, media }) => message !== '' || media?.length,
				'Give each message a text or a file',
			),
	)
	.min(1)
	.max(100);
const executions = z.looseObject({
	id: z.union([z.string(), z.number()]).nullish(),
	status: z.string().nullish(),
	// The contact as it is in this list, which the reference does not describe.
	contact: z.record(z.string(), z.json()).nullish(),
	entered: z.string().nullish(),
});

const paginationReply = z.looseObject({
	limit: count.nullish(),
	offset: count.nullish(),
	hasNext: flag.nullish(),
});
const apiCredentialReply = z.looseObject({
	id: id.nullish(),
	secret: text.nullish(),
});
const planReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	price: count.nullish(),
	commitment: count.nullish(),
	credit: count.nullish(),
	maxCommitment: count.nullish(),
	minCommitment: count.nullish(),
	passThroughPlanEligible: flag.nullish(),
	billingFrequency: text.nullish(),
	pricing: z
		.record(
			z.string(),
			z.record(z.string(), z.looseObject({ outbound: count.nullish() })),
		)
		.nullish(),
	includedPhoneNumberCountries: z.array(text).nullish(),
});
const accountDefaultsReply = z.looseObject({
	country: z
		.looseObject({ code: text.nullish(), name: text.nullish() })
		.nullish(),
});
const taxTypeReply = z.looseObject({
	type: text.nullish(),
	name: text.nullish(),
	example: text.nullish(),
});
const countryReply = z.looseObject({
	code: text.nullish(),
	flag: text.nullish(),
	dialing: text.nullish(),
	name: text.nullish(),
	aliass: z.array(text).nullish(),
	continent: text.nullish(),
	supported: flag.nullish(),
	alphaNumericSenderId: flag.nullish(),
	taxTypes: z.array(taxTypeReply).nullish(),
});
const addressReply = z.looseObject({
	line1: text.nullish(),
	line2: text.nullish(),
	city: text.nullish(),
	state: text.nullish(),
	country: countryReply.nullish(),
	postalCode: text.nullish(),
});
const supportInfoReply = z.looseObject({
	website: text.nullish(),
	phone: text.nullish(),
	email: text.nullish(),
	address: addressReply.nullish(),
});
const autoTopupReply = z.looseObject({
	amount: count.nullish(),
	below: count.nullish(),
	lastTopup: text.nullish(),
});
const autoEnrollReply = z.looseObject({
	domain: text.nullish(),
	role: text.nullish(),
	notifyEmail: text.nullish(),
});
const updatedByReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	email: text.nullish(),
	source: text.nullish(),
	subSource: text.nullish(),
});
const updatedReply = z.looseObject({
	at: text.nullish(),
	by: updatedByReply.nullish(),
});
const domainReply = z.looseObject({
	id: id.nullish(),
	domain: text.nullish(),
	renewAt: text.nullish(),
	verified: text.nullish(),
	created: updatedReply.nullish(),
});
const accountOptionsReply = z.looseObject({
	universalMMS: flag.nullish(),
	verifyNumberType: flag.nullish(),
	autoLinkShorten: flag.nullish(),
	autotopup: autoTopupReply.nullish(),
	autoEnroll: autoEnrollReply.nullish(),
	customDomain: domainReply.nullish(),
});
const taxInfoReply = z.looseObject({ type: text.nullish(), id: id.nullish() });
const billingInfoReply = z.looseObject({
	name: text.nullish(),
	email: text.nullish(),
	address: addressReply.nullish(),
	tax: taxInfoReply.nullish(),
});
const accountReply = z.looseObject({
	id: id.nullish(),
	apiCredentials: apiCredentialReply.nullish(),
	name: text.nullish(),
	plan: planReply.nullish(),
	balance: count.nullish(),
	defaults: accountDefaultsReply.nullish(),
	promoCode: text.nullish(),
	subscription: z.looseObject({ activeUntil: text.nullish() }).nullish(),
	nextBillingDate: text.nullish(),
	trialExpiry: text.nullish(),
	questionare: map.nullish(),
	referrer: text.nullish(),
	externalName: text.nullish(),
	legalName: text.nullish(),
	info: supportInfoReply.nullish(),
	options: accountOptionsReply.nullish(),
	integrations: map.nullish(),
	partner: z
		.looseObject({
			paypalEmail: text.nullish(),
			submitted: text.nullish(),
			approved: text.nullish(),
			rejected: text.nullish(),
			contact: text.nullish(),
		})
		.nullish(),
	referralCode: text.nullish(),
	questionnaire: map.nullish(),
	billing: billingInfoReply.nullish(),
	created: z.looseObject({ at: text.nullish() }).nullish(),
	suspended: z.looseObject({ at: text.nullish() }).nullish(),
	user: z
		.looseObject({ role: text.nullish(), segmentUnderstanding: text.nullish() })
		.nullish(),
});
const accountBalanceReply = z.looseObject({
	balance: count.nullish(),
	country: text.nullish(),
	segments: count.nullish(),
	segmentPrice: count.nullish(),
});
const balanceResponseReply = z.looseObject({
	success: flag.nullish(),
	data: accountBalanceReply.nullish(),
});
const accountAttributeReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	label: text.nullish(),
	type: text.nullish(),
	dataType: text.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const autoresponderReply = z.looseObject({
	id: id.nullish(),
	match: text.nullish(),
	response: text.nullish(),
	advanced: flag.nullish(),
	scheduleType: text.nullish(),
	customObject: map.nullish(),
	group: text.nullish(),
});
const availablePhoneNumberReply = z.looseObject({
	country: text.nullish(),
	number: text.nullish(),
	price: text.nullish(),
	type: text.nullish(),
	features: z.array(text).nullish(),
});
const internationalNumberReply = z.looseObject({
	country: text.nullish(),
	number: text.nullish(),
	verified: text.nullish(),
	valid: flag.nullish(),
	lineType: text.nullish(),
});
const conditionReply = z.looseObject({
	attribute: text.nullish(),
	comparator: text.nullish(),
	value: z.union([z.array(text), z.array(count), text, count]).nullish(),
});
const contactFilterReply = z.looseObject({
	q: text.nullish(),
	attributes: z.array(conditionReply).nullish(),
	list: text.nullish(),
	valid: flag.nullish(),
	invalid: flag.nullish(),
	blocked: flag.nullish(),
	unblocked: flag.nullish(),
	optIn: flag.nullish(),
});
const contactListReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	source: z
		.looseObject({
			id: id.nullish(),
			integration: text.nullish(),
			lastSynced: text.nullish(),
		})
		.nullish(),
	keyword: text.nullish(),
	doubleOptIn: z
		.looseObject({ enabled: flag.nullish(), prompt: text.nullish() })
		.nullish(),
	filter: contactFilterReply.nullish(),
	optInConfirmation: text.nullish(),
	optIn: text.nullish(),
	optOut: text.nullish(),
});
const errorReply = z.looseObject({
	code: text.nullish(),
	description: text.nullish(),
});
const contactReply = z.looseObject({
	id: id.nullish(),
	email: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	mobile: internationalNumberReply.nullish(),
	lists: z.array(contactListReply).nullish(),
	attributes: map.nullish(),
	optIn: text.nullish(),
	blocked: text.nullish(),
	activecampaign: z.looseObject({ id: id.nullish() }).nullish(),
	hubspot: z.looseObject({ id: id.nullish() }).nullish(),
	pipedrive: z.looseObject({ id: id.nullish() }).nullish(),
	valid: flag.nullish(),
	error: errorReply.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const smsRegulatoryReply = z.looseObject({
	brandStatus: text.nullish(),
	campaign: z
		.looseObject({
			id: id.nullish(),
			campaignId: id.nullish(),
			useCase: text.nullish(),
		})
		.nullish(),
	pft: flag.nullish(),
	submitted: text.nullish(),
	approved: text.nullish(),
	rejected: text.nullish(),
});
const smsChannelReply = z.looseObject({
	active: flag.nullish(),
	universalReply: flag.nullish(),
	supportedDestinations: z.record(z.string(), flag).nullish(),
	regulatory: smsRegulatoryReply.nullish(),
});
const voiceChannelReply = z.looseObject({
	active: flag.nullish(),
	incoming: z
		.looseObject({
			action: text.nullish(),
			forwardTo: text.nullish(),
			message: text.nullish(),
			transcribe: flag.nullish(),
		})
		.nullish(),
	features: z.array(text).nullish(),
});
const channelReply = z.looseObject({ active: flag.nullish() });
const phoneNumberChannelsReply = z.looseObject({
	sms: smsChannelReply.nullish(),
	voice: voiceChannelReply.nullish(),
	whatsapp: channelReply.nullish(),
});
const basicGroupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
});
const phoneNumberReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	number: text.nullish(),
	country: text.nullish(),
	type: text.nullish(),
	verified: flag.nullish(),
	provider: text.nullish(),
	supportedDestinations: z.array(text).nullish(),
	forwardTo: map.nullish(),
	universalReply: flag.nullish(),
	channels: phoneNumberChannelsReply.nullish(),
	groups: z.array(basicGroupReply).nullish(),
	hosted: flag.nullish(),
});
const groupNotificationReply = z.looseObject({
	destination: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	integration: text.nullish(),
	group: basicGroupReply.nullish(),
});
const userReply = z.looseObject({
	id: id.nullish(),
	email: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	mobile: internationalNumberReply.nullish(),
	role: text.nullish(),
	tacAccepted: text.nullish(),
});
const senderReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	subType: text.nullish(),
	status: text.nullish(),
	identifier: text.nullish(),
	channels: phoneNumberChannelsReply.nullish(),
	groups: z.array(basicGroupReply).nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const timeReply = z.looseObject({
	hour: count.nullish(),
	minute: count.nullish(),
});
const hoursReply = z.looseObject({
	start: timeReply.nullish(),
	end: timeReply.nullish(),
});
const timesReply = z.looseObject({
	sun: z.array(hoursReply).nullish(),
	mon: z.array(hoursReply).nullish(),
	tue: z.array(hoursReply).nullish(),
	wed: z.array(hoursReply).nullish(),
	thu: z.array(hoursReply).nullish(),
	fri: z.array(hoursReply).nullish(),
	sat: z.array(hoursReply).nullish(),
});
const groupOfficeHoursReply = z.looseObject({
	active: flag.nullish(),
	timezone: text.nullish(),
	times: timesReply.nullish(),
});
const groupReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	'phoneNumbers?': z.array(phoneNumberReply).nullish(),
	notifications: z.array(groupNotificationReply).nullish(),
	tags: z.array(text).nullish(),
	users: z.array(userReply).nullish(),
	senders: z.array(senderReply).nullish(),
	officeHours: groupOfficeHoursReply.nullish(),
	isDefault: flag.nullish(),
	useSharedPool: flag.nullish(),
});
const callHistoryReply = z.looseObject({
	id: id.nullish(),
	direction: text.nullish(),
	status: text.nullish(),
	contact: contactReply.nullish(),
	group: groupReply.nullish(),
	phoneNumber: phoneNumberReply.nullish(),
	user: userReply.nullish(),
	duration: count.nullish(),
	voicemail: flag.nullish(),
	recording: flag.nullish(),
	created: updatedReply.nullish(),
});
const mediaReply = z.looseObject({
	url: text.nullish(),
	type: text.nullish(),
	name: text.nullish(),
	filename: text.nullish(),
});
const messageReply = z.looseObject({
	id: id.nullish(),
	contact: contactReply.nullish(),
	conversation: open.nullish(),
	group: groupReply.nullish(),
	type: text.nullish(),
	message: text.nullish(),
	template: text.nullish(),
	outgoing: flag.nullish(),
	phoneNumber: text.nullish(),
	price: count.nullish(),
	segments: count.nullish(),
	read: flag.nullish(),
	status: text.nullish(),
	media: z.array(mediaReply).nullish(),
	sendAt: text.nullish(),
	error: errorReply.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const conversationReply = z.looseObject({
	id: id.nullish(),
	contact: contactReply.nullish(),
	closed: text.nullish(),
	lastMessage: messageReply.nullish(),
	phoneNumber: phoneNumberReply.nullish(),
	group: basicGroupReply.nullish(),
	unread: z.array(text).nullish(),
	type: text.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const fieldMappingReply = z.looseObject({
	attribute: text.nullish(),
	column: text.nullish(),
	mandatory: flag.nullish(),
});
const listReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	source: z
		.looseObject({
			id: id.nullish(),
			integration: text.nullish(),
			lastSynced: text.nullish(),
		})
		.nullish(),
	keyword: text.nullish(),
	doubleOptIn: z
		.looseObject({ enabled: flag.nullish(), prompt: text.nullish() })
		.nullish(),
	filter: contactFilterReply.nullish(),
	optInConfirmation: text.nullish(),
});
const campaignFilterReply = z.looseObject({
	list: z.union([listReply, text]).nullish(),
	q: text.nullish(),
	attributes: z.array(conditionReply).nullish(),
	tags: z
		.array(z.looseObject({ tag: text.nullish(), visible: flag.nullish() }))
		.nullish(),
});
const scheduleReply = z.looseObject({
	frequency: text.nullish(),
	timezone: text.nullish(),
	cron: text.nullish(),
});
const campaignExecutionReply = z.looseObject({
	id: id.nullish(),
	submitted: count.nullish(),
	status: text.nullish(),
	price: count.nullish(),
	failures: count.nullish(),
	invalid: z.array(map).nullish(),
	created: updatedReply.nullish(),
});
const campaignReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	fieldMappings: z.array(fieldMappingReply).nullish(),
	filters: campaignFilterReply.nullish(),
	media: z.array(mediaReply).nullish(),
	phoneNumberFilter: z
		.looseObject({ group: z.looseObject({ id: id.nullish() }).nullish() })
		.nullish(),
	schedule: scheduleReply.nullish(),
	nextExecution: text.nullish(),
	reporting: z
		.looseObject({
			when: text.nullish(),
			delay: text.nullish(),
			unit: text.nullish(),
			destination: text.nullish(),
		})
		.nullish(),
	template: text.nullish(),
	trigger: z
		.looseObject({ code: text.nullish(), name: text.nullish() })
		.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
	paused: text.nullish(),
	lastJob: campaignExecutionReply.nullish(),
});
const templateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	template: text.nullish(),
	media: z.array(mediaReply).nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const delayReply = z.looseObject({
	days: count.nullish(),
	hours: count.nullish(),
	minutes: count.nullish(),
});
const dripCampaignStatsReply = z.looseObject({
	entered: count.nullish(),
	active: count.nullish(),
	errored: count.nullish(),
	noAction: count.nullish(),
	optOut: count.nullish(),
	engaged: count.nullish(),
});
const dripCampaignMessageReply = z.looseObject({
	id: id.nullish(),
	message: text.nullish(),
	media: z.array(mediaReply).nullish(),
	delay: delayReply.nullish(),
	stats: dripCampaignStatsReply.nullish(),
});
const dripCampaignReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	description: text.nullish(),
	trigger: z
		.looseObject({
			type: text.nullish(),
			message: text.nullish(),
			groups: z.array(groupReply).nullish(),
			list: listReply.nullish(),
			group: groupReply.nullish(),
			delay: delayReply.nullish(),
		})
		.nullish(),
	messages: z.array(dripCampaignMessageReply).nullish(),
	active: flag.nullish(),
	maxDuration: count.nullish(),
	stats: dripCampaignStatsReply.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const selectOptionReply = z.looseObject({
	value: text.nullish(),
	label: text.nullish(),
});
const workflowNodePropertyConditionReply = z.looseObject({
	property: text.nullish(),
	comparator: text.nullish(),
	value: text.nullish(),
});
const workflowNodePropertyReply = z.looseObject({
	label: text.nullish(),
	helperText: text.nullish(),
	link: text.nullish(),
	type: text.nullish(),
	mandatory: flag.nullish(),
	args: z.array(text).nullish(),
	options: z.array(selectOptionReply).nullish(),
	min: count.nullish(),
	max: count.nullish(),
	defaultValue: z.union([text, flag, count, map]).nullish(),
	name: text.nullish(),
	conditions: z.array(workflowNodePropertyConditionReply).nullish(),
});
const workflowNodeTypeOutputReply = z.looseObject({
	default: flag.nullish(),
	path: text.nullish(),
	name: text.nullish(),
	dataType: text.nullish(),
});
const edgeValidationReply = z.looseObject({
	type: text.nullish(),
	value: z
		.looseObject({
			mandatory: flag.nullish(),
			editable: flag.nullish(),
			value: z.union([text, count, flag]).nullish(),
			default: z.union([text, count, flag]).nullish(),
		})
		.nullish(),
	multiple: flag.nullish(),
	defaultEdge: flag.nullish(),
});
const workflowNodeTypeValidationReply = z.looseObject({
	numEdgeCondition: text.nullish(),
	numEdges: count.nullish(),
	edges: z.array(edgeValidationReply).nullish(),
});
const workflowNodeTypeReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	group: z.looseObject({ id: id.nullish(), label: text.nullish() }).nullish(),
	name: text.nullish(),
	label: text.nullish(),
	description: text.nullish(),
	icon: text.nullish(),
	properties: z.array(workflowNodePropertyReply).nullish(),
	outputs: z.array(workflowNodeTypeOutputReply).nullish(),
	validation: workflowNodeTypeValidationReply.nullish(),
	supportsReenrollment: flag.nullish(),
	color: text.nullish(),
	status: text.nullish(),
	supportLink: text.nullish(),
});
const workflowNodeReply = z.looseObject({
	id: id.nullish(),
	type: workflowNodeTypeReply.nullish(),
	config: map.nullish(),
});
const workflowEdgeReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	source: text.nullish(),
	target: text.nullish(),
	value: z.union([text, flag, count]).nullish(),
});
const workflowPropertyReply = z.looseObject({
	name: text.nullish(),
	dataType: text.nullish(),
	created: z.looseObject({ at: text.nullish() }).nullish(),
});
const workflowDefinitionReply = z.looseObject({
	nodes: z.array(workflowNodeReply).nullish(),
	edges: z.array(workflowEdgeReply).nullish(),
	properties: z.array(workflowPropertyReply).nullish(),
});
const workflowVersionReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	definition: workflowDefinitionReply.nullish(),
	readonly: flag.nullish(),
	active: text.nullish(),
	lastActive: text.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const workflowReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	versions: z.array(workflowVersionReply).nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const formReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	active: text.nullish(),
	impressions: count.nullish(),
	conversions: count.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const formImpressionAggregateDataReply = z.looseObject({
	impressions: count.nullish(),
	conversions: count.nullish(),
	date: text.nullish(),
});
const formAnalyticsReply = z.looseObject({
	impressions: count.nullish(),
	conversions: count.nullish(),
	data: z.array(formImpressionAggregateDataReply).nullish(),
});
const formConversionReply = z.looseObject({
	id: id.nullish(),
	ip: text.nullish(),
	pageUrl: text.nullish(),
	submitted: text.nullish(),
	contact: z
		.looseObject({
			id: id.nullish(),
			firstName: text.nullish(),
			lastName: text.nullish(),
			mobile: text.nullish(),
			country: text.nullish(),
			email: text.nullish(),
		})
		.nullish(),
	submittedFields: open.nullish(),
});
const linkReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	keyId: id.nullish(),
	domain: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	destinationUrl: text.nullish(),
	shortenedUrl: text.nullish(),
	contactTracking: flag.nullish(),
	sourceTracking: flag.nullish(),
	stats: z
		.looseObject({
			totalClicks: count.nullish(),
			uniqueClicks: count.nullish(),
			ctr: count.nullish(),
		})
		.nullish(),
	created: updatedReply.nullish(),
	updated: updatedReply.nullish(),
});
const linkSourceReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	stats: z
		.looseObject({
			totalClicks: count.nullish(),
			uniqueClicks: count.nullish(),
			ctr: count.nullish(),
		})
		.nullish(),
});
const linkSourceStatReply = z.looseObject({
	date: text.nullish(),
	value: count.nullish(),
});
const userIntegrationReply = z.looseObject({
	id: id.nullish(),
	connectedAt: text.nullish(),
	user: z.looseObject({ id: id.nullish(), email: text.nullish() }).nullish(),
});
const personReply = z.looseObject({
	id: id.nullish(),
	email: text.nullish(),
	firstName: text.nullish(),
	lastName: text.nullish(),
	mobile: internationalNumberReply.nullish(),
});
const meetingReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	calendar: z
		.looseObject({ connection: userIntegrationReply.nullish() })
		.nullish(),
	cancelled: flag.nullish(),
	hosts: z.array(personReply).nullish(),
	attendees: z.array(personReply).nullish(),
	notes: text.nullish(),
	conferencing: z
		.looseObject({ provider: text.nullish(), joinUrl: text.nullish() })
		.nullish(),
});
const meetingEventReply = z.looseObject({
	name: text.nullish(),
	description: text.nullish(),
	durations: z.array(count).nullish(),
	calendar: z
		.looseObject({ connection: userIntegrationReply.nullish() })
		.nullish(),
	allowAdditionalAttendees: flag.nullish(),
	availability: z
		.looseObject({ timezone: text.nullish(), times: timesReply.nullish() })
		.nullish(),
	bufferTime: count.nullish(),
	minimumNotice: count.nullish(),
	enabled: flag.nullish(),
	notifications: z
		.looseObject({
			host: z.looseObject({ sms: count.nullish() }).nullish(),
			attendee: z.looseObject({ sms: count.nullish() }).nullish(),
		})
		.nullish(),
	styling: z
		.looseObject({ logo: text.nullish(), cover: text.nullish() })
		.nullish(),
	hosts: z.array(personReply).nullish(),
	slug: text.nullish(),
	id: id.nullish(),
});
const workflowVersionMetricsReply = z.looseObject({
	total: count.nullish(),
	paths: z
		.array(z.looseObject({ edge: text.nullish(), count: count.nullish() }))
		.nullish(),
});
const workflowExecutionOverviewReply = z.looseObject({
	id: id.nullish(),
	status: text.nullish(),
	version: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	start: text.nullish(),
	end: text.nullish(),
});
const workflowNodeContextReply = z.looseObject({
	id: id.nullish(),
	type: workflowNodeTypeReply.nullish(),
	context: map.nullish(),
});
const workflowExecutionStepReply = z.looseObject({
	id: id.nullish(),
	start: text.nullish(),
	end: text.nullish(),
	node: workflowNodeContextReply.nullish(),
	edge: workflowEdgeReply.nullish(),
});
const workflowExecutionReply = z.looseObject({
	id: id.nullish(),
	status: text.nullish(),
	version: z.looseObject({ id: id.nullish(), name: text.nullish() }).nullish(),
	start: text.nullish(),
	end: text.nullish(),
	steps: z.array(workflowExecutionStepReply).nullish(),
});
const workflowTemplateGroupReply = z.looseObject({
	label: text.nullish(),
	description: text.nullish(),
	parameters: z
		.array(
			z.looseObject({
				label: text.nullish(),
				helperText: text.nullish(),
				link: text.nullish(),
				type: text.nullish(),
				mandatory: flag.nullish(),
				args: z.array(text).nullish(),
				options: z.array(selectOptionReply).nullish(),
				min: count.nullish(),
				max: count.nullish(),
				defaultValue: z.union([text, flag, count, map]).nullish(),
				id: id.nullish(),
			}),
		)
		.nullish(),
});
const workflowTemplateReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	status: text.nullish(),
	tags: z.array(text).nullish(),
	description: text.nullish(),
	groups: z.array(workflowTemplateGroupReply).nullish(),
	integrations: z
		.array(z.looseObject({ name: text.nullish(), installed: flag.nullish() }))
		.nullish(),
});
const webhookReply = z.looseObject({
	id: id.nullish(),
	type: text.nullish(),
	eventTypes: z.array(text).nullish(),
	destination: text.nullish(),
});

export const sakariEndpointInputSchemas = {
	'accounts.list': z.strictObject({
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'accounts.get': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'accounts.getBalance': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'accounts.getPlan': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'accounts.changePlan': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z
			.string()
			.min(1)
			.describe('Name of the plan, from accounts.listPlans'),
		commitment: z
			.number()
			.describe(
				'Amount to commit to, between minCommitment and maxCommitment of the plan',
			),
		frequency: z.enum(['monthly', 'annual']).describe('How often it is billed'),
	}),
	'accounts.listPlans': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'accounts.createCheckout': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		success_url: z
			.url({ protocol: /^https$/ })
			.optional()
			.describe('Page to open after the payment'),
		cancel_url: z
			.url({ protocol: /^https$/ })
			.optional()
			.describe('Page to open when it is cancelled'),
		plan: z
			.string()
			.min(1)
			.describe('Name of the plan, from accounts.listPlans'),
		commitment: z.number().optional().describe('Amount to commit to'),
		frequency: z.enum(['monthly', 'annual']).optional(),
		name: z.string().min(1).optional().describe('Name on the invoice'),
		email: z.email().optional().describe('Address that gets the invoices'),
		address: z
			.strictObject({
				line1: z.string().optional(),
				line2: z.string().optional(),
				city: z.string().optional(),
				state: z.string().optional(),
				postalCode: z.string().optional(),
				country: z
					.strictObject({
						code: z.string().regex(/^[A-Z]{2}$/),
						name: z.string(),
					})
					.optional(),
			})
			.optional()
			.describe('Billing address'),
		tax: z
			.strictObject({ type: z.string(), id: id })
			.optional()
			.describe('Tax number and its type, such as eu_vat'),
		segmentUnderstanding: z
			.boolean()
			.optional()
			.describe(
				'Confirms that long messages count as several segments. Set it only when the user said so',
			),
	}),
	'accounts.requestEnterprisePlan': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		volume: z.string().min(1).describe('How many messages you expect'),
		message: z.string().min(1).describe('What you need'),
	}),
	'accounts.setAutoTopup': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		amount: z.number().min(1).describe('How much each top-up adds'),
		below: z.number().min(0).describe('Balance under which it happens'),
	}),
	'accounts.disableAutoTopup': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'accounts.updateBilling': z
		.strictObject({
			accountId: segment
				.optional()
				.describe(
					'Id of the account. Without it, the one from the connection is used',
				),
			name: z.string().min(1).optional().describe('Name on the invoice'),
			email: z.email().optional().describe('Address that gets the invoices'),
			address: z
				.strictObject({
					line1: z.string().optional(),
					line2: z.string().optional(),
					city: z.string().optional(),
					state: z.string().optional(),
					postalCode: z.string().optional(),
					country: z
						.strictObject({
							code: z.string().regex(/^[A-Z]{2}$/),
							name: z.string(),
						})
						.optional(),
				})
				.optional()
				.describe('Billing address'),
			tax: z
				.strictObject({ type: z.string(), id: id })
				.optional()
				.describe('Tax number and its type, such as eu_vat'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['accountId', 'contactId', 'meetingEventId'].includes(name) &&
						v !== undefined,
				),
			'Give at least one value to change',
		),
	'attributes.listAll': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'attributes.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		attributeType: z
			.enum(['contacts', 'deals', 'tickets'])
			.describe('What the attribute belongs to'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'attributes.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		attributeType: z
			.enum(['contacts', 'deals', 'tickets'])
			.describe('What the attribute belongs to'),
		name: z
			.string()
			.min(1)
			.describe('Name used in messages and in the attributes of a contact'),
		label: z.string().min(1).describe('Name people see'),
		dataType: z.enum(['text', 'date', 'datetime', 'number']),
	}),
	'attributes.get': z.strictObject({
		attributeId: segment.describe('Id of the attribute, from attributes.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		attributeType: z
			.enum(['contacts', 'deals', 'tickets'])
			.describe('What the attribute belongs to'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'attributes.update': z.strictObject({
		attributeId: segment.describe('Id of the attribute, from attributes.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		attributeType: z
			.enum(['contacts', 'deals', 'tickets'])
			.describe('What the attribute belongs to'),
		name: z
			.string()
			.min(1)
			.describe('Name used in messages and in the attributes of a contact'),
		label: z.string().min(1).describe('Name people see'),
		dataType: z.enum(['text', 'date', 'datetime', 'number']),
	}),
	'attributes.delete': z.strictObject({
		attributeId: segment.describe('Id of the attribute, from attributes.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		attributeType: z
			.enum(['contacts', 'deals', 'tickets'])
			.describe('What the attribute belongs to'),
	}),
	'autoresponders.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'autoresponders.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		match: z.string().min(1).describe('What an incoming message has to match'),
		response: z.string().min(1).describe('Text that is sent back'),
		advanced: z.boolean().optional().describe('False without it'),
		scheduleType: z
			.enum(['OOO', 'in office', 'custom'])
			.optional()
			.describe('When it answers. OOO is out of office'),
		customObject: map
			.optional()
			.describe(
				'The schedule for custom. Copy its form from autoresponders.get, as Sakari does not document it',
			),
		group: z
			.string()
			.optional()
			.describe('Id of the group whose numbers it answers for'),
	}),
	'autoresponders.get': z.strictObject({
		autoresponderId: segment.describe(
			'Id of the autoresponder, from autoresponders.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'autoresponders.update': z.strictObject({
		autoresponderId: segment.describe(
			'Id of the autoresponder, from autoresponders.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		match: z.string().min(1).describe('What an incoming message has to match'),
		response: z.string().min(1).describe('Text that is sent back'),
		advanced: z.boolean().optional().describe('False without it'),
		scheduleType: z
			.enum(['OOO', 'in office', 'custom'])
			.optional()
			.describe('When it answers. OOO is out of office'),
		customObject: map
			.optional()
			.describe(
				'The schedule for custom. Copy its form from autoresponders.get, as Sakari does not document it',
			),
		group: z
			.string()
			.optional()
			.describe('Id of the group whose numbers it answers for'),
	}),
	'autoresponders.delete': z.strictObject({
		autoresponderId: segment.describe(
			'Id of the autoresponder, from autoresponders.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'phoneNumbers.listAvailable': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		country: z.string().optional().describe('Two letters, such as US'),
		type: z.string().optional().describe('Type of number, such as local'),
		postalCode: z.string().optional(),
		features: z.string().optional().describe('Such as sms'),
		contains: z.string().optional().describe('Digits it should have'),
		areaCode: z.string().optional(),
	}),
	'calls.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		conversationId: id.optional(),
		phonenumberId: id.optional().describe('Id of your Sakari number'),
		contactId: id.optional(),
		userId: id.optional(),
		groupId: id.optional(),
		direction: z.enum(['inbound', 'outbound']).optional(),
		status: z
			.enum([
				'initiated',
				'ringing',
				'active',
				'ended',
				'rejected',
				'forwarded',
				'missed',
				'transferring',
			])
			.optional(),
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Start, such as 2026-12-01T00:00:00Z'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('End, such as 2026-12-31T23:59:59Z'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'calls.get': z.strictObject({
		callId: segment.describe('Id of the call, from calls.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'calls.getRecording': z.strictObject({
		recordingId: segment.describe('Id of the recording'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'contacts.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		firstName: z.string().optional().describe('All or a part of it'),
		lastName: z.string().optional().describe('All or a part of it'),
		mobile: z.string().optional().describe('All or a part of the number'),
		email: z.string().optional().describe('All or a part of it'),
		tags: z.string().optional(),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'contacts.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		mergeStrategy: z
			.enum(['append', 'core'])
			.optional()
			.describe(
				'How a contact who already has this mobile number is treated. append without it. Sakari names the two choices but does not explain them',
			),
		mobile: z
			.strictObject({
				number: phone().describe('International, such as +13125550123'),
				country: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.describe('Two letters, such as US'),
			})
			.describe('Mobile number'),
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		email: z.email().optional(),
		attributes: map
			.optional()
			.describe('Values of custom attributes by name, from attributes.list'),
	}),
	'contacts.createInLists': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		mergeStrategy: z
			.enum(['append', 'core'])
			.optional()
			.describe(
				'How a contact who already has this mobile number is treated. append without it. Sakari names the two choices but does not explain them',
			),
		mobile: z
			.strictObject({
				number: phone().describe('International, such as +13125550123'),
				country: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.describe('Two letters, such as US'),
			})
			.describe('Mobile number'),
		lists: z
			.array(z.strictObject({ id: id }))
			.min(1)
			.max(100)
			.describe('Lists by id'),
		firstName: z.string().optional(),
		lastName: z.string().optional(),
		email: z.email().optional(),
		attributes: map
			.optional()
			.describe('Values of custom attributes by name, from attributes.list'),
	}),
	'contacts.import': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		mergeStrategy: z
			.enum(['append', 'core'])
			.optional()
			.describe(
				'How a contact who already has this mobile number is treated. append without it. Sakari names the two choices but does not explain them',
			),
		body: FileInputSchema,
	}),
	'contacts.get': z.strictObject({
		contactId: segment.describe('Id of the contact, from contacts.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'contacts.update': z
		.strictObject({
			contactId: segment.describe('Id of the contact, from contacts.list'),
			accountId: segment
				.optional()
				.describe(
					'Id of the account. Without it, the one from the connection is used',
				),
			firstName: z.string().optional(),
			lastName: z.string().optional(),
			email: z.email().optional(),
			attributes: map
				.optional()
				.describe('Values of custom attributes by name, from attributes.list'),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['accountId', 'contactId', 'meetingEventId'].includes(name) &&
						v !== undefined,
				),
			'Give at least one value to change',
		),
	'contacts.setMobileNumber': z.strictObject({
		contactId: segment.describe('Id of the contact, from contacts.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		mobile: z
			.strictObject({
				number: phone().describe('International, such as +13125550123'),
				country: z
					.string()
					.regex(/^[A-Z]{2}$/)
					.describe('Two letters, such as US'),
			})
			.describe('New mobile number'),
	}),
	'contacts.delete': z.strictObject({
		contactId: segment.describe('Id of the contact, from contacts.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'conversations.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'conversations.get': z.strictObject({
		conversationId: segment.describe(
			'Id of the conversation, from conversations.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'conversations.close': z.strictObject({
		conversationId: segment.describe(
			'Id of the conversation, from conversations.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'messages.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		contactId: id.optional().describe('Only with this contact'),
		conversationId: id.optional().describe('Only in this conversation'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'messages.send': z
		.strictObject({
			accountId: segment
				.optional()
				.describe(
					'Id of the account. Without it, the one from the connection is used',
				),
			contacts: z
				.array(
					z.strictObject({
						mobile: z.strictObject({
							number: phone(),
							country: z.string().regex(/^[A-Z]{2}$/),
						}),
						firstName: z.string().optional(),
						lastName: z.string().optional(),
						email: z.email().optional(),
						attributes: map.optional(),
					}),
				)
				.min(1)
				.max(1000)
				.optional()
				.describe('People to text, each with a mobile number'),
			conversations: z
				.array(z.string().min(1))
				.min(1)
				.max(1000)
				.optional()
				.describe('Ids of conversations to write in, from conversations.list'),
			template: z
				.string()
				.min(1)
				.describe(
					'Text of the message. {{{firstName}}} is filled in for each contact',
				),
			type: z
				.enum(['SMS', 'MMS'])
				.optional()
				.describe('MMS for a message with files'),
			media: z
				.array(z.strictObject({ url: z.url({ protocol: /^https$/ }) }))
				.min(1)
				.max(10)
				.optional()
				.describe(
					'Files to send with an MMS, by public address. files.share makes one',
				),
			phoneNumberFilter: z
				.strictObject({ group: z.strictObject({ id: id }) })
				.optional()
				.describe('Send from the numbers of this group'),
		})
		.refine(
			({ contacts, conversations }) =>
				contacts !== undefined || conversations !== undefined,
			'Give contacts, conversations or both',
		),
	'messages.sendToTags': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		filters: z
			.strictObject({ tags: z.array(z.string().min(1)).min(1).max(100) })
			.describe('Tags of the contacts to text'),
		template: z
			.string()
			.min(1)
			.describe(
				'Text of the message. {{{firstName}}} is filled in for each contact',
			),
		type: z
			.enum(['SMS', 'MMS'])
			.optional()
			.describe('MMS for a message with files'),
		media: z
			.array(z.strictObject({ url: z.url({ protocol: /^https$/ }) }))
			.min(1)
			.max(10)
			.optional()
			.describe(
				'Files to send with an MMS, by public address. files.share makes one',
			),
		phoneNumberFilter: z
			.strictObject({ group: z.strictObject({ id: id }) })
			.optional()
			.describe('Send from the numbers of this group'),
	}),
	'messages.get': z.strictObject({
		messageId: segment.describe('Id of the message, from messages.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'campaigns.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().optional().describe('All or a part of it'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'campaigns.createManual': z
		.strictObject({
			accountId: segment
				.optional()
				.describe(
					'Id of the account. Without it, the one from the connection is used',
				),
			name: z.string().min(1).describe('Name of the campaign'),
			template: z
				.string()
				.min(1)
				.describe(
					'Text of the message. {{{contact.firstName}}} is filled in for each contact',
				),
			filters: z
				.strictObject({
					contacts: z.array(z.string().min(1)).min(1).max(1000).optional(),
					tags: z.array(z.string().min(1)).min(1).max(100).optional(),
				})
				.describe('Who it is for: ids of contacts, tags or both'),
		})
		.refine(
			({ filters }) =>
				filters.contacts !== undefined || filters.tags !== undefined,
			'Give contacts, tags or both in filters',
		),
	'campaigns.get': z.strictObject({
		campaignId: segment.describe('Id of the campaign, from campaigns.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'campaigns.update': z.strictObject({
		campaignId: segment.describe('Id of the campaign, from campaigns.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the campaign'),
		template: z.string().min(1).describe('Text of the message'),
	}),
	'campaigns.delete': z.strictObject({
		campaignId: segment.describe('Id of the campaign, from campaigns.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'campaigns.createAndSend': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the campaign'),
		listId: id.describe('Id of the list to text'),
		groupId: id.describe('Id of the group whose numbers it is sent from'),
		message: z
			.strictObject({
				message: z.string().min(1).describe('Text of the message'),
				media: z
					.array(
						z.strictObject({
							url: z.url({ protocol: /^https$/ }),
							type: z.string().optional(),
							name: z.string().optional(),
							filename: z.string().optional(),
						}),
					)
					.min(1)
					.max(10)
					.optional()
					.describe(
						'Files to send along, by public address. files.share makes one',
					),
			})
			.describe('Text and files'),
		sendAt: z.iso
			.datetime({ offset: true })
			.optional()
			.describe(
				'Send it at this time, with the time zone, such as 2027-01-15T10:00:00Z. At once without it',
			),
	}),
	'templates.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().optional().describe('All or a part of it'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'templates.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the template'),
		template: z
			.string()
			.min(1)
			.describe('Text. {{{firstName}}} is filled in for each contact'),
		type: z.enum(['SMS', 'Web']),
		media: z
			.array(
				z.strictObject({
					url: z.url({ protocol: /^https$/ }),
					type: z.string().optional(),
					name: z.string().optional(),
					filename: z.string().optional(),
				}),
			)
			.min(1)
			.max(10)
			.optional()
			.describe(
				'Files to send along, by public address. files.share makes one',
			),
	}),
	'templates.get': z.strictObject({
		templateId: segment.describe('Id of the template, from templates.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'templates.update': z.strictObject({
		templateId: segment.describe('Id of the template, from templates.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the template'),
		template: z
			.string()
			.min(1)
			.describe('Text. {{{firstName}}} is filled in for each contact'),
		type: z.enum(['SMS', 'Web']),
		media: z
			.array(
				z.strictObject({
					url: z.url({ protocol: /^https$/ }),
					type: z.string().optional(),
					name: z.string().optional(),
					filename: z.string().optional(),
				}),
			)
			.min(1)
			.max(10)
			.optional()
			.describe(
				'Files to send along, by public address. files.share makes one',
			),
	}),
	'templates.delete': z.strictObject({
		templateId: segment.describe('Id of the template, from templates.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'dripCampaigns.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'dripCampaigns.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the drip campaign'),
		description: z.string().optional(),
		trigger: z
			.strictObject({
				type: z
					.string()
					.min(1)
					.describe(
						'What starts it. Sakari does not list the kinds, so copy one from dripCampaigns.get',
					),
				message: z.string().optional(),
				groups: z
					.array(z.strictObject({ id: id, name: z.string().optional() }))
					.optional(),
				list: z
					.strictObject({ id: id, name: z.string().optional() })
					.optional(),
				group: z
					.strictObject({ id: id, name: z.string().optional() })
					.optional(),
				delay: z
					.strictObject({
						days: z.number().min(0),
						hours: z.number().min(0),
						minutes: z.number().min(0),
					})
					.describe('How long to wait after it'),
			})
			.describe('What starts it for a contact'),
		messages: z
			.array(
				z.strictObject({
					message: z.string().min(1),
					media: z
						.array(
							z.strictObject({
								url: z.url({ protocol: /^https$/ }),
								type: z.string().optional(),
								name: z.string().optional(),
								filename: z.string().optional(),
							}),
						)
						.min(1)
						.max(10)
						.optional(),
					delay: z.strictObject({
						days: z.number().min(0),
						hours: z.number().min(0),
						minutes: z.number().min(0),
					}),
				}),
			)
			.min(1)
			.max(100)
			.describe('The texts, in order'),
	}),
	'dripCampaigns.get': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'dripCampaigns.update': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the drip campaign'),
		description: z.string().nullish().optional(),
		trigger: dripTrigger.describe(
			'What starts it for a contact, as dripCampaigns.get shows it',
		),
		messages: dripMessages.describe(
			'All texts, in order, as dripCampaigns.get shows them',
		),
	}),
	'dripCampaigns.delete': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'dripCampaigns.activate': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'dripCampaigns.deactivate': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'dripCampaigns.duplicate': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'dripCampaigns.migrateToWorkflow': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'dripCampaigns.listExecutions': z.strictObject({
		dripCampaignId: segment.describe(
			'Id of the drip campaign, from dripCampaigns.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		versionId: id.optional().describe('Only of this version'),
	}),
	'forms.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		q: z.string().optional().describe('Text to look for'),
		orderBy: z.string().optional().describe('Field to sort by'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'forms.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		template: z
			.string()
			.optional()
			.describe('Id of the template, from forms.listTemplates'),
		name: z.string().min(1).describe('Name of the form'),
	}),
	'forms.listTemplates': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		q: z.string().optional().describe('Text to look for'),
		orderBy: z.string().optional().describe('Field to sort by'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'forms.get': z.strictObject({
		formId: segment.describe('Id of the form, from forms.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'forms.rename': z.strictObject({
		formId: segment.describe('Id of the form, from forms.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the form'),
	}),
	'forms.delete': z.strictObject({
		formId: segment.describe('Id of the form, from forms.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'forms.activate': z.strictObject({
		formId: segment.describe('Id of the form, from forms.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'forms.deactivate': z.strictObject({
		formId: segment.describe('Id of the form, from forms.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'forms.getAnalytics': z.strictObject({
		formId: segment.describe('Id of the form, from forms.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		start: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('From this day or time'),
		end: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('Up to this day or time'),
	}),
	'forms.listConversions': z.strictObject({
		formId: segment.describe('Id of the form, from forms.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		start: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('From this day or time'),
		end: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('Up to this day or time'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'links.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		q: z.string().optional().describe('Text to look for'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'links.get': z.strictObject({
		linkId: segment.describe('Id of the link, from links.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'links.delete': z.strictObject({
		linkId: segment.describe('Id of the link, from links.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'links.listSources': z.strictObject({
		linkId: segment.describe('Id of the link, from links.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		sources: z.string().optional().describe('Only these sources'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'links.getSource': z.strictObject({
		linkId: segment.describe('Id of the link, from links.list'),
		sourceId: segment.describe('Id of the source, from links.listSources'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'links.getSourceStats': z.strictObject({
		linkId: segment.describe('Id of the link, from links.list'),
		sourceId: segment.describe('Id of the source, from links.listSources'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'meetings.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		attendee: z.string().optional().describe('Id of someone who attends'),
		mhost: z.string().optional().describe('Id of the host'),
		name: z.string().optional().describe('Name of the meeting'),
		date: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('Day it is on'),
		duration: z.number().int().min(1).optional().describe('Minutes'),
		status: z.string().optional(),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'meetings.get': z.strictObject({
		meetingId: segment.describe('Id of the meeting, from meetings.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'meetings.update': z
		.strictObject({
			meetingId: segment.describe('Id of the meeting, from meetings.list'),
			accountId: segment
				.optional()
				.describe(
					'Id of the account. Without it, the one from the connection is used',
				),
			name: z.string().min(1).optional().describe('Name of the meeting'),
			start: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('New start, with the time zone'),
			end: z.iso
				.datetime({ offset: true })
				.optional()
				.describe('New end, with the time zone'),
			notes: z.string().optional().describe('Notes'),
		})
		.refine(
			(value) =>
				[value.name, value.start, value.end, value.notes].some(
					(v) => v !== undefined,
				),
			'Give at least one value to change',
		)
		.refine(
			({ start, end }) =>
				(start === undefined) === (end === undefined) &&
				(!start || !end || Date.parse(start) < Date.parse(end)),
			'Give start and end together, and the end after the start',
		),
	'meetings.cancel': z.strictObject({
		meetingId: segment.describe('Id of the meeting, from meetings.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'meetingEvents.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'meetingEvents.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name people see'),
		description: z.string().optional(),
		durations: z
			.array(z.number().min(1))
			.min(1)
			.max(20)
			.describe('Lengths people can choose'),
		calendar: z
			.strictObject({ connection: z.strictObject({ id: id }) })
			.describe('Connected calendar it books in'),
		hosts: z
			.array(
				z.strictObject({
					id: id,
					email: z.email().optional(),
					firstName: z.string().optional(),
					lastName: z.string().optional(),
				}),
			)
			.min(1)
			.max(100)
			.describe('Users who host it'),
		availability: z
			.strictObject({
				timezone: z.string().min(1),
				times: z.strictObject({
					sun: z
						.array(
							z.strictObject({
								start: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
								end: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
							}),
						)
						.optional(),
					mon: z
						.array(
							z.strictObject({
								start: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
								end: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
							}),
						)
						.optional(),
					tue: z
						.array(
							z.strictObject({
								start: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
								end: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
							}),
						)
						.optional(),
					wed: z
						.array(
							z.strictObject({
								start: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
								end: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
							}),
						)
						.optional(),
					thu: z
						.array(
							z.strictObject({
								start: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
								end: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
							}),
						)
						.optional(),
					fri: z
						.array(
							z.strictObject({
								start: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
								end: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
							}),
						)
						.optional(),
					sat: z
						.array(
							z.strictObject({
								start: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
								end: z.strictObject({
									hour: z.number().int().min(0).max(24),
									minute: z.number().int().min(0).max(59),
								}),
							}),
						)
						.optional(),
				}),
			})
			.describe('Hours it can be booked, for each day of the week'),
		allowAdditionalAttendees: z
			.boolean()
			.optional()
			.describe('Let people add guests'),
		bufferTime: z
			.number()
			.min(0)
			.optional()
			.describe(
				'Time to keep free around a meeting. Sakari does not name the unit',
			),
		minimumNotice: z
			.number()
			.min(0)
			.optional()
			.describe(
				'How long before a meeting it can still be booked. Sakari does not name the unit',
			),
		slug: z
			.string()
			.regex(/^[a-z0-9][a-z0-9-]*$/)
			.describe('Last part of the address of the booking page'),
	}),
	'meetingEvents.get': z.strictObject({
		meetingEventId: segment.describe(
			'Id of the event type, from meetingEvents.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'meetingEvents.update': z
		.strictObject({
			meetingEventId: segment.describe(
				'Id of the event type, from meetingEvents.list',
			),
			accountId: segment
				.optional()
				.describe(
					'Id of the account. Without it, the one from the connection is used',
				),
			name: z.string().min(1).optional().describe('Name people see'),
			description: z.string().optional(),
			durations: z
				.array(z.number().min(1))
				.min(1)
				.max(20)
				.optional()
				.describe('Lengths people can choose'),
			calendar: z
				.strictObject({ connection: z.strictObject({ id: id }) })
				.optional()
				.describe('Connected calendar it books in'),
			hosts: z
				.array(
					z.strictObject({
						id: id,
						email: z.email().optional(),
						firstName: z.string().optional(),
						lastName: z.string().optional(),
					}),
				)
				.min(1)
				.max(100)
				.optional()
				.describe('Users who host it'),
			availability: z
				.strictObject({
					timezone: z.string().min(1),
					times: z.strictObject({
						sun: z
							.array(
								z.strictObject({
									start: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
									end: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
								}),
							)
							.optional(),
						mon: z
							.array(
								z.strictObject({
									start: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
									end: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
								}),
							)
							.optional(),
						tue: z
							.array(
								z.strictObject({
									start: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
									end: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
								}),
							)
							.optional(),
						wed: z
							.array(
								z.strictObject({
									start: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
									end: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
								}),
							)
							.optional(),
						thu: z
							.array(
								z.strictObject({
									start: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
									end: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
								}),
							)
							.optional(),
						fri: z
							.array(
								z.strictObject({
									start: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
									end: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
								}),
							)
							.optional(),
						sat: z
							.array(
								z.strictObject({
									start: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
									end: z.strictObject({
										hour: z.number().int().min(0).max(24),
										minute: z.number().int().min(0).max(59),
									}),
								}),
							)
							.optional(),
					}),
				})
				.optional()
				.describe('Hours it can be booked, for each day of the week'),
			allowAdditionalAttendees: z
				.boolean()
				.optional()
				.describe('Let people add guests'),
			bufferTime: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Time to keep free around a meeting. Sakari does not name the unit',
				),
			minimumNotice: z
				.number()
				.min(0)
				.optional()
				.describe(
					'How long before a meeting it can still be booked. Sakari does not name the unit',
				),
		})
		.refine(
			(value) =>
				Object.entries(value).some(
					([name, v]) =>
						!['accountId', 'contactId', 'meetingEventId'].includes(name) &&
						v !== undefined,
				),
			'Give at least one value to change',
		),
	'meetingEvents.delete': z.strictObject({
		meetingEventId: segment.describe(
			'Id of the event type, from meetingEvents.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'meetingEvents.enable': z.strictObject({
		meetingEventId: segment.describe(
			'Id of the event type, from meetingEvents.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'meetingEvents.disable': z.strictObject({
		meetingEventId: segment.describe(
			'Id of the event type, from meetingEvents.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'meetingEvents.duplicate': z.strictObject({
		meetingEventId: segment.describe(
			'Id of the event type, from meetingEvents.list',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		slug: z
			.string()
			.regex(/^[a-z0-9][a-z0-9-]*$/)
			.describe('Last part of the address of the booking page'),
	}),
	'workflows.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		type: z.string().optional().describe('Type of workflow'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'workflows.create': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the workflow'),
		definition: definition.optional().describe('Steps and what connects them'),
		templateId: id
			.optional()
			.describe('Id of a template, from workflowTemplates.list'),
		parameters: z
			.array(
				z.strictObject({
					id: id,
					value: z.union([z.string(), z.boolean(), z.number()]),
				}),
			)
			.max(100)
			.optional()
			.describe('Values the template asks for'),
	}),
	'workflows.get': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.rename': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the workflow'),
	}),
	'workflows.delete': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.duplicate': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		version: z
			.number()
			.min(0)
			.optional()
			.describe('Number of the version to copy'),
	}),
	'workflows.publish': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.deactivate': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.listVersions': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.getVersion': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		versionId: segment.describe(
			'Id of the version, from workflows.listVersions',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.updateVersion': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		versionId: segment.describe(
			'Id of the version, from workflows.listVersions',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		nodes: z
			.array(node)
			.min(1)
			.max(500)
			.describe('The steps. Copy their form from workflows.getVersion'),
		edges: z
			.array(edge)
			.max(1000)
			.describe('What leads from one step to the next'),
		properties: properties.optional().describe('Values the workflow keeps'),
	}),
	'workflows.deleteVersion': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		versionId: segment.describe(
			'Id of the version, from workflows.listVersions',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.listProperties': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		versionId: segment.describe(
			'Id of the version, from workflows.listVersions',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.createProperty': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		versionId: segment.describe(
			'Id of the version, from workflows.listVersions',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		name: z.string().min(1).describe('Name of the value'),
		dataType: z.enum(['string', 'number', 'boolean', 'date']),
	}),
	'workflows.getMetrics': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		versionId: segment.describe(
			'Id of the version, from workflows.listVersions',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		start: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('From this day or time'),
		end: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('Up to this day or time'),
	}),
	'workflows.addNode': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		id: id.describe('Id for the new step'),
		type: nodeType.describe('Kind of step, copied from workflows.getVersion'),
		config: map.describe(
			'Settings of the step, copied from one of the same kind',
		),
	}),
	'workflows.updateNode': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		nodeId: segment.describe('Id of the step, from workflows.getVersion'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		config: map.describe(
			'All settings of the step. Read them with workflows.getVersion first',
		),
		type: z.string().min(1).optional().describe('Kind of step'),
	}),
	'workflows.removeNode': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		nodeId: segment.describe('Id of the step, from workflows.getVersion'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		behavior: z
			.string()
			.optional()
			.describe(
				'What happens to the steps after it. Sakari does not list the choices',
			),
		path: z
			.string()
			.optional()
			.describe('Id of the step to connect to instead'),
	}),
	'workflows.removeEdge': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		edgeId: segment.describe('Id of the connection, from workflows.getVersion'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflows.listExecutions': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		contactId: id.optional().describe('Only of this contact'),
		status: z
			.string()
			.optional()
			.describe('Such as completed, error or inProgress'),
		start: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('From this day or time'),
		end: z
			.union([z.iso.date(), z.iso.datetime({ offset: true })])
			.optional()
			.describe('Up to this day or time'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'workflows.getExecution': z.strictObject({
		workflowId: segment.describe('Id of the workflow, from workflows.list'),
		executionId: segment.describe(
			'Id of the run, from workflows.listExecutions',
		),
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
	}),
	'workflowTemplates.list': z.strictObject({
		type: z.string().optional().describe('Type of workflow'),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'workflowTemplates.get': z.strictObject({
		workflowTemplateId: segment.describe(
			'Id of the template, from workflowTemplates.list',
		),
	}),
	'webhooks.list': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		limit: z.number().int().min(1).optional().describe('How many to return'),
		offset: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe(
				'How many to skip. Go on by limit while pagination.hasNext is true',
			),
	}),
	'webhooks.subscribe': z.strictObject({
		accountId: segment
			.optional()
			.describe(
				'Id of the account. Without it, the one from the connection is used',
			),
		url: z
			.url({ protocol: /^https$/ })
			.describe('Address that gets the events'),
		eventTypes: z
			.array(
				z.enum([
					'message-received',
					'message-sent',
					'message-status',
					'conversation-started',
					'conversation-closed',
					'contact-created',
					'contact-updated',
					'contact-removed',
					'contact-opt-out',
					'contact-opt-in',
					'list-opt-out',
					'list-opt-in',
				]),
			)
			.min(1)
			.describe('Events to send'),
	}),
	'webhooks.unsubscribe': z
		.strictObject({
			accountId: segment
				.optional()
				.describe(
					'Id of the account. Without it, the one from the connection is used',
				),
			url: z
				.url({ protocol: /^https?$/ })
				.optional()
				.describe('The whole address, as it was given to webhooks.subscribe'),
			webhookId: id
				.optional()
				.describe('Id of the webhook, from webhooks.list'),
		})
		.refine(
			({ url, webhookId }) => (url === undefined) !== (webhookId === undefined),
			'Give webhookId or url',
		),
	'files.share': z.strictObject({
		media: FileInputSchema.describe('The file'),
	}),
	'prices.get': z.strictObject({
		plan: z
			.string()
			.optional()
			.describe('Name of the plan. standard without it'),
		country: z.string().optional().describe('Two letters, such as US'),
		frequency: z.enum(['monthly', 'annual']).optional(),
		commitment: z.number().optional().describe('Amount to commit to'),
		credit: z.number().optional().describe('Amount of credit'),
	}),
};

export const sakariEndpointOutputSchemas = {
	'accounts.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(accountReply),
	}),
	'accounts.get': z.looseObject({
		success: flag.nullish(),
		data: accountReply,
	}),
	'accounts.getBalance': balanceResponseReply,
	'accounts.getPlan': z.looseObject({
		success: flag.nullish(),
		data: planReply,
	}),
	'accounts.changePlan': z.looseObject({
		success: flag.nullish(),
		data: planReply,
	}),
	'accounts.listPlans': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(planReply),
	}),
	'accounts.createCheckout': z.looseObject({
		success: flag.nullish(),
		data: text,
	}),
	'accounts.requestEnterprisePlan': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({ requested: flag.nullish() }),
	}),
	'accounts.setAutoTopup': z.looseObject({
		success: flag.nullish(),
		data: autoTopupReply,
	}),
	'accounts.disableAutoTopup': z.looseObject({ success: flag }).nullable(),
	'accounts.updateBilling': z.looseObject({
		success: flag.nullish(),
		data: billingInfoReply,
	}),
	'attributes.listAll': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(accountAttributeReply),
	}),
	'attributes.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(accountAttributeReply),
	}),
	'attributes.create': map.nullable(),
	'attributes.get': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(accountAttributeReply),
	}),
	'attributes.update': map.nullable(),
	'attributes.delete': z.looseObject({ success: flag }).nullable(),
	'autoresponders.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(autoresponderReply),
	}),
	'autoresponders.create': z.looseObject({
		success: flag.nullish(),
		data: autoresponderReply,
	}),
	'autoresponders.get': z.looseObject({
		success: flag.nullish(),
		data: autoresponderReply,
	}),
	'autoresponders.update': z.looseObject({
		success: flag.nullish(),
		data: autoresponderReply,
	}),
	'autoresponders.delete': z.looseObject({ success: flag }).nullable(),
	'phoneNumbers.listAvailable': z.looseObject({
		success: flag.nullish(),
		data: z.array(availablePhoneNumberReply),
	}),
	'calls.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(callHistoryReply),
	}),
	'calls.get': z.looseObject({
		success: flag.nullish(),
		data: callHistoryReply,
	}),
	'calls.getRecording': FileOutputSchema,
	'contacts.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(contactReply),
	}),
	'contacts.create': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(contactReply),
	}),
	'contacts.createInLists': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(contactReply),
	}),
	'contacts.import': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			contacts: z.array(contactReply).nullish(),
			errors: z.array(contactReply).nullish(),
			submitted: count.nullish(),
			inserted: count.nullish(),
			updated: count.nullish(),
			success: count.nullish(),
		}),
	}),
	'contacts.get': z.looseObject({
		success: flag.nullish(),
		data: contactReply,
	}),
	'contacts.update': z.looseObject({
		success: flag.nullish(),
		data: contactReply,
	}),
	'contacts.setMobileNumber': z.looseObject({
		success: flag.nullish(),
		data: contactReply,
	}),
	'contacts.delete': z.looseObject({ success: flag }).nullable(),
	'conversations.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(conversationReply),
	}),
	'conversations.get': z.looseObject({
		success: flag.nullish(),
		data: conversationReply,
	}),
	'conversations.close': z.looseObject({
		success: flag.nullish(),
		data: conversationReply,
	}),
	'messages.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(messageReply),
	}),
	'messages.send': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			messages: z.array(messageReply).nullish(),
			jobId: id.nullish(),
			requested: count.nullish(),
			valid: count.nullish(),
			invalid: z.array(contactReply).nullish(),
			estimatedPrice: count.nullish(),
		}),
	}),
	'messages.sendToTags': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			messages: z.array(messageReply).nullish(),
			jobId: id.nullish(),
			requested: count.nullish(),
			valid: count.nullish(),
			invalid: z.array(contactReply).nullish(),
			estimatedPrice: count.nullish(),
		}),
	}),
	'messages.get': z.looseObject({
		success: flag.nullish(),
		data: messageReply,
	}),
	'campaigns.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(campaignReply),
	}),
	'campaigns.createManual': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.get': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.update': z.looseObject({
		success: flag.nullish(),
		data: campaignReply,
	}),
	'campaigns.delete': z.looseObject({ success: flag }).nullable(),
	'campaigns.createAndSend': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			campaign: campaignReply.nullish(),
			job: campaignExecutionReply.nullish(),
		}),
	}),
	'templates.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(templateReply),
	}),
	'templates.create': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(templateReply),
	}),
	'templates.get': z.looseObject({
		success: flag.nullish(),
		data: templateReply,
	}),
	'templates.update': z.looseObject({
		success: flag.nullish(),
		data: templateReply,
	}),
	'templates.delete': z.looseObject({ success: flag }).nullable(),
	'dripCampaigns.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(dripCampaignReply),
	}),
	'dripCampaigns.create': z.looseObject({
		success: flag.nullish(),
		data: dripCampaignReply,
	}),
	'dripCampaigns.get': z.looseObject({
		success: flag.nullish(),
		data: dripCampaignReply,
	}),
	'dripCampaigns.update': z.looseObject({
		success: flag.nullish(),
		data: dripCampaignReply,
	}),
	'dripCampaigns.delete': z.looseObject({ success: flag }).nullable(),
	'dripCampaigns.activate': z.looseObject({ success: flag }).nullable(),
	'dripCampaigns.deactivate': z.looseObject({ success: flag }).nullable(),
	'dripCampaigns.duplicate': z.looseObject({
		success: flag.nullish(),
		data: dripCampaignReply,
	}),
	'dripCampaigns.migrateToWorkflow': z.looseObject({
		success: flag.nullish(),
		data: workflowReply,
	}),
	'dripCampaigns.listExecutions': z.looseObject({
		data: z.union([executions, z.array(executions)]),
	}),
	'forms.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(formReply),
	}),
	'forms.create': z.looseObject({ success: flag.nullish(), data: formReply }),
	'forms.listTemplates': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(formReply),
	}),
	'forms.get': z.looseObject({ success: flag.nullish(), data: formReply }),
	'forms.rename': z.looseObject({ success: flag.nullish(), data: formReply }),
	'forms.delete': z.null(),
	'forms.activate': z.looseObject({ success: flag.nullish(), data: formReply }),
	'forms.deactivate': z.looseObject({
		success: flag.nullish(),
		data: formReply,
	}),
	'forms.getAnalytics': z.looseObject({
		success: flag.nullish(),
		data: formAnalyticsReply,
	}),
	'forms.listConversions': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(formConversionReply),
	}),
	'links.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(linkReply),
	}),
	'links.get': z.looseObject({ success: flag.nullish(), data: linkReply }),
	'links.delete': z.looseObject({ success: flag }).nullable(),
	'links.listSources': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(linkSourceReply),
	}),
	'links.getSource': z.looseObject({
		success: flag.nullish(),
		data: linkSourceReply,
	}),
	'links.getSourceStats': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(linkSourceStatReply),
	}),
	'meetings.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(meetingReply),
	}),
	'meetings.get': z.looseObject({
		success: flag.nullish(),
		data: meetingReply,
	}),
	'meetings.update': z.looseObject({
		success: flag.nullish(),
		data: meetingReply,
	}),
	'meetings.cancel': z.looseObject({
		success: flag.nullish(),
		data: meetingReply,
	}),
	'meetingEvents.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(meetingEventReply),
	}),
	'meetingEvents.create': z.looseObject({
		success: flag.nullish(),
		data: meetingEventReply,
	}),
	'meetingEvents.get': z.looseObject({
		success: flag.nullish(),
		data: meetingEventReply,
	}),
	'meetingEvents.update': z.looseObject({
		success: flag.nullish(),
		data: meetingEventReply,
	}),
	'meetingEvents.delete': z.looseObject({ success: flag }).nullable(),
	'meetingEvents.enable': z.looseObject({
		success: flag.nullish(),
		data: meetingEventReply,
	}),
	'meetingEvents.disable': z.looseObject({
		success: flag.nullish(),
		data: meetingEventReply,
	}),
	'meetingEvents.duplicate': z.looseObject({
		success: flag.nullish(),
		data: meetingEventReply,
	}),
	'workflows.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(workflowReply),
	}),
	'workflows.create': z.looseObject({
		success: flag.nullish(),
		data: workflowReply,
	}),
	'workflows.get': z.looseObject({
		success: flag.nullish(),
		data: workflowReply,
	}),
	'workflows.rename': z.looseObject({
		success: flag.nullish(),
		data: workflowReply,
	}),
	'workflows.delete': z.looseObject({ success: flag }).nullable(),
	'workflows.duplicate': z.looseObject({
		success: flag.nullish(),
		data: workflowReply,
	}),
	'workflows.publish': z.looseObject({ success: flag }).nullable(),
	'workflows.deactivate': z.looseObject({ success: flag }).nullable(),
	'workflows.listVersions': z.looseObject({
		success: flag.nullish(),
		data: z.record(z.string(), workflowVersionReply),
	}),
	'workflows.getVersion': z.looseObject({
		success: flag.nullish(),
		data: workflowVersionReply,
	}),
	'workflows.updateVersion': z.looseObject({
		success: flag.nullish(),
		data: workflowVersionReply,
	}),
	'workflows.deleteVersion': z.looseObject({ success: flag }).nullable(),
	'workflows.listProperties': z.looseObject({
		success: flag.nullish(),
		data: z.array(workflowPropertyReply),
	}),
	'workflows.createProperty': z.looseObject({
		success: flag.nullish(),
		data: workflowPropertyReply,
	}),
	'workflows.getMetrics': z.looseObject({
		success: flag.nullish(),
		data: workflowVersionMetricsReply,
	}),
	'workflows.addNode': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			node: workflowNodeReply.nullish(),
			edges: z.array(workflowEdgeReply).nullish(),
		}),
	}),
	'workflows.updateNode': z
		.looseObject({
			id: id,
			type: workflowNodeTypeReply.nullish(),
			config: map.nullish(),
		})
		.nullable(),
	'workflows.removeNode': z.looseObject({ success: flag }).nullable(),
	'workflows.removeEdge': z.looseObject({ success: flag }).nullable(),
	'workflows.listExecutions': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(workflowExecutionOverviewReply),
	}),
	'workflows.getExecution': z.looseObject({
		success: flag.nullish(),
		data: workflowExecutionReply,
	}),
	'workflowTemplates.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(workflowTemplateReply),
	}),
	'workflowTemplates.get': z.looseObject({
		success: flag.nullish(),
		data: workflowTemplateReply,
	}),
	'webhooks.list': z.looseObject({
		success: flag.nullish(),
		pagination: paginationReply.nullish(),
		data: z.array(webhookReply),
	}),
	'webhooks.subscribe': z.looseObject({
		success: flag.nullish(),
		data: webhookReply,
	}),
	'webhooks.unsubscribe': z.null(),
	'files.share': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({ link: text.nullish(), expires: text.nullish() }),
	}),
	'prices.get': z.looseObject({
		success: flag.nullish(),
		data: z.looseObject({
			pricing: z
				.record(
					z.string(),
					z.looseObject({ sms: text.nullish(), mms: text.nullish() }),
				)
				.nullish(),
			credit: count.nullish(),
			commitment: count.nullish(),
			minCommitment: count.nullish(),
		}),
	}),
};
