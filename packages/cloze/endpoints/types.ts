import { z } from 'zod';

// Cloze leaves these shapes open: custom fields, filters and analytics queries.
const value = z.json();
const map = z.record(z.string(), z.unknown());
const id = z.union([z.string().min(1), z.number().int()]);
const number = z.union([z.number(), z.string()]);
const ContactAddress = z.looseObject({
	street: z.string().nullish(),
	suite: z.string().nullish(),
	pobox: z.string().nullish(),
	city: z.string().nullish(),
	region: z.string().nullish(),
	country: z.string().nullish(),
	postcode: z.string().nullish(),
	mlsid: z.string().nullish(),
	work: z.boolean().nullish(),
	home: z.boolean().nullish(),
	preferred: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	type: z.string().nullish(),
	latitude: number.nullish(),
	longitude: number.nullish(),
	formatted: z.string().nullish(),
});
const UserProfile = z.looseObject({
	email: z.string().nullish(),
	phone: z.string().nullish(),
	address: ContactAddress.nullish(),
	name: z.string().nullish(),
	first: z.string().nullish(),
	last: z.string().nullish(),
	photo: z.string().nullish(),
	website: z.string().nullish(),
	key: z.string().nullish(),
	country: z.string().nullish(),
	headline: z.string().nullish(),
	bio: z.string().nullish(),
	bioHtml: z.string().nullish(),
	aka: z.array(z.string()).nullish(),
	scopes: z.array(z.string()).nullish(),
	rights: map.nullish(),
});
const FieldCustomization = z.looseObject({
	id: number.nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	values: map.nullish(),
	relations: value.optional(),
	locked: z.boolean().nullish(),
	segments: map.nullish(),
});
const PictureRef = z.looseObject({
	url: z.string().nullish(),
	thumbnail: z.string().nullish(),
	type: z.string().nullish(),
	priority: number.nullish(),
	preferred: z.boolean().nullish(),
});
const TimelineRelationRef = z.looseObject({
	name: z.string().nullish(),
	type: z.string().nullish(),
	ids: z.array(number).nullish(),
});
const CustomFieldText = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
});
const CustomFieldKeyword = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
});
const CustomFieldKeywords = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(z.string()).nullish(),
});
const CustomFieldBoolean = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: z.boolean().nullish(),
});
const CustomFieldDate = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
});
const CustomFieldDateTime = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: z.string().nullish(),
});
const CustomFieldNumber = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: number.nullish(),
	unit: z.string().nullish(),
});
const CustomFieldDecimal = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: number.nullish(),
	unit: z.string().nullish(),
});
const CustomFieldCurrency = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: number.nullish(),
	unit: z.string().nullish(),
});
const CustomFieldRange = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	min: number.nullish(),
	max: number.nullish(),
	unit: z.string().nullish(),
});
const CustomFieldDates = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(z.string()).nullish(),
});
const CustomFieldDateTimes = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(z.string()).nullish(),
});
const CustomFieldCounter = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: number.nullish(),
});
const CustomFieldAccumulator = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: number.nullish(),
	count: number.nullish(),
	sum: number.nullish(),
	nonzero: number.nullish(),
	min: number.nullish(),
	max: number.nullish(),
	mean: number.nullish(),
	median: number.nullish(),
	stddev: number.nullish(),
	sumsq: number.nullish(),
	q: z.array(number).nullish(),
	n: z.array(number).nullish(),
});
const CustomFieldRecords = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(z.array(value)).nullish(),
});
const CustomFieldObject = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: map.nullish(),
});
const CustomFieldObjects = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(map).nullish(),
});
const RelationRef = z.looseObject({
	name: z.string().nullish(),
	type: z.string().nullish(),
	ids: z.array(number).nullish(),
});
const CustomFieldPerson = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: value.optional(),
});
const CustomFieldEntity = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: value.optional(),
});
const CustomFieldProject = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: value.optional(),
});
const CustomFieldContact = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: value.optional(),
});
const CustomFieldReference = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: value.optional(),
});
const CustomFieldPeople = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(RelationRef).nullish(),
});
const CustomFieldEntities = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(RelationRef).nullish(),
});
const CustomFieldProjects = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(RelationRef).nullish(),
});
const CustomFieldContacts = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(RelationRef).nullish(),
});
const CustomFieldReferences = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.array(z.string()).nullish(),
	type: z.string().nullish(),
	value: z.array(RelationRef).nullish(),
});
const CustomFieldRecord = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	private: z.boolean().nullish(),
	replace: z.boolean().nullish(),
	formatted: z.string().nullish(),
	type: z.string().nullish(),
	value: z.array(value).nullish(),
});
const ContactEmail = z.looseObject({
	value: z.string().nullish(),
	work: z.boolean().nullish(),
	home: z.boolean().nullish(),
	preferred: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	type: z.string().nullish(),
});
const ContactPhone = z.looseObject({
	value: z.string().nullish(),
	work: z.boolean().nullish(),
	home: z.boolean().nullish(),
	mobile: z.boolean().nullish(),
	preferred: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	type: z.string().nullish(),
});
const ContactFax = z.looseObject({
	value: z.string().nullish(),
	work: z.boolean().nullish(),
	home: z.boolean().nullish(),
	archived: z.boolean().nullish(),
	type: z.string().nullish(),
});
const ContactSocial = z.looseObject({
	type: z.string().nullish(),
	value: z.string().nullish(),
	work: z.boolean().nullish(),
	home: z.boolean().nullish(),
	archived: z.boolean().nullish(),
});
const AppLink = z.looseObject({
	label: z.string().nullish(),
	url: z.string().nullish(),
	source: z.string().nullish(),
	uniqueid: z.string().nullish(),
	archived: z.boolean().nullish(),
});
const ContactURL = z.looseObject({
	name: z.string().nullish(),
	address: z.string().nullish(),
	archived: z.boolean().nullish(),
	preferred: z.boolean().nullish(),
});
const Job = z.looseObject({
	organization: z.string().nullish(),
	title: z.string().nullish(),
	archived: z.boolean().nullish(),
});
const LinkedCompany = z.looseObject({
	syncKey: z.string().nullish(),
	portableId: number.nullish(),
	uniqueids: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	industry: z.string().nullish(),
	businessSize: z.string().nullish(),
	employees: z.string().nullish(),
	headline: z.string().nullish(),
	picture: z.string().nullish(),
	pictures: z.array(PictureRef).nullish(),
	stage: z.string().nullish(),
	segment: z.string().nullish(),
	step: z.string().nullish(),
	defaultStage: z.string().nullish(),
	defaultSegment: z.string().nullish(),
	defaultStep: z.string().nullish(),
	country: z.string().nullish(),
	location: z.string().nullish(),
	locale: z.string().nullish(),
	archived: z.boolean().nullish(),
	atAGlanceNotes: z.string().nullish(),
	notes: z.string().nullish(),
	assignTo: z.string().nullish(),
	defaultAssignTo: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	domains: z.array(z.string()).nullish(),
	emails: z.array(ContactEmail).nullish(),
	phones: z.array(ContactPhone).nullish(),
	faxes: z.array(ContactFax).nullish(),
	addresses: z.array(ContactAddress).nullish(),
	socials: z.array(ContactSocial).nullish(),
	customFields: z.array(value).nullish(),
	appLinks: z.array(AppLink).nullish(),
	urls: z.array(ContactURL).nullish(),
	splitAt: z.string().nullish(),
	dateFormat: z.string().nullish(),
	dryrun: z.boolean().nullish(),
	skipWithoutIds: z.boolean().nullish(),
});
const LinkedPerson = z.looseObject({
	syncKey: z.string().nullish(),
	portableId: number.nullish(),
	uniqueids: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	first: z.string().nullish(),
	middle: z.string().nullish(),
	last: z.string().nullish(),
	headline: z.string().nullish(),
	household: z.string().nullish(),
	picture: z.string().nullish(),
	pictures: z.array(PictureRef).nullish(),
	private: z.boolean().nullish(),
	stage: z.string().nullish(),
	segment: z.string().nullish(),
	step: z.string().nullish(),
	defaultStage: z.string().nullish(),
	defaultSegment: z.string().nullish(),
	defaultStep: z.string().nullish(),
	recycleStage: z.boolean().nullish(),
	recycleSegment: z.boolean().nullish(),
	country: z.string().nullish(),
	location: z.string().nullish(),
	locale: z.string().nullish(),
	gender: z.string().nullish(),
	formality: z.string().nullish(),
	birthday: z.string().nullish(),
	replaceIdentity: z.string().nullish(),
	archived: z.boolean().nullish(),
	atAGlanceNotes: z.string().nullish(),
	notes: z.string().nullish(),
	timelineNotes: z.array(z.string()).nullish(),
	timelineStyle: z.string().nullish(),
	timelineTemplate: z.string().nullish(),
	timelineRe: z.array(TimelineRelationRef).nullish(),
	timelineFields: z.array(value).nullish(),
	assignTo: z.string().nullish(),
	defaultAssignTo: z.string().nullish(),
	bucket: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	emails: z.array(ContactEmail).nullish(),
	phones: z.array(ContactPhone).nullish(),
	faxes: z.array(ContactFax).nullish(),
	addresses: z.array(ContactAddress).nullish(),
	socials: z.array(ContactSocial).nullish(),
	customFields: z.array(value).nullish(),
	appLinks: z.array(AppLink).nullish(),
	urls: z.array(ContactURL).nullish(),
	workHistory: z.array(Job).nullish(),
	companies: z.array(LinkedCompany).nullish(),
	projects: z.array(value).nullish(),
	splitAt: z.string().nullish(),
	dateFormat: z.string().nullish(),
	dryrun: z.boolean().nullish(),
	skipWithoutIds: z.boolean().nullish(),
	stripAliases: z.boolean().nullish(),
	reason: z.string().nullish(),
});
const PersonRef = z.looseObject({
	syncKey: z.string().nullish(),
	portableId: number.nullish(),
	uniqueids: z.array(z.string()).nullish(),
	account: z.string().nullish(),
	name: z.string().nullish(),
	first: z.string().nullish(),
	middle: z.string().nullish(),
	last: z.string().nullish(),
	headline: z.string().nullish(),
	household: z.string().nullish(),
	picture: z.string().nullish(),
	pictures: z.array(PictureRef).nullish(),
	private: z.boolean().nullish(),
	stage: z.string().nullish(),
	segment: z.string().nullish(),
	step: z.string().nullish(),
	defaultStage: z.string().nullish(),
	defaultSegment: z.string().nullish(),
	defaultStep: z.string().nullish(),
	recycleStage: z.boolean().nullish(),
	recycleSegment: z.boolean().nullish(),
	country: z.string().nullish(),
	location: z.string().nullish(),
	locale: z.string().nullish(),
	gender: z.string().nullish(),
	formality: z.string().nullish(),
	birthday: z.string().nullish(),
	replaceIdentity: z.string().nullish(),
	archived: z.boolean().nullish(),
	atAGlanceNotes: z.string().nullish(),
	notes: z.string().nullish(),
	timelineNotes: z.array(z.string()).nullish(),
	timelineStyle: z.string().nullish(),
	timelineTemplate: z.string().nullish(),
	timelineRe: z.array(TimelineRelationRef).nullish(),
	timelineFields: z.array(value).nullish(),
	shareTo: z.string().nullish(),
	shareTimeline: z.boolean().nullish(),
	assignTo: z.string().nullish(),
	defaultAssignTo: z.string().nullish(),
	node: z.string().nullish(),
	defaultNode: z.string().nullish(),
	campaignId: number.nullish(),
	bucket: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	emails: z.array(ContactEmail).nullish(),
	phones: z.array(ContactPhone).nullish(),
	faxes: z.array(ContactFax).nullish(),
	addresses: z.array(ContactAddress).nullish(),
	socials: z.array(ContactSocial).nullish(),
	customFields: z.array(value).nullish(),
	appLinks: z.array(AppLink).nullish(),
	urls: z.array(ContactURL).nullish(),
	workHistory: z.array(Job).nullish(),
	companies: z.array(LinkedCompany).nullish(),
	projects: z.array(LinkedPerson).nullish(),
	splitAt: z.string().nullish(),
	dateFormat: z.string().nullish(),
	dryrun: z.boolean().nullish(),
	skipWithoutIds: z.boolean().nullish(),
	stripAliases: z.boolean().nullish(),
	reason: z.string().nullish(),
});
const timelineQueryInput = z.strictObject({
	id: id
		.optional()
		.describe('Id of the person, company, or project to get the timeline for.'),
	limit: z
		.number()
		.int()
		.optional()
		.describe(
			'Maximum number of timeline entries to return (the server may return more for batching reasons, so this is approximate)',
		),
	stamp: z
		.number()
		.int()
		.optional()
		.describe('Used for paging timeline retrieval.'),
	filter: z
		.array(
			z.enum([
				'mail',
				'meeting',
				'call',
				'sms',
				'message',
				'inapp',
				'todo',
				'nextstep',
				'note',
				'audit',
				'external',
			]),
		)
		.optional()
		.describe(
			'Only include these type of messages in the timeline (filter out all others)',
		),
	shared: z
		.boolean()
		.optional()
		.describe('Include messages you can see shared by other users'),
	directOnly: value
		.optional()
		.describe(
			'Only include messages that are from/to/cc/bcc linked to this record (not re)',
		),
	measureas: z
		.string()
		.optional()
		.describe('Only include messages that have this type of measure'),
	documentsOnly: z
		.boolean()
		.optional()
		.describe('Only include messages that have documents'),
	remindersOnly: z
		.boolean()
		.optional()
		.describe('Only include messages with a dated reminder set'),
	deadlinesOnly: z
		.boolean()
		.optional()
		.describe('Only include messages with an AI deadline set'),
	somedayOnly: z
		.boolean()
		.optional()
		.describe('Only include messages with a someday reminder set'),
});
const MessageKeyRef = z.looseObject({
	key: z.string().nullish(),
	changed: number.nullish(),
});
const TimelineQueryResponse = z.looseObject({
	errorcode: number.nullish(),
	message: z.string().nullish(),
	stamp: number.nullish(),
	messages: z.array(MessageKeyRef).nullish(),
});
const timelineRelationRefInput = z.strictObject({
	name: z.string().optional().describe('Name of this relation'),
	type: z
		.enum(['person', 'company', 'project'])
		.describe('Type of this relation'),
	ids: z
		.array(id)
		.describe('One or more ids of the person, company, or project.'),
});
const customFieldTextInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.string().nullable().describe('value of the custom field'),
});
const customFieldKeywordInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.string().nullable().describe('value of the custom field'),
});
const customFieldKeywordsInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.array(z.string()).nullable().describe('value of the custom field'),
});
const customFieldBooleanInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.boolean().nullable().describe('value of the custom field'),
});
const customFieldDateInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.string().nullable().describe('value of the custom field'),
});
const customFieldDateTimeInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.string().nullable().describe('value of the custom field'),
});
const customFieldNumberInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.number().int().nullable().describe('value of the custom field'),
	unit: z.string().optional().describe('Unit of measure.'),
});
const customFieldDecimalInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.number().nullable().describe('value of the custom field'),
	unit: z.string().optional().describe('Unit of measure.'),
});
const customFieldCurrencyInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.number().nullable().describe('value of the custom field'),
	unit: z.string().optional().describe('Unit of measure.'),
});
const customFieldRangeInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	min: z
		.number()
		.nullable()
		.describe('minimum of the custom field range (if no lower limit use null)'),
	max: z
		.number()
		.nullable()
		.describe('maximum of the custom field range (if no upper limit use null)'),
	unit: z.string().optional().describe('Unit of measure.'),
});
const customFieldDatesInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.array(z.string()).nullable().describe('value of the custom field'),
});
const customFieldDateTimesInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.array(z.string()).nullable().describe('value of the custom field'),
});
const customFieldCounterInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.number().nullable().describe('value of the custom field'),
});
const customFieldAccumulatorInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.number()
		.nullable()
		.optional()
		.describe('value of the custom field to add to the accumulator'),
});
const customFieldRecordsInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.array(z.array(value))
		.nullable()
		.describe(
			'Array of records (each an array of fields) in the records field',
		),
});
const customFieldObjectInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: map.nullable().describe('value of the custom field'),
});
const customFieldObjectsInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z.array(map).nullable().describe('value of the custom field'),
});
const relationRefInput = z.strictObject({
	name: z.string().optional().describe('Name of this relation'),
	type: z
		.enum(['person', 'company', 'project'])
		.describe('Type of this relation'),
	ids: z
		.array(id)
		.describe('One or more ids of the person, company, or project.'),
});
const customFieldPersonInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.union([value, relationRefInput])
		.describe('value of the custom field'),
});
const customFieldEntityInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.union([value, relationRefInput])
		.describe('value of the custom field'),
});
const customFieldProjectInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.union([value, relationRefInput])
		.describe('value of the custom field'),
});
const customFieldContactInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.union([value, relationRefInput])
		.describe('value of the custom field'),
});
const customFieldReferenceInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.union([value, relationRefInput])
		.describe('value of the custom field'),
});
const customFieldPeopleInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.array(relationRefInput)
		.nullable()
		.describe('value of the custom field'),
});
const customFieldEntitiesInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.array(relationRefInput)
		.nullable()
		.describe('value of the custom field'),
});
const customFieldProjectsInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.array(relationRefInput)
		.nullable()
		.describe('value of the custom field'),
});
const customFieldContactsInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.array(relationRefInput)
		.nullable()
		.describe('value of the custom field'),
});
const customFieldReferencesInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and record.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.array(relationRefInput)
		.nullable()
		.describe('value of the custom field'),
});
const customFieldInput = z.union([
	customFieldTextInput,
	customFieldKeywordInput,
	customFieldKeywordsInput,
	customFieldBooleanInput,
	customFieldDateInput,
	customFieldDateTimeInput,
	customFieldNumberInput,
	customFieldDecimalInput,
	customFieldCurrencyInput,
	customFieldRangeInput,
	customFieldDatesInput,
	customFieldDateTimesInput,
	customFieldCounterInput,
	customFieldAccumulatorInput,
	value,
	customFieldRecordsInput,
	customFieldObjectInput,
	customFieldObjectsInput,
	customFieldPersonInput,
	customFieldEntityInput,
	customFieldProjectInput,
	customFieldContactInput,
	customFieldReferenceInput,
	customFieldPeopleInput,
	customFieldEntitiesInput,
	customFieldProjectsInput,
	customFieldContactsInput,
	customFieldReferencesInput,
]);
const customFieldRecordInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z
		.string()
		.optional()
		.describe(
			'Name of the custom field (allowed in timelineFields and records.',
		),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	replace: z
		.boolean()
		.optional()
		.describe(
			'replace the existing value instead of merging it in. Note that this is not applicable for team member updates where replace is always true.',
		),
	type: z.string().describe('type of the custom field'),
	value: z
		.array(customFieldInput)
		.nullable()
		.describe('Array of fields in the record'),
});
const timelineFieldInput = z.union([
	customFieldTextInput,
	customFieldKeywordInput,
	customFieldKeywordsInput,
	customFieldBooleanInput,
	customFieldDateInput,
	customFieldDateTimeInput,
	customFieldNumberInput,
	customFieldDecimalInput,
	customFieldCurrencyInput,
	customFieldRangeInput,
	customFieldDatesInput,
	customFieldDateTimesInput,
	customFieldCounterInput,
	customFieldAccumulatorInput,
	customFieldRecordInput,
	customFieldRecordsInput,
	customFieldObjectInput,
	customFieldObjectsInput,
	customFieldPersonInput,
	customFieldEntityInput,
	customFieldProjectInput,
	customFieldContactInput,
	customFieldReferenceInput,
	customFieldPeopleInput,
	customFieldEntitiesInput,
	customFieldProjectsInput,
	customFieldContactsInput,
	customFieldReferencesInput,
]);
const contactEmailInput = z.strictObject({
	value: z.string().describe('The email address'),
	work: z.boolean().optional().describe('Whether this is a work address'),
	home: z
		.boolean()
		.optional()
		.describe('Whether this is a personal/home address'),
	preferred: z
		.boolean()
		.optional()
		.describe('Make this the preferred email address'),
	archived: z.boolean().optional().describe('Archive this email address'),
	type: z
		.enum(['work', 'home', 'bulk'])
		.optional()
		.describe(
			'an alternative to work/home fields when submitting records to cloze',
		),
});
const contactPhoneInput = z.strictObject({
	value: z.string().describe('The phone number'),
	work: z.boolean().optional().describe('Whether this is a work number'),
	home: z
		.boolean()
		.optional()
		.describe('Whether this is a personal/home number'),
	mobile: z.boolean().optional().describe('Whether this is a mobile number'),
	preferred: z
		.boolean()
		.optional()
		.describe('Make this the preferred phone number'),
	archived: z.boolean().optional().describe('Archive this phone number'),
	type: z
		.enum(['work', 'home', 'mobile'])
		.optional()
		.describe(
			'an alternative to work/home/mobile fields when submitting records to cloze',
		),
});
const contactFaxInput = z.strictObject({
	value: z.string().describe('The fax number'),
	work: z.boolean().optional().describe('Whether this is a work number'),
	home: z
		.boolean()
		.optional()
		.describe('Whether this is a personal/home number'),
	archived: z.boolean().optional().describe('Archive this fax number'),
	type: z
		.enum(['work', 'home'])
		.optional()
		.describe(
			'an alternative to work/home fields when submitting records to cloze',
		),
});
const contactAddressInput = z.strictObject({
	street: z.string().optional().describe('Street number and street name'),
	suite: z.string().optional().describe('Suite number'),
	pobox: z.string().optional().describe('P.O. Box'),
	city: z.string().optional().describe('City name'),
	region: z.string().optional().describe('Region / State'),
	country: z.string().optional().describe('Country name'),
	postcode: z.string().optional().describe('Postal code or Zip code'),
	mlsid: z
		.string()
		.optional()
		.describe('Used if this address represents a MLS-listed property'),
	work: z.boolean().optional().describe('Whether this is a work address'),
	home: z
		.boolean()
		.optional()
		.describe('Whether this is a personal/home address'),
	preferred: z
		.boolean()
		.optional()
		.describe('Make this the preferred postal address'),
	archived: z.boolean().optional().describe('Archive this postal address'),
	type: z
		.enum(['work', 'home'])
		.optional()
		.describe(
			'an alternative to work/home fields when submitting records to cloze',
		),
	latitude: z
		.number()
		.optional()
		.describe('The latitude of this address (in decimal degrees)'),
	longitude: z
		.number()
		.optional()
		.describe('The longitude of this address (in decimal degrees)'),
	formatted: z
		.string()
		.optional()
		.describe(
			"Fully formatted address (only used, when importing, if separate fields aren't available)",
		),
});
const contactSocialInput = z.strictObject({
	type: z
		.enum([
			'aboutme',
			'angellist',
			'facebook',
			'flickr',
			'foursquare',
			'github',
			'instagram',
			'linkedin',
			'medium',
			'meetup',
			'pinterest',
			'plancast',
			'quora',
			'reddit',
			'snapchat',
			'tiktok',
			'twitter',
			'whatsapp',
			'xing',
			'youtube',
		])
		.optional()
		.describe('type of the social profile'),
	value: z.string().describe('The social profile handle'),
	work: z
		.boolean()
		.optional()
		.describe('Whether this is a business social profile'),
	home: z
		.boolean()
		.optional()
		.describe('Whether this is a personal social profile'),
	archived: z.boolean().optional().describe('Archive this social profile'),
});
const appLinkInput = z.strictObject({
	label: z.string().optional().describe('App Link name'),
	url: z
		.string()
		.optional()
		.describe('URL to view the item in the other application'),
	source: z.string().describe('App Domain Name (e.g. na16.salesforce.com)'),
	uniqueid: z
		.string()
		.describe(
			"Unique Id within the source (e.g. Salesforce's key). The combination of the source and uniqueid will be used to locate and merge equivalent relations.",
		),
	archived: z.boolean().optional().describe('Archive this app link'),
});
const contactURLInput = z.strictObject({
	name: z.string().optional().describe('Name of this url'),
	address: z.string().describe('The url for this contact'),
	archived: z.boolean().optional().describe('Archive this website'),
	preferred: z.boolean().optional().describe('Make this the preferred url'),
});
const jobInput = z.strictObject({
	organization: z.string().describe('The name of the organization'),
	title: z
		.string()
		.optional()
		.describe('The job title within the organization'),
	archived: z.boolean().optional().describe('Archive this job'),
});
const linkedCompanyInput = z.strictObject({
	syncKey: z
		.string()
		.optional()
		.describe(
			'Internal Cloze database primary key. Note that the syncKey for the same company may change over time as records are merged.',
		),
	portableId: id
		.optional()
		.describe(
			'A portable ID can be used to find the equivalent company across user accounts, or stored and used to retrieve the company later even if the company is merged and its syncKey changes.',
		),
	uniqueids: z
		.array(z.string())
		.optional()
		.describe('Array of opaque unique identifiers for this company.'),
	name: z.string().optional().describe('name of the company'),
	description: z.string().optional().describe('description of the company'),
	industry: z.string().optional().describe('Industry the company belongs to'),
	businessSize: z
		.string()
		.optional()
		.describe('Size of the business (e.g. revenue range)'),
	employees: z
		.string()
		.optional()
		.describe('Range of number of employees (e.g. 10-100)'),
	headline: z.string().optional().describe('headline for the company'),
	picture: z
		.string()
		.optional()
		.describe('publicly accessible https url of a picture of the company'),
	stage: z
		.enum(['lead', 'future', 'current', 'past', 'out'])
		.optional()
		.describe(
			'stage of the company: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
		),
	segment: z.string().optional().describe('segment of the company.'),
	step: z.string().optional().describe('Unique Id of Next Step'),
	defaultStage: z
		.enum(['lead', 'future', 'current', 'past', 'out'])
		.optional()
		.describe(
			'set stage of the company if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
		),
	defaultSegment: z
		.string()
		.optional()
		.describe('set segment of the company if not already set.'),
	defaultStep: z
		.string()
		.optional()
		.describe('set Unique Id of Next Step if not already set'),
	country: z.string().optional().describe('Country of the company'),
	location: z.string().optional().describe('Location of the company'),
	locale: z
		.string()
		.optional()
		.describe(
			"The company's preferred language locale (Unicode CLDR or BCP 47)",
		),
	archived: z
		.boolean()
		.optional()
		.describe(
			'Force this company to be archived (true) or unarchived (false) if possible',
		),
	atAGlanceNotes: z
		.string()
		.optional()
		.describe('At a Glance Notes for the company'),
	notes: z.string().optional().describe('About Notes for the company'),
	assignTo: z
		.string()
		.optional()
		.describe('Assign this company to this team member'),
	defaultAssignTo: z
		.string()
		.optional()
		.describe(
			'Assign this company to this team member if not currently assigned',
		),
	keywords: z
		.array(z.string())
		.optional()
		.describe('Array of keywords, tags, or labels'),
	domains: z.array(z.string()).optional().describe('Array of domain names'),
	emails: z
		.array(contactEmailInput)
		.optional()
		.describe('Array of email addresses'),
	phones: z
		.array(contactPhoneInput)
		.optional()
		.describe('Array of phone numbers'),
	faxes: z.array(contactFaxInput).optional().describe('Array of fax numbers'),
	addresses: z
		.array(contactAddressInput)
		.optional()
		.describe('Array of postal addresses'),
	socials: z
		.array(contactSocialInput)
		.optional()
		.describe('Array of social handles'),
	customFields: z
		.array(customFieldInput)
		.optional()
		.describe('Array of custom fields'),
	appLinks: z
		.array(appLinkInput)
		.optional()
		.describe('Array of App Links (at least one is required)'),
	urls: z.array(contactURLInput).optional().describe('Array of URLs'),
	splitAt: z
		.string()
		.optional()
		.describe(
			'Split keywords, tags, labels, and pick list values in a custom way.',
		),
	dateFormat: z
		.enum(['us', 'international'])
		.optional()
		.describe(
			'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
		),
	dryrun: z
		.boolean()
		.optional()
		.describe('Run all validation but do not create/update the record'),
	skipWithoutIds: z
		.boolean()
		.optional()
		.describe(
			'Silently skip this record if there are no unique identifiers available',
		),
});
const BasicResponse = z.looseObject({
	errorcode: number.nullish(),
	message: z.string().nullish(),
});
const contentCustomFieldInput = z.strictObject({
	id: id.describe('Unique Id of the custom field'),
	name: z.string().optional().describe('Optional name for the custom field'),
	type: z
		.enum([
			'text',
			'keyword',
			'keywords',
			'boolean',
			'date',
			'datetime',
			'number',
			'decimal',
			'currency',
			'range',
			'person',
			'people',
			'entity',
			'entities',
			'contact',
			'contacts',
			'project',
			'projects',
			'reference',
			'references',
			'dates',
			'datetimes',
			'record',
			'records',
			'counter',
			'accumulator',
		])
		.describe('type of the custom field'),
	value: value.optional().describe('value of the custom field'),
	min: z
		.number()
		.optional()
		.describe('for range custom fields, this is the minimum value'),
	max: z
		.number()
		.optional()
		.describe('for range custom fields, this is the maximum value'),
	private: z
		.boolean()
		.optional()
		.describe('never share the value across users'),
	unit: z.string().optional().describe('Unit of measure.'),
});
const contactFormAddressInput = z.strictObject({
	street: z.string().optional().describe('Street number and street name'),
	suite: z.string().optional().describe('Suite number'),
	city: z.string().optional().describe('City name'),
	region: z.string().optional().describe('Region / State'),
	country: z.string().optional().describe('Country name'),
	postcode: z.string().optional().describe('Postal code or Zip code'),
	formatted: z
		.string()
		.optional()
		.describe(
			"Fully formatted address (only used, when importing, if separate fields aren't available)",
		),
});
const FormResponse = z.looseObject({
	errorcode: number.nullish(),
	message: z.string().nullish(),
	timelineNoteId: number.nullish(),
});
const CompanyRef = z.looseObject({
	syncKey: z.string().nullish(),
	portableId: number.nullish(),
	uniqueids: z.array(z.string()).nullish(),
	account: z.string().nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	industry: z.string().nullish(),
	businessSize: z.string().nullish(),
	employees: z.string().nullish(),
	headline: z.string().nullish(),
	picture: z.string().nullish(),
	pictures: z.array(PictureRef).nullish(),
	stage: z.string().nullish(),
	segment: z.string().nullish(),
	step: z.string().nullish(),
	defaultStage: z.string().nullish(),
	defaultSegment: z.string().nullish(),
	defaultStep: z.string().nullish(),
	country: z.string().nullish(),
	location: z.string().nullish(),
	locale: z.string().nullish(),
	archived: z.boolean().nullish(),
	atAGlanceNotes: z.string().nullish(),
	notes: z.string().nullish(),
	shareTo: z.string().nullish(),
	shareTimeline: z.boolean().nullish(),
	assignTo: z.string().nullish(),
	defaultAssignTo: z.string().nullish(),
	node: z.string().nullish(),
	defaultNode: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	domains: z.array(z.string()).nullish(),
	emails: z.array(ContactEmail).nullish(),
	phones: z.array(ContactPhone).nullish(),
	faxes: z.array(ContactFax).nullish(),
	addresses: z.array(ContactAddress).nullish(),
	socials: z.array(ContactSocial).nullish(),
	customFields: z.array(value).nullish(),
	appLinks: z.array(AppLink).nullish(),
	urls: z.array(ContactURL).nullish(),
	splitAt: z.string().nullish(),
	dateFormat: z.string().nullish(),
	dryrun: z.boolean().nullish(),
	skipWithoutIds: z.boolean().nullish(),
});
const ProjectRef = z.looseObject({
	syncKey: z.string().nullish(),
	portableId: number.nullish(),
	uniqueids: z.array(z.string()).nullish(),
	account: z.string().nullish(),
	name: z.string().nullish(),
	summary: z.string().nullish(),
	grade: number.nullish(),
	pictures: z.array(PictureRef).nullish(),
	allpictures: z.boolean().nullish(),
	stage: z.string().nullish(),
	segment: z.string().nullish(),
	step: z.string().nullish(),
	defaultStage: z.string().nullish(),
	defaultSegment: z.string().nullish(),
	defaultStep: z.string().nullish(),
	recycleStage: z.boolean().nullish(),
	recycleSegment: z.boolean().nullish(),
	node: z.string().nullish(),
	defaultNode: z.string().nullish(),
	campaignId: number.nullish(),
	projectTeam: z.array(z.string()).nullish(),
	archived: z.boolean().nullish(),
	atAGlanceNotes: z.string().nullish(),
	notes: z.string().nullish(),
	createdDate: z.string().nullish(),
	startDate: z.string().nullish(),
	pendingDate: z.string().nullish(),
	endDate: z.string().nullish(),
	keywords: z.array(z.string()).nullish(),
	customFields: z.array(value).nullish(),
	addresses: z.array(ContactAddress).nullish(),
	appLinks: z.array(AppLink).nullish(),
	splitAt: z.string().nullish(),
	dateFormat: z.string().nullish(),
	dryrun: z.boolean().nullish(),
	skipWithoutIds: z.boolean().nullish(),
	forceCreate: z.boolean().nullish(),
	clientpeople: z.array(LinkedPerson).nullish(),
	partnerpeople: z.array(LinkedPerson).nullish(),
	clientcompanies: z.array(LinkedCompany).nullish(),
	partnercompanies: z.array(LinkedCompany).nullish(),
});
const pictureRefInput = z.strictObject({
	url: z.string().describe('URL of the picture'),
	type: z.string().optional().describe('MIME type of the picture'),
	priority: z
		.number()
		.optional()
		.describe(
			'Priority of the picture. 0 is the highest priority (i.e. 1 is higher priority than 5).',
		),
	preferred: z
		.boolean()
		.optional()
		.describe('Make this the preferred picture.'),
});
const linkedPersonInput = z.strictObject({
	syncKey: z
		.string()
		.optional()
		.describe(
			'Internal Cloze database primary key. Note that the syncKey for the same person may change over time as records are merged.',
		),
	portableId: id
		.optional()
		.describe(
			'A portable ID can be used to find the equivalent person across user accounts, or stored and used to retrieve the person later even if the person is merged and...',
		),
	uniqueids: z
		.array(z.string())
		.optional()
		.describe('Array of opaque unique identifiers for this person.'),
	name: z.string().optional().describe('full name of the person'),
	first: z.string().optional().describe('first name of the person'),
	middle: z.string().optional().describe('middle name of the person'),
	last: z.string().optional().describe('last name of the person'),
	headline: z.string().optional().describe('headline for the person'),
	household: z.string().optional().describe('household for the person'),
	picture: z
		.string()
		.optional()
		.describe('publicly accessible https url of a picture of the person'),
	private: z
		.boolean()
		.optional()
		.describe('whether the person is marked private'),
	stage: z
		.enum(['lead', 'future', 'current', 'past', 'out'])
		.optional()
		.describe(
			'stage of the person: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
		),
	segment: z.string().optional().describe('segment of the person.'),
	step: z.string().optional().describe('Unique Id of Next Step'),
	defaultStage: z
		.enum(['lead', 'future', 'current', 'past', 'out'])
		.optional()
		.describe(
			'set stage of the person if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
		),
	defaultSegment: z
		.string()
		.optional()
		.describe('set segment of the person if not already set.'),
	defaultStep: z
		.string()
		.optional()
		.describe('set Unique Id of Next Step if not already set'),
	recycleStage: z
		.boolean()
		.optional()
		.describe(
			'If the person being modified is in a Done stage such as Inactive or Done, set the stage to the defaultStage value',
		),
	recycleSegment: z
		.boolean()
		.optional()
		.describe(
			'If the person being modified is in a Done stage such as Inactive or Done, set the stage to the defaultStage value',
		),
	country: z.string().optional().describe('Country of the person'),
	location: z.string().optional().describe('Location of the person'),
	locale: z
		.string()
		.optional()
		.describe(
			"The person's preferred language locale (Unicode CLDR or BCP 47)",
		),
	gender: z.string().optional().describe('Gender of the person'),
	formality: z
		.enum(['formal', 'informal'])
		.optional()
		.describe('whether this person should be greeted formally or informally'),
	birthday: z
		.string()
		.optional()
		.describe('Birthday of the person (yyyy-MM-dd format)'),
	replaceIdentity: z
		.enum(['replace', 'merge', 'safe'])
		.optional()
		.describe(
			'Replace or merge all identity fields (name, first, last, gender, formality, and birthday) with provided values (replace includes blank) instead of merging them when safe',
		),
	archived: z
		.boolean()
		.optional()
		.describe(
			'Force this person to be archived (true) or unarchived (false) if possible',
		),
	atAGlanceNotes: z
		.string()
		.optional()
		.describe('At a Glance Notes for the person'),
	notes: z.string().optional().describe('About Notes for the person'),
	timelineNotes: z
		.array(z.string())
		.optional()
		.describe(
			'Array of notes added to the timeline (with the date being the date they were imported)',
		),
	timelineStyle: z
		.enum(['note', 'event', 'call', 'text'])
		.optional()
		.describe('Style of the timeline note (default is "note")'),
	timelineTemplate: z
		.string()
		.optional()
		.describe('Template for timeline notes (if any)'),
	timelineRe: z
		.array(timelineRelationRefInput)
		.optional()
		.describe(
			'Array of people, companies, or projects to add as references to the timelineNotes',
		),
	timelineFields: z
		.array(timelineFieldInput)
		.optional()
		.describe('Array of custom fields to add to the timeline notes'),
	assignTo: z
		.string()
		.optional()
		.describe(
			'Assign this person to this team member. To do this, the user must have permission to import team data and view and edit team contacts and deals.',
		),
	defaultAssignTo: z
		.string()
		.optional()
		.describe(
			'Assign this person to this team member if not currently assigned',
		),
	bucket: z
		.string()
		.optional()
		.describe(
			'For importing from systems with ad-hoc organization, attempt to map this field to stage, segment, and tags as appropriate',
		),
	keywords: z
		.array(z.string())
		.optional()
		.describe('Array of keywords, tags, or labels'),
	emails: z
		.array(contactEmailInput)
		.optional()
		.describe('Array of email addresses'),
	phones: z
		.array(contactPhoneInput)
		.optional()
		.describe('Array of phone numbers'),
	faxes: z.array(contactFaxInput).optional().describe('Array of fax numbers'),
	addresses: z
		.array(contactAddressInput)
		.optional()
		.describe('Array of postal addresses'),
	socials: z
		.array(contactSocialInput)
		.optional()
		.describe('Array of social handles'),
	customFields: z
		.array(customFieldInput)
		.optional()
		.describe('Array of custom fields'),
	appLinks: z
		.array(appLinkInput)
		.optional()
		.describe('Array of App Links (at least one is required)'),
	urls: z.array(contactURLInput).optional().describe('Array of URLs'),
	workHistory: z.array(jobInput).optional().describe('Array of jobs.'),
	companies: z
		.array(linkedCompanyInput)
		.optional()
		.describe(
			'Create or update one or more companies and link this person to them',
		),
	splitAt: z
		.string()
		.optional()
		.describe(
			'Split keywords, tags, labels, and pick list values in a custom way.',
		),
	dateFormat: z
		.enum(['us', 'international'])
		.optional()
		.describe(
			'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
		),
	dryrun: z
		.boolean()
		.optional()
		.describe('Run all validation but do not create/update the record'),
	skipWithoutIds: z
		.boolean()
		.optional()
		.describe(
			'Silently skip this record if there are no unique identifiers available',
		),
	stripAliases: z
		.boolean()
		.optional()
		.describe(
			'Strip aliases from emails when the email includes a plus (+) or pound () character',
		),
	reason: z
		.string()
		.optional()
		.describe('Identify the source of the import record.'),
});
const recipientRefInput = z.strictObject({
	name: z.string().optional().describe('Name of this recipient'),
	value: z.string().describe('Identifier of this recipient.'),
	role: z
		.enum(['to', 'cc', 'bcc', 'from'])
		.optional()
		.describe('Role of this recipient in the communication'),
});
const contentLinkInput = z.strictObject({
	title: z.string().optional().describe('Title for this link'),
	value: z.string().describe('Link to include with the URL'),
	mimeType: z
		.string()
		.optional()
		.describe('MIME type for this link (e.g. "application/pdf")'),
	displayType: z
		.enum(['link', 'attachment'])
		.optional()
		.describe('Show as an attachment or link'),
});
const messageKeyRefInput = z.strictObject({
	key: z.string().describe('Key of the message'),
	changed: z
		.number()
		.int()
		.optional()
		.describe(
			"If you're caching messages and already cached the message, this is the change date of the message in your cache.",
		),
});
const RecipientRef = z.looseObject({
	name: z.string().nullish(),
	value: z.string().nullish(),
	role: z.string().nullish(),
});
const ContentCustomField = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	value: value.optional(),
	min: number.nullish(),
	max: number.nullish(),
	private: z.boolean().nullish(),
	unit: z.string().nullish(),
});
const ContentLink = z.looseObject({
	title: z.string().nullish(),
	value: z.string().nullish(),
	mimeType: z.string().nullish(),
	displayType: z.string().nullish(),
});
const MessageRef = z.looseObject({
	account: z.string().nullish(),
	key: z.string().nullish(),
	changed: number.nullish(),
	date: number.nullish(),
	name: z.string().nullish(),
	from: z.string().nullish(),
	style: z.string().nullish(),
	threadid: z.string().nullish(),
	recipients: z.array(RecipientRef).nullish(),
	references: z.array(RelationRef).nullish(),
	subject: z.string().nullish(),
	preview: z.string().nullish(),
	body: z.string().nullish(),
	bodytype: z.string().nullish(),
	template: z.string().nullish(),
	customFields: z.array(ContentCustomField).nullish(),
	due: number.nullish(),
	duration: number.nullish(),
	location: z.string().nullish(),
	outcome: z.string().nullish(),
	direction: z.string().nullish(),
	measureas: z.string().nullish(),
	links: z.array(ContentLink).nullish(),
	channelIcon: z.string().nullish(),
	channelName: z.string().nullish(),
	update: z.boolean().nullish(),
	campaignId: number.nullish(),
	dateFormat: z.string().nullish(),
	dryrun: z.boolean().nullish(),
});
const TeamMember = z.looseObject({
	name: z.string().nullish(),
	email: z.string().nullish(),
});
const TeamRole = z.looseObject({
	id: number.nullish(),
	name: z.string().nullish(),
});
const SubTeamNode = z.looseObject({
	node: z.string().nullish(),
	fullPathLabel: z.string().nullish(),
	leafLabel: z.string().nullish(),
	depth: number.nullish(),
});
const keywordChangesInput = z.strictObject({
	add: z.array(z.string()).optional().describe('array of keywords to be added'),
	remove: z
		.array(z.string())
		.optional()
		.describe('array of keywords to be removed'),
});
const funnelQueryInput = z.strictObject({
	start: z
		.string()
		.optional()
		.describe(
			'Starting date of data requested, in utils.day YYYY-MM-DD format',
		),
	bounds: z
		.enum(['open', 'start'])
		.optional()
		.describe(
			'Specify if you are interested in pipelines that are still open this period from previous periods or pipelines that started this people.',
		),
	scale: z.enum(['year', 'quarter', 'month', 'week', 'day']).optional(),
	relative: z
		.number()
		.optional()
		.describe(
			'A relative number of time periods (versus the current period) to move back in time to.',
		),
	mode: z
		.enum(['step', 'segment', 'leadsource', 'user'])
		.optional()
		.describe('Specify how to rollup statistics.'),
	segment: z
		.string()
		.optional()
		.describe('The pipeline segment being queried.'),
	leadsegment: z
		.string()
		.optional()
		.describe(
			'When querying project pipelines, this is specified to indicate which lead segment to query in combination with the project segment.',
		),
	metrics: z
		.array(z.string())
		.optional()
		.describe('Array of metrics to return for the funnel'),
	leadsources: z
		.array(z.string())
		.optional()
		.describe('The lead source id to filter results with'),
	tag: z
		.string()
		.optional()
		.describe('Tag or custom field to filter results by.'),
	users: z
		.array(z.string())
		.optional()
		.describe('The user ids/login emails to filter results with'),
	submetrics: value
		.optional()
		.describe(
			'By specifying "mode" you can get results by user, step, or leadsource, however, there maybe times you want to get additional information.',
		),
});
const APISubscriptionUsage = z.looseObject({
	suspendReason: z.string().nullish(),
	lastSuccessfulSend: number.nullish(),
	lastSendAttempt: number.nullish(),
	successCount: number.nullish(),
	failCount: number.nullish(),
	suspendDate: number.nullish(),
	resumeDate: number.nullish(),
});
const APIFilter = z.looseObject({
	person: map.nullish(),
	changes: map.nullish(),
});
const SubscriptionRef = z.looseObject({
	uniqueid: z.string().nullish(),
	event: z.string().nullish(),
	target_url: z.string().nullish(),
	label: z.string().nullish(),
	client_type: z.string().nullish(),
	client_reference: z.string().nullish(),
	scope: z.string().nullish(),
	date: number.nullish(),
	ttl: number.nullish(),
	suspended: z.boolean().nullish(),
	usage: APISubscriptionUsage.nullish(),
	filters: z.array(APIFilter).nullish(),
});
const personFormRefInput = z.strictObject({
	account: z
		.string()
		.optional()
		.describe(
			"Use this to create/update the person in a different team member's account (if you have sufficient permissions).",
		),
	routes: z
		.array(value)
		.optional()
		.describe(
			'This allows the form to be submitted to multiple different accounts at the same time (each must have a unique value for account). Routes that are not configured will be silently ignored.',
		),
	name: z.string().optional().describe('full name of the person'),
	first: z.string().optional().describe('first name of the person'),
	last: z.string().optional().describe('last name of the person'),
	headline: z.string().optional().describe('headline for the person'),
	stage: z
		.enum(['lead', 'future', 'current', 'past', 'out'])
		.optional()
		.describe(
			'set stage of the person if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage In form submission,...',
		),
	segment: z
		.string()
		.optional()
		.describe('set segment of the person if not already set.'),
	country: z.string().optional().describe('Country of the person'),
	locale: z
		.string()
		.optional()
		.describe(
			"The person's preferred language locale (Unicode CLDR or BCP 47)",
		),
	gender: z.string().optional().describe('Gender of the person'),
	formality: z
		.enum(['formal', 'informal'])
		.optional()
		.describe('whether this person should be greeted formally or informally'),
	birthday: z
		.string()
		.optional()
		.describe('Birthday of the person (yyyy-MM-dd format)'),
	timelineNote: z
		.string()
		.optional()
		.describe(
			'Note to add to the timeline (with the date being the date this were imported)',
		),
	timelineNoteId: id
		.optional()
		.describe(
			'ID of the timeline note to update (if provided, will update existing note if resubmitted within 1d)',
		),
	timelineStyle: z
		.enum(['note', 'event', 'call', 'text'])
		.optional()
		.describe('Style of the timeline note (default is "event")'),
	timelineTemplate: z
		.string()
		.optional()
		.describe('Template for timeline note (if any)'),
	timelineRe: z
		.array(relationRefInput)
		.optional()
		.describe(
			'Array of people, companies, or projects to add as references to the timelineNotes',
		),
	timelineFields: z
		.array(contentCustomFieldInput)
		.optional()
		.describe('Array of custom fields to add to the timeline notes'),
	keywords: z
		.array(z.string())
		.optional()
		.describe('Array of keywords, tags, or labels'),
	email: z.string().optional().describe('Email address of the person'),
	phone: z.string().optional().describe('Phone number of the person'),
	address: contactFormAddressInput
		.optional()
		.describe(
			'Postal address of the person (their own address, not an address they are inquiring about)',
		),
	customFields: z
		.array(customFieldInput)
		.optional()
		.describe(
			'Array of custom fields to add structured data to timeline note and person',
		),
	dryrun: z
		.boolean()
		.optional()
		.describe('Run all validation but do not create/update the record'),
});

export const clozeEndpointInputSchemas = {
	'account.getProfile': z.strictObject({
		extended: z
			.boolean()
			.optional()
			.describe('Return extended profile information, including bio'),
	}),
	'account.listCustomFields': z.strictObject({
		relationtype: z
			.enum(['person', 'project', 'company'])
			.optional()
			.describe(
				'person, project, or company or empty for all relation type customizations',
			),
	}),
	'account.listPeopleStages': z.strictObject({}),
	'account.listProjectStages': z.strictObject({}),
	'account.listPeopleSegments': z.strictObject({}),
	'account.listProjectSegments': z.strictObject({}),
	'account.listSteps': z.strictObject({
		segment: z.string().optional().describe('optional segment name'),
		stage: z
			.string()
			.optional()
			.describe(
				'optional stage name, requires segment parameter to be provided if set',
			),
	}),
	'account.listViews': z.strictObject({}),
	'account.listKeywords': z.strictObject({
		limit: z
			.number()
			.int()
			.optional()
			.describe('Maximum number of tags to return'),
		type: z
			.enum(['person', 'company', 'project'])
			.optional()
			.describe('Get the tags for this type of relation'),
	}),
	'account.listRecipientLists': z.strictObject({}),
	'people.find': z.strictObject({
		pagesize: z
			.number()
			.int()
			.optional()
			.describe(
				'find and feed operations, limit on results per page or cursored operation, default 10, limit 1000 (10,000 in keysonly mode) For feed operations, set this on...',
			),
		pagenumber: z
			.number()
			.int()
			.optional()
			.describe(
				'find operation, page number to retrieve starting from 1, default 1',
			),
		countonly: z
			.boolean()
			.optional()
			.describe(
				'count but do not return all possible records that may be returned',
			),
		sort: z
			.union([
				z.enum([
					'lastchanged',
					'bestrelationship',
					'firstmet',
					'lasttalked',
					'wentquiet',
					'assigned',
					'duenext',
					'duepast',
					'first',
					'last',
					'nextstep',
					'distance',
					'value',
					'created',
					'start',
					'end',
					'name',
				]),
				z.string(),
			])
			.optional()
			.describe(
				'sort order: a standard facet, "number& " for a numeric custom field, or "date& " for a date custom field',
			),
		sortdir: z.enum(['asc', 'dec']).optional().describe('sort direction'),
		group: z.enum(['stage', 'subteam']).optional().describe('group order'),
		scope: z
			.string()
			.optional()
			.describe(
				'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
			),
		freeformquery: z
			.string()
			.optional()
			.describe(
				'Supports the same natural language query expressions that can be entered directly using the Cloze UI, or as a selected suggestion from the Cloze UI.',
			),
		stage: z
			.enum(['lead', 'future', 'current', 'past', 'out', 'none', 'any'])
			.optional()
			.describe('Stage of the person, project or company.'),
		segment: z
			.string()
			.optional()
			.describe('Segment of the person, project or company.'),
		step: z.string().optional().describe('Unique Id of Next Step.'),
		assignee: z
			.string()
			.optional()
			.describe(
				'email of assignee of the person, project or company, used for matching when assigned is true',
			),
		assigned: z
			.boolean()
			.optional()
			.describe('true if the person, project or company is assigned.'),
		format: z
			.boolean()
			.optional()
			.describe('Return formatted names and values for custom fields'),
	}),
	'people.get': z.strictObject({
		id: id.describe('Id of a person.'),
		team: z
			.boolean()
			.optional()
			.describe(
				'Identifies whether the team relation or local relation is to be retrieved or deleted',
			),
		format: z
			.boolean()
			.optional()
			.describe('Return formatted names and values for custom fields'),
	}),
	'people.getMany': z.strictObject({
		body: z.strictObject({
			uniqueids: z.array(z.string()).describe('Each is a person identifier.'),
			format: z
				.boolean()
				.optional()
				.describe('Return formatted names and values for custom fields'),
			team: z
				.boolean()
				.optional()
				.describe(
					'Identifies whether the team relation or local relation is to be retrieved or deleted',
				),
		}),
	}),
	'people.listChanges': z.strictObject({
		cursor: z.string().optional().describe('Cursor to next batch of results.'),
		keysonly: z
			.boolean()
			.optional()
			.describe(
				'return just the syncKey field - used to efficiently check for list of records that have not been deleted.',
			),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe(
				'find and feed operations, limit on results per page or cursored operation, default 10, limit 1000 (10,000 in keysonly mode) For feed operations, set this on...',
			),
		scope: z
			.string()
			.optional()
			.describe(
				'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
			),
		stage: z
			.enum(['lead', 'future', 'current', 'past', 'out', 'none', 'any'])
			.optional()
			.describe('Stage of the person, project or company.'),
		segment: z
			.string()
			.optional()
			.describe('Segment of the person, project or company.'),
		freeformquery: z
			.string()
			.optional()
			.describe(
				'Supports the same natural language query expressions that can be entered directly using the Cloze UI, or as a selected suggestion from the Cloze UI.',
			),
		modifiedafter: z
			.string()
			.optional()
			.describe('Set this on the initial request.'),
		includeauditedchanges: z
			.boolean()
			.optional()
			.describe(
				'Set this on the initial request, requests the API returns a _results_ field, an array of JSON objects. The _changes_ field provides access to audited changes that have occurred since the relation was last delivered by the feed API.',
			),
	}),
	'people.listTimeline': z.strictObject({ body: timelineQueryInput }),
	'people.create': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database primary key. Note that the syncKey for the same person may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent person across user accounts, or stored and used to retrieve the person later even if the person is merged and...',
				),
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Array of opaque unique identifiers for this person.'),
			name: z.string().optional().describe('full name of the person'),
			first: z.string().optional().describe('first name of the person'),
			middle: z.string().optional().describe('middle name of the person'),
			last: z.string().optional().describe('last name of the person'),
			headline: z.string().optional().describe('headline for the person'),
			household: z.string().optional().describe('household for the person'),
			picture: z
				.string()
				.optional()
				.describe('publicly accessible https url of a picture of the person'),
			private: z
				.boolean()
				.optional()
				.describe('whether the person is marked private'),
			stage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'stage of the person: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			segment: z.string().optional().describe('segment of the person.'),
			step: z.string().optional().describe('Unique Id of Next Step'),
			defaultStage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'set stage of the person if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			defaultSegment: z
				.string()
				.optional()
				.describe('set segment of the person if not already set.'),
			defaultStep: z
				.string()
				.optional()
				.describe('set Unique Id of Next Step if not already set'),
			recycleStage: z
				.boolean()
				.optional()
				.describe(
					'If the person being modified is in a Done stage such as Inactive or Done, set the stage to the defaultStage value',
				),
			recycleSegment: z
				.boolean()
				.optional()
				.describe(
					'If the person being modified is in a Done stage such as Inactive or Done, set the stage to the defaultStage value',
				),
			country: z.string().optional().describe('Country of the person'),
			location: z.string().optional().describe('Location of the person'),
			locale: z
				.string()
				.optional()
				.describe(
					"The person's preferred language locale (Unicode CLDR or BCP 47)",
				),
			gender: z.string().optional().describe('Gender of the person'),
			formality: z
				.enum(['formal', 'informal'])
				.optional()
				.describe(
					'whether this person should be greeted formally or informally',
				),
			birthday: z
				.string()
				.optional()
				.describe('Birthday of the person (yyyy-MM-dd format)'),
			replaceIdentity: z
				.enum(['replace', 'merge', 'safe'])
				.optional()
				.describe(
					'Replace or merge all identity fields (name, first, last, gender, formality, and birthday) with provided values (replace includes blank) instead of merging them when safe',
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Force this person to be archived (true) or unarchived (false) if possible',
				),
			atAGlanceNotes: z
				.string()
				.optional()
				.describe('At a Glance Notes for the person'),
			notes: z.string().optional().describe('About Notes for the person'),
			timelineNotes: z
				.array(z.string())
				.optional()
				.describe(
					'Array of notes added to the timeline (with the date being the date they were imported)',
				),
			timelineStyle: z
				.enum(['note', 'event', 'call', 'text'])
				.optional()
				.describe('Style of the timeline note (default is "note")'),
			timelineTemplate: z
				.string()
				.optional()
				.describe('Template for timeline notes (if any)'),
			timelineRe: z
				.array(timelineRelationRefInput)
				.optional()
				.describe(
					'Array of people, companies, or projects to add as references to the timelineNotes',
				),
			timelineFields: z
				.array(timelineFieldInput)
				.optional()
				.describe('Array of custom fields to add to the timeline notes'),
			assignTo: z
				.string()
				.optional()
				.describe(
					'Assign this person to this team member. To do this, the user must have permission to import team data and view and edit team contacts and deals.',
				),
			defaultAssignTo: z
				.string()
				.optional()
				.describe(
					'Assign this person to this team member if not currently assigned',
				),
			bucket: z
				.string()
				.optional()
				.describe(
					'For importing from systems with ad-hoc organization, attempt to map this field to stage, segment, and tags as appropriate',
				),
			keywords: z
				.array(z.string())
				.optional()
				.describe('Array of keywords, tags, or labels'),
			emails: z
				.array(contactEmailInput)
				.optional()
				.describe('Array of email addresses'),
			phones: z
				.array(contactPhoneInput)
				.optional()
				.describe('Array of phone numbers'),
			faxes: z
				.array(contactFaxInput)
				.optional()
				.describe('Array of fax numbers'),
			addresses: z
				.array(contactAddressInput)
				.optional()
				.describe('Array of postal addresses'),
			socials: z
				.array(contactSocialInput)
				.optional()
				.describe('Array of social handles'),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe('Array of custom fields'),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
			urls: z.array(contactURLInput).optional().describe('Array of URLs'),
			workHistory: z.array(jobInput).optional().describe('Array of jobs.'),
			companies: z
				.array(linkedCompanyInput)
				.optional()
				.describe(
					'Create or update one or more companies and link this person to them',
				),
			splitAt: z
				.string()
				.optional()
				.describe(
					'Split keywords, tags, labels, and pick list values in a custom way.',
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
			skipWithoutIds: z
				.boolean()
				.optional()
				.describe(
					'Silently skip this record if there are no unique identifiers available',
				),
			stripAliases: z
				.boolean()
				.optional()
				.describe(
					'Strip aliases from emails when the email includes a plus (+) or pound () character',
				),
			reason: z
				.string()
				.optional()
				.describe('Identify the source of the import record.'),
		}),
	}),
	'people.update': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database primary key. Note that the syncKey for the same person may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent person across user accounts, or stored and used to retrieve the person later even if the person is merged and...',
				),
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Array of opaque unique identifiers for this person.'),
			name: z.string().optional().describe('full name of the person'),
			first: z.string().optional().describe('first name of the person'),
			middle: z.string().optional().describe('middle name of the person'),
			last: z.string().optional().describe('last name of the person'),
			headline: z.string().optional().describe('headline for the person'),
			household: z.string().optional().describe('household for the person'),
			picture: z
				.string()
				.optional()
				.describe('publicly accessible https url of a picture of the person'),
			private: z
				.boolean()
				.optional()
				.describe('whether the person is marked private'),
			stage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'stage of the person: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			segment: z.string().optional().describe('segment of the person.'),
			step: z.string().optional().describe('Unique Id of Next Step'),
			defaultStage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'set stage of the person if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			defaultSegment: z
				.string()
				.optional()
				.describe('set segment of the person if not already set.'),
			defaultStep: z
				.string()
				.optional()
				.describe('set Unique Id of Next Step if not already set'),
			recycleStage: z
				.boolean()
				.optional()
				.describe(
					'If the person being modified is in a Done stage such as Inactive or Done, set the stage to the defaultStage value',
				),
			recycleSegment: z
				.boolean()
				.optional()
				.describe(
					'If the person being modified is in a Done stage such as Inactive or Done, set the stage to the defaultStage value',
				),
			country: z.string().optional().describe('Country of the person'),
			location: z.string().optional().describe('Location of the person'),
			locale: z
				.string()
				.optional()
				.describe(
					"The person's preferred language locale (Unicode CLDR or BCP 47)",
				),
			gender: z.string().optional().describe('Gender of the person'),
			formality: z
				.enum(['formal', 'informal'])
				.optional()
				.describe(
					'whether this person should be greeted formally or informally',
				),
			birthday: z
				.string()
				.optional()
				.describe('Birthday of the person (yyyy-MM-dd format)'),
			replaceIdentity: z
				.enum(['replace', 'merge', 'safe'])
				.optional()
				.describe(
					'Replace or merge all identity fields (name, first, last, gender, formality, and birthday) with provided values (replace includes blank) instead of merging them when safe',
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Force this person to be archived (true) or unarchived (false) if possible',
				),
			atAGlanceNotes: z
				.string()
				.optional()
				.describe('At a Glance Notes for the person'),
			notes: z.string().optional().describe('About Notes for the person'),
			timelineNotes: z
				.array(z.string())
				.optional()
				.describe(
					'Array of notes added to the timeline (with the date being the date they were imported)',
				),
			timelineStyle: z
				.enum(['note', 'event', 'call', 'text'])
				.optional()
				.describe('Style of the timeline note (default is "note")'),
			timelineTemplate: z
				.string()
				.optional()
				.describe('Template for timeline notes (if any)'),
			timelineRe: z
				.array(timelineRelationRefInput)
				.optional()
				.describe(
					'Array of people, companies, or projects to add as references to the timelineNotes',
				),
			timelineFields: z
				.array(timelineFieldInput)
				.optional()
				.describe('Array of custom fields to add to the timeline notes'),
			assignTo: z
				.string()
				.optional()
				.describe(
					'Assign this person to this team member. To do this, the user must have permission to import team data and view and edit team contacts and deals.',
				),
			defaultAssignTo: z
				.string()
				.optional()
				.describe(
					'Assign this person to this team member if not currently assigned',
				),
			bucket: z
				.string()
				.optional()
				.describe(
					'For importing from systems with ad-hoc organization, attempt to map this field to stage, segment, and tags as appropriate',
				),
			keywords: z
				.array(z.string())
				.optional()
				.describe('Array of keywords, tags, or labels'),
			emails: z
				.array(contactEmailInput)
				.optional()
				.describe('Array of email addresses'),
			phones: z
				.array(contactPhoneInput)
				.optional()
				.describe('Array of phone numbers'),
			faxes: z
				.array(contactFaxInput)
				.optional()
				.describe('Array of fax numbers'),
			addresses: z
				.array(contactAddressInput)
				.optional()
				.describe('Array of postal addresses'),
			socials: z
				.array(contactSocialInput)
				.optional()
				.describe('Array of social handles'),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe('Array of custom fields'),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
			urls: z.array(contactURLInput).optional().describe('Array of URLs'),
			workHistory: z.array(jobInput).optional().describe('Array of jobs.'),
			companies: z
				.array(linkedCompanyInput)
				.optional()
				.describe(
					'Create or update one or more companies and link this person to them',
				),
			splitAt: z
				.string()
				.optional()
				.describe(
					'Split keywords, tags, labels, and pick list values in a custom way.',
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
			skipWithoutIds: z
				.boolean()
				.optional()
				.describe(
					'Silently skip this record if there are no unique identifiers available',
				),
			stripAliases: z
				.boolean()
				.optional()
				.describe(
					'Strip aliases from emails when the email includes a plus (+) or pound () character',
				),
			reason: z
				.string()
				.optional()
				.describe('Identify the source of the import record.'),
		}),
	}),
	'people.submitForm': z.strictObject({
		body: z.strictObject({
			name: z.string().optional().describe('full name of the person'),
			first: z.string().optional().describe('first name of the person'),
			last: z.string().optional().describe('last name of the person'),
			headline: z.string().optional().describe('headline for the person'),
			stage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'set stage of the person if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage In form submission,...',
				),
			segment: z
				.string()
				.optional()
				.describe('set segment of the person if not already set.'),
			country: z.string().optional().describe('Country of the person'),
			locale: z
				.string()
				.optional()
				.describe(
					"The person's preferred language locale (Unicode CLDR or BCP 47)",
				),
			gender: z.string().optional().describe('Gender of the person'),
			formality: z
				.enum(['formal', 'informal'])
				.optional()
				.describe(
					'whether this person should be greeted formally or informally',
				),
			birthday: z
				.string()
				.optional()
				.describe('Birthday of the person (yyyy-MM-dd format)'),
			timelineNote: z
				.string()
				.optional()
				.describe(
					'Note to add to the timeline (with the date being the date this were imported)',
				),
			timelineNoteId: id
				.optional()
				.describe(
					'ID of the timeline note to update (if provided, will update existing note if resubmitted within 1d)',
				),
			timelineStyle: z
				.enum(['note', 'event', 'call', 'text'])
				.optional()
				.describe('Style of the timeline note (default is "event")'),
			timelineTemplate: z
				.string()
				.optional()
				.describe('Template for timeline note (if any)'),
			timelineRe: z
				.array(relationRefInput)
				.optional()
				.describe(
					'Array of people, companies, or projects to add as references to the timelineNotes',
				),
			timelineFields: z
				.array(contentCustomFieldInput)
				.optional()
				.describe('Array of custom fields to add to the timeline notes'),
			keywords: z
				.array(z.string())
				.optional()
				.describe('Array of keywords, tags, or labels'),
			email: z.string().optional().describe('Email address of the person'),
			phone: z.string().optional().describe('Phone number of the person'),
			address: contactFormAddressInput
				.optional()
				.describe(
					'Postal address of the person (their own address, not an address they are inquiring about)',
				),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe(
					'Array of custom fields to add structured data to timeline note and person',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
		}),
	}),
	'people.delete': z.strictObject({
		id: id.describe('Id of a person.'),
		team: z
			.boolean()
			.optional()
			.describe(
				'Identifies whether the team relation or local relation is to be retrieved or deleted',
			),
	}),
	'companies.find': z.strictObject({
		pagesize: z
			.number()
			.int()
			.optional()
			.describe(
				'find and feed operations, limit on results per page or cursored operation, default 10, limit 1000 (10,000 in keysonly mode) For feed operations, set this on...',
			),
		pagenumber: z
			.number()
			.int()
			.optional()
			.describe(
				'find operation, page number to retrieve starting from 1, default 1',
			),
		countonly: z
			.boolean()
			.optional()
			.describe(
				'count but do not return all possible records that may be returned',
			),
		sort: z
			.union([
				z.enum([
					'lastchanged',
					'bestrelationship',
					'firstmet',
					'lasttalked',
					'wentquiet',
					'assigned',
					'duenext',
					'duepast',
					'first',
					'last',
					'nextstep',
					'distance',
					'value',
					'created',
					'start',
					'end',
					'name',
				]),
				z.string(),
			])
			.optional()
			.describe(
				'sort order: a standard facet, "number& " for a numeric custom field, or "date& " for a date custom field',
			),
		sortdir: z.enum(['asc', 'dec']).optional().describe('sort direction'),
		group: z.enum(['stage', 'subteam']).optional().describe('group order'),
		scope: z
			.string()
			.optional()
			.describe(
				'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
			),
		freeformquery: z
			.string()
			.optional()
			.describe(
				'Supports the same natural language query expressions that can be entered directly using the Cloze UI, or as a selected suggestion from the Cloze UI.',
			),
		stage: z
			.enum(['lead', 'future', 'current', 'past', 'out', 'none', 'any'])
			.optional()
			.describe('Stage of the person, project or company.'),
		segment: z
			.string()
			.optional()
			.describe('Segment of the person, project or company.'),
		step: z.string().optional().describe('Unique Id of Next Step.'),
		assignee: z
			.string()
			.optional()
			.describe(
				'email of assignee of the person, project or company, used for matching when assigned is true',
			),
		assigned: z
			.boolean()
			.optional()
			.describe('true if the person, project or company is assigned.'),
		format: z
			.boolean()
			.optional()
			.describe('Return formatted names and values for custom fields'),
	}),
	'companies.get': z.strictObject({
		id: id.describe('Id of a company.'),
		team: z
			.boolean()
			.optional()
			.describe(
				'Identifies whether the team relation or local relation is to be retrieved or deleted',
			),
		format: z
			.boolean()
			.optional()
			.describe('Return formatted names and values for custom fields'),
	}),
	'companies.getMany': z.strictObject({
		body: z.strictObject({
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Each is a company identifier.'),
			format: z
				.boolean()
				.optional()
				.describe('Return formatted names and values for custom fields'),
			team: z
				.boolean()
				.optional()
				.describe(
					'Identifies whether the team relation or local relation is to be retrieved or deleted',
				),
		}),
	}),
	'companies.listChanges': z.strictObject({
		cursor: z.string().optional().describe('Cursor to next batch of results.'),
		keysonly: z
			.boolean()
			.optional()
			.describe(
				'return just the syncKey field - used to efficiently check for list of records that have not been deleted.',
			),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe(
				'find and feed operations, limit on results per page or cursored operation, default 10, limit 1000 (10,000 in keysonly mode) For feed operations, set this on...',
			),
		scope: z
			.string()
			.optional()
			.describe(
				'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
			),
		stage: z
			.enum(['lead', 'future', 'current', 'past', 'out', 'none', 'any'])
			.optional()
			.describe('Stage of the person, project or company.'),
		segment: z
			.string()
			.optional()
			.describe('Segment of the person, project or company.'),
		freeformquery: z
			.string()
			.optional()
			.describe(
				'Supports the same natural language query expressions that can be entered directly using the Cloze UI, or as a selected suggestion from the Cloze UI.',
			),
		modifiedafter: z
			.string()
			.optional()
			.describe('Set this on the initial request.'),
		includeauditedchanges: z
			.boolean()
			.optional()
			.describe(
				'Set this on the initial request, requests the API returns a _results_ field, an array of JSON objects. The _changes_ field provides access to audited changes that have occurred since the relation was last delivered by the feed API.',
			),
	}),
	'companies.listTimeline': z.strictObject({ body: timelineQueryInput }),
	'companies.create': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database primary key. Note that the syncKey for the same company may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent company across user accounts, or stored and used to retrieve the company later even if the company is merged and its syncKey changes.',
				),
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Array of opaque unique identifiers for this company.'),
			name: z.string().optional().describe('name of the company'),
			description: z.string().optional().describe('description of the company'),
			industry: z
				.string()
				.optional()
				.describe('Industry the company belongs to'),
			businessSize: z
				.string()
				.optional()
				.describe('Size of the business (e.g. revenue range)'),
			employees: z
				.string()
				.optional()
				.describe('Range of number of employees (e.g. 10-100)'),
			headline: z.string().optional().describe('headline for the company'),
			picture: z
				.string()
				.optional()
				.describe('publicly accessible https url of a picture of the company'),
			stage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'stage of the company: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			segment: z.string().optional().describe('segment of the company.'),
			step: z.string().optional().describe('Unique Id of Next Step'),
			defaultStage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'set stage of the company if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			defaultSegment: z
				.string()
				.optional()
				.describe('set segment of the company if not already set.'),
			defaultStep: z
				.string()
				.optional()
				.describe('set Unique Id of Next Step if not already set'),
			country: z.string().optional().describe('Country of the company'),
			location: z.string().optional().describe('Location of the company'),
			locale: z
				.string()
				.optional()
				.describe(
					"The company's preferred language locale (Unicode CLDR or BCP 47)",
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Force this company to be archived (true) or unarchived (false) if possible',
				),
			atAGlanceNotes: z
				.string()
				.optional()
				.describe('At a Glance Notes for the company'),
			notes: z.string().optional().describe('About Notes for the company'),
			assignTo: z
				.string()
				.optional()
				.describe('Assign this company to this team member'),
			defaultAssignTo: z
				.string()
				.optional()
				.describe(
					'Assign this company to this team member if not currently assigned',
				),
			keywords: z
				.array(z.string())
				.optional()
				.describe('Array of keywords, tags, or labels'),
			domains: z.array(z.string()).optional().describe('Array of domain names'),
			emails: z
				.array(contactEmailInput)
				.optional()
				.describe('Array of email addresses'),
			phones: z
				.array(contactPhoneInput)
				.optional()
				.describe('Array of phone numbers'),
			faxes: z
				.array(contactFaxInput)
				.optional()
				.describe('Array of fax numbers'),
			addresses: z
				.array(contactAddressInput)
				.optional()
				.describe('Array of postal addresses'),
			socials: z
				.array(contactSocialInput)
				.optional()
				.describe('Array of social handles'),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe('Array of custom fields'),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
			urls: z.array(contactURLInput).optional().describe('Array of URLs'),
			splitAt: z
				.string()
				.optional()
				.describe(
					'Split keywords, tags, labels, and pick list values in a custom way.',
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
			skipWithoutIds: z
				.boolean()
				.optional()
				.describe(
					'Silently skip this record if there are no unique identifiers available',
				),
		}),
	}),
	'companies.update': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database primary key. Note that the syncKey for the same company may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent company across user accounts, or stored and used to retrieve the company later even if the company is merged and its syncKey changes.',
				),
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Array of opaque unique identifiers for this company.'),
			name: z.string().optional().describe('name of the company'),
			description: z.string().optional().describe('description of the company'),
			industry: z
				.string()
				.optional()
				.describe('Industry the company belongs to'),
			businessSize: z
				.string()
				.optional()
				.describe('Size of the business (e.g. revenue range)'),
			employees: z
				.string()
				.optional()
				.describe('Range of number of employees (e.g. 10-100)'),
			headline: z.string().optional().describe('headline for the company'),
			picture: z
				.string()
				.optional()
				.describe('publicly accessible https url of a picture of the company'),
			stage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'stage of the company: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			segment: z.string().optional().describe('segment of the company.'),
			step: z.string().optional().describe('Unique Id of Next Step'),
			defaultStage: z
				.enum(['lead', 'future', 'current', 'past', 'out'])
				.optional()
				.describe(
					'set stage of the company if not already set: lead Lead stage future Potential stage current Active stage past Inactive stage out Lost stage',
				),
			defaultSegment: z
				.string()
				.optional()
				.describe('set segment of the company if not already set.'),
			defaultStep: z
				.string()
				.optional()
				.describe('set Unique Id of Next Step if not already set'),
			country: z.string().optional().describe('Country of the company'),
			location: z.string().optional().describe('Location of the company'),
			locale: z
				.string()
				.optional()
				.describe(
					"The company's preferred language locale (Unicode CLDR or BCP 47)",
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Force this company to be archived (true) or unarchived (false) if possible',
				),
			atAGlanceNotes: z
				.string()
				.optional()
				.describe('At a Glance Notes for the company'),
			notes: z.string().optional().describe('About Notes for the company'),
			assignTo: z
				.string()
				.optional()
				.describe('Assign this company to this team member'),
			defaultAssignTo: z
				.string()
				.optional()
				.describe(
					'Assign this company to this team member if not currently assigned',
				),
			keywords: z
				.array(z.string())
				.optional()
				.describe('Array of keywords, tags, or labels'),
			domains: z.array(z.string()).optional().describe('Array of domain names'),
			emails: z
				.array(contactEmailInput)
				.optional()
				.describe('Array of email addresses'),
			phones: z
				.array(contactPhoneInput)
				.optional()
				.describe('Array of phone numbers'),
			faxes: z
				.array(contactFaxInput)
				.optional()
				.describe('Array of fax numbers'),
			addresses: z
				.array(contactAddressInput)
				.optional()
				.describe('Array of postal addresses'),
			socials: z
				.array(contactSocialInput)
				.optional()
				.describe('Array of social handles'),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe('Array of custom fields'),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
			urls: z.array(contactURLInput).optional().describe('Array of URLs'),
			splitAt: z
				.string()
				.optional()
				.describe(
					'Split keywords, tags, labels, and pick list values in a custom way.',
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
			skipWithoutIds: z
				.boolean()
				.optional()
				.describe(
					'Silently skip this record if there are no unique identifiers available',
				),
		}),
	}),
	'companies.delete': z.strictObject({
		id: id.describe('Id of a company.'),
		team: z
			.boolean()
			.optional()
			.describe(
				'Identifies whether the team relation or local relation is to be retrieved or deleted',
			),
	}),
	'projects.find': z.strictObject({
		pagesize: z
			.number()
			.int()
			.optional()
			.describe(
				'find and feed operations, limit on results per page or cursored operation, default 10, limit 1000 (10,000 in keysonly mode) For feed operations, set this on...',
			),
		pagenumber: z
			.number()
			.int()
			.optional()
			.describe(
				'find operation, page number to retrieve starting from 1, default 1',
			),
		countonly: z
			.boolean()
			.optional()
			.describe(
				'count but do not return all possible records that may be returned',
			),
		sort: z
			.union([
				z.enum([
					'lastchanged',
					'bestrelationship',
					'firstmet',
					'lasttalked',
					'wentquiet',
					'assigned',
					'duenext',
					'duepast',
					'first',
					'last',
					'nextstep',
					'distance',
					'value',
					'created',
					'start',
					'end',
					'name',
				]),
				z.string(),
			])
			.optional()
			.describe(
				'sort order: a standard facet, "number& " for a numeric custom field, or "date& " for a date custom field',
			),
		sortdir: z.enum(['asc', 'dec']).optional().describe('sort direction'),
		group: z.enum(['stage', 'subteam']).optional().describe('group order'),
		scope: z
			.string()
			.optional()
			.describe(
				'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
			),
		freeformquery: z
			.string()
			.optional()
			.describe(
				'Supports the same natural language query expressions that can be entered directly using the Cloze UI, or as a selected suggestion from the Cloze UI.',
			),
		hidelostdone: value
			.optional()
			.describe('for projects hide lost/done projects'),
		stage: z
			.enum(['future', 'current', 'pending', 'won', 'lost', 'none', 'any'])
			.optional()
			.describe('Stage of the project.'),
		segment: z
			.string()
			.optional()
			.describe('Segment of the person, project or company.'),
		step: z.string().optional().describe('Unique Id of Next Step.'),
		assignee: z
			.string()
			.optional()
			.describe(
				'email of assignee of the person, project or company, used for matching when assigned is true',
			),
		assigned: z
			.boolean()
			.optional()
			.describe('true if the person, project or company is assigned.'),
		collaborator: z
			.string()
			.optional()
			.describe('email of project deal-team collaborator'),
		format: z
			.boolean()
			.optional()
			.describe('Return formatted names and values for custom fields'),
		grader: z
			.string()
			.optional()
			.describe('Id of a project to use to grade the result.'),
	}),
	'projects.get': z.strictObject({
		id: id.describe('Id of a project.'),
		team: z
			.boolean()
			.optional()
			.describe(
				'Identifies whether the team relation or local relation is to be retrieved or deleted',
			),
		format: z
			.boolean()
			.optional()
			.describe('Return formatted names and values for custom fields'),
		detailed: z.boolean().optional().describe('retrieve detailed information'),
		grader: z
			.string()
			.optional()
			.describe('Id of a project to use to grade the result.'),
	}),
	'projects.getMany': z.strictObject({
		body: z.strictObject({
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Each is a project identifier.'),
			format: z
				.boolean()
				.optional()
				.describe('Return formatted names and values for custom fields'),
			team: z
				.boolean()
				.optional()
				.describe(
					'Identifies whether the team relation or local relation is to be retrieved or deleted',
				),
			detailed: z
				.boolean()
				.optional()
				.describe('retrieve detailed information'),
			grader: z
				.string()
				.optional()
				.describe('Id of a project to use as a grade the results.'),
		}),
	}),
	'projects.listChanges': z.strictObject({
		cursor: z.string().optional().describe('Cursor to next batch of results.'),
		keysonly: z
			.boolean()
			.optional()
			.describe(
				'return just the syncKey field - used to efficiently check for list of records that have not been deleted.',
			),
		pagesize: z
			.number()
			.int()
			.optional()
			.describe(
				'find and feed operations, limit on results per page or cursored operation, default 10, limit 1000 (10,000 in keysonly mode) For feed operations, set this on...',
			),
		scope: z
			.string()
			.optional()
			.describe(
				'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
			),
		stage: z
			.enum(['future', 'current', 'pending', 'won', 'lost', 'none', 'any'])
			.optional()
			.describe('Stage of the project.'),
		segment: z
			.string()
			.optional()
			.describe('Segment of the person, project or company.'),
		freeformquery: z
			.string()
			.optional()
			.describe(
				'Supports the same natural language query expressions that can be entered directly using the Cloze UI, or as a selected suggestion from the Cloze UI.',
			),
		modifiedafter: z
			.string()
			.optional()
			.describe('Set this on the initial request.'),
		includeauditedchanges: z
			.boolean()
			.optional()
			.describe(
				'Set this on the initial request, requests the API returns a _results_ field, an array of JSON objects. The _changes_ field provides access to audited changes that have occurred since the relation was last delivered by the feed API.',
			),
	}),
	'projects.listTimeline': z.strictObject({ body: timelineQueryInput }),
	'projects.findSimilar': z.strictObject({
		body: z.strictObject({
			id: id.describe('Id of a project to get similar ones for.'),
			limit: z
				.number()
				.int()
				.optional()
				.describe('Maximum number of matches to return (1 to 25)'),
			stages: z
				.array(z.enum(['future', 'current', 'pending', 'won', 'lost']))
				.optional()
				.describe('Only include projects in these stages in the results'),
			team: z
				.boolean()
				.optional()
				.describe(
					'Identifies whether the team relation or local relation is to be retrieved or deleted',
				),
			format: z
				.boolean()
				.optional()
				.describe('Return formatted names and values for custom fields'),
			sort: z
				.union([
					z.enum([
						'lastchanged',
						'bestrelationship',
						'firstmet',
						'lasttalked',
						'wentquiet',
						'assigned',
						'duenext',
						'duepast',
						'first',
						'last',
						'nextstep',
						'distance',
						'value',
						'created',
						'start',
						'end',
						'name',
					]),
					z.string(),
				])
				.optional()
				.describe(
					'sort order: a standard facet, "number& " for a numeric custom field, or "date& " for a date custom field',
				),
			sortdir: z.enum(['asc', 'dec']).optional().describe('sort direction'),
			grader: z
				.string()
				.optional()
				.describe('Id of a project to use as a grade the results.'),
		}),
	}),
	'projects.getHistogram': z.strictObject({
		scope: z
			.string()
			.optional()
			.describe(
				'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
			),
		freeformquery: z
			.string()
			.optional()
			.describe(
				'Supports the same natural language query expressions that can be entered directly using the Cloze UI, or as a selected suggestion from the Cloze UI.',
			),
		field: z.string().describe('The field to generate the histogram for.'),
		step: z.number().int().describe('The step size of the histogram buckets.'),
		adaptive: z
			.boolean()
			.optional()
			.describe(
				'If true, the histogram buckets will be generated using an adaptively increasing bucket size.',
			),
	}),
	'projects.create': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database key used to keep this record in-sync with external systems. Note that the syncKey for the same project may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent project across user accounts, or stored and used to retrieve the project later even if the project is merged and its syncKey changes.',
				),
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Array of opaque unique identifiers for this project.'),
			name: z.string().optional().describe('name of the project or deal'),
			summary: z
				.string()
				.optional()
				.describe('summary description of the project or deal'),
			pictures: z
				.array(pictureRefInput)
				.optional()
				.describe(
					'Array of publicly accessible pictures for the project or deal',
				),
			allpictures: z
				.boolean()
				.optional()
				.describe(
					'if true, any picture(s) provided replace any previous picture(s)',
				),
			stage: z
				.enum(['future', 'current', 'pending', 'won', 'lost'])
				.optional()
				.describe(
					'stage of the project: future Potential stage current Active stage won Won or Done stage lost Lost stage',
				),
			segment: z.string().optional().describe('Segment of the project.'),
			step: z.string().optional().describe('Unique Id of Next Step'),
			defaultStage: z
				.enum(['future', 'current', 'pending', 'won', 'lost'])
				.optional()
				.describe(
					'set stage of the project if not already set: future Potential stage current Active stage won Won or Done stage lost Lost stage',
				),
			defaultSegment: z
				.string()
				.optional()
				.describe('Set segment of the project if not already set.'),
			defaultStep: z
				.string()
				.optional()
				.describe('set Unique Id of Next Step if not already set'),
			recycleStage: z
				.boolean()
				.optional()
				.describe(
					'If the project being modified is in a Done stage such as Won or Lost, set the stage to the defaultStage value',
				),
			recycleSegment: z
				.boolean()
				.optional()
				.describe(
					'If the project being modified is in a Done stage such as Won or Lost, set the stage to the defaultStage value',
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Force this project to be archived (true) or unarchived (false) if possible',
				),
			atAGlanceNotes: z
				.string()
				.optional()
				.describe('At a Glance Notes for the project'),
			notes: z.string().optional().describe('About Notes for the project'),
			createdDate: z.string().optional().describe('Date of project creation'),
			startDate: z
				.string()
				.optional()
				.describe(
					'Date project started (or will start) - i.e. when it moves to active stage',
				),
			pendingDate: z
				.string()
				.optional()
				.describe(
					'Date project became pending (or will become pending) - i.e. when it moves to pending stage',
				),
			endDate: z
				.string()
				.optional()
				.describe(
					'Date project became won, done, or lost or is planned to become won or done.',
				),
			keywords: z
				.array(z.string())
				.optional()
				.describe('Array of keywords, tags, or labels'),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe('Array of custom fields'),
			addresses: z
				.array(contactAddressInput)
				.optional()
				.describe(
					'Postal address related to this project or deal (typically only one)',
				),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
			splitAt: z
				.string()
				.optional()
				.describe(
					'Split keywords, tags, labels, and pick list values in a custom way.',
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
			skipWithoutIds: z
				.boolean()
				.optional()
				.describe(
					'Silently skip this record if there are no unique identifiers available',
				),
			forceCreate: z
				.boolean()
				.optional()
				.describe(
					'Create record when there are no unique identifiers available',
				),
			clientpeople: z
				.array(linkedPersonInput)
				.optional()
				.describe('Array of people that are clients for this project'),
			partnerpeople: z
				.array(linkedPersonInput)
				.optional()
				.describe('Array of people that are partners for this project'),
			clientcompanies: z
				.array(linkedCompanyInput)
				.optional()
				.describe('Array of companies that are clients for this project'),
			partnercompanies: z
				.array(linkedCompanyInput)
				.optional()
				.describe('Array of companies that are partners for this project'),
		}),
	}),
	'projects.update': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database key used to keep this record in-sync with external systems. Note that the syncKey for the same project may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent project across user accounts, or stored and used to retrieve the project later even if the project is merged and its syncKey changes.',
				),
			uniqueids: z
				.array(z.string())
				.optional()
				.describe('Array of opaque unique identifiers for this project.'),
			name: z.string().optional().describe('name of the project or deal'),
			summary: z
				.string()
				.optional()
				.describe('summary description of the project or deal'),
			pictures: z
				.array(pictureRefInput)
				.optional()
				.describe(
					'Array of publicly accessible pictures for the project or deal',
				),
			allpictures: z
				.boolean()
				.optional()
				.describe(
					'if true, any picture(s) provided replace any previous picture(s)',
				),
			stage: z
				.enum(['future', 'current', 'pending', 'won', 'lost'])
				.optional()
				.describe(
					'stage of the project: future Potential stage current Active stage won Won or Done stage lost Lost stage',
				),
			segment: z.string().optional().describe('Segment of the project.'),
			step: z.string().optional().describe('Unique Id of Next Step'),
			defaultStage: z
				.enum(['future', 'current', 'pending', 'won', 'lost'])
				.optional()
				.describe(
					'set stage of the project if not already set: future Potential stage current Active stage won Won or Done stage lost Lost stage',
				),
			defaultSegment: z
				.string()
				.optional()
				.describe('Set segment of the project if not already set.'),
			defaultStep: z
				.string()
				.optional()
				.describe('set Unique Id of Next Step if not already set'),
			recycleStage: z
				.boolean()
				.optional()
				.describe(
					'If the project being modified is in a Done stage such as Won or Lost, set the stage to the defaultStage value',
				),
			recycleSegment: z
				.boolean()
				.optional()
				.describe(
					'If the project being modified is in a Done stage such as Won or Lost, set the stage to the defaultStage value',
				),
			archived: z
				.boolean()
				.optional()
				.describe(
					'Force this project to be archived (true) or unarchived (false) if possible',
				),
			atAGlanceNotes: z
				.string()
				.optional()
				.describe('At a Glance Notes for the project'),
			notes: z.string().optional().describe('About Notes for the project'),
			createdDate: z.string().optional().describe('Date of project creation'),
			startDate: z
				.string()
				.optional()
				.describe(
					'Date project started (or will start) - i.e. when it moves to active stage',
				),
			pendingDate: z
				.string()
				.optional()
				.describe(
					'Date project became pending (or will become pending) - i.e. when it moves to pending stage',
				),
			endDate: z
				.string()
				.optional()
				.describe(
					'Date project became won, done, or lost or is planned to become won or done.',
				),
			keywords: z
				.array(z.string())
				.optional()
				.describe('Array of keywords, tags, or labels'),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe('Array of custom fields'),
			addresses: z
				.array(contactAddressInput)
				.optional()
				.describe(
					'Postal address related to this project or deal (typically only one)',
				),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
			splitAt: z
				.string()
				.optional()
				.describe(
					'Split keywords, tags, labels, and pick list values in a custom way.',
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
			skipWithoutIds: z
				.boolean()
				.optional()
				.describe(
					'Silently skip this record if there are no unique identifiers available',
				),
			forceCreate: z
				.boolean()
				.optional()
				.describe(
					'Create record when there are no unique identifiers available',
				),
			clientpeople: z
				.array(linkedPersonInput)
				.optional()
				.describe('Array of people that are clients for this project'),
			partnerpeople: z
				.array(linkedPersonInput)
				.optional()
				.describe('Array of people that are partners for this project'),
			clientcompanies: z
				.array(linkedCompanyInput)
				.optional()
				.describe('Array of companies that are clients for this project'),
			partnercompanies: z
				.array(linkedCompanyInput)
				.optional()
				.describe('Array of companies that are partners for this project'),
		}),
	}),
	'projects.delete': z.strictObject({
		id: id.describe('Id of a project.'),
		team: z
			.boolean()
			.optional()
			.describe(
				'Identifies whether the team relation or local relation is to be retrieved or deleted',
			),
	}),
	'timeline.createTodo': z.strictObject({
		body: z.strictObject({
			when: value
				.optional()
				.describe(
					'date stamp for either the done date or reminder (1 if "someday").',
				),
			done: z
				.boolean()
				.optional()
				.describe(
					'True if this To Do is already done or should be marked done',
				),
			uniqueid: z
				.string()
				.optional()
				.describe('A unique identifier for this To Do.'),
			subject: z.string().describe('Subject or description for this To Do'),
			preview: z
				.string()
				.optional()
				.describe(
					'Preview of the body (if not provided will be automatically created from the body).',
				),
			references: z
				.array(relationRefInput)
				.optional()
				.describe(
					'Array of people companies, and projects related to the To Do.',
				),
			assigner: z
				.string()
				.optional()
				.describe(
					'The Cloze user that is assigning the To Do This must be email addresses or other unique identifier of the user.',
				),
			assignee: z
				.string()
				.optional()
				.describe(
					'The Cloze user this To Do is being assigned to This must be email addresses or other unique identifier of the user. The user must have permission to view team members and import team data to do this.',
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
		}),
	}),
	'timeline.logCommunication': z.strictObject({
		body: z.strictObject({
			date: value
				.optional()
				.describe(
					'when the communcation actually happened (or when the meeting is scheduled for) Can be a string or a UTC timestamp in ms since the epoch.',
				),
			name: z
				.string()
				.optional()
				.describe(
					'the from name for this communication record (the name of the person initating the communication).',
				),
			from: z
				.string()
				.optional()
				.describe(
					'the from address for this communication record (the address of the person initating the communication).',
				),
			style: z
				.enum([
					'email',
					'call',
					'text',
					'meeting',
					'message',
					'inapp',
					'postal',
					'postal-bulk',
				])
				.optional()
				.describe(
					'Style of this communication (This controls both how it will be displayed in Cloze as well has how it will be analyzed for relationship scoring).',
				),
			threadid: z
				.string()
				.optional()
				.describe('A unique identifier describing the thread this belongs to.'),
			recipients: z
				.array(recipientRefInput)
				.optional()
				.describe(
					'Array of recipients of the communication (or attendees of calls or meetings).',
				),
			references: z
				.array(relationRefInput)
				.optional()
				.describe(
					'Array of people, companies, or projects related to the communication record.',
				),
			subject: z
				.string()
				.optional()
				.describe('Subject of the communication record.'),
			preview: z
				.string()
				.optional()
				.describe(
					'Preview of the body (if not provided will be automatically created from the body).',
				),
			body: z
				.string()
				.optional()
				.describe('Body text of the communication record'),
			bodytype: z
				.enum(['html', 'text'])
				.optional()
				.describe('Type of the body.'),
			template: z.string().optional().describe('Template for body (if any)'),
			customFields: z
				.array(contentCustomFieldInput)
				.optional()
				.describe('Array of custom fields'),
			due: value
				.optional()
				.describe('date stamp for reminder (1 if "someday").'),
			duration: z
				.number()
				.optional()
				.describe('For meetings and calls, this is the duration (in minutes)'),
			location: z
				.string()
				.optional()
				.describe('For meetings, this is the location of the meeting'),
			outcome: z
				.enum(['leftvm', 'noanwser', 'connected'])
				.optional()
				.describe('For calls, this is the outcome'),
			direction: z
				.enum(['inbound', 'outbound'])
				.optional()
				.describe('For calls and texts, this is the direction of the call'),
			measureas: z
				.string()
				.optional()
				.describe(
					'Classify the communication as the specified measure, e.g. "inquiry"',
				),
			links: z
				.array(contentLinkInput)
				.optional()
				.describe('Array of links to include with this communication'),
			channelIcon: z
				.string()
				.optional()
				.describe(
					'Set a custom icon for the communication item as a Font Awesome class',
				),
			channelName: z
				.string()
				.optional()
				.describe('Set a custom name for the type of item'),
			update: z
				.boolean()
				.optional()
				.describe(
					"Update the existing communication record if it's already been imported",
				),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
		}),
	}),
	'timeline.addContent': z.strictObject({
		body: z.strictObject({
			date: z
				.string()
				.optional()
				.describe('when the content should show up in the timeline.'),
			name: z
				.string()
				.optional()
				.describe(
					'the from name for this content record (the name of the person that created the content record)',
				),
			from: z
				.string()
				.optional()
				.describe(
					'the from address for this content record (the address of the person created the record).',
				),
			style: z
				.enum(['event', 'note', 'todo', 'file'])
				.optional()
				.describe(
					'Style of this content record (This controls both how it will be displayed in Cloze).',
				),
			update: z
				.boolean()
				.optional()
				.describe(
					"Update the existing event style record if it's already been imported",
				),
			uniqueid: z
				.string()
				.optional()
				.describe('A unique identifier for this content record.'),
			source: z
				.string()
				.optional()
				.describe(
					'The source that this content record originally came from (e.g. todoist.com).',
				),
			threadid: z
				.string()
				.optional()
				.describe('A unique identifier describing the thread this belongs to.'),
			references: z
				.array(relationRefInput)
				.optional()
				.describe(
					'Array of people, companies, or projects related to the communication record.',
				),
			subject: z
				.string()
				.optional()
				.describe('Subject of the communication record'),
			preview: z
				.string()
				.optional()
				.describe(
					'Preview of the body (if not provided will be automatically created from the body).',
				),
			body: z
				.string()
				.optional()
				.describe('Body text of the communication record'),
			bodytype: z
				.enum(['html', 'text'])
				.optional()
				.describe('Type of the body.'),
			template: z.string().optional().describe('Template for body (if any)'),
			customFields: z
				.array(contentCustomFieldInput)
				.optional()
				.describe('Array of custom fields'),
			due: z
				.string()
				.optional()
				.describe('date stamp for reminder (1 if "someday").'),
			links: z
				.array(contentLinkInput)
				.optional()
				.describe('Array of links to include with this communication'),
			channelIcon: z
				.string()
				.optional()
				.describe(
					'Set a custom icon for the content item as a Font Awesome class',
				),
			channelName: z
				.string()
				.optional()
				.describe('Set a custom name for the type of item'),
			dateFormat: z
				.enum(['us', 'international'])
				.optional()
				.describe(
					'For dates of the form 1/2/2021, this determines if they are parsed as US (month/day/year) or International (day/month/year) dates.',
				),
			dryrun: z
				.boolean()
				.optional()
				.describe('Run all validation but do not create/update the record'),
		}),
	}),
	'messages.getMany': z.strictObject({
		body: z.strictObject({
			messages: z.array(messageKeyRefInput),
			wait: z
				.number()
				.int()
				.min(0)
				.max(60000)
				.optional()
				.describe(
					'In the case messages need to be retrieved from a source, this is the maximum wait time in ms (default 5000).',
				),
		}),
	}),
	'messages.getBody': z.strictObject({
		body: z.strictObject({
			key: z
				.string()
				.describe('The key of the message to retrieve the body for'),
		}),
	}),
	'messages.listOpens': z.strictObject({
		from: z
			.number()
			.int()
			.optional()
			.describe('UTC ms timestamp for first message to retrieve'),
	}),
	'team.listMembers': z.strictObject({}),
	'team.listRoles': z.strictObject({}),
	'team.listNodes': z.strictObject({}),
	'team.updateMember': z.strictObject({
		body: z.strictObject({
			key: z.string().describe("the team member's user account email"),
			role: z
				.string()
				.optional()
				.describe(
					'the role label of the role to be applied to the team member',
				),
			node: z
				.string()
				.optional()
				.describe('the subteam node to be applied to the team member'),
			nodeByParts: z
				.array(z.string())
				.optional()
				.describe(
					'the subteam node to be applied to the team member, as an array of node path elements.',
				),
			secondaryNodes: z
				.array(z.string())
				.optional()
				.describe(
					'the additional nodes the team member can see; removes any previous secondary nodes',
				),
			visibleAt: z
				.array(z.string())
				.optional()
				.describe(
					'the additional nodes where the team member can be found; removes any previous visibleAt nodes',
				),
			customFields: z
				.array(customFieldInput)
				.optional()
				.describe(
					"array of custom fields to set in the member's personal profile",
				),
			keywords: keywordChangesInput
				.optional()
				.describe('arrays of keywords (aka tags) to be added or removed'),
		}),
	}),
	'analytics.queryMyActivity': z.strictObject({ body: map }),
	'analytics.queryTeamActivity': z.strictObject({ body: map }),
	'analytics.refreshTeamActivity': z.strictObject({
		tag: z
			.string()
			.optional()
			.describe('Tag that identifies which team members to update'),
		wait: z
			.string()
			.optional()
			.describe(
				'Amount of time (in ms) to wait for update to complete (default is 1 minute)',
			),
		skip: z
			.string()
			.optional()
			.describe(
				'Do not start an update, just return the most recent update date',
			),
	}),
	'analytics.queryProjects': z.strictObject({
		body: z.looseObject({
			mode: z
				.string()
				.optional()
				.describe('one of pipeline or active (default is pipeline)'),
		}),
	}),
	'analytics.queryLeads': z.strictObject({ body: map }),
	'analytics.queryFunnel': z.strictObject({
		body: z.strictObject({
			usertags: z
				.array(z.string())
				.optional()
				.describe('Array of user tags to filter users'),
			queries: z
				.record(z.string(), funnelQueryInput)
				.describe('map of Query definitions.'),
		}),
	}),
	'webhookSubscriptions.list': z.strictObject({}),
	'webhookSubscriptions.create': z.strictObject({
		body: z.strictObject({
			event: z
				.enum([
					'person.change',
					'project.change',
					'company.change',
					'person.audit.change',
					'project.audit.change',
					'company.audit.change',
					'message.change',
				])
				.optional()
				.describe('name of the event being subscribed to'),
			target_url: z
				.string()
				.optional()
				.describe('callback URL to be called by the Web hook'),
			label: z
				.string()
				.optional()
				.describe('human readable label for this subscription'),
			scope: z
				.string()
				.optional()
				.describe(
					'local, team, or a place in the team hierarchy such as hierarchy:/USA/West or hierarchy:/USA/.',
				),
			filters: value
				.optional()
				.describe('Which records and changes to report.'),
			client_type: z
				.string()
				.optional()
				.describe(
					'optional client or implementation information, e.g. "human" format means record fields are returned in the same values you’d normally see displayed in the UI.',
				),
			client_reference: z
				.string()
				.optional()
				.describe(
					'optional client provided name used to identify and reference subscriptions. Multiple subscribes using the same event name and client reference will replace existing an existing subscription of the same event name and client reference',
				),
			ttl: z
				.string()
				.optional()
				.describe(
					'optional subscription TTL. Lets you specify time to live for the subscription.',
				),
		}),
	}),
	'webhookSubscriptions.delete': z.strictObject({
		body: z.strictObject({
			event: z
				.string()
				.optional()
				.describe('name of the event being subscribed to'),
			uniqueid: z
				.string()
				.optional()
				.describe(
					'unique subscription identifier, this in conjunction with event name may be to unsubscribe.',
				),
			client_reference: z
				.string()
				.optional()
				.describe(
					'client subscription reference, if provided by subscribe, may be used in conjunction with event name to unsubscribe.',
				),
		}),
	}),
	'people.submitFormToAccounts': z
		.strictObject({ body: personFormRefInput })
		.refine(
			(v) => v.body.account !== undefined || v.body.routes !== undefined,
			{ message: 'Give an account or routes', path: ['body', 'account'] },
		),
	'people.share': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database primary key. Note that the syncKey for the same person may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent person across user accounts, or stored and used to retrieve the person later even if the person is merged and...',
				),
			account: z
				.string()
				.optional()
				.describe(
					'Use this to create/update the person in a different team member\'s account (if you have sufficient permissions). The value should be the email address of the team member, "team" to submit directly to the team, or the id of a configured lead management account.',
				),
			name: z.string().optional().describe('full name of the person'),
			shareTo: z
				.string()
				.optional()
				.describe(
					'Send a copy of this person to this team member. To do this, the user must have permission to import team data and view and edit team contacts and deals.',
				),
			shareTimeline: z
				.boolean()
				.optional()
				.describe(
					'Share the timeline for this person. May send the person to the team if it is not there already.',
				),
			node: z
				.string()
				.optional()
				.describe(
					'Hierarchy feature only. Share person with team and place hierarchy node. This is a node name e.g. /EU/FR/Paris, or Team name for top node.',
				),
			defaultNode: z
				.string()
				.optional()
				.describe(
					'Hierarchy feature only. Share person with team and place in hierarchy node if NOT currently placed. This is a node name e.g. /EU/FR/Paris, or Team name for top node.',
				),
			emails: z
				.array(contactEmailInput)
				.optional()
				.describe('Array of email addresses'),
			phones: z
				.array(contactPhoneInput)
				.optional()
				.describe('Array of phone numbers'),
		}),
	}),
	'people.startCampaign': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database primary key. Note that the syncKey for the same person may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent person across user accounts, or stored and used to retrieve the person later even if the person is merged and...',
				),
			name: z.string().optional().describe('full name of the person'),
			campaignId: id.describe(
				'Trigger the campaign matching this ID when processing the person',
			),
			emails: z
				.array(contactEmailInput)
				.optional()
				.describe('Array of email addresses'),
			phones: z
				.array(contactPhoneInput)
				.optional()
				.describe('Array of phone numbers'),
		}),
	}),
	'companies.share': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database primary key. Note that the syncKey for the same company may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent company across user accounts, or stored and used to retrieve the company later even if the company is merged and its syncKey changes.',
				),
			account: z
				.string()
				.optional()
				.describe(
					'Team administrators can use this to create the company in a different team member\'s account. This should be the email address of the team member. The user must be an administrator and have permission to import team data to do this. Set to "team" to import into the team.',
				),
			name: z.string().optional().describe('name of the company'),
			shareTo: z
				.string()
				.optional()
				.describe('Send a copy of this company to this team member'),
			shareTimeline: z
				.boolean()
				.optional()
				.describe(
					'Share the timeline for this person. May send the person to the team if it is not there already.',
				),
			node: z
				.string()
				.optional()
				.describe(
					'Hierarchy feature only. Share company with team and place in hierarchy node. This is a node name e.g. /EU/FR/Paris, or Team name for top node.',
				),
			defaultNode: z
				.string()
				.optional()
				.describe(
					'Hierarchy feature only. Share company with team and place in hierarchy node if NOT currently placed. This is a node name e.g. /EU/FR/Paris, or Team name for top node.',
				),
			domains: z.array(z.string()).optional().describe('Array of domain names'),
		}),
	}),
	'projects.share': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database key used to keep this record in-sync with external systems. Note that the syncKey for the same project may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent project across user accounts, or stored and used to retrieve the project later even if the project is merged and its syncKey changes.',
				),
			account: z
				.string()
				.optional()
				.describe(
					'Team administrators can use this to create the project in a different team member\'s account. This should be the email address of the team member. The user must be an administrator and have permission to import team data to do this. Set to "team" to import into the team.',
				),
			name: z.string().optional().describe('name of the project or deal'),
			node: z
				.string()
				.optional()
				.describe(
					'Hierarchy feature only. Share project with team and place hierarchy node. This is a node name e.g. /EU/FR/Paris, or Team name for top node.',
				),
			defaultNode: z
				.string()
				.optional()
				.describe(
					'Hierarchy feature only. Share project with team and place in hierarchy node if NOT currently placed. This is a node name e.g. /EU/FR/Paris, or Team name for top node.',
				),
			projectTeam: z
				.array(z.string())
				.optional()
				.describe(
					'List of team member email addresses to add a collaborators to the project',
				),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
		}),
	}),
	'projects.startCampaign': z.strictObject({
		body: z.strictObject({
			syncKey: z
				.string()
				.optional()
				.describe(
					'Internal Cloze database key used to keep this record in-sync with external systems. Note that the syncKey for the same project may change over time as records are merged.',
				),
			portableId: id
				.optional()
				.describe(
					'A portable ID can be used to find the equivalent project across user accounts, or stored and used to retrieve the project later even if the project is merged and its syncKey changes.',
				),
			name: z.string().optional().describe('name of the project or deal'),
			campaignId: id.describe(
				'Trigger the campaign matching this ID when processing the project',
			),
			appLinks: z
				.array(appLinkInput)
				.optional()
				.describe('Array of App Links (at least one is required)'),
		}),
	}),
} as const;
export const clozeEndpointOutputSchemas = {
	'account.getProfile': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			profile: UserProfile.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listCustomFields': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z.array(FieldCustomization).nullish(),
		})
		.extend({ errorcode: number }),
	'account.listPeopleStages': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						key: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listProjectStages': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						key: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listPeopleSegments': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						key: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listProjectSegments': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						key: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listSteps': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			segments: z
				.looseObject({
					stages: z
						.looseObject({
							steps: z
								.looseObject({
									name: z.string().nullish(),
									key: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listViews': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			people: z
				.looseObject({
					label: z
						.looseObject({
							singular: z.string().nullish(),
							plural: z.string().nullish(),
						})
						.nullish(),
					views: z
						.array(
							z.looseObject({
								id: number.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			companies: z
				.looseObject({
					label: z
						.looseObject({
							singular: z.string().nullish(),
							plural: z.string().nullish(),
						})
						.nullish(),
					views: z
						.array(
							z.looseObject({
								id: number.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
			projects: z
				.looseObject({
					label: z
						.looseObject({
							singular: z.string().nullish(),
							plural: z.string().nullish(),
						})
						.nullish(),
					views: z
						.array(
							z.looseObject({
								id: number.nullish(),
								name: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listKeywords': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			keywords: z
				.array(z.looseObject({ id: number.nullish(), count: number.nullish() }))
				.nullish(),
		})
		.extend({ errorcode: number }),
	'account.listRecipientLists': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			keywords: z
				.array(
					z.looseObject({
						id: number.nullish(),
						name: z.string().nullish(),
						query: z.string().nullish(),
					}),
				)
				.nullish(),
			views: z
				.array(
					z.looseObject({
						id: number.nullish(),
						name: z.string().nullish(),
						query: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
			subscriptions: z
				.array(
					z.looseObject({
						id: number.nullish(),
						name: z.string().nullish(),
						query: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({ errorcode: number }),
	'people.find': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			availablecount: number.nullish(),
			pagenumber: number.nullish(),
			pagesize: number.nullish(),
			people: z.array(PersonRef).nullish(),
		})
		.extend({ errorcode: number }),
	'people.get': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			person: PersonRef.nullish(),
		})
		.extend({ errorcode: number }),
	'people.getMany': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			people: z.array(PersonRef).nullish(),
		})
		.extend({ errorcode: number }),
	'people.listChanges': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			availablecount: number.nullish(),
			cursor: z.string().nullish(),
			people: z.array(PersonRef).nullish(),
		})
		.extend({ errorcode: number }),
	'people.listTimeline': TimelineQueryResponse.extend({ errorcode: number }),
	'people.create': BasicResponse.extend({ errorcode: number }),
	'people.update': BasicResponse.extend({ errorcode: number }),
	'people.submitForm': FormResponse.extend({ errorcode: number }),
	'people.delete': z
		.looseObject({ errorcode: number.nullish(), message: z.string().nullish() })
		.extend({ errorcode: number }),
	'companies.find': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			availablecount: number.nullish(),
			pagenumber: number.nullish(),
			pagesize: number.nullish(),
			companies: z.array(CompanyRef).nullish(),
		})
		.extend({ errorcode: number }),
	'companies.get': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			company: CompanyRef.nullish(),
		})
		.extend({ errorcode: number }),
	'companies.getMany': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			companies: z.array(CompanyRef).nullish(),
		})
		.extend({ errorcode: number }),
	'companies.listChanges': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			availablecount: number.nullish(),
			cursor: z.string().nullish(),
			companies: z.array(CompanyRef).nullish(),
		})
		.extend({ errorcode: number }),
	'companies.listTimeline': TimelineQueryResponse.extend({ errorcode: number }),
	'companies.create': BasicResponse.extend({ errorcode: number }),
	'companies.update': BasicResponse.extend({ errorcode: number }),
	'companies.delete': z
		.looseObject({ errorcode: number.nullish(), message: z.string().nullish() })
		.extend({ errorcode: number }),
	'projects.find': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			pagenumber: number.nullish(),
			pagesize: number.nullish(),
			projects: z.array(ProjectRef).nullish(),
		})
		.extend({ errorcode: number }),
	'projects.get': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			project: ProjectRef.nullish(),
		})
		.extend({ errorcode: number }),
	'projects.getMany': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			projects: z.array(ProjectRef).nullish(),
		})
		.extend({ errorcode: number }),
	'projects.listChanges': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			availablecount: number.nullish(),
			cursor: z.string().nullish(),
			projects: z.array(ProjectRef).nullish(),
		})
		.extend({ errorcode: number }),
	'projects.listTimeline': TimelineQueryResponse.extend({ errorcode: number }),
	'projects.findSimilar': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			projects: z.array(ProjectRef).nullish(),
		})
		.extend({ errorcode: number }),
	'projects.getHistogram': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			histogram: z
				.array(
					z.looseObject({
						gte: number.nullish(),
						lt: number.nullish(),
						n: number.nullish(),
					}),
				)
				.nullish(),
		})
		.extend({ errorcode: number }),
	'projects.create': BasicResponse.extend({ errorcode: number }),
	'projects.update': BasicResponse.extend({ errorcode: number }),
	'projects.delete': z
		.looseObject({ errorcode: number.nullish(), message: z.string().nullish() })
		.extend({ errorcode: number }),
	'timeline.createTodo': BasicResponse.extend({ errorcode: number }),
	'timeline.logCommunication': BasicResponse.extend({ errorcode: number }),
	'timeline.addContent': BasicResponse.extend({ errorcode: number }),
	'messages.getMany': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			messages: z.array(MessageRef).nullish(),
		})
		.extend({ errorcode: number }),
	'messages.getBody': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			mimeType: z.string().nullish(),
			expires: z.string().nullish(),
			lightMode: z.boolean().nullish(),
			body: z.string().nullish(),
		})
		.extend({ errorcode: number }),
	'messages.listOpens': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			more: z.boolean().nullish(),
			next: z.string().nullish(),
			messages: z
				.array(
					z.looseObject({
						message: z.string().nullish(),
						date: number.nullish(),
						threadId: number.nullish(),
						opens: z
							.array(
								z.looseObject({
									about: map.nullish(),
									breakdown: z
										.array(
											z.looseObject({
												date: number.nullish(),
												cookie: z.string().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.extend({ errorcode: number }),
	'team.listMembers': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z.array(TeamMember).nullish(),
		})
		.extend({ errorcode: number }),
	'team.listRoles': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z.array(TeamRole).nullish(),
		})
		.extend({ errorcode: number }),
	'team.listNodes': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z.array(SubTeamNode).nullish(),
		})
		.extend({ errorcode: number }),
	'team.updateMember': BasicResponse.extend({ errorcode: number }),
	'analytics.queryMyActivity': z.array(
		z.looseObject({
			key: z.string().nullish(),
			stamp: number.nullish(),
			sentmails: number.nullish(),
			rcvdstandard: number.nullish(),
			rcvdbulk: number.nullish(),
		}),
	),
	'analytics.queryTeamActivity': map,
	'analytics.refreshTeamActivity': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			oldest: number.nullish(),
			newest: number.nullish(),
			users: number.nullish(),
			skipped: number.nullish(),
			updated: number.nullish(),
		})
		.extend({ errorcode: number }),
	'analytics.queryProjects': map,
	'analytics.queryLeads': map,
	'analytics.queryFunnel': map,
	'webhookSubscriptions.list': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			list: z.array(SubscriptionRef).nullish(),
		})
		.extend({ errorcode: number }),
	'webhookSubscriptions.create': z
		.looseObject({
			errorcode: number.nullish(),
			message: z.string().nullish(),
			uniqueid: z.string().nullish(),
		})
		.extend({ errorcode: number }),
	'webhookSubscriptions.delete': z
		.looseObject({ errorcode: number.nullish(), message: z.string().nullish() })
		.extend({ errorcode: number }),
	'people.submitFormToAccounts': FormResponse.extend({ errorcode: number }),
	'people.share': BasicResponse.extend({ errorcode: number }),
	'people.startCampaign': BasicResponse.extend({ errorcode: number }),
	'companies.share': BasicResponse.extend({ errorcode: number }),
	'projects.share': BasicResponse.extend({ errorcode: number }),
	'projects.startCampaign': BasicResponse.extend({ errorcode: number }),
} as const;
