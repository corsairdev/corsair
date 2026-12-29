// Generated with endpoints/operation-types.ts from Litmos's OpenAPI spec:
// one entry per operation in litmos-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { litmosSchemaEntry } from './openapi-schema';
import { createLitmosOperation as op } from './operations';

export const litmosEndpointsNested = {
	courseUsers: {
		list: op('courseUsers.list'),
	},
	courses: {
		delete: op('courses.delete'),
		get: op('courses.get'),
		getDetails: op('courses.getDetails'),
		list: op('courses.list'),
	},
	instructors: {
		list: op('instructors.list'),
		listSessions: op('instructors.listSessions'),
	},
	learningPathCourses: {
		list: op('learningPathCourses.list'),
	},
	learningPathUsers: {
		list: op('learningPathUsers.list'),
	},
	learningPaths: {
		delete: op('learningPaths.delete'),
		get: op('learningPaths.get'),
		list: op('learningPaths.list'),
	},
	modules: {
		list: op('modules.list'),
		listInstructorLed: op('modules.listInstructorLed'),
	},
	results: {
		list: op('results.list'),
	},
	sessionUsers: {
		listAttendance: op('sessionUsers.listAttendance'),
		register: op('sessionUsers.register'),
		unregister: op('sessionUsers.unregister'),
	},
	sessions: {
		get: op('sessions.get'),
		listFuture: op('sessions.listFuture'),
		listPast: op('sessions.listPast'),
	},
	teamCourses: {
		list: op('teamCourses.list'),
	},
	teamLearningPaths: {
		list: op('teamLearningPaths.list'),
	},
	teamUsers: {
		add: op('teamUsers.add'),
		list: op('teamUsers.list'),
		remove: op('teamUsers.remove'),
	},
	teams: {
		create: op('teams.create'),
		delete: op('teams.delete'),
		get: op('teams.get'),
		list: op('teams.list'),
		listChildren: op('teams.listChildren'),
		update: op('teams.update'),
	},
	users: {
		create: op('users.create'),
		get: op('users.get'),
		list: op('users.list'),
		listDetails: op('users.listDetails'),
		listPage: op('users.listPage'),
		update: op('users.update'),
	},
} as const;

export const litmosEndpointSchemas = {
	'courseUsers.list': litmosSchemaEntry('courseUsers.list'),
	'courses.delete': litmosSchemaEntry('courses.delete'),
	'courses.get': litmosSchemaEntry('courses.get'),
	'courses.getDetails': litmosSchemaEntry('courses.getDetails'),
	'courses.list': litmosSchemaEntry('courses.list'),
	'instructors.list': litmosSchemaEntry('instructors.list'),
	'instructors.listSessions': litmosSchemaEntry('instructors.listSessions'),
	'learningPathCourses.list': litmosSchemaEntry('learningPathCourses.list'),
	'learningPathUsers.list': litmosSchemaEntry('learningPathUsers.list'),
	'learningPaths.delete': litmosSchemaEntry('learningPaths.delete'),
	'learningPaths.get': litmosSchemaEntry('learningPaths.get'),
	'learningPaths.list': litmosSchemaEntry('learningPaths.list'),
	'modules.list': litmosSchemaEntry('modules.list'),
	'modules.listInstructorLed': litmosSchemaEntry('modules.listInstructorLed'),
	'results.list': litmosSchemaEntry('results.list'),
	'sessionUsers.listAttendance': litmosSchemaEntry(
		'sessionUsers.listAttendance',
	),
	'sessionUsers.register': litmosSchemaEntry('sessionUsers.register'),
	'sessionUsers.unregister': litmosSchemaEntry('sessionUsers.unregister'),
	'sessions.get': litmosSchemaEntry('sessions.get'),
	'sessions.listFuture': litmosSchemaEntry('sessions.listFuture'),
	'sessions.listPast': litmosSchemaEntry('sessions.listPast'),
	'teamCourses.list': litmosSchemaEntry('teamCourses.list'),
	'teamLearningPaths.list': litmosSchemaEntry('teamLearningPaths.list'),
	'teamUsers.add': litmosSchemaEntry('teamUsers.add'),
	'teamUsers.list': litmosSchemaEntry('teamUsers.list'),
	'teamUsers.remove': litmosSchemaEntry('teamUsers.remove'),
	'teams.create': litmosSchemaEntry('teams.create'),
	'teams.delete': litmosSchemaEntry('teams.delete'),
	'teams.get': litmosSchemaEntry('teams.get'),
	'teams.list': litmosSchemaEntry('teams.list'),
	'teams.listChildren': litmosSchemaEntry('teams.listChildren'),
	'teams.update': litmosSchemaEntry('teams.update'),
	'users.create': litmosSchemaEntry('users.create'),
	'users.get': litmosSchemaEntry('users.get'),
	'users.list': litmosSchemaEntry('users.list'),
	'users.listDetails': litmosSchemaEntry('users.listDetails'),
	'users.listPage': litmosSchemaEntry('users.listPage'),
	'users.update': litmosSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof litmosEndpointsNested>;

export const litmosEndpointMeta = {
	'courseUsers.list': {
		riskLevel: 'read',
		description:
			'List users assigned to a course in the connected Litmos account.',
	},
	'courses.delete': {
		riskLevel: 'destructive',
		description: 'Delete a course in the connected Litmos account.',
	},
	'courses.get': {
		riskLevel: 'read',
		description: 'Get a course in the connected Litmos account.',
	},
	'courses.getDetails': {
		riskLevel: 'read',
		description: 'Get course details in the connected Litmos account.',
	},
	'courses.list': {
		riskLevel: 'read',
		description: 'List courses in the connected Litmos account.',
	},
	'instructors.list': {
		riskLevel: 'read',
		description: 'List instructors in the connected Litmos account.',
	},
	'instructors.listSessions': {
		riskLevel: 'read',
		description: 'List instructor sessions in the connected Litmos account.',
	},
	'learningPathCourses.list': {
		riskLevel: 'read',
		description:
			'List the courses in a learning path in the connected Litmos account.',
	},
	'learningPathUsers.list': {
		riskLevel: 'read',
		description:
			'List users assigned to a learning path in the connected Litmos account.',
	},
	'learningPaths.delete': {
		riskLevel: 'destructive',
		description: 'Delete a learning path in the connected Litmos account.',
	},
	'learningPaths.get': {
		riskLevel: 'read',
		description: 'Get a learning path in the connected Litmos account.',
	},
	'learningPaths.list': {
		riskLevel: 'read',
		description: 'List learning paths in the connected Litmos account.',
	},
	'modules.list': {
		riskLevel: 'read',
		description: 'List course modules in the connected Litmos account.',
	},
	'modules.listInstructorLed': {
		riskLevel: 'read',
		description:
			'List instructor-led modules in a course in the connected Litmos account.',
	},
	'results.list': {
		riskLevel: 'read',
		description:
			'List course results by date range in the connected Litmos account.',
	},
	'sessionUsers.listAttendance': {
		riskLevel: 'read',
		description: 'Get session attendance in the connected Litmos account.',
	},
	'sessionUsers.register': {
		riskLevel: 'destructive',
		description:
			'Register a user for a session in the connected Litmos account.',
	},
	'sessionUsers.unregister': {
		riskLevel: 'destructive',
		description:
			'Unregister a user from a session in the connected Litmos account.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description:
			'Get an instructor-led session in the connected Litmos account.',
	},
	'sessions.listFuture': {
		riskLevel: 'read',
		description:
			'List future instructor-led sessions in the connected Litmos account.',
	},
	'sessions.listPast': {
		riskLevel: 'read',
		description:
			'List past instructor-led sessions in the connected Litmos account.',
	},
	'teamCourses.list': {
		riskLevel: 'read',
		description: 'List team courses in the connected Litmos account.',
	},
	'teamLearningPaths.list': {
		riskLevel: 'read',
		description: 'List team learning paths in the connected Litmos account.',
	},
	'teamUsers.add': {
		riskLevel: 'destructive',
		description: 'Assign users to a team in the connected Litmos account.',
	},
	'teamUsers.list': {
		riskLevel: 'read',
		description:
			'List users assigned to a team in the connected Litmos account.',
	},
	'teamUsers.remove': {
		riskLevel: 'destructive',
		description: 'Remove a user from a team in the connected Litmos account.',
	},
	'teams.create': {
		riskLevel: 'write',
		description: 'Create a team in the connected Litmos account.',
	},
	'teams.delete': {
		riskLevel: 'destructive',
		description: 'Delete a team in the connected Litmos account.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get a team in the connected Litmos account.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List teams in the connected Litmos account.',
	},
	'teams.listChildren': {
		riskLevel: 'read',
		description: 'List subteams in the connected Litmos account.',
	},
	'teams.update': {
		riskLevel: 'write',
		description: 'Update a team in the connected Litmos account.',
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a user in the connected Litmos account.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get a user in the connected Litmos account.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users in the connected Litmos account.',
	},
	'users.listDetails': {
		riskLevel: 'read',
		description: 'List user details in the connected Litmos account.',
	},
	'users.listPage': {
		riskLevel: 'read',
		description:
			'List users with paging metadata in the connected Litmos account.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update a user in the connected Litmos account.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof litmosEndpointsNested>;
