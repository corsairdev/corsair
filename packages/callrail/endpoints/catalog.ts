// Generated with endpoints/operation-types.ts from CallRail's API reference:
// one entry per operation in callrail-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { callrailSchemaEntry } from './openapi-schema';
import { createCallRailOperation as op } from './operations';

export const callrailEndpointsNested = {
	accounts: {
		get: op('accounts.get'),
		list: op('accounts.list'),
	},
	callerIds: {
		create: op('callerIds.create'),
		delete: op('callerIds.delete'),
		get: op('callerIds.get'),
		list: op('callerIds.list'),
	},
	calls: {
		get: op('calls.get'),
		getRecording: op('calls.getRecording'),
		getTimeSeries: op('calls.getTimeSeries'),
		list: op('calls.list'),
		place: op('calls.place'),
		summarize: op('calls.summarize'),
		update: op('calls.update'),
	},
	companies: {
		create: op('companies.create'),
		delete: op('companies.delete'),
		get: op('companies.get'),
		list: op('companies.list'),
		updateMany: op('companies.updateMany'),
	},
	conversations: {
		get: op('conversations.get'),
		list: op('conversations.list'),
	},
	formSubmissions: {
		create: op('formSubmissions.create'),
		ignoreFields: op('formSubmissions.ignoreFields'),
		list: op('formSubmissions.list'),
		summarize: op('formSubmissions.summarize'),
		update: op('formSubmissions.update'),
	},
	integrationFilters: {
		create: op('integrationFilters.create'),
		delete: op('integrationFilters.delete'),
		get: op('integrationFilters.get'),
		list: op('integrationFilters.list'),
		update: op('integrationFilters.update'),
	},
	integrations: {
		create: op('integrations.create'),
		delete: op('integrations.delete'),
		get: op('integrations.get'),
		list: op('integrations.list'),
		update: op('integrations.update'),
	},
	leads: {
		getTimeline: op('leads.getTimeline'),
		list: op('leads.list'),
	},
	messageFlows: {
		create: op('messageFlows.create'),
		delete: op('messageFlows.delete'),
		get: op('messageFlows.get'),
		list: op('messageFlows.list'),
		update: op('messageFlows.update'),
	},
	messages: {
		send: op('messages.send'),
	},
	notifications: {
		create: op('notifications.create'),
		delete: op('notifications.delete'),
		list: op('notifications.list'),
		update: op('notifications.update'),
	},
	pageViews: {
		listForCall: op('pageViews.listForCall'),
	},
	smsThreads: {
		get: op('smsThreads.get'),
		list: op('smsThreads.list'),
		update: op('smsThreads.update'),
	},
	summaryEmails: {
		create: op('summaryEmails.create'),
		delete: op('summaryEmails.delete'),
		get: op('summaryEmails.get'),
		list: op('summaryEmails.list'),
		update: op('summaryEmails.update'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
	trackers: {
		create: op('trackers.create'),
		delete: op('trackers.delete'),
		get: op('trackers.get'),
		list: op('trackers.list'),
		update: op('trackers.update'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		get: op('users.get'),
		list: op('users.list'),
		update: op('users.update'),
	},
} as const;

export const callrailEndpointSchemas = {
	'accounts.get': callrailSchemaEntry('accounts.get'),
	'accounts.list': callrailSchemaEntry('accounts.list'),
	'callerIds.create': callrailSchemaEntry('callerIds.create'),
	'callerIds.delete': callrailSchemaEntry('callerIds.delete'),
	'callerIds.get': callrailSchemaEntry('callerIds.get'),
	'callerIds.list': callrailSchemaEntry('callerIds.list'),
	'calls.get': callrailSchemaEntry('calls.get'),
	'calls.getRecording': callrailSchemaEntry('calls.getRecording'),
	'calls.getTimeSeries': callrailSchemaEntry('calls.getTimeSeries'),
	'calls.list': callrailSchemaEntry('calls.list'),
	'calls.place': callrailSchemaEntry('calls.place'),
	'calls.summarize': callrailSchemaEntry('calls.summarize'),
	'calls.update': callrailSchemaEntry('calls.update'),
	'companies.create': callrailSchemaEntry('companies.create'),
	'companies.delete': callrailSchemaEntry('companies.delete'),
	'companies.get': callrailSchemaEntry('companies.get'),
	'companies.list': callrailSchemaEntry('companies.list'),
	'companies.updateMany': callrailSchemaEntry('companies.updateMany'),
	'conversations.get': callrailSchemaEntry('conversations.get'),
	'conversations.list': callrailSchemaEntry('conversations.list'),
	'formSubmissions.create': callrailSchemaEntry('formSubmissions.create'),
	'formSubmissions.ignoreFields': callrailSchemaEntry(
		'formSubmissions.ignoreFields',
	),
	'formSubmissions.list': callrailSchemaEntry('formSubmissions.list'),
	'formSubmissions.summarize': callrailSchemaEntry('formSubmissions.summarize'),
	'formSubmissions.update': callrailSchemaEntry('formSubmissions.update'),
	'integrationFilters.create': callrailSchemaEntry('integrationFilters.create'),
	'integrationFilters.delete': callrailSchemaEntry('integrationFilters.delete'),
	'integrationFilters.get': callrailSchemaEntry('integrationFilters.get'),
	'integrationFilters.list': callrailSchemaEntry('integrationFilters.list'),
	'integrationFilters.update': callrailSchemaEntry('integrationFilters.update'),
	'integrations.create': callrailSchemaEntry('integrations.create'),
	'integrations.delete': callrailSchemaEntry('integrations.delete'),
	'integrations.get': callrailSchemaEntry('integrations.get'),
	'integrations.list': callrailSchemaEntry('integrations.list'),
	'integrations.update': callrailSchemaEntry('integrations.update'),
	'leads.getTimeline': callrailSchemaEntry('leads.getTimeline'),
	'leads.list': callrailSchemaEntry('leads.list'),
	'messageFlows.create': callrailSchemaEntry('messageFlows.create'),
	'messageFlows.delete': callrailSchemaEntry('messageFlows.delete'),
	'messageFlows.get': callrailSchemaEntry('messageFlows.get'),
	'messageFlows.list': callrailSchemaEntry('messageFlows.list'),
	'messageFlows.update': callrailSchemaEntry('messageFlows.update'),
	'messages.send': callrailSchemaEntry('messages.send'),
	'notifications.create': callrailSchemaEntry('notifications.create'),
	'notifications.delete': callrailSchemaEntry('notifications.delete'),
	'notifications.list': callrailSchemaEntry('notifications.list'),
	'notifications.update': callrailSchemaEntry('notifications.update'),
	'pageViews.listForCall': callrailSchemaEntry('pageViews.listForCall'),
	'smsThreads.get': callrailSchemaEntry('smsThreads.get'),
	'smsThreads.list': callrailSchemaEntry('smsThreads.list'),
	'smsThreads.update': callrailSchemaEntry('smsThreads.update'),
	'summaryEmails.create': callrailSchemaEntry('summaryEmails.create'),
	'summaryEmails.delete': callrailSchemaEntry('summaryEmails.delete'),
	'summaryEmails.get': callrailSchemaEntry('summaryEmails.get'),
	'summaryEmails.list': callrailSchemaEntry('summaryEmails.list'),
	'summaryEmails.update': callrailSchemaEntry('summaryEmails.update'),
	'tags.create': callrailSchemaEntry('tags.create'),
	'tags.delete': callrailSchemaEntry('tags.delete'),
	'tags.list': callrailSchemaEntry('tags.list'),
	'tags.update': callrailSchemaEntry('tags.update'),
	'trackers.create': callrailSchemaEntry('trackers.create'),
	'trackers.delete': callrailSchemaEntry('trackers.delete'),
	'trackers.get': callrailSchemaEntry('trackers.get'),
	'trackers.list': callrailSchemaEntry('trackers.list'),
	'trackers.update': callrailSchemaEntry('trackers.update'),
	'users.create': callrailSchemaEntry('users.create'),
	'users.delete': callrailSchemaEntry('users.delete'),
	'users.get': callrailSchemaEntry('users.get'),
	'users.list': callrailSchemaEntry('users.list'),
	'users.update': callrailSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof callrailEndpointsNested>;

export const callrailEndpointMeta = {
	'accounts.get': {
		riskLevel: 'read',
		description: 'Retrieving A Single Account in CallRail.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'Listing All Accounts in CallRail.',
	},
	'callerIds.create': {
		riskLevel: 'destructive',
		description: 'Creating an Outbound Caller ID in CallRail.',
	},
	'callerIds.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deleting an Outbound Caller ID in CallRail.',
	},
	'callerIds.get': {
		riskLevel: 'read',
		description: 'Retrieving a Single Outbound Caller ID in CallRail.',
	},
	'callerIds.list': {
		riskLevel: 'read',
		description: "Listing All Outbound Caller ID's in CallRail.",
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Retrieving a Single Call in CallRail.',
	},
	'calls.getRecording': {
		riskLevel: 'read',
		description: 'Retrieving a Single Call Recording in CallRail.',
	},
	'calls.getTimeSeries': {
		riskLevel: 'read',
		description: 'Summarizing Call Data by Time Series in CallRail.',
	},
	'calls.list': {
		riskLevel: 'read',
		description: 'Listing All Calls in CallRail.',
	},
	'calls.place': {
		riskLevel: 'destructive',
		description: 'Creating an Outbound Phone Call in CallRail.',
	},
	'calls.summarize': {
		riskLevel: 'read',
		description: 'Summarizing Call Data in CallRail.',
	},
	'calls.update': {
		riskLevel: 'write',
		description: 'Updating a Call in CallRail.',
	},
	'companies.create': {
		riskLevel: 'write',
		description: 'Creating a Company in CallRail.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disabling a Company in CallRail.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Retrieving a Single Company in CallRail.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'Listing All Companies in CallRail.',
	},
	'companies.updateMany': {
		riskLevel: 'write',
		description: 'Update Multiple Companies in CallRail.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Retrieving A Single Text Conversation in CallRail.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description: 'Listing All Conversations in CallRail.',
	},
	'formSubmissions.create': {
		riskLevel: 'write',
		description: 'Creating a form submission in CallRail.',
	},
	'formSubmissions.ignoreFields': {
		riskLevel: 'write',
		description: 'Ignoring Form Fields in CallRail.',
	},
	'formSubmissions.list': {
		riskLevel: 'read',
		description: 'Listing All Form Submissions in CallRail.',
	},
	'formSubmissions.summarize': {
		riskLevel: 'read',
		description: 'Summarizing Form Data in CallRail.',
	},
	'formSubmissions.update': {
		riskLevel: 'write',
		description: 'Updating a Form Submission in CallRail.',
	},
	'integrationFilters.create': {
		riskLevel: 'write',
		description: 'Creating an Integration Filter in CallRail.',
	},
	'integrationFilters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deleting an Integration Filter in CallRail.',
	},
	'integrationFilters.get': {
		riskLevel: 'read',
		description: 'Retrieving a Single Integration Filter in CallRail.',
	},
	'integrationFilters.list': {
		riskLevel: 'read',
		description: 'Listing All Integration Filters in CallRail.',
	},
	'integrationFilters.update': {
		riskLevel: 'write',
		description: 'Updating an Integration Filter in CallRail.',
	},
	'integrations.create': {
		riskLevel: 'write',
		description: 'Creating an Integration in CallRail.',
	},
	'integrations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disabling an Integration in CallRail.',
	},
	'integrations.get': {
		riskLevel: 'read',
		description: 'Retrieving a Single Integration in CallRail.',
	},
	'integrations.list': {
		riskLevel: 'read',
		description: 'Listing All Integrations in CallRail.',
	},
	'integrations.update': {
		riskLevel: 'destructive',
		description: 'Updating an Integration in CallRail.',
	},
	'leads.getTimeline': {
		riskLevel: 'read',
		description: 'Retrieving a Single Lead Timeline in CallRail.',
	},
	'leads.list': {
		riskLevel: 'read',
		description: 'Listing All Leads in CallRail.',
	},
	'messageFlows.create': {
		riskLevel: 'destructive',
		description: 'Creating a message flow in CallRail.',
	},
	'messageFlows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deleting a message flow in CallRail.',
	},
	'messageFlows.get': {
		riskLevel: 'read',
		description: 'Retrieving a single message flow in CallRail.',
	},
	'messageFlows.list': {
		riskLevel: 'read',
		description: 'Listing all message flows in CallRail.',
	},
	'messageFlows.update': {
		riskLevel: 'destructive',
		description: 'Updating a message flow in CallRail.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description: 'Send a Text Message in CallRail.',
	},
	'notifications.create': {
		riskLevel: 'destructive',
		description: 'Creating a Notification in CallRail.',
	},
	'notifications.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removing a Notification in CallRail.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description: 'Listing All Notifications in CallRail.',
	},
	'notifications.update': {
		riskLevel: 'destructive',
		description: 'Updating a Notification in CallRail.',
	},
	'pageViews.listForCall': {
		riskLevel: 'read',
		description: 'Retrieving All Page Views For A Call in CallRail.',
	},
	'smsThreads.get': {
		riskLevel: 'read',
		description: 'Retrieving A Single SMS Thread in CallRail.',
	},
	'smsThreads.list': {
		riskLevel: 'read',
		description: 'Listing All SMS Threads in CallRail.',
	},
	'smsThreads.update': {
		riskLevel: 'write',
		description: 'Update an SMS Thread in CallRail.',
	},
	'summaryEmails.create': {
		riskLevel: 'destructive',
		description: 'Create a Summary Email Subscription in CallRail.',
	},
	'summaryEmails.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a Summary Email Subscription in CallRail.',
	},
	'summaryEmails.get': {
		riskLevel: 'read',
		description: 'Retrieving a Summary Email Subscription in CallRail.',
	},
	'summaryEmails.list': {
		riskLevel: 'read',
		description: 'Listing All Summary Email Subscriptions in CallRail.',
	},
	'summaryEmails.update': {
		riskLevel: 'destructive',
		description: 'Update a Summary Email Subscription in CallRail.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Creating a Tag in CallRail.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Removing a Tag in CallRail.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Retrieving All Tags in CallRail.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Updating a Tag in CallRail.',
	},
	'trackers.create': {
		riskLevel: 'destructive',
		description: 'Create a source or session tracking number in CallRail.',
	},
	'trackers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Disabling a Tracker in CallRail.',
	},
	'trackers.get': {
		riskLevel: 'read',
		description: 'Retrieving a Single Tracker in CallRail.',
	},
	'trackers.list': {
		riskLevel: 'read',
		description: 'Listing All Trackers in CallRail.',
	},
	'trackers.update': {
		riskLevel: 'destructive',
		description: 'Update a source or session tracking number in CallRail.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Creating a User in CallRail.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deleting a User in CallRail.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieving a Single User in CallRail.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Listing All Users in CallRail.',
	},
	'users.update': {
		riskLevel: 'write',
		description: 'Updating a User in CallRail.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof callrailEndpointsNested>;
