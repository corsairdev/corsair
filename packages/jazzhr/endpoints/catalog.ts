// Generated with endpoints/operation-types.ts from Jazzhr's OpenAPI spec:
// one entry per operation in jazzhr-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { jazzhrSchemaEntry } from './openapi-schema';
import { createJazzhrOperation as op } from './operations';

export const jazzhrEndpointsNested = {
	activities: {
		get: op('activities.get'),
		list: op('activities.list'),
	},
	applicants: {
		create: op('applicants.create'),
		get: op('applicants.get'),
		list: op('applicants.list'),
	},
	applications: {
		create: op('applications.create'),
		get: op('applications.get'),
		list: op('applications.list'),
	},
	categories: {
		create: op('categories.create'),
		get: op('categories.get'),
		list: op('categories.list'),
	},
	categoryMemberships: {
		create: op('categoryMemberships.create'),
		get: op('categoryMemberships.get'),
		list: op('categoryMemberships.list'),
	},
	contacts: {
		get: op('contacts.get'),
		list: op('contacts.list'),
	},
	files: {
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
	},
	hires: {
		list: op('hires.list'),
	},
	jobs: {
		create: op('jobs.create'),
		get: op('jobs.get'),
		list: op('jobs.list'),
	},
	notes: {
		create: op('notes.create'),
	},
	questionnaireAnswers: {
		create: op('questionnaireAnswers.create'),
		list: op('questionnaireAnswers.list'),
	},
	questionnaireQuestions: {
		list: op('questionnaireQuestions.list'),
	},
	questionnaires: {
		get: op('questionnaires.get'),
		list: op('questionnaires.list'),
	},
	tasks: {
		get: op('tasks.get'),
		list: op('tasks.list'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
	},
	workflows: {
		get: op('workflows.get'),
		list: op('workflows.list'),
	},
} as const;

export const jazzhrEndpointSchemas = {
	'activities.get': jazzhrSchemaEntry('activities.get'),
	'activities.list': jazzhrSchemaEntry('activities.list'),
	'applicants.create': jazzhrSchemaEntry('applicants.create'),
	'applicants.get': jazzhrSchemaEntry('applicants.get'),
	'applicants.list': jazzhrSchemaEntry('applicants.list'),
	'applications.create': jazzhrSchemaEntry('applications.create'),
	'applications.get': jazzhrSchemaEntry('applications.get'),
	'applications.list': jazzhrSchemaEntry('applications.list'),
	'categories.create': jazzhrSchemaEntry('categories.create'),
	'categories.get': jazzhrSchemaEntry('categories.get'),
	'categories.list': jazzhrSchemaEntry('categories.list'),
	'categoryMemberships.create': jazzhrSchemaEntry('categoryMemberships.create'),
	'categoryMemberships.get': jazzhrSchemaEntry('categoryMemberships.get'),
	'categoryMemberships.list': jazzhrSchemaEntry('categoryMemberships.list'),
	'contacts.get': jazzhrSchemaEntry('contacts.get'),
	'contacts.list': jazzhrSchemaEntry('contacts.list'),
	'files.get': jazzhrSchemaEntry('files.get'),
	'files.list': jazzhrSchemaEntry('files.list'),
	'files.upload': jazzhrSchemaEntry('files.upload'),
	'hires.list': jazzhrSchemaEntry('hires.list'),
	'jobs.create': jazzhrSchemaEntry('jobs.create'),
	'jobs.get': jazzhrSchemaEntry('jobs.get'),
	'jobs.list': jazzhrSchemaEntry('jobs.list'),
	'notes.create': jazzhrSchemaEntry('notes.create'),
	'questionnaireAnswers.create': jazzhrSchemaEntry(
		'questionnaireAnswers.create',
	),
	'questionnaireAnswers.list': jazzhrSchemaEntry('questionnaireAnswers.list'),
	'questionnaireQuestions.list': jazzhrSchemaEntry(
		'questionnaireQuestions.list',
	),
	'questionnaires.get': jazzhrSchemaEntry('questionnaires.get'),
	'questionnaires.list': jazzhrSchemaEntry('questionnaires.list'),
	'tasks.get': jazzhrSchemaEntry('tasks.get'),
	'tasks.list': jazzhrSchemaEntry('tasks.list'),
	'users.get': jazzhrSchemaEntry('users.get'),
	'users.list': jazzhrSchemaEntry('users.list'),
	'workflows.get': jazzhrSchemaEntry('workflows.get'),
	'workflows.list': jazzhrSchemaEntry('workflows.list'),
} satisfies RequiredPluginEndpointSchemas<typeof jazzhrEndpointsNested>;

export const jazzhrEndpointMeta = {
	'activities.get': {
		riskLevel: 'read',
		description: 'Find Activity By ID. Returns a single record from JazzHR.',
	},
	'activities.list': {
		riskLevel: 'read',
		description:
			'Find Activities By Parameters. Use the page input to request additional results. The latest activities appear first.',
	},
	'applicants.create': {
		riskLevel: 'destructive',
		description:
			'Create an applicant and optionally submit their application to one job.',
	},
	'applicants.get': {
		riskLevel: 'read',
		description: 'Find applicant by ID. Returns a single record from JazzHR.',
	},
	'applicants.list': {
		riskLevel: 'read',
		description:
			'Find applicants by parameters. Use the page input to request additional results.',
	},
	'applications.create': {
		riskLevel: 'destructive',
		description:
			'Submit an existing applicant to a job and optionally set their workflow step and rating.',
	},
	'applications.get': {
		riskLevel: 'read',
		description:
			'Find Applicants2Jobs Details By ID. Returns a single record from JazzHR.',
	},
	'applications.list': {
		riskLevel: 'read',
		description:
			'Find Applicants2Jobs mapping By parameters. Use the page input to request additional results.',
	},
	'categories.create': {
		riskLevel: 'write',
		description: 'Create a category for organizing applicants.',
	},
	'categories.get': {
		riskLevel: 'read',
		description:
			'Find Category Details By ID. Returns a single record from JazzHR.',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'Find Categories By parameters. Use the page input to request additional results.',
	},
	'categoryMemberships.create': {
		riskLevel: 'write',
		description: 'Associate an applicant with an existing applicant category.',
	},
	'categoryMemberships.get': {
		riskLevel: 'read',
		description:
			'Find Prospect2Category Details By ID. Returns a single record from JazzHR.',
	},
	'categoryMemberships.list': {
		riskLevel: 'read',
		description:
			'Find categories2applicants By parameters. Use the page input to request additional results.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Find Contact By ID. Returns a single record from JazzHR.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'Find Contacts By Parameters. Use the page input to request additional results.',
	},
	'files.get': {
		riskLevel: 'read',
		description:
			'Find File Details By ID. Returns a single record from JazzHR.',
	},
	'files.list': {
		riskLevel: 'read',
		description:
			'Find Files By parameters. Use the page input to request additional results.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Attach a base64-encoded file to an applicant and choose who can access it.',
	},
	'hires.list': {
		riskLevel: 'read',
		description:
			'Find candidates who were hired. Use the page input to request additional results. Results are ordered by hire date.',
	},
	'jobs.create': {
		riskLevel: 'destructive',
		description:
			'Create a job posting. An open job may be published and syndicated to external job boards.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: 'Find Job By ID. Returns a single record from JazzHR.',
	},
	'jobs.list': {
		riskLevel: 'read',
		description:
			'Find Jobs By Parameters. Use the page input to request additional results.',
	},
	'notes.create': {
		riskLevel: 'destructive',
		description: 'Add a note to an applicant with the selected visibility.',
	},
	'questionnaireAnswers.create': {
		riskLevel: 'destructive',
		description:
			'Submit questionnaire answers for an applicant and optionally associate them with a job.',
	},
	'questionnaireAnswers.list': {
		riskLevel: 'read',
		description:
			'Find Questionnaire Answers by ID. Use the page input to request additional results.',
	},
	'questionnaireQuestions.list': {
		riskLevel: 'read',
		description:
			'Get Questionnaire Questions By parameters. Use the page input to request additional results.',
	},
	'questionnaires.get': {
		riskLevel: 'read',
		description:
			'Find Questionnaire By ID. Returns a single record from JazzHR.',
	},
	'questionnaires.list': {
		riskLevel: 'read',
		description:
			'List Questionnaires. Use the page input to request additional results.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Find Task By ID. Returns a single record from JazzHR.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description:
			'Find Tasks By Parameters. Use the page input to request additional results.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Find User By ID. Returns a single record from JazzHR.',
	},
	'users.list': {
		riskLevel: 'read',
		description:
			'Find Users By Parameters. Use the page input to request additional results.',
	},
	'workflows.get': {
		riskLevel: 'read',
		description: 'Find Workflow By ID. Returns a single record from JazzHR.',
	},
	'workflows.list': {
		riskLevel: 'read',
		description:
			'List Workflows. Use the page input to request additional results.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof jazzhrEndpointsNested>;
