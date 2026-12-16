// Generated with endpoints/operation-types.ts from NationBuilder's OpenAPI spec:
// one entry per operation in nationbuilder-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { nationbuilderSchemaEntry } from './openapi-schema';
import { createNationBuilderOperation as op } from './operations';

export const nationbuilderEndpointsNested = {
	asyncProcesses: {
		get: op('asyncProcesses.get'),
	},
	automationEnrollments: {
		create: op('automationEnrollments.create'),
		delete: op('automationEnrollments.delete'),
		get: op('automationEnrollments.get'),
		list: op('automationEnrollments.list'),
	},
	automations: {
		archive: op('automations.archive'),
		create: op('automations.create'),
		get: op('automations.get'),
		list: op('automations.list'),
		update: op('automations.update'),
	},
	ballots: {
		create: op('ballots.create'),
		delete: op('ballots.delete'),
		get: op('ballots.get'),
		list: op('ballots.list'),
		update: op('ballots.update'),
	},
	broadcasters: {
		get: op('broadcasters.get'),
		list: op('broadcasters.list'),
	},
	contacts: {
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		update: op('contacts.update'),
	},
	customFields: {
		get: op('customFields.get'),
		list: op('customFields.list'),
	},
	donationTrackingCodes: {
		create: op('donationTrackingCodes.create'),
		delete: op('donationTrackingCodes.delete'),
		get: op('donationTrackingCodes.get'),
		list: op('donationTrackingCodes.list'),
		update: op('donationTrackingCodes.update'),
	},
	donations: {
		create: op('donations.create'),
		delete: op('donations.delete'),
		get: op('donations.get'),
		list: op('donations.list'),
		update: op('donations.update'),
	},
	elections: {
		create: op('elections.create'),
		delete: op('elections.delete'),
		get: op('elections.get'),
		list: op('elections.list'),
		update: op('elections.update'),
	},
	eventRsvps: {
		create: op('eventRsvps.create'),
		delete: op('eventRsvps.delete'),
		get: op('eventRsvps.get'),
		list: op('eventRsvps.list'),
		update: op('eventRsvps.update'),
	},
	eventTicketLevels: {
		create: op('eventTicketLevels.create'),
		delete: op('eventTicketLevels.delete'),
		get: op('eventTicketLevels.get'),
		list: op('eventTicketLevels.list'),
		update: op('eventTicketLevels.update'),
	},
	events: {
		create: op('events.create'),
		delete: op('events.delete'),
		get: op('events.get'),
		list: op('events.list'),
		update: op('events.update'),
	},
	imports: {
		get: op('imports.get'),
		list: op('imports.list'),
	},
	lists: {
		addSignups: op('lists.addSignups'),
		create: op('lists.create'),
		delete: op('lists.delete'),
		get: op('lists.get'),
		list: op('lists.list'),
		listSignups: op('lists.listSignups'),
		removeSignups: op('lists.removeSignups'),
		tag: op('lists.tag'),
		untag: op('lists.untag'),
		update: op('lists.update'),
	},
	mailings: {
		get: op('mailings.get'),
		list: op('mailings.list'),
	},
	membershipTypes: {
		create: op('membershipTypes.create'),
		delete: op('membershipTypes.delete'),
		get: op('membershipTypes.get'),
		list: op('membershipTypes.list'),
		update: op('membershipTypes.update'),
	},
	memberships: {
		create: op('memberships.create'),
		delete: op('memberships.delete'),
		get: op('memberships.get'),
		list: op('memberships.list'),
		update: op('memberships.update'),
	},
	pages: {
		create: op('pages.create'),
		delete: op('pages.delete'),
		get: op('pages.get'),
		list: op('pages.list'),
		update: op('pages.update'),
	},
	pathHistories: {
		get: op('pathHistories.get'),
		list: op('pathHistories.list'),
	},
	pathJourneyStatusChanges: {
		create: op('pathJourneyStatusChanges.create'),
		delete: op('pathJourneyStatusChanges.delete'),
		get: op('pathJourneyStatusChanges.get'),
		list: op('pathJourneyStatusChanges.list'),
		update: op('pathJourneyStatusChanges.update'),
	},
	pathJourneys: {
		abandon: op('pathJourneys.abandon'),
		complete: op('pathJourneys.complete'),
		create: op('pathJourneys.create'),
		get: op('pathJourneys.get'),
		list: op('pathJourneys.list'),
		reactivate: op('pathJourneys.reactivate'),
		update: op('pathJourneys.update'),
		void: op('pathJourneys.void'),
	},
	pathSteps: {
		create: op('pathSteps.create'),
		delete: op('pathSteps.delete'),
		get: op('pathSteps.get'),
		list: op('pathSteps.list'),
		update: op('pathSteps.update'),
	},
	paths: {
		create: op('paths.create'),
		delete: op('paths.delete'),
		get: op('paths.get'),
		list: op('paths.list'),
		update: op('paths.update'),
	},
	petitionSignatures: {
		create: op('petitionSignatures.create'),
		delete: op('petitionSignatures.delete'),
		get: op('petitionSignatures.get'),
		list: op('petitionSignatures.list'),
		update: op('petitionSignatures.update'),
	},
	petitions: {
		create: op('petitions.create'),
		delete: op('petitions.delete'),
		get: op('petitions.get'),
		list: op('petitions.list'),
		update: op('petitions.update'),
	},
	pledges: {
		create: op('pledges.create'),
		delete: op('pledges.delete'),
		get: op('pledges.get'),
		list: op('pledges.list'),
		update: op('pledges.update'),
	},
	precincts: {
		create: op('precincts.create'),
		delete: op('precincts.delete'),
		get: op('precincts.get'),
		list: op('precincts.list'),
		update: op('precincts.update'),
	},
	recurringDonations: {
		cancel: op('recurringDonations.cancel'),
		create: op('recurringDonations.create'),
		delete: op('recurringDonations.delete'),
		get: op('recurringDonations.get'),
		list: op('recurringDonations.list'),
		update: op('recurringDonations.update'),
	},
	relationships: {
		create: op('relationships.create'),
		delete: op('relationships.delete'),
		get: op('relationships.get'),
		list: op('relationships.list'),
		update: op('relationships.update'),
	},
	signupProfiles: {
		create: op('signupProfiles.create'),
		delete: op('signupProfiles.delete'),
		get: op('signupProfiles.get'),
		list: op('signupProfiles.list'),
		update: op('signupProfiles.update'),
	},
	signupTaggings: {
		create: op('signupTaggings.create'),
		delete: op('signupTaggings.delete'),
		get: op('signupTaggings.get'),
		list: op('signupTaggings.list'),
	},
	signupTags: {
		create: op('signupTags.create'),
		delete: op('signupTags.delete'),
		get: op('signupTags.get'),
		list: op('signupTags.list'),
		update: op('signupTags.update'),
	},
	signups: {
		create: op('signups.create'),
		delete: op('signups.delete'),
		get: op('signups.get'),
		getCurrent: op('signups.getCurrent'),
		list: op('signups.list'),
		push: op('signups.push'),
		update: op('signups.update'),
	},
	sites: {
		list: op('sites.list'),
	},
	suggestionBoxes: {
		create: op('suggestionBoxes.create'),
		delete: op('suggestionBoxes.delete'),
		get: op('suggestionBoxes.get'),
		list: op('suggestionBoxes.list'),
		update: op('suggestionBoxes.update'),
	},
	suggestions: {
		create: op('suggestions.create'),
		delete: op('suggestions.delete'),
		get: op('suggestions.get'),
		list: op('suggestions.list'),
		update: op('suggestions.update'),
	},
	surveyQuestionPossibleResponses: {
		create: op('surveyQuestionPossibleResponses.create'),
		delete: op('surveyQuestionPossibleResponses.delete'),
		get: op('surveyQuestionPossibleResponses.get'),
		list: op('surveyQuestionPossibleResponses.list'),
		update: op('surveyQuestionPossibleResponses.update'),
	},
	surveyQuestionResponses: {
		create: op('surveyQuestionResponses.create'),
		delete: op('surveyQuestionResponses.delete'),
		get: op('surveyQuestionResponses.get'),
		list: op('surveyQuestionResponses.list'),
		update: op('surveyQuestionResponses.update'),
	},
	surveyQuestions: {
		create: op('surveyQuestions.create'),
		delete: op('surveyQuestions.delete'),
		get: op('surveyQuestions.get'),
		list: op('surveyQuestions.list'),
		update: op('surveyQuestions.update'),
	},
	surveys: {
		create: op('surveys.create'),
		delete: op('surveys.delete'),
		get: op('surveys.get'),
		list: op('surveys.list'),
		update: op('surveys.update'),
	},
	voters: {
		create: op('voters.create'),
		delete: op('voters.delete'),
		get: op('voters.get'),
		list: op('voters.list'),
		update: op('voters.update'),
	},
} as const;

export const nationbuilderEndpointSchemas = {
	'asyncProcesses.get': nationbuilderSchemaEntry('asyncProcesses.get'),
	'automationEnrollments.create': nationbuilderSchemaEntry(
		'automationEnrollments.create',
	),
	'automationEnrollments.delete': nationbuilderSchemaEntry(
		'automationEnrollments.delete',
	),
	'automationEnrollments.get': nationbuilderSchemaEntry(
		'automationEnrollments.get',
	),
	'automationEnrollments.list': nationbuilderSchemaEntry(
		'automationEnrollments.list',
	),
	'automations.archive': nationbuilderSchemaEntry('automations.archive'),
	'automations.create': nationbuilderSchemaEntry('automations.create'),
	'automations.get': nationbuilderSchemaEntry('automations.get'),
	'automations.list': nationbuilderSchemaEntry('automations.list'),
	'automations.update': nationbuilderSchemaEntry('automations.update'),
	'ballots.create': nationbuilderSchemaEntry('ballots.create'),
	'ballots.delete': nationbuilderSchemaEntry('ballots.delete'),
	'ballots.get': nationbuilderSchemaEntry('ballots.get'),
	'ballots.list': nationbuilderSchemaEntry('ballots.list'),
	'ballots.update': nationbuilderSchemaEntry('ballots.update'),
	'broadcasters.get': nationbuilderSchemaEntry('broadcasters.get'),
	'broadcasters.list': nationbuilderSchemaEntry('broadcasters.list'),
	'contacts.create': nationbuilderSchemaEntry('contacts.create'),
	'contacts.delete': nationbuilderSchemaEntry('contacts.delete'),
	'contacts.get': nationbuilderSchemaEntry('contacts.get'),
	'contacts.list': nationbuilderSchemaEntry('contacts.list'),
	'contacts.update': nationbuilderSchemaEntry('contacts.update'),
	'customFields.get': nationbuilderSchemaEntry('customFields.get'),
	'customFields.list': nationbuilderSchemaEntry('customFields.list'),
	'donationTrackingCodes.create': nationbuilderSchemaEntry(
		'donationTrackingCodes.create',
	),
	'donationTrackingCodes.delete': nationbuilderSchemaEntry(
		'donationTrackingCodes.delete',
	),
	'donationTrackingCodes.get': nationbuilderSchemaEntry(
		'donationTrackingCodes.get',
	),
	'donationTrackingCodes.list': nationbuilderSchemaEntry(
		'donationTrackingCodes.list',
	),
	'donationTrackingCodes.update': nationbuilderSchemaEntry(
		'donationTrackingCodes.update',
	),
	'donations.create': nationbuilderSchemaEntry('donations.create'),
	'donations.delete': nationbuilderSchemaEntry('donations.delete'),
	'donations.get': nationbuilderSchemaEntry('donations.get'),
	'donations.list': nationbuilderSchemaEntry('donations.list'),
	'donations.update': nationbuilderSchemaEntry('donations.update'),
	'elections.create': nationbuilderSchemaEntry('elections.create'),
	'elections.delete': nationbuilderSchemaEntry('elections.delete'),
	'elections.get': nationbuilderSchemaEntry('elections.get'),
	'elections.list': nationbuilderSchemaEntry('elections.list'),
	'elections.update': nationbuilderSchemaEntry('elections.update'),
	'eventRsvps.create': nationbuilderSchemaEntry('eventRsvps.create'),
	'eventRsvps.delete': nationbuilderSchemaEntry('eventRsvps.delete'),
	'eventRsvps.get': nationbuilderSchemaEntry('eventRsvps.get'),
	'eventRsvps.list': nationbuilderSchemaEntry('eventRsvps.list'),
	'eventRsvps.update': nationbuilderSchemaEntry('eventRsvps.update'),
	'eventTicketLevels.create': nationbuilderSchemaEntry(
		'eventTicketLevels.create',
	),
	'eventTicketLevels.delete': nationbuilderSchemaEntry(
		'eventTicketLevels.delete',
	),
	'eventTicketLevels.get': nationbuilderSchemaEntry('eventTicketLevels.get'),
	'eventTicketLevels.list': nationbuilderSchemaEntry('eventTicketLevels.list'),
	'eventTicketLevels.update': nationbuilderSchemaEntry(
		'eventTicketLevels.update',
	),
	'events.create': nationbuilderSchemaEntry('events.create'),
	'events.delete': nationbuilderSchemaEntry('events.delete'),
	'events.get': nationbuilderSchemaEntry('events.get'),
	'events.list': nationbuilderSchemaEntry('events.list'),
	'events.update': nationbuilderSchemaEntry('events.update'),
	'imports.get': nationbuilderSchemaEntry('imports.get'),
	'imports.list': nationbuilderSchemaEntry('imports.list'),
	'lists.addSignups': nationbuilderSchemaEntry('lists.addSignups'),
	'lists.create': nationbuilderSchemaEntry('lists.create'),
	'lists.delete': nationbuilderSchemaEntry('lists.delete'),
	'lists.get': nationbuilderSchemaEntry('lists.get'),
	'lists.list': nationbuilderSchemaEntry('lists.list'),
	'lists.listSignups': nationbuilderSchemaEntry('lists.listSignups'),
	'lists.removeSignups': nationbuilderSchemaEntry('lists.removeSignups'),
	'lists.tag': nationbuilderSchemaEntry('lists.tag'),
	'lists.untag': nationbuilderSchemaEntry('lists.untag'),
	'lists.update': nationbuilderSchemaEntry('lists.update'),
	'mailings.get': nationbuilderSchemaEntry('mailings.get'),
	'mailings.list': nationbuilderSchemaEntry('mailings.list'),
	'membershipTypes.create': nationbuilderSchemaEntry('membershipTypes.create'),
	'membershipTypes.delete': nationbuilderSchemaEntry('membershipTypes.delete'),
	'membershipTypes.get': nationbuilderSchemaEntry('membershipTypes.get'),
	'membershipTypes.list': nationbuilderSchemaEntry('membershipTypes.list'),
	'membershipTypes.update': nationbuilderSchemaEntry('membershipTypes.update'),
	'memberships.create': nationbuilderSchemaEntry('memberships.create'),
	'memberships.delete': nationbuilderSchemaEntry('memberships.delete'),
	'memberships.get': nationbuilderSchemaEntry('memberships.get'),
	'memberships.list': nationbuilderSchemaEntry('memberships.list'),
	'memberships.update': nationbuilderSchemaEntry('memberships.update'),
	'pages.create': nationbuilderSchemaEntry('pages.create'),
	'pages.delete': nationbuilderSchemaEntry('pages.delete'),
	'pages.get': nationbuilderSchemaEntry('pages.get'),
	'pages.list': nationbuilderSchemaEntry('pages.list'),
	'pages.update': nationbuilderSchemaEntry('pages.update'),
	'pathHistories.get': nationbuilderSchemaEntry('pathHistories.get'),
	'pathHistories.list': nationbuilderSchemaEntry('pathHistories.list'),
	'pathJourneyStatusChanges.create': nationbuilderSchemaEntry(
		'pathJourneyStatusChanges.create',
	),
	'pathJourneyStatusChanges.delete': nationbuilderSchemaEntry(
		'pathJourneyStatusChanges.delete',
	),
	'pathJourneyStatusChanges.get': nationbuilderSchemaEntry(
		'pathJourneyStatusChanges.get',
	),
	'pathJourneyStatusChanges.list': nationbuilderSchemaEntry(
		'pathJourneyStatusChanges.list',
	),
	'pathJourneyStatusChanges.update': nationbuilderSchemaEntry(
		'pathJourneyStatusChanges.update',
	),
	'pathJourneys.abandon': nationbuilderSchemaEntry('pathJourneys.abandon'),
	'pathJourneys.complete': nationbuilderSchemaEntry('pathJourneys.complete'),
	'pathJourneys.create': nationbuilderSchemaEntry('pathJourneys.create'),
	'pathJourneys.get': nationbuilderSchemaEntry('pathJourneys.get'),
	'pathJourneys.list': nationbuilderSchemaEntry('pathJourneys.list'),
	'pathJourneys.reactivate': nationbuilderSchemaEntry(
		'pathJourneys.reactivate',
	),
	'pathJourneys.update': nationbuilderSchemaEntry('pathJourneys.update'),
	'pathJourneys.void': nationbuilderSchemaEntry('pathJourneys.void'),
	'pathSteps.create': nationbuilderSchemaEntry('pathSteps.create'),
	'pathSteps.delete': nationbuilderSchemaEntry('pathSteps.delete'),
	'pathSteps.get': nationbuilderSchemaEntry('pathSteps.get'),
	'pathSteps.list': nationbuilderSchemaEntry('pathSteps.list'),
	'pathSteps.update': nationbuilderSchemaEntry('pathSteps.update'),
	'paths.create': nationbuilderSchemaEntry('paths.create'),
	'paths.delete': nationbuilderSchemaEntry('paths.delete'),
	'paths.get': nationbuilderSchemaEntry('paths.get'),
	'paths.list': nationbuilderSchemaEntry('paths.list'),
	'paths.update': nationbuilderSchemaEntry('paths.update'),
	'petitionSignatures.create': nationbuilderSchemaEntry(
		'petitionSignatures.create',
	),
	'petitionSignatures.delete': nationbuilderSchemaEntry(
		'petitionSignatures.delete',
	),
	'petitionSignatures.get': nationbuilderSchemaEntry('petitionSignatures.get'),
	'petitionSignatures.list': nationbuilderSchemaEntry(
		'petitionSignatures.list',
	),
	'petitionSignatures.update': nationbuilderSchemaEntry(
		'petitionSignatures.update',
	),
	'petitions.create': nationbuilderSchemaEntry('petitions.create'),
	'petitions.delete': nationbuilderSchemaEntry('petitions.delete'),
	'petitions.get': nationbuilderSchemaEntry('petitions.get'),
	'petitions.list': nationbuilderSchemaEntry('petitions.list'),
	'petitions.update': nationbuilderSchemaEntry('petitions.update'),
	'pledges.create': nationbuilderSchemaEntry('pledges.create'),
	'pledges.delete': nationbuilderSchemaEntry('pledges.delete'),
	'pledges.get': nationbuilderSchemaEntry('pledges.get'),
	'pledges.list': nationbuilderSchemaEntry('pledges.list'),
	'pledges.update': nationbuilderSchemaEntry('pledges.update'),
	'precincts.create': nationbuilderSchemaEntry('precincts.create'),
	'precincts.delete': nationbuilderSchemaEntry('precincts.delete'),
	'precincts.get': nationbuilderSchemaEntry('precincts.get'),
	'precincts.list': nationbuilderSchemaEntry('precincts.list'),
	'precincts.update': nationbuilderSchemaEntry('precincts.update'),
	'recurringDonations.cancel': nationbuilderSchemaEntry(
		'recurringDonations.cancel',
	),
	'recurringDonations.create': nationbuilderSchemaEntry(
		'recurringDonations.create',
	),
	'recurringDonations.delete': nationbuilderSchemaEntry(
		'recurringDonations.delete',
	),
	'recurringDonations.get': nationbuilderSchemaEntry('recurringDonations.get'),
	'recurringDonations.list': nationbuilderSchemaEntry(
		'recurringDonations.list',
	),
	'recurringDonations.update': nationbuilderSchemaEntry(
		'recurringDonations.update',
	),
	'relationships.create': nationbuilderSchemaEntry('relationships.create'),
	'relationships.delete': nationbuilderSchemaEntry('relationships.delete'),
	'relationships.get': nationbuilderSchemaEntry('relationships.get'),
	'relationships.list': nationbuilderSchemaEntry('relationships.list'),
	'relationships.update': nationbuilderSchemaEntry('relationships.update'),
	'signupProfiles.create': nationbuilderSchemaEntry('signupProfiles.create'),
	'signupProfiles.delete': nationbuilderSchemaEntry('signupProfiles.delete'),
	'signupProfiles.get': nationbuilderSchemaEntry('signupProfiles.get'),
	'signupProfiles.list': nationbuilderSchemaEntry('signupProfiles.list'),
	'signupProfiles.update': nationbuilderSchemaEntry('signupProfiles.update'),
	'signupTaggings.create': nationbuilderSchemaEntry('signupTaggings.create'),
	'signupTaggings.delete': nationbuilderSchemaEntry('signupTaggings.delete'),
	'signupTaggings.get': nationbuilderSchemaEntry('signupTaggings.get'),
	'signupTaggings.list': nationbuilderSchemaEntry('signupTaggings.list'),
	'signupTags.create': nationbuilderSchemaEntry('signupTags.create'),
	'signupTags.delete': nationbuilderSchemaEntry('signupTags.delete'),
	'signupTags.get': nationbuilderSchemaEntry('signupTags.get'),
	'signupTags.list': nationbuilderSchemaEntry('signupTags.list'),
	'signupTags.update': nationbuilderSchemaEntry('signupTags.update'),
	'signups.create': nationbuilderSchemaEntry('signups.create'),
	'signups.delete': nationbuilderSchemaEntry('signups.delete'),
	'signups.get': nationbuilderSchemaEntry('signups.get'),
	'signups.getCurrent': nationbuilderSchemaEntry('signups.getCurrent'),
	'signups.list': nationbuilderSchemaEntry('signups.list'),
	'signups.push': nationbuilderSchemaEntry('signups.push'),
	'signups.update': nationbuilderSchemaEntry('signups.update'),
	'sites.list': nationbuilderSchemaEntry('sites.list'),
	'suggestionBoxes.create': nationbuilderSchemaEntry('suggestionBoxes.create'),
	'suggestionBoxes.delete': nationbuilderSchemaEntry('suggestionBoxes.delete'),
	'suggestionBoxes.get': nationbuilderSchemaEntry('suggestionBoxes.get'),
	'suggestionBoxes.list': nationbuilderSchemaEntry('suggestionBoxes.list'),
	'suggestionBoxes.update': nationbuilderSchemaEntry('suggestionBoxes.update'),
	'suggestions.create': nationbuilderSchemaEntry('suggestions.create'),
	'suggestions.delete': nationbuilderSchemaEntry('suggestions.delete'),
	'suggestions.get': nationbuilderSchemaEntry('suggestions.get'),
	'suggestions.list': nationbuilderSchemaEntry('suggestions.list'),
	'suggestions.update': nationbuilderSchemaEntry('suggestions.update'),
	'surveyQuestionPossibleResponses.create': nationbuilderSchemaEntry(
		'surveyQuestionPossibleResponses.create',
	),
	'surveyQuestionPossibleResponses.delete': nationbuilderSchemaEntry(
		'surveyQuestionPossibleResponses.delete',
	),
	'surveyQuestionPossibleResponses.get': nationbuilderSchemaEntry(
		'surveyQuestionPossibleResponses.get',
	),
	'surveyQuestionPossibleResponses.list': nationbuilderSchemaEntry(
		'surveyQuestionPossibleResponses.list',
	),
	'surveyQuestionPossibleResponses.update': nationbuilderSchemaEntry(
		'surveyQuestionPossibleResponses.update',
	),
	'surveyQuestionResponses.create': nationbuilderSchemaEntry(
		'surveyQuestionResponses.create',
	),
	'surveyQuestionResponses.delete': nationbuilderSchemaEntry(
		'surveyQuestionResponses.delete',
	),
	'surveyQuestionResponses.get': nationbuilderSchemaEntry(
		'surveyQuestionResponses.get',
	),
	'surveyQuestionResponses.list': nationbuilderSchemaEntry(
		'surveyQuestionResponses.list',
	),
	'surveyQuestionResponses.update': nationbuilderSchemaEntry(
		'surveyQuestionResponses.update',
	),
	'surveyQuestions.create': nationbuilderSchemaEntry('surveyQuestions.create'),
	'surveyQuestions.delete': nationbuilderSchemaEntry('surveyQuestions.delete'),
	'surveyQuestions.get': nationbuilderSchemaEntry('surveyQuestions.get'),
	'surveyQuestions.list': nationbuilderSchemaEntry('surveyQuestions.list'),
	'surveyQuestions.update': nationbuilderSchemaEntry('surveyQuestions.update'),
	'surveys.create': nationbuilderSchemaEntry('surveys.create'),
	'surveys.delete': nationbuilderSchemaEntry('surveys.delete'),
	'surveys.get': nationbuilderSchemaEntry('surveys.get'),
	'surveys.list': nationbuilderSchemaEntry('surveys.list'),
	'surveys.update': nationbuilderSchemaEntry('surveys.update'),
	'voters.create': nationbuilderSchemaEntry('voters.create'),
	'voters.delete': nationbuilderSchemaEntry('voters.delete'),
	'voters.get': nationbuilderSchemaEntry('voters.get'),
	'voters.list': nationbuilderSchemaEntry('voters.list'),
	'voters.update': nationbuilderSchemaEntry('voters.update'),
} satisfies RequiredPluginEndpointSchemas<typeof nationbuilderEndpointsNested>;

export const nationbuilderEndpointMeta = {
	'asyncProcesses.get': {
		riskLevel: 'read',
		description: 'Returns the async process that matches the given token.',
	},
	'automationEnrollments.create': {
		riskLevel: 'destructive',
		description: 'Creates an automation enrollment from given data.',
	},
	'automationEnrollments.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the automation enrollments that matches the given ID.',
	},
	'automationEnrollments.get': {
		riskLevel: 'read',
		description:
			'Returns the automation enrollments that matches the given ID.',
	},
	'automationEnrollments.list': {
		riskLevel: 'read',
		description: 'Lists all automation enrollments.',
	},
	'automations.archive': {
		riskLevel: 'destructive',
		description: 'Archives an existing automation.',
	},
	'automations.create': {
		riskLevel: 'destructive',
		description: 'Creates an automation from given data.',
	},
	'automations.get': {
		riskLevel: 'read',
		description: 'Returns the automation that matches the given ID.',
	},
	'automations.list': {
		riskLevel: 'read',
		description: 'List automations in the connected NationBuilder nation.',
	},
	'automations.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing automation.',
	},
	'ballots.create': {
		riskLevel: 'destructive',
		description: 'Creates a ballot from given data.',
	},
	'ballots.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the ballot that matches the given ID.',
	},
	'ballots.get': {
		riskLevel: 'read',
		description: 'Returns the JSON:API resource object for a single ballot.',
	},
	'ballots.list': {
		riskLevel: 'read',
		description: 'List ballots in the connected NationBuilder nation.',
	},
	'ballots.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing ballot.',
	},
	'broadcasters.get': {
		riskLevel: 'read',
		description: 'Returns the broadcaster that matches the given ID.',
	},
	'broadcasters.list': {
		riskLevel: 'read',
		description: 'Lists all broadcasters.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description: 'Creates a contact from given data.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the contact that matches the given ID.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Returns the contact that matches the given ID.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List contacts in the connected NationBuilder nation.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing contact.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Returns the custom field that matches the given ID.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: 'Lists all custom fields.',
	},
	'donationTrackingCodes.create': {
		riskLevel: 'write',
		description: 'Creates a donation tracking code from given data.',
	},
	'donationTrackingCodes.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the donation tracking code that matches the given ID.',
	},
	'donationTrackingCodes.get': {
		riskLevel: 'read',
		description:
			'Returns the donation tracking code that matches the given ID.',
	},
	'donationTrackingCodes.list': {
		riskLevel: 'read',
		description: 'Lists all donation tracking codes.',
	},
	'donationTrackingCodes.update': {
		riskLevel: 'write',
		description: 'Updates an existing donation tracking code.',
	},
	'donations.create': {
		riskLevel: 'destructive',
		description: 'Creates a donation from given data.',
	},
	'donations.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the donation that matches the given ID.',
	},
	'donations.get': {
		riskLevel: 'read',
		description: 'Returns the donation that matches the given ID.',
	},
	'donations.list': {
		riskLevel: 'read',
		description: 'List donations in the connected NationBuilder nation.',
	},
	'donations.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing donation.',
	},
	'elections.create': {
		riskLevel: 'write',
		description: 'Creates a election from given data.',
	},
	'elections.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the election that matches the given ID.',
	},
	'elections.get': {
		riskLevel: 'read',
		description: 'Returns the election that matches the given ID.',
	},
	'elections.list': {
		riskLevel: 'read',
		description: 'List elections in the connected NationBuilder nation.',
	},
	'elections.update': {
		riskLevel: 'write',
		description: 'Updates an existing election.',
	},
	'eventRsvps.create': {
		riskLevel: 'destructive',
		description:
			'Creates an event RSVP. Event RSVPs must contain enough signup data to find an existing signup in the nation, or create a new one. This means callers must provide a first name, last name, and email as part of the Event RSVP payload, which will be matched to an existing signup or will create a new signup with that data. Alternatively, callers may sidepost a signup resource as part of the payload. See sideposting documentation for details.',
	},
	'eventRsvps.delete': {
		riskLevel: 'destructive',
		description: 'Delete the event RSVP matching the provided ID.',
	},
	'eventRsvps.get': {
		riskLevel: 'read',
		description: 'Show the event RSVP matching the provided ID.',
	},
	'eventRsvps.list': {
		riskLevel: 'read',
		description: 'Lists all event RSVPs in a nation.',
	},
	'eventRsvps.update': {
		riskLevel: 'destructive',
		description:
			"Updates an existing event RSVP. Note that first name, last name, and email are NOT propagated to the event RSVP's signup. You must update the signup via a sidepost payload, or update the signup directly via the signup resource.",
	},
	'eventTicketLevels.create': {
		riskLevel: 'destructive',
		description:
			'Creates an event ticket level. Ticket levels must be associated with an event, have a name, a number indicating how many tickets are included in a single purchase, a limit indicating the max number of tickets that can be sold, and an amount in cents indicating the cost of purchasing tickets at this ticket level.',
	},
	'eventTicketLevels.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the event ticket level that matches the given ID.',
	},
	'eventTicketLevels.get': {
		riskLevel: 'read',
		description: 'Returns the event ticket level that matches the given ID.',
	},
	'eventTicketLevels.list': {
		riskLevel: 'read',
		description:
			'Lists all event ticket levels in the nation. To request ticket levels for a specific event, filter on event_id using query filtering, `filter[event_id]=123`. Both the Event and Event RSVPs associated with a ticket level can be sideloaded.',
	},
	'eventTicketLevels.update': {
		riskLevel: 'destructive',
		description:
			'Updates an existing event ticket level with values provided in the payload.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description:
			'Create events with the provided payload. Events must be created with a page resource, which can be sideposted as shown in the example payload. Events must also have a start_at time.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the event that matches the given ID.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Returns the event that matches the given ID.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'Lists all events within a nation.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing event.',
	},
	'imports.get': {
		riskLevel: 'read',
		description: 'Returns the import that matches the given ID.',
	},
	'imports.list': {
		riskLevel: 'read',
		description: 'List imports in the connected NationBuilder nation.',
	},
	'lists.addSignups': {
		riskLevel: 'destructive',
		description:
			'Add Signup IDs to list via an asynchronous process. Returns the token of an asynchronous process that can be queried using another endpoint. Accepts up to 10,000 signup IDs in a single payload.',
	},
	'lists.create': {
		riskLevel: 'destructive',
		description: 'Creates a list from given data.',
	},
	'lists.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the list that matches the given ID.',
	},
	'lists.get': {
		riskLevel: 'read',
		description: 'Returns the list that matches the given ID.',
	},
	'lists.list': {
		riskLevel: 'read',
		description: 'List lists in the connected NationBuilder nation.',
	},
	'lists.listSignups': {
		riskLevel: 'read',
		description: 'Lists all signups for a given list.',
	},
	'lists.removeSignups': {
		riskLevel: 'destructive',
		description:
			'Remove Signup IDs from a list via an asynchronous process. Returns the token of an asynchronous process that can be queried using another endpoint. Accepts up to 10,000 signup IDs in a single payload.',
	},
	'lists.tag': {
		riskLevel: 'destructive',
		description:
			'Tag signups in list via an asynchronous process. If the tag does not exist it is created. Returns the token of an asyncrhronously process that can be queried using another endpoint.',
	},
	'lists.untag': {
		riskLevel: 'destructive',
		description:
			'Remove tag from signups in list via an asynchronous process. Returns the token of an asyncrhronously process that can be queried using another endpoint.',
	},
	'lists.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing list.',
	},
	'mailings.get': {
		riskLevel: 'read',
		description: 'Returns the mailing that matches the given ID.',
	},
	'mailings.list': {
		riskLevel: 'read',
		description: 'List mailings in the connected NationBuilder nation.',
	},
	'membershipTypes.create': {
		riskLevel: 'destructive',
		description: 'Creates a membership type from given data.',
	},
	'membershipTypes.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the membership type that matches the given ID.',
	},
	'membershipTypes.get': {
		riskLevel: 'read',
		description: 'Returns the membership type that matches the given ID.',
	},
	'membershipTypes.list': {
		riskLevel: 'read',
		description: 'Lists all membership types.',
	},
	'membershipTypes.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing membership type.',
	},
	'memberships.create': {
		riskLevel: 'destructive',
		description: 'Creates a membership from given data.',
	},
	'memberships.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the membership that matches the given ID.',
	},
	'memberships.get': {
		riskLevel: 'read',
		description: 'Returns the membership that matches the given ID.',
	},
	'memberships.list': {
		riskLevel: 'read',
		description: 'List memberships in the connected NationBuilder nation.',
	},
	'memberships.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing membership.',
	},
	'pages.create': {
		riskLevel: 'destructive',
		description: 'Creates a page from given data.',
	},
	'pages.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the page that matches the given ID.',
	},
	'pages.get': {
		riskLevel: 'read',
		description: 'Returns the JSON:API resource object for a single page.',
	},
	'pages.list': {
		riskLevel: 'read',
		description: 'List pages in the connected NationBuilder nation.',
	},
	'pages.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing page.',
	},
	'pathHistories.get': {
		riskLevel: 'read',
		description:
			'Returns the JSON:API resource object for a single path history.',
	},
	'pathHistories.list': {
		riskLevel: 'read',
		description: 'Lists all path histories.',
	},
	'pathJourneyStatusChanges.create': {
		riskLevel: 'destructive',
		description: 'Creates a path journey status change from given data.',
	},
	'pathJourneyStatusChanges.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the path journey status change that matches the given ID.',
	},
	'pathJourneyStatusChanges.get': {
		riskLevel: 'read',
		description:
			'Returns the path journey status change that matches the given ID.',
	},
	'pathJourneyStatusChanges.list': {
		riskLevel: 'read',
		description: 'Lists all path journey status changes.',
	},
	'pathJourneyStatusChanges.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing path journey status change.',
	},
	'pathJourneys.abandon': {
		riskLevel: 'destructive',
		description:
			'Marks the path journey as abandoned, optionally recording an abandonment reason.',
	},
	'pathJourneys.complete': {
		riskLevel: 'destructive',
		description:
			'Marks the path journey as completed, optionally recording a completion reason.',
	},
	'pathJourneys.create': {
		riskLevel: 'destructive',
		description: 'Creates a path journey from given data.',
	},
	'pathJourneys.get': {
		riskLevel: 'read',
		description:
			'Returns the JSON:API resource object for a single path journey.',
	},
	'pathJourneys.list': {
		riskLevel: 'read',
		description: 'Lists all path journeys.',
	},
	'pathJourneys.reactivate': {
		riskLevel: 'destructive',
		description:
			'Returns an abandoned or completed path journey to active status.',
	},
	'pathJourneys.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing path journey.',
	},
	'pathJourneys.void': {
		riskLevel: 'destructive',
		description:
			'Voids the path journey so it is excluded from path reporting.',
	},
	'pathSteps.create': {
		riskLevel: 'write',
		description:
			'Creates a path step from given data. If the position you specify is already taken by another step on the path, your step will be placed at that position and that step and the steps following will be re-ordered. If you do not specify a position, the step will be auto-assigned to the last position in the list of path steps for the related path.',
	},
	'pathSteps.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the path step that matches the given ID.',
	},
	'pathSteps.get': {
		riskLevel: 'read',
		description: 'Returns the JSON:API resource object for a single path step.',
	},
	'pathSteps.list': {
		riskLevel: 'read',
		description: 'List path steps in the connected NationBuilder nation.',
	},
	'pathSteps.update': {
		riskLevel: 'write',
		description:
			'Updates an existing path step. If the position you specify is already taken by another step on the path, your step will be placed at that position and that step and the steps following will be re-ordered.',
	},
	'paths.create': {
		riskLevel: 'write',
		description: 'Creates a path from given data.',
	},
	'paths.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the path that matches the given ID.',
	},
	'paths.get': {
		riskLevel: 'read',
		description: 'Returns the JSON:API resource object for a single path.',
	},
	'paths.list': {
		riskLevel: 'read',
		description: 'List paths in the connected NationBuilder nation.',
	},
	'paths.update': {
		riskLevel: 'write',
		description: 'Updates an existing path.',
	},
	'petitionSignatures.create': {
		riskLevel: 'destructive',
		description: 'Creates a petition signature from given data.',
	},
	'petitionSignatures.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the petition signature that matches the given ID.',
	},
	'petitionSignatures.get': {
		riskLevel: 'read',
		description:
			'Returns the JSON:API resource object for a single petition signature.',
	},
	'petitionSignatures.list': {
		riskLevel: 'read',
		description: 'Lists all petition signatures.',
	},
	'petitionSignatures.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing petition signature.',
	},
	'petitions.create': {
		riskLevel: 'destructive',
		description: 'Creates a petition from given data.',
	},
	'petitions.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the petition that matches the given ID.',
	},
	'petitions.get': {
		riskLevel: 'read',
		description: 'Returns the JSON:API resource object for a single petition.',
	},
	'petitions.list': {
		riskLevel: 'read',
		description: 'List petitions in the connected NationBuilder nation.',
	},
	'petitions.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing petition.',
	},
	'pledges.create': {
		riskLevel: 'destructive',
		description: 'Creates a pledge from given data.',
	},
	'pledges.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the pledge that matches the given ID.',
	},
	'pledges.get': {
		riskLevel: 'read',
		description: 'Returns the pledge that matches the given ID.',
	},
	'pledges.list': {
		riskLevel: 'read',
		description: 'List pledges in the connected NationBuilder nation.',
	},
	'pledges.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing pledge.',
	},
	'precincts.create': {
		riskLevel: 'write',
		description: 'Creates a precinct from given data.',
	},
	'precincts.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the precinct that matches the given ID.',
	},
	'precincts.get': {
		riskLevel: 'read',
		description: 'Returns the precinct that matches the given ID.',
	},
	'precincts.list': {
		riskLevel: 'read',
		description: 'List precincts in the connected NationBuilder nation.',
	},
	'precincts.update': {
		riskLevel: 'write',
		description: 'Updates an existing precinct.',
	},
	'recurringDonations.cancel': {
		riskLevel: 'destructive',
		description:
			"Cancels a recurring donation NationBuilder does not bill. Recurring donations NationBuilder bills are canceled in the control panel or the supporter portal, and return 400 here. The recurring donation is always canceled immediately: its status becomes `canceled`, `canceled_date` is set, and a `Recurring Donation Canceled` activity is written. What happens to the membership it pays for depends on the body. `data.canceled_date` — stamps that date on the recurring donation and its activity instead of now. Send this to import a series that already ended. It only changes the recorded date: the membership is still canceled now unless `data.membership_expires_on` is sent. No `data.membership_expires_on` — the membership is canceled now as well. `data.membership_expires_on` — the membership stays active until that date, with a `Membership Cancelation Scheduled` activity attributed to the token owner. The nightly membership job cancels it on that date. Send this to honour the period the donor already paid for. There is no default; the recurring donation's `next_bill_date` is not used as one.",
	},
	'recurringDonations.create': {
		riskLevel: 'destructive',
		description:
			'Records an unmanaged recurring donation: an external processor bills the donor and NationBuilder only records the series. `signup_id`, `amount_in_cents`, `frequency` and `start_date` are required. `payment_type` is always `donation`. `merchant_account_id` is read-only, so every recurring donation created here is unmanaged. Membership — to record which membership the series pays for, send the membership as a relationship. See `recurring_donation_membership_relationship`.',
	},
	'recurringDonations.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a recurring donation and writes a `Recurring Donation Deleted` activity. The link to a membership goes with it; the membership itself is untouched. A recurring donation with donations attached cannot be deleted, because nothing would clean up those donations. Unlink or delete them first.',
	},
	'recurringDonations.get': {
		riskLevel: 'read',
		description: 'Returns the recurring donation that matches the given ID.',
	},
	'recurringDonations.list': {
		riskLevel: 'read',
		description:
			'Lists recurring donations. A recurring donation is *managed* when NationBuilder bills it and *unmanaged* when an external processor bills it and NationBuilder only records it. Use `filter[managed]=false` to list unmanaged recurring donations.',
	},
	'recurringDonations.update': {
		riskLevel: 'destructive',
		description:
			'Updates a recurring donation. Which fields you may send depends on who bills it. Unmanaged — the non-billing fields plus `amount_in_cents` and `status`. Managed — the non-billing fields only. Sending `amount_in_cents` or `status` returns 400, because NationBuilder bills the donor and the gateway owns them. `signup_id` and `frequency` are create-only. `merchant_account_id` is read-only. `canceled` is not a `status` you can send; cancel with `PATCH /api/v2/recurring_donations/{id}/cancel`. A membership relationship associates a membership with a recurring donation that has none. Sending the membership it already has changes nothing. See `recurring_donation_membership_relationship`.',
	},
	'relationships.create': {
		riskLevel: 'write',
		description:
			'Creates a relationship from given data. Valid relationship types are affiliate-affiliate, alum-school, assistant-assisted, board_member-organization, candidate-committee, chapter-parent, child-parent, consultant-organization, employee-employer, family_partner-family_partner, friend-friend, member-organization, mentee-mentor, partner-partner, primary_contact-organization, relative-relative, representative-constituent, resident-organization, sibling-sibling, spouse-spouse, student-school, student-teacher, subordinate-manager, subsidiary-parent, treasurer-committee. first_signup_id corresponds with the ID of the signup on the first role listed, and second_signup_id corresponds with the ID of the signup on the second role listed in the relationship type.',
	},
	'relationships.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the relationship that matches the given ID.',
	},
	'relationships.get': {
		riskLevel: 'read',
		description: 'Returns the relationship that matches the given ID.',
	},
	'relationships.list': {
		riskLevel: 'read',
		description: 'Lists all relationships.',
	},
	'relationships.update': {
		riskLevel: 'write',
		description:
			'Updates an existing relationship. Valid relationship types are affiliate-affiliate, alum-school, assistant-assisted, board_member-organization, candidate-committee, chapter-parent, child-parent, consultant-organization, employee-employer, family_partner-family_partner, friend-friend, member-organization, mentee-mentor, partner-partner, primary_contact-organization, relative-relative, representative-constituent, resident-organization, sibling-sibling, spouse-spouse, student-school, student-teacher, subordinate-manager, subsidiary-parent, treasurer-committee. first_signup_id corresponds with the ID of the signup on the first role listed, and second_signup_id corresponds with the ID of the signup on the second role listed in the relationship type.',
	},
	'signupProfiles.create': {
		riskLevel: 'destructive',
		description: 'Creates a signup profile from given data.',
	},
	'signupProfiles.delete': {
		riskLevel: 'destructive',
		description: 'Delete signup_profile with provided ID.',
	},
	'signupProfiles.get': {
		riskLevel: 'read',
		description:
			'Returns the JSON:API resource object for a single signup profile.',
	},
	'signupProfiles.list': {
		riskLevel: 'read',
		description: 'Lists all signup profiles.',
	},
	'signupProfiles.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing signup profile.',
	},
	'signupTaggings.create': {
		riskLevel: 'destructive',
		description: 'Creates a signup tagging from given data.',
	},
	'signupTaggings.delete': {
		riskLevel: 'destructive',
		description: 'Deletes the tagging, removing the tag from the signup.',
	},
	'signupTaggings.get': {
		riskLevel: 'read',
		description:
			'Returns the JSON:API resource object for a single signup tagging.',
	},
	'signupTaggings.list': {
		riskLevel: 'read',
		description: 'Lists all signup taggings.',
	},
	'signupTags.create': {
		riskLevel: 'write',
		description: 'Creates a signup tag from given data.',
	},
	'signupTags.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes the signup tag and removes it from any signups it is applied to.',
	},
	'signupTags.get': {
		riskLevel: 'read',
		description:
			'Returns the JSON:API resource object for a single signup tag.',
	},
	'signupTags.list': {
		riskLevel: 'read',
		description: 'List signup tags in the connected NationBuilder nation.',
	},
	'signupTags.update': {
		riskLevel: 'write',
		description: 'Updates an existing signup tag.',
	},
	'signups.create': {
		riskLevel: 'destructive',
		description: 'Creates a signup from given data.',
	},
	'signups.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the signup that matches the given ID.',
	},
	'signups.get': {
		riskLevel: 'read',
		description: 'Returns the JSON:API resource object for a single signup.',
	},
	'signups.getCurrent': {
		riskLevel: 'read',
		description: 'Returns the signup associated with the current access token.',
	},
	'signups.list': {
		riskLevel: 'read',
		description: 'List signups in the connected NationBuilder nation.',
	},
	'signups.push': {
		riskLevel: 'destructive',
		description:
			"This endpoint attempts to match the input person resource to a person already in the nation. If a match is found, the matched person is updated and a 200 status code is returned. If a match is not found, a new person is created and a 201 status code is returned. Matches are found by including one of the following IDs in the request: - civicrm_id - county_file_id - dw_id - external_id - email - facebook_username - ngp_id - salesforce_id - twitter_login - van_id The push endpoint also accepts all sideposted data that is allowed on the signup resource's create and update endpoints. Please see the top-level sideposting documentation for more information on sideposting signup relationships.",
	},
	'signups.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing signup.',
	},
	'sites.list': {
		riskLevel: 'read',
		description: 'List sites in the connected NationBuilder nation.',
	},
	'suggestionBoxes.create': {
		riskLevel: 'destructive',
		description:
			"Creates a SuggestionBox page from given data. Required attributes: - `site_id` - ID of the site to create the page on - `name` - Display name for the page - `status` - Publication status ('published', 'draft', 'unlisted') Optional attributes: - `slug` - URL-friendly identifier -- `https://yoursite.com/slug` (auto-generated from name if not provided) - `content` - Description/instructions for the page - `tag_list` - Comma-separated list of tags to be used for categorizing Suggestions - `require_image` - Whether suggestions must include images (default: false) - `send_auto_responses` - Enable automatic thank you emails when suggestions are submitted (boolean, default: true) - `auto_response_broadcaster` - Broadcaster ID for automatic thank you responses (integer, defaults to site broadcaster) - `send_response_notifications` - Enable automatic emails when community members respond to suggestions (boolean, default: true) - `response_notification_broadcaster` - Broadcaster ID for community response notifications (integer, defaults to site broadcaster) - `send_official_response_notifications` - Enable automatic email notifications when officials provide answers to suggestions (boolean, default: true) - `official_response_notification_broadcaster` - Broadcaster ID for official response notifications (integer, defaults to site broadcaster) - `point_person_id` - Signup ID of the Point Person assigned to manage Suggestions in this SuggestionBox.",
	},
	'suggestionBoxes.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a SuggestionBox and its associated page. Warning: This action cannot be undone. The SuggestionBox and all its data will be permanently removed from the system.',
	},
	'suggestionBoxes.get': {
		riskLevel: 'read',
		description: 'Retrieves a specific SuggestionBox by its ID.',
	},
	'suggestionBoxes.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of all SuggestionBoxes across all sites.',
	},
	'suggestionBoxes.update': {
		riskLevel: 'destructive',
		description:
			"Make updates to a SuggestionBox. Attributes: - `site_id` - ID of the site to place the SuggestionBox page on - `name` - Display name for the SuggestionBox page - `status` - Publication status ('published', 'draft', 'unlisted') - `slug` - URL-friendly identifier (auto-generated from name if not provided) - `content` - Description/instructions for the SuggestionBox page - `tag_list` - Comma-separated list of tags to accept for related suggestions - `require_image` - Whether suggestions must include images - `send_auto_responses` - Enable automatic thank you emails when suggestions are submitted (boolean, default: true) - `auto_response_broadcaster` - Broadcaster ID for automatic thank you responses (integer, defaults to site broadcaster) - `send_response_notifications` - Enable automatic emails when community members respond to suggestions (boolean, default: true) - `response_notification_broadcaster` - Broadcaster ID for community response notifications (integer, defaults to site broadcaster) - `send_official_response_notifications` - Enable automatic email notifications when officials provide answers to suggestions (boolean, default: true) - `official_response_notification_broadcaster` - Broadcaster ID for official response notifications (integer, defaults to site broadcaster) - `point_person_id` - Signup ID of the Point Person assigned to manage Suggestions in this SuggestionBox.",
	},
	'suggestions.create': {
		riskLevel: 'destructive',
		description:
			"Creates a Suggestion. Required attributes: - `suggestion_box_id` - ID of the SuggestionBox to add this Suggestion to - `headline` - Display name/title for the Suggestion Optional attributes: - `content` - Further explanation of the Suggestion beyond the headline - `slug` - URL-friendly identifier (auto-generated from name if not provided) - `status` - Publication status (defaults to 'published' if not provided) - `recruiter_id` - Signup ID for the person to assign as the recruiter when Suggestions are submitted (defaults to null) - `official_response` - Official response to the Suggestion - `response_type_id` - Status/stage of the Suggestion (defaults to 7 - 'Submitted') - `response_author_id` - Signup ID for the person that provided the official response. (Defaults null, auto-set to the owner of the API key if not provided when first response is provided) - `responded_at` - When responded (defaults to null, auto-set when first responded) - `notify_followers` - Send email to suggestion followers when adding an official response (boolean, write-only, defaults to false).",
	},
	'suggestions.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a Suggestion and its associated page. Warning: This action cannot be undone. The Suggestion and all its data will be permanently removed from the system.',
	},
	'suggestions.get': {
		riskLevel: 'read',
		description: 'Retrieves a specific Suggestion by its ID.',
	},
	'suggestions.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated list of all Suggestions across all SuggestionBoxes.',
	},
	'suggestions.update': {
		riskLevel: 'destructive',
		description:
			"Updates a Suggestion. Required attributes: - `suggestion_box_id` - ID of the SuggestionBox to add this Suggestion to - `headline` - Display name/title for the Suggestion Optional attributes: - `content` - Further explanation of the Suggestion beyond the headline - `slug` - URL-friendly identifier (auto-generated from name if not provided) - `status` - Publication status (defaults to 'published' if not provided) - `recruiter_id` - Signup ID for the person to assign as the recruiter when Suggestions are submitted (defaults to null) - `official_response` - Official response to the Suggestion - `response_type_id` - Status/stage of the Suggestion (defaults to 7 - 'Submitted') - `response_author_id` - Signup ID for the person that provided the official response. (Defaults null, auto-set to the owner of the API key if not provided when first response is provided) - `responded_at` - When responded (defaults to null, auto-set when first responded) - `notify_followers` - Send email to suggestion followers when adding an official response (boolean, write-only, defaults to false) You can provide just text, just status, or both combined to officially respond to a suggestion.",
	},
	'surveyQuestionPossibleResponses.create': {
		riskLevel: 'destructive',
		description: 'Creates a survey question possible response from given data.',
	},
	'surveyQuestionPossibleResponses.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the survey question possible response that matches the given ID.',
	},
	'surveyQuestionPossibleResponses.get': {
		riskLevel: 'read',
		description:
			'Returns the survey question possible response that matches the given ID.',
	},
	'surveyQuestionPossibleResponses.list': {
		riskLevel: 'read',
		description: 'Lists all survey question possible responses.',
	},
	'surveyQuestionPossibleResponses.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing survey question possible response.',
	},
	'surveyQuestionResponses.create': {
		riskLevel: 'destructive',
		description: 'Creates a survey question response from given data.',
	},
	'surveyQuestionResponses.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the survey question response that matches the given ID.',
	},
	'surveyQuestionResponses.get': {
		riskLevel: 'read',
		description:
			'Returns the survey question response that matches the given ID.',
	},
	'surveyQuestionResponses.list': {
		riskLevel: 'read',
		description: 'Lists all survey question responses.',
	},
	'surveyQuestionResponses.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing survey question response.',
	},
	'surveyQuestions.create': {
		riskLevel: 'destructive',
		description: 'Creates a survey question from given data.',
	},
	'surveyQuestions.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently removes the survey question that matches the given ID.',
	},
	'surveyQuestions.get': {
		riskLevel: 'read',
		description: 'Returns the survey question that matches the given ID.',
	},
	'surveyQuestions.list': {
		riskLevel: 'read',
		description: 'Lists all survey questions.',
	},
	'surveyQuestions.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing survey question.',
	},
	'surveys.create': {
		riskLevel: 'destructive',
		description: 'Creates a survey from given data.',
	},
	'surveys.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the survey that matches the given ID.',
	},
	'surveys.get': {
		riskLevel: 'read',
		description: 'Returns the survey that matches the given ID.',
	},
	'surveys.list': {
		riskLevel: 'read',
		description: 'List surveys in the connected NationBuilder nation.',
	},
	'surveys.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing survey.',
	},
	'voters.create': {
		riskLevel: 'destructive',
		description: 'Creates a voter from given data.',
	},
	'voters.delete': {
		riskLevel: 'destructive',
		description: 'Permanently removes the voter that matches the given ID.',
	},
	'voters.get': {
		riskLevel: 'read',
		description: 'Returns the JSON:API resource object for a single voter.',
	},
	'voters.list': {
		riskLevel: 'read',
		description: 'List voters in the connected NationBuilder nation.',
	},
	'voters.update': {
		riskLevel: 'destructive',
		description: 'Updates an existing voter.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof nationbuilderEndpointsNested
>;
