// Generated with endpoints/operation-types.ts from ModMed's OpenAPI spec:
// one entry per operation in modmed-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { modmedSchemaEntry } from './openapi-schema';
import { createModMedOperation as op } from './operations';

export const modmedEndpointsNested = {
	accounts: {
		search: op('accounts.search'),
	},
	allergyIntolerances: {
		create: op('allergyIntolerances.create'),
		get: op('allergyIntolerances.get'),
		search: op('allergyIntolerances.search'),
		update: op('allergyIntolerances.update'),
	},
	appointments: {
		create: op('appointments.create'),
		get: op('appointments.get'),
		search: op('appointments.search'),
		update: op('appointments.update'),
	},
	conditions: {
		create: op('conditions.create'),
		get: op('conditions.get'),
		search: op('conditions.search'),
		update: op('conditions.update'),
	},
	coverage: {
		create: op('coverage.create'),
		get: op('coverage.get'),
		search: op('coverage.search'),
		update: op('coverage.update'),
	},
	diagnosticReports: {
		get: op('diagnosticReports.get'),
		search: op('diagnosticReports.search'),
	},
	encounters: {
		get: op('encounters.get'),
		search: op('encounters.search'),
	},
	familyHistory: {
		get: op('familyHistory.get'),
		search: op('familyHistory.search'),
	},
	insurancePlans: {
		get: op('insurancePlans.get'),
		search: op('insurancePlans.search'),
	},
	locations: {
		get: op('locations.get'),
		search: op('locations.search'),
	},
	medicationStatements: {
		create: op('medicationStatements.create'),
		get: op('medicationStatements.get'),
		search: op('medicationStatements.search'),
		update: op('medicationStatements.update'),
	},
	metadata: {
		get: op('metadata.get'),
	},
	organizations: {
		create: op('organizations.create'),
		get: op('organizations.get'),
		search: op('organizations.search'),
	},
	patients: {
		create: op('patients.create'),
		get: op('patients.get'),
		search: op('patients.search'),
		update: op('patients.update'),
	},
	practitioners: {
		create: op('practitioners.create'),
		get: op('practitioners.get'),
		search: op('practitioners.search'),
	},
	procedures: {
		create: op('procedures.create'),
		get: op('procedures.get'),
		search: op('procedures.search'),
	},
	relatedPeople: {
		get: op('relatedPeople.get'),
	},
	serviceRequests: {
		get: op('serviceRequests.get'),
		search: op('serviceRequests.search'),
	},
	slots: {
		search: op('slots.search'),
	},
	tasks: {
		create: op('tasks.create'),
		get: op('tasks.get'),
		listNames: op('tasks.listNames'),
		search: op('tasks.search'),
		update: op('tasks.update'),
	},
} as const;

export const modmedEndpointSchemas = {
	'accounts.search': modmedSchemaEntry('accounts.search'),
	'allergyIntolerances.create': modmedSchemaEntry('allergyIntolerances.create'),
	'allergyIntolerances.get': modmedSchemaEntry('allergyIntolerances.get'),
	'allergyIntolerances.search': modmedSchemaEntry('allergyIntolerances.search'),
	'allergyIntolerances.update': modmedSchemaEntry('allergyIntolerances.update'),
	'appointments.create': modmedSchemaEntry('appointments.create'),
	'appointments.get': modmedSchemaEntry('appointments.get'),
	'appointments.search': modmedSchemaEntry('appointments.search'),
	'appointments.update': modmedSchemaEntry('appointments.update'),
	'conditions.create': modmedSchemaEntry('conditions.create'),
	'conditions.get': modmedSchemaEntry('conditions.get'),
	'conditions.search': modmedSchemaEntry('conditions.search'),
	'conditions.update': modmedSchemaEntry('conditions.update'),
	'coverage.create': modmedSchemaEntry('coverage.create'),
	'coverage.get': modmedSchemaEntry('coverage.get'),
	'coverage.search': modmedSchemaEntry('coverage.search'),
	'coverage.update': modmedSchemaEntry('coverage.update'),
	'diagnosticReports.get': modmedSchemaEntry('diagnosticReports.get'),
	'diagnosticReports.search': modmedSchemaEntry('diagnosticReports.search'),
	'encounters.get': modmedSchemaEntry('encounters.get'),
	'encounters.search': modmedSchemaEntry('encounters.search'),
	'familyHistory.get': modmedSchemaEntry('familyHistory.get'),
	'familyHistory.search': modmedSchemaEntry('familyHistory.search'),
	'insurancePlans.get': modmedSchemaEntry('insurancePlans.get'),
	'insurancePlans.search': modmedSchemaEntry('insurancePlans.search'),
	'locations.get': modmedSchemaEntry('locations.get'),
	'locations.search': modmedSchemaEntry('locations.search'),
	'medicationStatements.create': modmedSchemaEntry(
		'medicationStatements.create',
	),
	'medicationStatements.get': modmedSchemaEntry('medicationStatements.get'),
	'medicationStatements.search': modmedSchemaEntry(
		'medicationStatements.search',
	),
	'medicationStatements.update': modmedSchemaEntry(
		'medicationStatements.update',
	),
	'metadata.get': modmedSchemaEntry('metadata.get'),
	'organizations.create': modmedSchemaEntry('organizations.create'),
	'organizations.get': modmedSchemaEntry('organizations.get'),
	'organizations.search': modmedSchemaEntry('organizations.search'),
	'patients.create': modmedSchemaEntry('patients.create'),
	'patients.get': modmedSchemaEntry('patients.get'),
	'patients.search': modmedSchemaEntry('patients.search'),
	'patients.update': modmedSchemaEntry('patients.update'),
	'practitioners.create': modmedSchemaEntry('practitioners.create'),
	'practitioners.get': modmedSchemaEntry('practitioners.get'),
	'practitioners.search': modmedSchemaEntry('practitioners.search'),
	'procedures.create': modmedSchemaEntry('procedures.create'),
	'procedures.get': modmedSchemaEntry('procedures.get'),
	'procedures.search': modmedSchemaEntry('procedures.search'),
	'relatedPeople.get': modmedSchemaEntry('relatedPeople.get'),
	'serviceRequests.get': modmedSchemaEntry('serviceRequests.get'),
	'serviceRequests.search': modmedSchemaEntry('serviceRequests.search'),
	'slots.search': modmedSchemaEntry('slots.search'),
	'tasks.create': modmedSchemaEntry('tasks.create'),
	'tasks.get': modmedSchemaEntry('tasks.get'),
	'tasks.listNames': modmedSchemaEntry('tasks.listNames'),
	'tasks.search': modmedSchemaEntry('tasks.search'),
	'tasks.update': modmedSchemaEntry('tasks.update'),
} satisfies RequiredPluginEndpointSchemas<typeof modmedEndpointsNested>;

export const modmedEndpointMeta = {
	'accounts.search': {
		riskLevel: 'read',
		description:
			'Search account resources for the connected firm with the documented filters.',
	},
	'allergyIntolerances.create': {
		riskLevel: 'destructive',
		description:
			'Create a allergy and intolerance resource in the connected firm.',
	},
	'allergyIntolerances.get': {
		riskLevel: 'read',
		description: 'Get one allergy and intolerance resource by its ModMed ID.',
	},
	'allergyIntolerances.search': {
		riskLevel: 'read',
		description:
			'Search allergy and intolerance resources for the connected firm with the documented filters.',
	},
	'allergyIntolerances.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing allergy and intolerance resource by its ModMed ID.',
	},
	'appointments.create': {
		riskLevel: 'destructive',
		description:
			'Create an appointment using the specified patient, provider, appointment type and time range.',
	},
	'appointments.get': {
		riskLevel: 'read',
		description: 'Get one appointment resource by its ModMed ID.',
	},
	'appointments.search': {
		riskLevel: 'read',
		description:
			'Search appointment resources for the connected firm with the documented filters.',
	},
	'appointments.update': {
		riskLevel: 'destructive',
		description: 'Update an existing appointment FHIR resource.',
	},
	'conditions.create': {
		riskLevel: 'destructive',
		description: 'Create a condition resource in the connected firm.',
	},
	'conditions.get': {
		riskLevel: 'read',
		description: 'Get one condition resource by its ModMed ID.',
	},
	'conditions.search': {
		riskLevel: 'read',
		description:
			'Search condition resources for the connected firm with the documented filters.',
	},
	'conditions.update': {
		riskLevel: 'destructive',
		description: 'Update an existing condition resource by its ModMed ID.',
	},
	'coverage.create': {
		riskLevel: 'destructive',
		description: 'Create a coverage resource in the connected firm.',
	},
	'coverage.get': {
		riskLevel: 'read',
		description: 'Get one coverage resource by its ModMed ID.',
	},
	'coverage.search': {
		riskLevel: 'read',
		description:
			'Search coverage resources for the connected firm with the documented filters.',
	},
	'coverage.update': {
		riskLevel: 'destructive',
		description: 'Update an existing coverage resource by its ModMed ID.',
	},
	'diagnosticReports.get': {
		riskLevel: 'read',
		description: 'Get one diagnostic report resource by its ModMed ID.',
	},
	'diagnosticReports.search': {
		riskLevel: 'read',
		description:
			'Search diagnostic report resources for the connected firm with the documented filters.',
	},
	'encounters.get': {
		riskLevel: 'read',
		description: 'Get one encounter resource by its ModMed ID.',
	},
	'encounters.search': {
		riskLevel: 'read',
		description:
			'Search encounter resources for the connected firm with the documented filters.',
	},
	'familyHistory.get': {
		riskLevel: 'read',
		description: 'Get one family history resource by its ModMed ID.',
	},
	'familyHistory.search': {
		riskLevel: 'read',
		description:
			'Search family history resources for the connected firm with the documented filters.',
	},
	'insurancePlans.get': {
		riskLevel: 'read',
		description: 'Get one insurance plan resource by its ModMed ID.',
	},
	'insurancePlans.search': {
		riskLevel: 'read',
		description:
			'Search insurance plan resources for the connected firm with the documented filters.',
	},
	'locations.get': {
		riskLevel: 'read',
		description: 'Get one location resource by its ModMed ID.',
	},
	'locations.search': {
		riskLevel: 'read',
		description:
			'Search location resources for the connected firm with the documented filters.',
	},
	'medicationStatements.create': {
		riskLevel: 'destructive',
		description:
			'Create a medication statement resource in the connected firm.',
	},
	'medicationStatements.get': {
		riskLevel: 'read',
		description: 'Get one medication statement resource by its ModMed ID.',
	},
	'medicationStatements.search': {
		riskLevel: 'read',
		description:
			'Search medication statement resources for the connected firm with the documented filters.',
	},
	'medicationStatements.update': {
		riskLevel: 'destructive',
		description:
			'Update an existing medication statement resource by its ModMed ID.',
	},
	'metadata.get': {
		riskLevel: 'read',
		description: 'Read the FHIR capability statement for the configured firm.',
	},
	'organizations.create': {
		riskLevel: 'destructive',
		description: 'Create a referring institution in the firm.',
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Get one organization resource by its ModMed ID.',
	},
	'organizations.search': {
		riskLevel: 'read',
		description:
			'Search organization resources for the connected firm with the documented filters.',
	},
	'patients.create': {
		riskLevel: 'destructive',
		description: 'Create a patient resource in the connected firm.',
	},
	'patients.get': {
		riskLevel: 'read',
		description: 'Get one patient resource by its ModMed ID.',
	},
	'patients.search': {
		riskLevel: 'read',
		description:
			'Search patient resources for the connected firm with the documented filters.',
	},
	'patients.update': {
		riskLevel: 'destructive',
		description: 'Update an existing patient resource by its ModMed ID.',
	},
	'practitioners.create': {
		riskLevel: 'destructive',
		description: 'Create a referring practitioner in the firm.',
	},
	'practitioners.get': {
		riskLevel: 'read',
		description: 'Get one practitioner resource by its ModMed ID.',
	},
	'practitioners.search': {
		riskLevel: 'read',
		description:
			'Search practitioner resources for the connected firm with the documented filters.',
	},
	'procedures.create': {
		riskLevel: 'destructive',
		description:
			'Record a completed history procedure in the patient clipboard.',
	},
	'procedures.get': {
		riskLevel: 'read',
		description: 'Get one procedure resource by its ModMed ID.',
	},
	'procedures.search': {
		riskLevel: 'read',
		description:
			'Search procedure resources for the connected firm with the documented filters.',
	},
	'relatedPeople.get': {
		riskLevel: 'read',
		description: 'Get one related person resource by its ModMed ID.',
	},
	'serviceRequests.get': {
		riskLevel: 'read',
		description: 'Get one service request resource by its ModMed ID.',
	},
	'serviceRequests.search': {
		riskLevel: 'read',
		description:
			'Search service request resources for the connected firm with the documented filters.',
	},
	'slots.search': {
		riskLevel: 'read',
		description:
			'Search slot resources for the connected firm with the documented filters.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create an EMA task with a configured task type and an assignee.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Get one task resource by its ModMed ID.',
	},
	'tasks.listNames': {
		riskLevel: 'read',
		description: 'List configured task types for the firm.',
	},
	'tasks.search': {
		riskLevel: 'read',
		description:
			'Search task resources for the connected firm with the documented filters.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description:
			'Update an EMA task by its TASK identifier. ModMed requires an assignee.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof modmedEndpointsNested>;
