// Generated with endpoints/operation-types.ts from CentralStationCRM's OpenAPI spec:
// one entry per operation in centralstationcrm-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { centralstationcrmSchemaEntry } from './openapi-schema';
import { createCentralStationCRMOperation as op } from './operations';

export const centralstationcrmEndpointsNested = {
	activities: {
		count: op('activities.count'),
		get: op('activities.get'),
		list: op('activities.list'),
	},
	attachments: {
		count: op('attachments.count'),
		create: op('attachments.create'),
		delete: op('attachments.delete'),
		get: op('attachments.get'),
		list: op('attachments.list'),
		search: op('attachments.search'),
	},
	avatars: {
		count: op('avatars.count'),
		delete: op('avatars.delete'),
		get: op('avatars.get'),
		list: op('avatars.list'),
	},
	calendarEvents: {
		calEventAttendees: {
			create: op('calendarEvents.calEventAttendees.create'),
			delete: op('calendarEvents.calEventAttendees.delete'),
			get: op('calendarEvents.calEventAttendees.get'),
			list: op('calendarEvents.calEventAttendees.list'),
			update: op('calendarEvents.calEventAttendees.update'),
		},
		create: op('calendarEvents.create'),
		delete: op('calendarEvents.delete'),
		get: op('calendarEvents.get'),
		list: op('calendarEvents.list'),
		update: op('calendarEvents.update'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		get: op('comments.get'),
		list: op('comments.list'),
		update: op('comments.update'),
	},
	companies: {
		addresses: {
			create: op('companies.addresses.create'),
			delete: op('companies.addresses.delete'),
			get: op('companies.addresses.get'),
			list: op('companies.addresses.list'),
			update: op('companies.addresses.update'),
		},
		avatars: {
			create: op('companies.avatars.create'),
			delete: op('companies.avatars.delete'),
			get: op('companies.avatars.get'),
			list: op('companies.avatars.list'),
		},
		contactDetails: {
			create: op('companies.contactDetails.create'),
			delete: op('companies.contactDetails.delete'),
			get: op('companies.contactDetails.get'),
			list: op('companies.contactDetails.list'),
			update: op('companies.contactDetails.update'),
		},
		count: op('companies.count'),
		create: op('companies.create'),
		delete: op('companies.delete'),
		externalEmails: {
			count: op('companies.externalEmails.count'),
			list: op('companies.externalEmails.list'),
		},
		get: op('companies.get'),
		getStats: op('companies.getStats'),
		list: op('companies.list'),
		merge: op('companies.merge'),
		search: op('companies.search'),
		update: op('companies.update'),
	},
	connection: {
		check: op('connection.check'),
	},
	contactDetails: {
		search: op('contactDetails.search'),
	},
	customFieldsTypes: {
		create: op('customFieldsTypes.create'),
		delete: op('customFieldsTypes.delete'),
		get: op('customFieldsTypes.get'),
		list: op('customFieldsTypes.list'),
		update: op('customFieldsTypes.update'),
	},
	dealTypes: {
		get: op('dealTypes.get'),
		list: op('dealTypes.list'),
	},
	deals: {
		count: op('deals.count'),
		create: op('deals.create'),
		delete: op('deals.delete'),
		externalEmails: {
			count: op('deals.externalEmails.count'),
			list: op('deals.externalEmails.list'),
		},
		get: op('deals.get'),
		getStats: op('deals.getStats'),
		list: op('deals.list'),
		search: op('deals.search'),
		update: op('deals.update'),
	},
	externalEmails: {
		attachments: {
			create: op('externalEmails.attachments.create'),
			delete: op('externalEmails.attachments.delete'),
			get: op('externalEmails.attachments.get'),
			list: op('externalEmails.attachments.list'),
		},
		count: op('externalEmails.count'),
		get: op('externalEmails.get'),
		list: op('externalEmails.list'),
	},
	filterGroups: {
		count: op('filterGroups.count'),
		get: op('filterGroups.get'),
		ids: {
			list: op('filterGroups.ids.list'),
		},
		list: op('filterGroups.list'),
	},
	groupCalendars: {
		create: op('groupCalendars.create'),
		delete: op('groupCalendars.delete'),
		get: op('groupCalendars.get'),
		list: op('groupCalendars.list'),
		update: op('groupCalendars.update'),
	},
	historicEvents: {
		list: op('historicEvents.list'),
	},
	people: {
		addresses: {
			create: op('people.addresses.create'),
			delete: op('people.addresses.delete'),
			get: op('people.addresses.get'),
			list: op('people.addresses.list'),
			update: op('people.addresses.update'),
		},
		assignees: {
			create: op('people.assignees.create'),
			delete: op('people.assignees.delete'),
			get: op('people.assignees.get'),
			list: op('people.assignees.list'),
			update: op('people.assignees.update'),
		},
		avatars: {
			create: op('people.avatars.create'),
			delete: op('people.avatars.delete'),
			get: op('people.avatars.get'),
			list: op('people.avatars.list'),
		},
		contactDetails: {
			create: op('people.contactDetails.create'),
			delete: op('people.contactDetails.delete'),
			get: op('people.contactDetails.get'),
			list: op('people.contactDetails.list'),
			update: op('people.contactDetails.update'),
		},
		count: op('people.count'),
		create: op('people.create'),
		customFields: {
			create: op('people.customFields.create'),
			delete: op('people.customFields.delete'),
			get: op('people.customFields.get'),
			list: op('people.customFields.list'),
			update: op('people.customFields.update'),
		},
		delete: op('people.delete'),
		externalEmails: {
			count: op('people.externalEmails.count'),
			list: op('people.externalEmails.list'),
		},
		get: op('people.get'),
		getStats: op('people.getStats'),
		historicEvents: {
			create: op('people.historicEvents.create'),
			delete: op('people.historicEvents.delete'),
			get: op('people.historicEvents.get'),
			list: op('people.historicEvents.list'),
			update: op('people.historicEvents.update'),
		},
		list: op('people.list'),
		merge: op('people.merge'),
		positions: {
			create: op('people.positions.create'),
			delete: op('people.positions.delete'),
			get: op('people.positions.get'),
			list: op('people.positions.list'),
			update: op('people.positions.update'),
		},
		search: op('people.search'),
		tags: {
			create: op('people.tags.create'),
			delete: op('people.tags.delete'),
			get: op('people.tags.get'),
			list: op('people.tags.list'),
			update: op('people.tags.update'),
		},
		update: op('people.update'),
	},
	protocols: {
		attachments: {
			create: op('protocols.attachments.create'),
			delete: op('protocols.attachments.delete'),
			get: op('protocols.attachments.get'),
			list: op('protocols.attachments.list'),
		},
		count: op('protocols.count'),
		create: op('protocols.create'),
		delete: op('protocols.delete'),
		get: op('protocols.get'),
		list: op('protocols.list'),
		update: op('protocols.update'),
	},
	search: {
		search: op('search.search'),
	},
	tags: {
		create: op('tags.create'),
		list: op('tags.list'),
		listNames: op('tags.listNames'),
	},
	tasks: {
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		update: op('tasks.update'),
	},
	user: {
		list: op('user.list'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		search: op('users.search'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
	},
} as const;

export const centralstationcrmEndpointSchemas = {
	'activities.count': centralstationcrmSchemaEntry('activities.count'),
	'activities.get': centralstationcrmSchemaEntry('activities.get'),
	'activities.list': centralstationcrmSchemaEntry('activities.list'),
	'attachments.count': centralstationcrmSchemaEntry('attachments.count'),
	'attachments.create': centralstationcrmSchemaEntry('attachments.create'),
	'attachments.delete': centralstationcrmSchemaEntry('attachments.delete'),
	'attachments.get': centralstationcrmSchemaEntry('attachments.get'),
	'attachments.list': centralstationcrmSchemaEntry('attachments.list'),
	'attachments.search': centralstationcrmSchemaEntry('attachments.search'),
	'avatars.count': centralstationcrmSchemaEntry('avatars.count'),
	'avatars.delete': centralstationcrmSchemaEntry('avatars.delete'),
	'avatars.get': centralstationcrmSchemaEntry('avatars.get'),
	'avatars.list': centralstationcrmSchemaEntry('avatars.list'),
	'calendarEvents.calEventAttendees.create': centralstationcrmSchemaEntry(
		'calendarEvents.calEventAttendees.create',
	),
	'calendarEvents.calEventAttendees.delete': centralstationcrmSchemaEntry(
		'calendarEvents.calEventAttendees.delete',
	),
	'calendarEvents.calEventAttendees.get': centralstationcrmSchemaEntry(
		'calendarEvents.calEventAttendees.get',
	),
	'calendarEvents.calEventAttendees.list': centralstationcrmSchemaEntry(
		'calendarEvents.calEventAttendees.list',
	),
	'calendarEvents.calEventAttendees.update': centralstationcrmSchemaEntry(
		'calendarEvents.calEventAttendees.update',
	),
	'calendarEvents.create': centralstationcrmSchemaEntry(
		'calendarEvents.create',
	),
	'calendarEvents.delete': centralstationcrmSchemaEntry(
		'calendarEvents.delete',
	),
	'calendarEvents.get': centralstationcrmSchemaEntry('calendarEvents.get'),
	'calendarEvents.list': centralstationcrmSchemaEntry('calendarEvents.list'),
	'calendarEvents.update': centralstationcrmSchemaEntry(
		'calendarEvents.update',
	),
	'comments.create': centralstationcrmSchemaEntry('comments.create'),
	'comments.delete': centralstationcrmSchemaEntry('comments.delete'),
	'comments.get': centralstationcrmSchemaEntry('comments.get'),
	'comments.list': centralstationcrmSchemaEntry('comments.list'),
	'comments.update': centralstationcrmSchemaEntry('comments.update'),
	'companies.addresses.create': centralstationcrmSchemaEntry(
		'companies.addresses.create',
	),
	'companies.addresses.delete': centralstationcrmSchemaEntry(
		'companies.addresses.delete',
	),
	'companies.addresses.get': centralstationcrmSchemaEntry(
		'companies.addresses.get',
	),
	'companies.addresses.list': centralstationcrmSchemaEntry(
		'companies.addresses.list',
	),
	'companies.addresses.update': centralstationcrmSchemaEntry(
		'companies.addresses.update',
	),
	'companies.avatars.create': centralstationcrmSchemaEntry(
		'companies.avatars.create',
	),
	'companies.avatars.delete': centralstationcrmSchemaEntry(
		'companies.avatars.delete',
	),
	'companies.avatars.get': centralstationcrmSchemaEntry(
		'companies.avatars.get',
	),
	'companies.avatars.list': centralstationcrmSchemaEntry(
		'companies.avatars.list',
	),
	'companies.contactDetails.create': centralstationcrmSchemaEntry(
		'companies.contactDetails.create',
	),
	'companies.contactDetails.delete': centralstationcrmSchemaEntry(
		'companies.contactDetails.delete',
	),
	'companies.contactDetails.get': centralstationcrmSchemaEntry(
		'companies.contactDetails.get',
	),
	'companies.contactDetails.list': centralstationcrmSchemaEntry(
		'companies.contactDetails.list',
	),
	'companies.contactDetails.update': centralstationcrmSchemaEntry(
		'companies.contactDetails.update',
	),
	'companies.count': centralstationcrmSchemaEntry('companies.count'),
	'companies.create': centralstationcrmSchemaEntry('companies.create'),
	'companies.delete': centralstationcrmSchemaEntry('companies.delete'),
	'companies.externalEmails.count': centralstationcrmSchemaEntry(
		'companies.externalEmails.count',
	),
	'companies.externalEmails.list': centralstationcrmSchemaEntry(
		'companies.externalEmails.list',
	),
	'companies.get': centralstationcrmSchemaEntry('companies.get'),
	'companies.getStats': centralstationcrmSchemaEntry('companies.getStats'),
	'companies.list': centralstationcrmSchemaEntry('companies.list'),
	'companies.merge': centralstationcrmSchemaEntry('companies.merge'),
	'companies.search': centralstationcrmSchemaEntry('companies.search'),
	'companies.update': centralstationcrmSchemaEntry('companies.update'),
	'connection.check': centralstationcrmSchemaEntry('connection.check'),
	'contactDetails.search': centralstationcrmSchemaEntry(
		'contactDetails.search',
	),
	'customFieldsTypes.create': centralstationcrmSchemaEntry(
		'customFieldsTypes.create',
	),
	'customFieldsTypes.delete': centralstationcrmSchemaEntry(
		'customFieldsTypes.delete',
	),
	'customFieldsTypes.get': centralstationcrmSchemaEntry(
		'customFieldsTypes.get',
	),
	'customFieldsTypes.list': centralstationcrmSchemaEntry(
		'customFieldsTypes.list',
	),
	'customFieldsTypes.update': centralstationcrmSchemaEntry(
		'customFieldsTypes.update',
	),
	'dealTypes.get': centralstationcrmSchemaEntry('dealTypes.get'),
	'dealTypes.list': centralstationcrmSchemaEntry('dealTypes.list'),
	'deals.count': centralstationcrmSchemaEntry('deals.count'),
	'deals.create': centralstationcrmSchemaEntry('deals.create'),
	'deals.delete': centralstationcrmSchemaEntry('deals.delete'),
	'deals.externalEmails.count': centralstationcrmSchemaEntry(
		'deals.externalEmails.count',
	),
	'deals.externalEmails.list': centralstationcrmSchemaEntry(
		'deals.externalEmails.list',
	),
	'deals.get': centralstationcrmSchemaEntry('deals.get'),
	'deals.getStats': centralstationcrmSchemaEntry('deals.getStats'),
	'deals.list': centralstationcrmSchemaEntry('deals.list'),
	'deals.search': centralstationcrmSchemaEntry('deals.search'),
	'deals.update': centralstationcrmSchemaEntry('deals.update'),
	'externalEmails.attachments.create': centralstationcrmSchemaEntry(
		'externalEmails.attachments.create',
	),
	'externalEmails.attachments.delete': centralstationcrmSchemaEntry(
		'externalEmails.attachments.delete',
	),
	'externalEmails.attachments.get': centralstationcrmSchemaEntry(
		'externalEmails.attachments.get',
	),
	'externalEmails.attachments.list': centralstationcrmSchemaEntry(
		'externalEmails.attachments.list',
	),
	'externalEmails.count': centralstationcrmSchemaEntry('externalEmails.count'),
	'externalEmails.get': centralstationcrmSchemaEntry('externalEmails.get'),
	'externalEmails.list': centralstationcrmSchemaEntry('externalEmails.list'),
	'filterGroups.count': centralstationcrmSchemaEntry('filterGroups.count'),
	'filterGroups.get': centralstationcrmSchemaEntry('filterGroups.get'),
	'filterGroups.ids.list': centralstationcrmSchemaEntry(
		'filterGroups.ids.list',
	),
	'filterGroups.list': centralstationcrmSchemaEntry('filterGroups.list'),
	'groupCalendars.create': centralstationcrmSchemaEntry(
		'groupCalendars.create',
	),
	'groupCalendars.delete': centralstationcrmSchemaEntry(
		'groupCalendars.delete',
	),
	'groupCalendars.get': centralstationcrmSchemaEntry('groupCalendars.get'),
	'groupCalendars.list': centralstationcrmSchemaEntry('groupCalendars.list'),
	'groupCalendars.update': centralstationcrmSchemaEntry(
		'groupCalendars.update',
	),
	'historicEvents.list': centralstationcrmSchemaEntry('historicEvents.list'),
	'people.addresses.create': centralstationcrmSchemaEntry(
		'people.addresses.create',
	),
	'people.addresses.delete': centralstationcrmSchemaEntry(
		'people.addresses.delete',
	),
	'people.addresses.get': centralstationcrmSchemaEntry('people.addresses.get'),
	'people.addresses.list': centralstationcrmSchemaEntry(
		'people.addresses.list',
	),
	'people.addresses.update': centralstationcrmSchemaEntry(
		'people.addresses.update',
	),
	'people.assignees.create': centralstationcrmSchemaEntry(
		'people.assignees.create',
	),
	'people.assignees.delete': centralstationcrmSchemaEntry(
		'people.assignees.delete',
	),
	'people.assignees.get': centralstationcrmSchemaEntry('people.assignees.get'),
	'people.assignees.list': centralstationcrmSchemaEntry(
		'people.assignees.list',
	),
	'people.assignees.update': centralstationcrmSchemaEntry(
		'people.assignees.update',
	),
	'people.avatars.create': centralstationcrmSchemaEntry(
		'people.avatars.create',
	),
	'people.avatars.delete': centralstationcrmSchemaEntry(
		'people.avatars.delete',
	),
	'people.avatars.get': centralstationcrmSchemaEntry('people.avatars.get'),
	'people.avatars.list': centralstationcrmSchemaEntry('people.avatars.list'),
	'people.contactDetails.create': centralstationcrmSchemaEntry(
		'people.contactDetails.create',
	),
	'people.contactDetails.delete': centralstationcrmSchemaEntry(
		'people.contactDetails.delete',
	),
	'people.contactDetails.get': centralstationcrmSchemaEntry(
		'people.contactDetails.get',
	),
	'people.contactDetails.list': centralstationcrmSchemaEntry(
		'people.contactDetails.list',
	),
	'people.contactDetails.update': centralstationcrmSchemaEntry(
		'people.contactDetails.update',
	),
	'people.count': centralstationcrmSchemaEntry('people.count'),
	'people.create': centralstationcrmSchemaEntry('people.create'),
	'people.customFields.create': centralstationcrmSchemaEntry(
		'people.customFields.create',
	),
	'people.customFields.delete': centralstationcrmSchemaEntry(
		'people.customFields.delete',
	),
	'people.customFields.get': centralstationcrmSchemaEntry(
		'people.customFields.get',
	),
	'people.customFields.list': centralstationcrmSchemaEntry(
		'people.customFields.list',
	),
	'people.customFields.update': centralstationcrmSchemaEntry(
		'people.customFields.update',
	),
	'people.delete': centralstationcrmSchemaEntry('people.delete'),
	'people.externalEmails.count': centralstationcrmSchemaEntry(
		'people.externalEmails.count',
	),
	'people.externalEmails.list': centralstationcrmSchemaEntry(
		'people.externalEmails.list',
	),
	'people.get': centralstationcrmSchemaEntry('people.get'),
	'people.getStats': centralstationcrmSchemaEntry('people.getStats'),
	'people.historicEvents.create': centralstationcrmSchemaEntry(
		'people.historicEvents.create',
	),
	'people.historicEvents.delete': centralstationcrmSchemaEntry(
		'people.historicEvents.delete',
	),
	'people.historicEvents.get': centralstationcrmSchemaEntry(
		'people.historicEvents.get',
	),
	'people.historicEvents.list': centralstationcrmSchemaEntry(
		'people.historicEvents.list',
	),
	'people.historicEvents.update': centralstationcrmSchemaEntry(
		'people.historicEvents.update',
	),
	'people.list': centralstationcrmSchemaEntry('people.list'),
	'people.merge': centralstationcrmSchemaEntry('people.merge'),
	'people.positions.create': centralstationcrmSchemaEntry(
		'people.positions.create',
	),
	'people.positions.delete': centralstationcrmSchemaEntry(
		'people.positions.delete',
	),
	'people.positions.get': centralstationcrmSchemaEntry('people.positions.get'),
	'people.positions.list': centralstationcrmSchemaEntry(
		'people.positions.list',
	),
	'people.positions.update': centralstationcrmSchemaEntry(
		'people.positions.update',
	),
	'people.search': centralstationcrmSchemaEntry('people.search'),
	'people.tags.create': centralstationcrmSchemaEntry('people.tags.create'),
	'people.tags.delete': centralstationcrmSchemaEntry('people.tags.delete'),
	'people.tags.get': centralstationcrmSchemaEntry('people.tags.get'),
	'people.tags.list': centralstationcrmSchemaEntry('people.tags.list'),
	'people.tags.update': centralstationcrmSchemaEntry('people.tags.update'),
	'people.update': centralstationcrmSchemaEntry('people.update'),
	'protocols.attachments.create': centralstationcrmSchemaEntry(
		'protocols.attachments.create',
	),
	'protocols.attachments.delete': centralstationcrmSchemaEntry(
		'protocols.attachments.delete',
	),
	'protocols.attachments.get': centralstationcrmSchemaEntry(
		'protocols.attachments.get',
	),
	'protocols.attachments.list': centralstationcrmSchemaEntry(
		'protocols.attachments.list',
	),
	'protocols.count': centralstationcrmSchemaEntry('protocols.count'),
	'protocols.create': centralstationcrmSchemaEntry('protocols.create'),
	'protocols.delete': centralstationcrmSchemaEntry('protocols.delete'),
	'protocols.get': centralstationcrmSchemaEntry('protocols.get'),
	'protocols.list': centralstationcrmSchemaEntry('protocols.list'),
	'protocols.update': centralstationcrmSchemaEntry('protocols.update'),
	'search.search': centralstationcrmSchemaEntry('search.search'),
	'tags.create': centralstationcrmSchemaEntry('tags.create'),
	'tags.list': centralstationcrmSchemaEntry('tags.list'),
	'tags.listNames': centralstationcrmSchemaEntry('tags.listNames'),
	'tasks.create': centralstationcrmSchemaEntry('tasks.create'),
	'tasks.delete': centralstationcrmSchemaEntry('tasks.delete'),
	'tasks.get': centralstationcrmSchemaEntry('tasks.get'),
	'tasks.list': centralstationcrmSchemaEntry('tasks.list'),
	'tasks.update': centralstationcrmSchemaEntry('tasks.update'),
	'user.list': centralstationcrmSchemaEntry('user.list'),
	'users.get': centralstationcrmSchemaEntry('users.get'),
	'users.list': centralstationcrmSchemaEntry('users.list'),
	'users.search': centralstationcrmSchemaEntry('users.search'),
	'webhooks.create': centralstationcrmSchemaEntry('webhooks.create'),
	'webhooks.delete': centralstationcrmSchemaEntry('webhooks.delete'),
	'webhooks.get': centralstationcrmSchemaEntry('webhooks.get'),
	'webhooks.list': centralstationcrmSchemaEntry('webhooks.list'),
} satisfies RequiredPluginEndpointSchemas<
	typeof centralstationcrmEndpointsNested
>;

export const centralstationcrmEndpointMeta = {
	'activities.count': {
		riskLevel: 'read',
		description:
			'Retrieves activities count for the record, account or user with the specified pagination and filters.',
	},
	'activities.get': {
		riskLevel: 'read',
		description:
			'Retrieve activity in the connected CentralStationCRM account.',
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'One of `person_id`, `company_id`, `deal_id`, `project_id`, `user_id` or `account_id` is required to scope the activities. Without any of them the request is rejected with HTTP 400.',
	},
	'attachments.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount and total file size in the connected CentralStationCRM account.',
	},
	'attachments.create': {
		riskLevel: 'write',
		description:
			'Create attachment in the connected CentralStationCRM account.',
	},
	'attachments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete attachment in the connected CentralStationCRM account.',
	},
	'attachments.get': {
		riskLevel: 'read',
		description:
			'Retrieve attachment in the connected CentralStationCRM account.',
	},
	'attachments.list': {
		riskLevel: 'read',
		description:
			'Retrieves all attachments with the specified pagination and filters.',
	},
	'attachments.search': {
		riskLevel: 'read',
		description:
			'Retrieves attachments matching the search in the connected CentralStationCRM account.',
	},
	'avatars.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount and total file size in the connected CentralStationCRM account.',
	},
	'avatars.delete': {
		riskLevel: 'destructive',
		description: 'Delete avatar in the connected CentralStationCRM account.',
	},
	'avatars.get': {
		riskLevel: 'read',
		description: 'Retrieve avatar in the connected CentralStationCRM account.',
	},
	'avatars.list': {
		riskLevel: 'read',
		description:
			'Retrieves all avatars with the specified pagination and filters.',
	},
	'calendarEvents.calEventAttendees.create': {
		riskLevel: 'write',
		description:
			'Creates a cal event attendee in the connected CentralStationCRM account.',
	},
	'calendarEvents.calEventAttendees.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a cal event attendee in the connected CentralStationCRM account.',
	},
	'calendarEvents.calEventAttendees.get': {
		riskLevel: 'read',
		description:
			'Retrieves a cal event attendee in the connected CentralStationCRM account.',
	},
	'calendarEvents.calEventAttendees.list': {
		riskLevel: 'read',
		description:
			'Retrieves all cal event attendees in the connected CentralStationCRM account.',
	},
	'calendarEvents.calEventAttendees.update': {
		riskLevel: 'write',
		description:
			'Update a cal event attendee in the connected CentralStationCRM account.',
	},
	'calendarEvents.create': {
		riskLevel: 'destructive',
		description:
			'Creates a cal event in the connected CentralStationCRM account.',
	},
	'calendarEvents.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a cal event in the connected CentralStationCRM account.',
	},
	'calendarEvents.get': {
		riskLevel: 'read',
		description:
			'Retrieves a cal event in the connected CentralStationCRM account.',
	},
	'calendarEvents.list': {
		riskLevel: 'read',
		description:
			'Retrieves all cal events of the account with the specified pagination and filters.',
	},
	'calendarEvents.update': {
		riskLevel: 'destructive',
		description:
			'Update a cal event in the connected CentralStationCRM account.',
	},
	'comments.create': {
		riskLevel: 'write',
		description:
			'Creates a comment in the connected CentralStationCRM account.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a comment in the connected CentralStationCRM account.',
	},
	'comments.get': {
		riskLevel: 'read',
		description:
			'Retrieves a comment in the connected CentralStationCRM account.',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'Retrieves all comments of the account with the specified pagination and filters.',
	},
	'comments.update': {
		riskLevel: 'write',
		description: 'Update a comment in the connected CentralStationCRM account.',
	},
	'companies.addresses.create': {
		riskLevel: 'write',
		description:
			'Creates a basic Addr in the connected CentralStationCRM account.',
	},
	'companies.addresses.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a addrs in the connected CentralStationCRM account.',
	},
	'companies.addresses.get': {
		riskLevel: 'read',
		description:
			'Retrieves the addr in the connected CentralStationCRM account.',
	},
	'companies.addresses.list': {
		riskLevel: 'read',
		description:
			'Retrieves all addrs of the company with the specified pagination and filters.',
	},
	'companies.addresses.update': {
		riskLevel: 'write',
		description: 'Update a addr in the connected CentralStationCRM account.',
	},
	'companies.avatars.create': {
		riskLevel: 'write',
		description: 'Create avatar in the connected CentralStationCRM account.',
	},
	'companies.avatars.delete': {
		riskLevel: 'destructive',
		description: 'Delete avatar in the connected CentralStationCRM account.',
	},
	'companies.avatars.get': {
		riskLevel: 'read',
		description: 'Retrieve avatar in the connected CentralStationCRM account.',
	},
	'companies.avatars.list': {
		riskLevel: 'read',
		description:
			'Retrieves all avatars with the specified pagination and filters.',
	},
	'companies.contactDetails.create': {
		riskLevel: 'write',
		description:
			'Creates a basic tel in the connected CentralStationCRM account.',
	},
	'companies.contactDetails.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a contact_detail in the connected CentralStationCRM account.',
	},
	'companies.contactDetails.get': {
		riskLevel: 'read',
		description:
			'Retrieves the tel in the connected CentralStationCRM account.',
	},
	'companies.contactDetails.list': {
		riskLevel: 'read',
		description:
			'Retrieves all contact_details of the company with the specified pagination and filters.',
	},
	'companies.contactDetails.update': {
		riskLevel: 'write',
		description:
			'Update a contact_detail in the connected CentralStationCRM account.',
	},
	'companies.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of companies in the connected CentralStationCRM account.',
	},
	'companies.create': {
		riskLevel: 'destructive',
		description:
			'When creating a company you may add nested attributes aside the basic company attributes. Some can be found within the examples below. All allowed nested options are custom_fields_attributes, avatar_attributes, tels_attributes, emails_attributes, homepages_attributes, ims_attributes, sms_attributes, addrs_attributes, tags_attributes and connections_attributes.',
	},
	'companies.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a company in the connected CentralStationCRM account.',
	},
	'companies.externalEmails.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of external_emails in the connected CentralStationCRM account.',
	},
	'companies.externalEmails.list': {
		riskLevel: 'read',
		description:
			'Retrieves all external_emails with the specified pagination and filters.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Retrieves a company in the connected CentralStationCRM account.',
	},
	'companies.getStats': {
		riskLevel: 'read',
		description:
			'Retrieves key information of companies in the connected CentralStationCRM account.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			'Retrieves all companies with the specified pagination and filters.',
	},
	'companies.merge': {
		riskLevel: 'destructive',
		description:
			'Merge another company in the connected CentralStationCRM account.',
	},
	'companies.search': {
		riskLevel: 'read',
		description:
			'Retrieves companies matching the search with the specified pagination and filters.',
	},
	'companies.update': {
		riskLevel: 'destructive',
		description: 'Update a company in the connected CentralStationCRM account.',
	},
	'connection.check': {
		riskLevel: 'read',
		description:
			'Retrieves the connection status of the api key in the connected CentralStationCRM account.',
	},
	'contactDetails.search': {
		riskLevel: 'read',
		description:
			'Retrieves all records matching the contact_details search with the specified pagination and filters.',
	},
	'customFieldsTypes.create': {
		riskLevel: 'write',
		description:
			'Creates a custom field type in the connected CentralStationCRM account.',
	},
	'customFieldsTypes.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a custom field type in the connected CentralStationCRM account.',
	},
	'customFieldsTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieves a custom field type in the connected CentralStationCRM account.',
	},
	'customFieldsTypes.list': {
		riskLevel: 'read',
		description:
			'Retrieves all CustomFieldTypes of the account with the specified pagination and filters.',
	},
	'customFieldsTypes.update': {
		riskLevel: 'write',
		description:
			'The ftype of an existing custom field type cannot be changed. category and position are ignored.',
	},
	'dealTypes.get': {
		riskLevel: 'read',
		description:
			'Retrieves a deal type with its stages in the connected CentralStationCRM account.',
	},
	'dealTypes.list': {
		riskLevel: 'read',
		description:
			'Retrieves all deal types of the account in the connected CentralStationCRM account.',
	},
	'deals.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of deals in the connected CentralStationCRM account.',
	},
	'deals.create': {
		riskLevel: 'destructive',
		description:
			'When creating a deal you may add nested attributes aside the basic deal attributes. Some can be found within the examples below. All allowed nested options are custom_fields_attributes and tags_attributes.',
	},
	'deals.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a deal in the connected CentralStationCRM account.',
	},
	'deals.externalEmails.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of external_emails in the connected CentralStationCRM account.',
	},
	'deals.externalEmails.list': {
		riskLevel: 'read',
		description:
			'Retrieves all external_emails with the specified pagination and filters.',
	},
	'deals.get': {
		riskLevel: 'read',
		description: 'Retrieves a deal in the connected CentralStationCRM account.',
	},
	'deals.getStats': {
		riskLevel: 'read',
		description:
			'Retrieves key information of deals in the connected CentralStationCRM account.',
	},
	'deals.list': {
		riskLevel: 'read',
		description:
			'Retrieves all deals with the specified pagination and filters.',
	},
	'deals.search': {
		riskLevel: 'read',
		description:
			'Retrieves deals matching the search with the specified pagination and filters.',
	},
	'deals.update': {
		riskLevel: 'destructive',
		description: 'Update a deal in the connected CentralStationCRM account.',
	},
	'externalEmails.attachments.create': {
		riskLevel: 'write',
		description:
			'Create attachment in the connected CentralStationCRM account.',
	},
	'externalEmails.attachments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete attachment in the connected CentralStationCRM account.',
	},
	'externalEmails.attachments.get': {
		riskLevel: 'read',
		description:
			'Retrieve attachment in the connected CentralStationCRM account.',
	},
	'externalEmails.attachments.list': {
		riskLevel: 'read',
		description:
			'Retrieves all attachments with the specified pagination and filters.',
	},
	'externalEmails.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of external_emails in the connected CentralStationCRM account.',
	},
	'externalEmails.get': {
		riskLevel: 'read',
		description:
			'Retrieves a external_email in the connected CentralStationCRM account.',
	},
	'externalEmails.list': {
		riskLevel: 'read',
		description:
			'Retrieves all external_emails with the specified pagination and filters.',
	},
	'filterGroups.count': {
		riskLevel: 'read',
		description:
			'Retrieves count of filter_groups matching records in the connected CentralStationCRM account.',
	},
	'filterGroups.get': {
		riskLevel: 'read',
		description:
			'Retrieves records matching the filter group in the connected CentralStationCRM account.',
	},
	'filterGroups.ids.list': {
		riskLevel: 'read',
		description:
			'Retrieve ids of records matching the filter group in the connected CentralStationCRM account.',
	},
	'filterGroups.list': {
		riskLevel: 'read',
		description:
			'Retrieves all filter_groups of the account with the specified pagination and filters.',
	},
	'groupCalendars.create': {
		riskLevel: 'write',
		description:
			'Creates a group calendar in the connected CentralStationCRM account.',
	},
	'groupCalendars.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a group calendar in the connected CentralStationCRM account.',
	},
	'groupCalendars.get': {
		riskLevel: 'read',
		description:
			'Retrieves a group calendar in the connected CentralStationCRM account.',
	},
	'groupCalendars.list': {
		riskLevel: 'read',
		description:
			'Retrieves all group calendars with the specified pagination and filters.',
	},
	'groupCalendars.update': {
		riskLevel: 'write',
		description:
			'Update a group calendar in the connected CentralStationCRM account.',
	},
	'historicEvents.list': {
		riskLevel: 'read',
		description:
			'Retrieves all historic_events of the account with the specified pagination and filters.',
	},
	'people.addresses.create': {
		riskLevel: 'write',
		description:
			'Creates a basic Addr in the connected CentralStationCRM account.',
	},
	'people.addresses.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a addrs in the connected CentralStationCRM account.',
	},
	'people.addresses.get': {
		riskLevel: 'read',
		description:
			'Retrieves the addr in the connected CentralStationCRM account.',
	},
	'people.addresses.list': {
		riskLevel: 'read',
		description:
			'Retrieves all addrs of the person with the specified pagination and filters.',
	},
	'people.addresses.update': {
		riskLevel: 'write',
		description: 'Update a addr in the connected CentralStationCRM account.',
	},
	'people.assignees.create': {
		riskLevel: 'write',
		description:
			'Creates an assi of the person in the connected CentralStationCRM account.',
	},
	'people.assignees.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a assi in the connected CentralStationCRM account.',
	},
	'people.assignees.get': {
		riskLevel: 'read',
		description:
			'Retrieves the assi in the connected CentralStationCRM account.',
	},
	'people.assignees.list': {
		riskLevel: 'read',
		description:
			'Retrieves all assis of the person with the specified pagination and filters.',
	},
	'people.assignees.update': {
		riskLevel: 'write',
		description: 'Update a assi in the connected CentralStationCRM account.',
	},
	'people.avatars.create': {
		riskLevel: 'write',
		description: 'Create avatar in the connected CentralStationCRM account.',
	},
	'people.avatars.delete': {
		riskLevel: 'destructive',
		description: 'Delete avatar in the connected CentralStationCRM account.',
	},
	'people.avatars.get': {
		riskLevel: 'read',
		description: 'Retrieve avatar in the connected CentralStationCRM account.',
	},
	'people.avatars.list': {
		riskLevel: 'read',
		description:
			'Retrieves all avatars with the specified pagination and filters.',
	},
	'people.contactDetails.create': {
		riskLevel: 'write',
		description:
			'Creates a basic tel in the connected CentralStationCRM account.',
	},
	'people.contactDetails.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a contact_detail in the connected CentralStationCRM account.',
	},
	'people.contactDetails.get': {
		riskLevel: 'read',
		description:
			'Retrieves the tel in the connected CentralStationCRM account.',
	},
	'people.contactDetails.list': {
		riskLevel: 'read',
		description:
			'Retrieves all contact_details of the person with the specified pagination and filters.',
	},
	'people.contactDetails.update': {
		riskLevel: 'write',
		description:
			'Update a contact_detail in the connected CentralStationCRM account.',
	},
	'people.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of people in the connected CentralStationCRM account.',
	},
	'people.create': {
		riskLevel: 'destructive',
		description:
			'When creating a person you may add nested attributes aside the basic person attributes. Some can be found within the examples below. All allowed nested options are custom_fields_attributes, avatar_attributes, tels_attributes, emails_attributes, homepages_attributes, ims_attributes, sms_attributes, addrs_attributes, assis_attributes, historic_events_attributes, positions_attributes, tags_attributes and connections_attributes.',
	},
	'people.customFields.create': {
		riskLevel: 'write',
		description:
			'Creates a basic custom field in the connected CentralStationCRM account.',
	},
	'people.customFields.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a custom_field in the connected CentralStationCRM account.',
	},
	'people.customFields.get': {
		riskLevel: 'read',
		description:
			'Retrieves the custom field in the connected CentralStationCRM account.',
	},
	'people.customFields.list': {
		riskLevel: 'read',
		description:
			'Retrieves all custom_fields of the person with the specified pagination and filters.',
	},
	'people.customFields.update': {
		riskLevel: 'write',
		description:
			'Update a custom_field in the connected CentralStationCRM account.',
	},
	'people.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a person in the connected CentralStationCRM account.',
	},
	'people.externalEmails.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of external_emails in the connected CentralStationCRM account.',
	},
	'people.externalEmails.list': {
		riskLevel: 'read',
		description:
			'Retrieves all external_emails with the specified pagination and filters.',
	},
	'people.get': {
		riskLevel: 'read',
		description:
			'Retrieves a person in the connected CentralStationCRM account.',
	},
	'people.getStats': {
		riskLevel: 'read',
		description:
			'Retrieves key information of people in the connected CentralStationCRM account.',
	},
	'people.historicEvents.create': {
		riskLevel: 'write',
		description:
			'Creates a basic historic_event in the connected CentralStationCRM account.',
	},
	'people.historicEvents.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a historic_event in the connected CentralStationCRM account.',
	},
	'people.historicEvents.get': {
		riskLevel: 'read',
		description:
			'Retrieves the historic_event in the connected CentralStationCRM account.',
	},
	'people.historicEvents.list': {
		riskLevel: 'read',
		description:
			'Retrieves all historic_events of the person with the specified pagination and filters.',
	},
	'people.historicEvents.update': {
		riskLevel: 'write',
		description:
			'Update a historic_event in the connected CentralStationCRM account.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'Retrieves all people with the specified pagination and filters.',
	},
	'people.merge': {
		riskLevel: 'destructive',
		description:
			'Merge another person in the connected CentralStationCRM account.',
	},
	'people.positions.create': {
		riskLevel: 'write',
		description:
			'Creates a basic position in the connected CentralStationCRM account.',
	},
	'people.positions.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a position in the connected CentralStationCRM account.',
	},
	'people.positions.get': {
		riskLevel: 'read',
		description:
			'Retrieves a position in the connected CentralStationCRM account.',
	},
	'people.positions.list': {
		riskLevel: 'read',
		description:
			'Retrieves all positions with the specified pagination and filters.',
	},
	'people.positions.update': {
		riskLevel: 'write',
		description:
			'Update a position in the connected CentralStationCRM account.',
	},
	'people.search': {
		riskLevel: 'read',
		description:
			'Retrieves people matching the search with the specified pagination and filters.',
	},
	'people.tags.create': {
		riskLevel: 'write',
		description:
			'Creates a basic tag in the connected CentralStationCRM account.',
	},
	'people.tags.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a tag in the connected CentralStationCRM account.',
	},
	'people.tags.get': {
		riskLevel: 'read',
		description: 'Retrieves a tag in the connected CentralStationCRM account.',
	},
	'people.tags.list': {
		riskLevel: 'read',
		description:
			'Retrieves all tags with the specified pagination and filters.',
	},
	'people.tags.update': {
		riskLevel: 'write',
		description: 'Update a tag in the connected CentralStationCRM account.',
	},
	'people.update': {
		riskLevel: 'destructive',
		description: 'Update a person in the connected CentralStationCRM account.',
	},
	'protocols.attachments.create': {
		riskLevel: 'write',
		description:
			'Create attachment in the connected CentralStationCRM account.',
	},
	'protocols.attachments.delete': {
		riskLevel: 'destructive',
		description:
			'Delete attachment in the connected CentralStationCRM account.',
	},
	'protocols.attachments.get': {
		riskLevel: 'read',
		description:
			'Retrieve attachment in the connected CentralStationCRM account.',
	},
	'protocols.attachments.list': {
		riskLevel: 'read',
		description:
			'Retrieves all attachments with the specified pagination and filters.',
	},
	'protocols.count': {
		riskLevel: 'read',
		description:
			'Retrieves total amount of protocols in the connected CentralStationCRM account.',
	},
	'protocols.create': {
		riskLevel: 'write',
		description:
			'Creates a protocol in the connected CentralStationCRM account.',
	},
	'protocols.delete': {
		riskLevel: 'destructive',
		description:
			'Destroy a protocol in the connected CentralStationCRM account.',
	},
	'protocols.get': {
		riskLevel: 'read',
		description:
			'Retrieves a protocol in the connected CentralStationCRM account.',
	},
	'protocols.list': {
		riskLevel: 'read',
		description:
			'Retrieves all protocols with the specified pagination and filters.',
	},
	'protocols.update': {
		riskLevel: 'write',
		description:
			'Update a protocol in the connected CentralStationCRM account.',
	},
	'search.search': {
		riskLevel: 'read',
		description:
			'Retrieves search results in the connected CentralStationCRM account.',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Creates a basic tag in the connected CentralStationCRM account.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Retrieves all tags with the specified pagination and filters.',
	},
	'tags.listNames': {
		riskLevel: 'read',
		description:
			'Retrieves all tags with the specified pagination and filters.',
	},
	'tasks.create': {
		riskLevel: 'write',
		description: 'Creates a task in the connected CentralStationCRM account.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a task in the connected CentralStationCRM account.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Retrieves a task in the connected CentralStationCRM account.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Retrieves all tasks of the account with the specified pagination and filters.',
	},
	'tasks.update': {
		riskLevel: 'write',
		description: 'Update a task in the connected CentralStationCRM account.',
	},
	'user.list': {
		riskLevel: 'read',
		description:
			'Retrieve the current API user details in the connected CentralStationCRM account.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Retrieves a user in the connected CentralStationCRM account.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Retrieves all users of the account with the specified pagination and filters.',
	},
	'users.search': {
		riskLevel: 'read',
		description:
			'Retrieves users matching the search with the specified pagination and filters.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Creates a hook in the connected CentralStationCRM account.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Destroy a hook in the connected CentralStationCRM account.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Retrieves a hook in the connected CentralStationCRM account.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			'Retrieves all hooks of the account with the specified pagination and filters.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof centralstationcrmEndpointsNested
>;
