// Generated with endpoints/operation-types.ts from HackerRankWork's OpenAPI spec:
// one entry per operation in hackerrankwork-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { hackerrankworkSchemaEntry } from './openapi-schema';
import { createHackerRankWorkOperation as op } from './operations';

export const hackerrankworkEndpointsNested = {
	auditLogs: {
		list: op('auditLogs.list'),
		listByCursor: op('auditLogs.listByCursor'),
	},
	candidates: {
		search: op('candidates.search'),
	},
	interviewTemplates: {
		addQuestions: op('interviewTemplates.addQuestions'),
		create: op('interviewTemplates.create'),
		delete: op('interviewTemplates.delete'),
		get: op('interviewTemplates.get'),
		list: op('interviewTemplates.list'),
		removeQuestion: op('interviewTemplates.removeQuestion'),
		share: op('interviewTemplates.share'),
		unshare: op('interviewTemplates.unshare'),
		update: op('interviewTemplates.update'),
	},
	interviews: {
		create: op('interviews.create'),
		delete: op('interviews.delete'),
		get: op('interviews.get'),
		getTranscript: op('interviews.getTranscript'),
		list: op('interviews.list'),
		listNotes: op('interviews.listNotes'),
		update: op('interviews.update'),
		upsertNote: op('interviews.upsertNote'),
	},
	inviteTemplates: {
		get: op('inviteTemplates.get'),
		list: op('inviteTemplates.list'),
	},
	memberships: {
		add: op('memberships.add'),
		get: op('memberships.get'),
		list: op('memberships.list'),
		remove: op('memberships.remove'),
	},
	questions: {
		create: op('questions.create'),
		generateCodeStubs: op('questions.generateCodeStubs'),
		get: op('questions.get'),
		list: op('questions.list'),
		update: op('questions.update'),
		updateCodeStubs: op('questions.updateCodeStubs'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		update: op('teams.update'),
	},
	testCandidates: {
		cancelInvite: op('testCandidates.cancelInvite'),
		deleteReport: op('testCandidates.deleteReport'),
		get: op('testCandidates.get'),
		invite: op('testCandidates.invite'),
		list: op('testCandidates.list'),
		search: op('testCandidates.search'),
		update: op('testCandidates.update'),
	},
	testCases: {
		create: op('testCases.create'),
		delete: op('testCases.delete'),
		deleteAll: op('testCases.deleteAll'),
		update: op('testCases.update'),
	},
	tests: {
		archive: op('tests.archive'),
		create: op('tests.create'),
		delete: op('tests.delete'),
		get: op('tests.get'),
		list: op('tests.list'),
		listInviters: op('tests.listInviters'),
		update: op('tests.update'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		lock: op('users.lock'),
		search: op('users.search'),
		update: op('users.update'),
	},
} as const;

export const hackerrankworkEndpointSchemas = {
	'auditLogs.list': hackerrankworkSchemaEntry('auditLogs.list'),
	'auditLogs.listByCursor': hackerrankworkSchemaEntry('auditLogs.listByCursor'),
	'candidates.search': hackerrankworkSchemaEntry('candidates.search'),
	'interviewTemplates.addQuestions': hackerrankworkSchemaEntry(
		'interviewTemplates.addQuestions',
	),
	'interviewTemplates.create': hackerrankworkSchemaEntry(
		'interviewTemplates.create',
	),
	'interviewTemplates.delete': hackerrankworkSchemaEntry(
		'interviewTemplates.delete',
	),
	'interviewTemplates.get': hackerrankworkSchemaEntry('interviewTemplates.get'),
	'interviewTemplates.list': hackerrankworkSchemaEntry(
		'interviewTemplates.list',
	),
	'interviewTemplates.removeQuestion': hackerrankworkSchemaEntry(
		'interviewTemplates.removeQuestion',
	),
	'interviewTemplates.share': hackerrankworkSchemaEntry(
		'interviewTemplates.share',
	),
	'interviewTemplates.unshare': hackerrankworkSchemaEntry(
		'interviewTemplates.unshare',
	),
	'interviewTemplates.update': hackerrankworkSchemaEntry(
		'interviewTemplates.update',
	),
	'interviews.create': hackerrankworkSchemaEntry('interviews.create'),
	'interviews.delete': hackerrankworkSchemaEntry('interviews.delete'),
	'interviews.get': hackerrankworkSchemaEntry('interviews.get'),
	'interviews.getTranscript': hackerrankworkSchemaEntry(
		'interviews.getTranscript',
	),
	'interviews.list': hackerrankworkSchemaEntry('interviews.list'),
	'interviews.listNotes': hackerrankworkSchemaEntry('interviews.listNotes'),
	'interviews.update': hackerrankworkSchemaEntry('interviews.update'),
	'interviews.upsertNote': hackerrankworkSchemaEntry('interviews.upsertNote'),
	'inviteTemplates.get': hackerrankworkSchemaEntry('inviteTemplates.get'),
	'inviteTemplates.list': hackerrankworkSchemaEntry('inviteTemplates.list'),
	'memberships.add': hackerrankworkSchemaEntry('memberships.add'),
	'memberships.get': hackerrankworkSchemaEntry('memberships.get'),
	'memberships.list': hackerrankworkSchemaEntry('memberships.list'),
	'memberships.remove': hackerrankworkSchemaEntry('memberships.remove'),
	'questions.create': hackerrankworkSchemaEntry('questions.create'),
	'questions.generateCodeStubs': hackerrankworkSchemaEntry(
		'questions.generateCodeStubs',
	),
	'questions.get': hackerrankworkSchemaEntry('questions.get'),
	'questions.list': hackerrankworkSchemaEntry('questions.list'),
	'questions.update': hackerrankworkSchemaEntry('questions.update'),
	'questions.updateCodeStubs': hackerrankworkSchemaEntry(
		'questions.updateCodeStubs',
	),
	'teams.create': hackerrankworkSchemaEntry('teams.create'),
	'teams.delete': hackerrankworkSchemaEntry('teams.delete'),
	'teams.get': hackerrankworkSchemaEntry('teams.get'),
	'teams.list': hackerrankworkSchemaEntry('teams.list'),
	'teams.update': hackerrankworkSchemaEntry('teams.update'),
	'testCandidates.cancelInvite': hackerrankworkSchemaEntry(
		'testCandidates.cancelInvite',
	),
	'testCandidates.deleteReport': hackerrankworkSchemaEntry(
		'testCandidates.deleteReport',
	),
	'testCandidates.get': hackerrankworkSchemaEntry('testCandidates.get'),
	'testCandidates.invite': hackerrankworkSchemaEntry('testCandidates.invite'),
	'testCandidates.list': hackerrankworkSchemaEntry('testCandidates.list'),
	'testCandidates.search': hackerrankworkSchemaEntry('testCandidates.search'),
	'testCandidates.update': hackerrankworkSchemaEntry('testCandidates.update'),
	'testCases.create': hackerrankworkSchemaEntry('testCases.create'),
	'testCases.delete': hackerrankworkSchemaEntry('testCases.delete'),
	'testCases.deleteAll': hackerrankworkSchemaEntry('testCases.deleteAll'),
	'testCases.update': hackerrankworkSchemaEntry('testCases.update'),
	'tests.archive': hackerrankworkSchemaEntry('tests.archive'),
	'tests.create': hackerrankworkSchemaEntry('tests.create'),
	'tests.delete': hackerrankworkSchemaEntry('tests.delete'),
	'tests.get': hackerrankworkSchemaEntry('tests.get'),
	'tests.list': hackerrankworkSchemaEntry('tests.list'),
	'tests.listInviters': hackerrankworkSchemaEntry('tests.listInviters'),
	'tests.update': hackerrankworkSchemaEntry('tests.update'),
	'users.create': hackerrankworkSchemaEntry('users.create'),
	'users.get': hackerrankworkSchemaEntry('users.get'),
	'users.list': hackerrankworkSchemaEntry('users.list'),
	'users.lock': hackerrankworkSchemaEntry('users.lock'),
	'users.search': hackerrankworkSchemaEntry('users.search'),
	'users.update': hackerrankworkSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof hackerrankworkEndpointsNested>;

export const hackerrankworkEndpointMeta = {
	'auditLogs.list': {
		riskLevel: 'read',
		description:
			'List audit changes with offset pagination. Raw before and after values are omitted.',
	},
	'auditLogs.listByCursor': {
		riskLevel: 'read',
		description:
			'List audit changes with cursor pagination. Pass next_cursor from the previous page. Raw before and after values are omitted.',
	},
	'candidates.search': {
		riskLevel: 'read',
		description:
			'Searches candidates by name or email and returns accessible test attempt results for each matching candidate. Pagination is applied to candidate matches.',
	},
	'interviewTemplates.addQuestions': {
		riskLevel: 'write',
		description:
			'Adds multiple questions to an existing interview template. Requires write access to the interview template. Question IDs must be accessible to the current user.',
	},
	'interviewTemplates.create': {
		riskLevel: 'write',
		description:
			'Creates a new interview template. Requires CREATE_EDIT entitlement when flexible roles is enabled. Question IDs and skill unique IDs must be accessible to the current user.',
	},
	'interviewTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an interview template. Only the template owner or company admins with explicit sharing enabled can delete a template.',
	},
	'interviewTemplates.get': {
		riskLevel: 'read',
		description: 'Returns the details of a single interview template.',
	},
	'interviewTemplates.list': {
		riskLevel: 'read',
		description:
			'Returns the list of interview templates accessible to the user.',
	},
	'interviewTemplates.removeQuestion': {
		riskLevel: 'destructive',
		description:
			'Removes a question from an existing interview template. Requires write access to the interview template.',
	},
	'interviewTemplates.share': {
		riskLevel: 'destructive',
		description:
			'Grants or updates sharing access to an interview template for one or more users, teams, or the company. Requires interview write permission on the template.',
	},
	'interviewTemplates.unshare': {
		riskLevel: 'destructive',
		description:
			'Revokes sharing access to an interview template for one or more users, teams, or the company. Requires interview write permission on the template.',
	},
	'interviewTemplates.update': {
		riskLevel: 'write',
		description:
			'Updates an existing interview template. Only the template owner, company admins with explicit sharing enabled, or users with explicit editor access can update. Only provided fields are updated; omitted fields remain unchanged.',
	},
	'interviews.create': {
		riskLevel: 'destructive',
		description:
			'Create an interview. Enable send_email to notify the candidate and interviewers.',
	},
	'interviews.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete an interview.',
	},
	'interviews.get': {
		riskLevel: 'read',
		description: 'Show interview.',
	},
	'interviews.getTranscript': {
		riskLevel: 'read',
		description: 'Returns the transcript of your interview.',
	},
	'interviews.list': {
		riskLevel: 'read',
		description: 'Returns the list of your interviews.',
	},
	'interviews.listNotes': {
		riskLevel: 'read',
		description:
			'Returns the interviewer notes for an interview. Available only for interviews created in the new Interviews experience. Users who do not have permission to view interview reports only receive their own note.',
	},
	'interviews.update': {
		riskLevel: 'destructive',
		description:
			'Update an interview. Setting replace_interviewers replaces the existing list. Setting send_email sends invitations again.',
	},
	'interviews.upsertNote': {
		riskLevel: 'destructive',
		description:
			"Creates or updates the current user's interviewer note for the interview. Each interviewer has a single note per interview. Available only for interviews created in the new Interviews experience.",
	},
	'inviteTemplates.get': {
		riskLevel: 'read',
		description: 'Show invite template.',
	},
	'inviteTemplates.list': {
		riskLevel: 'read',
		description: 'List all invite templates.',
	},
	'memberships.add': {
		riskLevel: 'destructive',
		description:
			'Add a user to a team. A license may unlock a locked user with recruiter, developer, or interviewer access.',
	},
	'memberships.get': {
		riskLevel: 'read',
		description: 'Retrieve membership.',
	},
	'memberships.list': {
		riskLevel: 'read',
		description: 'List all memberships.',
	},
	'memberships.remove': {
		riskLevel: 'destructive',
		description: 'Removes membership.',
	},
	'questions.create': {
		riskLevel: 'write',
		description: 'Create Question.',
	},
	'questions.generateCodeStubs': {
		riskLevel: 'write',
		description:
			'Generate language-specific code stubs for a coding or approximate question.',
	},
	'questions.get': {
		riskLevel: 'read',
		description: 'Show question.',
	},
	'questions.list': {
		riskLevel: 'read',
		description: 'List all questions.',
	},
	'questions.update': {
		riskLevel: 'write',
		description: 'Update question.',
	},
	'questions.updateCodeStubs': {
		riskLevel: 'write',
		description: 'Replace the supplied language code stubs for a question.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create team.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an empty team.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Retrieve team.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List all teams.',
	},
	'teams.update': {
		riskLevel: 'destructive',
		description: 'Update team.',
	},
	'testCandidates.cancelInvite': {
		riskLevel: 'destructive',
		description: 'Cancel an assessment invitation for a candidate.',
	},
	'testCandidates.deleteReport': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete the assessment report for a candidate.',
	},
	'testCandidates.get': {
		riskLevel: 'read',
		description: 'Show candidate.',
	},
	'testCandidates.invite': {
		riskLevel: 'destructive',
		description:
			'Create an assessment invitation for one candidate. Enable send_email to send it. A result callback requires webhook authentication.',
	},
	'testCandidates.list': {
		riskLevel: 'read',
		description: 'List all candidates.',
	},
	'testCandidates.search': {
		riskLevel: 'read',
		description: 'Search candidates.',
	},
	'testCandidates.update': {
		riskLevel: 'destructive',
		description:
			'Update one assessment invitation, including its application status or availability. A result callback requires webhook authentication.',
	},
	'testCases.create': {
		riskLevel: 'write',
		description: 'Add testcase.',
	},
	'testCases.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete testcase.',
	},
	'testCases.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete all test cases in a question.',
	},
	'testCases.update': {
		riskLevel: 'write',
		description: 'Update testcase.',
	},
	'tests.archive': {
		riskLevel: 'destructive',
		description: 'Archive an assessment.',
	},
	'tests.create': {
		riskLevel: 'destructive',
		description: 'Create an assessment. Setting draft to false publishes it.',
	},
	'tests.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Permanently delete an assessment.',
	},
	'tests.get': {
		riskLevel: 'read',
		description: 'Retrieve test.',
	},
	'tests.list': {
		riskLevel: 'read',
		description: 'List all tests.',
	},
	'tests.listInviters': {
		riskLevel: 'read',
		description: 'List users who can invite candidates to the assessment.',
	},
	'tests.update': {
		riskLevel: 'destructive',
		description:
			'Update an assessment. Changes can affect publication, candidate access, scoring or integrity controls.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description:
			'Create a user and grant the supplied role and team access. Defaults to sending an activation email.',
	},
	'users.get': {
		riskLevel: 'read',
		description:
			'Retrieves the details of an existing user. You need only supply the unique customer identifier that was returned upon user creation.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Returns the list of your users.',
	},
	'users.lock': {
		riskLevel: 'destructive',
		description: 'Lock a user and remove them from all their teams.',
	},
	'users.search': {
		riskLevel: 'read',
		description: 'Search users.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description:
			'Updates the specified user by setting the values of the parameters passed. Any parameters not provided will be left unchanged. This request accepts mostly the same arguments as the user creation call.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof hackerrankworkEndpointsNested
>;
