// Generated with endpoints/operation-types.ts from Zenefits's OpenAPI spec:
// one entry per operation in zenefits-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zenefitsSchemaEntry } from './openapi-schema';
import { createZenefitsOperation as op } from './operations';

export const zenefitsEndpointsNested = {
	applications: {
		get: op('applications.get'),
		list: op('applications.list'),
	},
	companies: {
		get: op('companies.get'),
		list: op('companies.list'),
	},
	companyBanks: {
		get: op('companyBanks.get'),
		list: op('companyBanks.list'),
		listByCompany: op('companyBanks.listByCompany'),
	},
	customFields: {
		get: op('customFields.get'),
		list: op('customFields.list'),
	},
	departments: {
		get: op('departments.get'),
		list: op('departments.list'),
		listByCompany: op('departments.listByCompany'),
	},
	employeeBanks: {
		get: op('employeeBanks.get'),
		list: op('employeeBanks.list'),
		listByPerson: op('employeeBanks.listByPerson'),
	},
	employments: {
		get: op('employments.get'),
		list: op('employments.list'),
		listByPerson: op('employments.listByPerson'),
	},
	flows: {
		list: op('flows.list'),
		listBySubscription: op('flows.listBySubscription'),
		updateFields: op('flows.updateFields'),
	},
	installations: {
		get: op('installations.get'),
		list: op('installations.list'),
		updateFields: op('installations.updateFields'),
		updateStatus: op('installations.updateStatus'),
	},
	laborGroupTypes: {
		get: op('laborGroupTypes.get'),
		list: op('laborGroupTypes.list'),
	},
	laborGroups: {
		get: op('laborGroups.get'),
		list: op('laborGroups.list'),
		listByType: op('laborGroups.listByType'),
	},
	locations: {
		get: op('locations.get'),
		list: op('locations.list'),
		listByCompany: op('locations.listByCompany'),
	},
	me: {
		get: op('me.get'),
	},
	people: {
		get: op('people.get'),
		list: op('people.list'),
		listByCompany: op('people.listByCompany'),
	},
	subscriptions: {
		updateFields: op('subscriptions.updateFields'),
		updateStatus: op('subscriptions.updateStatus'),
	},
	vacationRequests: {
		get: op('vacationRequests.get'),
		list: op('vacationRequests.list'),
		listByType: op('vacationRequests.listByType'),
	},
} as const;

export const zenefitsEndpointSchemas = {
	'applications.get': zenefitsSchemaEntry('applications.get'),
	'applications.list': zenefitsSchemaEntry('applications.list'),
	'companies.get': zenefitsSchemaEntry('companies.get'),
	'companies.list': zenefitsSchemaEntry('companies.list'),
	'companyBanks.get': zenefitsSchemaEntry('companyBanks.get'),
	'companyBanks.list': zenefitsSchemaEntry('companyBanks.list'),
	'companyBanks.listByCompany': zenefitsSchemaEntry(
		'companyBanks.listByCompany',
	),
	'customFields.get': zenefitsSchemaEntry('customFields.get'),
	'customFields.list': zenefitsSchemaEntry('customFields.list'),
	'departments.get': zenefitsSchemaEntry('departments.get'),
	'departments.list': zenefitsSchemaEntry('departments.list'),
	'departments.listByCompany': zenefitsSchemaEntry('departments.listByCompany'),
	'employeeBanks.get': zenefitsSchemaEntry('employeeBanks.get'),
	'employeeBanks.list': zenefitsSchemaEntry('employeeBanks.list'),
	'employeeBanks.listByPerson': zenefitsSchemaEntry(
		'employeeBanks.listByPerson',
	),
	'employments.get': zenefitsSchemaEntry('employments.get'),
	'employments.list': zenefitsSchemaEntry('employments.list'),
	'employments.listByPerson': zenefitsSchemaEntry('employments.listByPerson'),
	'flows.list': zenefitsSchemaEntry('flows.list'),
	'flows.listBySubscription': zenefitsSchemaEntry('flows.listBySubscription'),
	'flows.updateFields': zenefitsSchemaEntry('flows.updateFields'),
	'installations.get': zenefitsSchemaEntry('installations.get'),
	'installations.list': zenefitsSchemaEntry('installations.list'),
	'installations.updateFields': zenefitsSchemaEntry(
		'installations.updateFields',
	),
	'installations.updateStatus': zenefitsSchemaEntry(
		'installations.updateStatus',
	),
	'laborGroupTypes.get': zenefitsSchemaEntry('laborGroupTypes.get'),
	'laborGroupTypes.list': zenefitsSchemaEntry('laborGroupTypes.list'),
	'laborGroups.get': zenefitsSchemaEntry('laborGroups.get'),
	'laborGroups.list': zenefitsSchemaEntry('laborGroups.list'),
	'laborGroups.listByType': zenefitsSchemaEntry('laborGroups.listByType'),
	'locations.get': zenefitsSchemaEntry('locations.get'),
	'locations.list': zenefitsSchemaEntry('locations.list'),
	'locations.listByCompany': zenefitsSchemaEntry('locations.listByCompany'),
	'me.get': zenefitsSchemaEntry('me.get'),
	'people.get': zenefitsSchemaEntry('people.get'),
	'people.list': zenefitsSchemaEntry('people.list'),
	'people.listByCompany': zenefitsSchemaEntry('people.listByCompany'),
	'subscriptions.updateFields': zenefitsSchemaEntry(
		'subscriptions.updateFields',
	),
	'subscriptions.updateStatus': zenefitsSchemaEntry(
		'subscriptions.updateStatus',
	),
	'vacationRequests.get': zenefitsSchemaEntry('vacationRequests.get'),
	'vacationRequests.list': zenefitsSchemaEntry('vacationRequests.list'),
	'vacationRequests.listByType': zenefitsSchemaEntry(
		'vacationRequests.listByType',
	),
} satisfies RequiredPluginEndpointSchemas<typeof zenefitsEndpointsNested>;

export const zenefitsEndpointMeta = {
	'applications.get': {
		riskLevel: 'read',
		description: 'Get one application by its identifier.',
	},
	'applications.list': {
		riskLevel: 'read',
		description: 'List applications visible to the access token.',
	},
	'companies.get': {
		riskLevel: 'read',
		description: 'Get one companie by ID.',
	},
	'companies.list': {
		riskLevel: 'read',
		description: 'List companies accessible to the connected account.',
	},
	'companyBanks.get': {
		riskLevel: 'read',
		description: 'Get one company bank account by ID.',
	},
	'companyBanks.list': {
		riskLevel: 'read',
		description: "Returns information about a company's bank account.",
	},
	'companyBanks.listByCompany': {
		riskLevel: 'read',
		description: 'List bank account metadata for a company.',
	},
	'customFields.get': {
		riskLevel: 'read',
		description: 'Get one custom field by ID.',
	},
	'customFields.list': {
		riskLevel: 'read',
		description: "Returns information about a company's custom fields.",
	},
	'departments.get': {
		riskLevel: 'read',
		description: 'Get one department by ID.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: "Returns a list of a company's departments.",
	},
	'departments.listByCompany': {
		riskLevel: 'read',
		description: "Returns a list of a company's departments.",
	},
	'employeeBanks.get': {
		riskLevel: 'read',
		description: 'Get one employee bank account by ID.',
	},
	'employeeBanks.list': {
		riskLevel: 'read',
		description: "Returns information about an employee's bank account.",
	},
	'employeeBanks.listByPerson': {
		riskLevel: 'read',
		description: 'List bank account metadata for an employee.',
	},
	'employments.get': {
		riskLevel: 'read',
		description: 'Get one employment by ID.',
	},
	'employments.list': {
		riskLevel: 'read',
		description:
			"Returns information about an employee's historical employment.",
	},
	'employments.listByPerson': {
		riskLevel: 'read',
		description:
			"Returns information about an employee's historical employment.",
	},
	'flows.list': {
		riskLevel: 'read',
		description:
			'Returns information about the flows (e.g. hiring) completed by people who have added your application.',
	},
	'flows.listBySubscription': {
		riskLevel: 'read',
		description:
			'Returns information about the flows (e.g. hiring) completed by people who have added your application.',
	},
	'flows.updateFields': {
		riskLevel: 'destructive',
		description: 'Set the custom data keys and values for a completed flow.',
	},
	'installations.get': {
		riskLevel: 'read',
		description: 'Get one company installation by ID.',
	},
	'installations.list': {
		riskLevel: 'read',
		description:
			'Returns information about the installations for companies who have added your application.',
	},
	'installations.updateFields': {
		riskLevel: 'destructive',
		description: 'Set custom data keys and values for a company installation.',
	},
	'installations.updateStatus': {
		riskLevel: 'destructive',
		description: 'Change a company installation status to ok or not_enrolled.',
	},
	'laborGroupTypes.get': {
		riskLevel: 'read',
		description: 'Get one labor group type by ID.',
	},
	'laborGroupTypes.list': {
		riskLevel: 'read',
		description: "Returns information about a company's labor group types.",
	},
	'laborGroups.get': {
		riskLevel: 'read',
		description: 'Get one labor group by ID.',
	},
	'laborGroups.list': {
		riskLevel: 'read',
		description: "Returns information about a company's labor groups.",
	},
	'laborGroups.listByType': {
		riskLevel: 'read',
		description: "Returns information about a company's labor groups.",
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Get one location by ID.',
	},
	'locations.list': {
		riskLevel: 'read',
		description: "Returns a list of a company's locations.",
	},
	'locations.listByCompany': {
		riskLevel: 'read',
		description: "Returns a list of a company's locations.",
	},
	'me.get': {
		riskLevel: 'read',
		description: 'Get one me by ID.',
	},
	'people.get': {
		riskLevel: 'read',
		description: 'Get one employee by the internal person ID.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'List employees accessible to the connected account. Follow data.next_url by passing its starting_after cursor.',
	},
	'people.listByCompany': {
		riskLevel: 'read',
		description: 'List employees at one company and apply supported filters.',
	},
	'subscriptions.updateFields': {
		riskLevel: 'destructive',
		description: 'Set custom data keys and values for a person subscription.',
	},
	'subscriptions.updateStatus': {
		riskLevel: 'destructive',
		description:
			'Change the linked subscription status to ok, not_enrolled, or disabled.',
	},
	'vacationRequests.get': {
		riskLevel: 'read',
		description: 'Get one vacation request by ID.',
	},
	'vacationRequests.list': {
		riskLevel: 'read',
		description: "Returns information about employees' PTO vacation requests.",
	},
	'vacationRequests.listByType': {
		riskLevel: 'read',
		description: "Returns information about employees' PTO vacation requests.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof zenefitsEndpointsNested>;
