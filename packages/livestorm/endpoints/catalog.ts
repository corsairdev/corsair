// Generated with endpoints/operation-types.ts from Livestorm's OpenAPI spec:
// one entry per operation in livestorm-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { livestormSchemaEntry } from './openapi-schema';
import { createLivestormOperation as op } from './operations';

export const livestormEndpointsNested = {
	events: {
		addTag: op('events.addTag'),
		create: op('events.create'),
		createSession: op('events.createSession'),
		delete: op('events.delete'),
		get: op('events.get'),
		getPerson: op('events.getPerson'),
		list: op('events.list'),
		listPeople: op('events.listPeople'),
		listSessions: op('events.listSessions'),
		removeTag: op('events.removeTag'),
		replace: op('events.replace'),
		update: op('events.update'),
	},
	identity: {
		getOrganization: op('identity.getOrganization'),
		ping: op('identity.ping'),
	},
	jobs: {
		get: op('jobs.get'),
		listTasks: op('jobs.listTasks'),
	},
	people: {
		get: op('people.get'),
		list: op('people.list'),
		listAttributes: op('people.listAttributes'),
	},
	sessions: {
		delete: op('sessions.delete'),
		get: op('sessions.get'),
		getPerson: op('sessions.getPerson'),
		list: op('sessions.list'),
		listChatMessages: op('sessions.listChatMessages'),
		listPeople: op('sessions.listPeople'),
		listQuestions: op('sessions.listQuestions'),
		listRecordings: op('sessions.listRecordings'),
		register: op('sessions.register'),
		registerBulk: op('sessions.registerBulk'),
		removePerson: op('sessions.removePerson'),
		removePersonByEmail: op('sessions.removePersonByEmail'),
		replace: op('sessions.replace'),
		update: op('sessions.update'),
		updatePerson: op('sessions.updatePerson'),
	},
	users: {
		create: op('users.create'),
		delete: op('users.delete'),
		list: op('users.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		list: op('webhooks.list'),
	},
} as const;

export const livestormEndpointSchemas = {
	'events.addTag': livestormSchemaEntry('events.addTag'),
	'events.create': livestormSchemaEntry('events.create'),
	'events.createSession': livestormSchemaEntry('events.createSession'),
	'events.delete': livestormSchemaEntry('events.delete'),
	'events.get': livestormSchemaEntry('events.get'),
	'events.getPerson': livestormSchemaEntry('events.getPerson'),
	'events.list': livestormSchemaEntry('events.list'),
	'events.listPeople': livestormSchemaEntry('events.listPeople'),
	'events.listSessions': livestormSchemaEntry('events.listSessions'),
	'events.removeTag': livestormSchemaEntry('events.removeTag'),
	'events.replace': livestormSchemaEntry('events.replace'),
	'events.update': livestormSchemaEntry('events.update'),
	'identity.getOrganization': livestormSchemaEntry('identity.getOrganization'),
	'identity.ping': livestormSchemaEntry('identity.ping'),
	'jobs.get': livestormSchemaEntry('jobs.get'),
	'jobs.listTasks': livestormSchemaEntry('jobs.listTasks'),
	'people.get': livestormSchemaEntry('people.get'),
	'people.list': livestormSchemaEntry('people.list'),
	'people.listAttributes': livestormSchemaEntry('people.listAttributes'),
	'sessions.delete': livestormSchemaEntry('sessions.delete'),
	'sessions.get': livestormSchemaEntry('sessions.get'),
	'sessions.getPerson': livestormSchemaEntry('sessions.getPerson'),
	'sessions.list': livestormSchemaEntry('sessions.list'),
	'sessions.listChatMessages': livestormSchemaEntry(
		'sessions.listChatMessages',
	),
	'sessions.listPeople': livestormSchemaEntry('sessions.listPeople'),
	'sessions.listQuestions': livestormSchemaEntry('sessions.listQuestions'),
	'sessions.listRecordings': livestormSchemaEntry('sessions.listRecordings'),
	'sessions.register': livestormSchemaEntry('sessions.register'),
	'sessions.registerBulk': livestormSchemaEntry('sessions.registerBulk'),
	'sessions.removePerson': livestormSchemaEntry('sessions.removePerson'),
	'sessions.removePersonByEmail': livestormSchemaEntry(
		'sessions.removePersonByEmail',
	),
	'sessions.replace': livestormSchemaEntry('sessions.replace'),
	'sessions.update': livestormSchemaEntry('sessions.update'),
	'sessions.updatePerson': livestormSchemaEntry('sessions.updatePerson'),
	'users.create': livestormSchemaEntry('users.create'),
	'users.delete': livestormSchemaEntry('users.delete'),
	'users.list': livestormSchemaEntry('users.list'),
	'webhooks.create': livestormSchemaEntry('webhooks.create'),
	'webhooks.delete': livestormSchemaEntry('webhooks.delete'),
	'webhooks.list': livestormSchemaEntry('webhooks.list'),
} satisfies RequiredPluginEndpointSchemas<typeof livestormEndpointsNested>;

export const livestormEndpointMeta = {
	'events.addTag': {
		riskLevel: 'write',
		description:
			'Assign a tag to an event. If the tag does not exist, it will be created.',
	},
	'events.create': {
		riskLevel: 'destructive',
		description: 'Create a new event or duplicate an existing one.',
	},
	'events.createSession': {
		riskLevel: 'destructive',
		description: 'Create a new session for an event.',
	},
	'events.delete': {
		riskLevel: 'destructive',
		description: 'Delete a single event.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Retrieve a single event.',
	},
	'events.getPerson': {
		riskLevel: 'read',
		description:
			'Get the details of someone who engaged with an event (who either registered or attended a session of this event).',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'List the events of your workspace.',
	},
	'events.listPeople': {
		riskLevel: 'read',
		description: 'List all the people linked to all the sessions of an event.',
	},
	'events.listSessions': {
		riskLevel: 'read',
		description: 'List all the sessions of an event.',
	},
	'events.removeTag': {
		riskLevel: 'destructive',
		description: 'Remove a tag from an event. The tag itself is not deleted.',
	},
	'events.replace': {
		riskLevel: 'destructive',
		description: 'Update an event with its full list of attributes.',
	},
	'events.update': {
		riskLevel: 'destructive',
		description: 'Partially update an event with some of its attributes.',
	},
	'identity.getOrganization': {
		riskLevel: 'read',
		description: 'Get the currently connected workspace organization.',
	},
	'identity.ping': {
		riskLevel: 'read',
		description: 'Test whether your API token or OAuth2 access token works.',
	},
	'jobs.get': {
		riskLevel: 'read',
		description: "Retrieve job's status.",
	},
	'jobs.listTasks': {
		riskLevel: 'read',
		description: 'List all the tasks of a job.',
	},
	'people.get': {
		riskLevel: 'read',
		description: "Retrieve someone's details.",
	},
	'people.list': {
		riskLevel: 'read',
		description:
			'List all the people belonging to your workspace, who engaged with one of your event sessions at some point, including your team members.',
	},
	'people.listAttributes': {
		riskLevel: 'read',
		description: 'List the people_attributes of your workspace.',
	},
	'sessions.delete': {
		riskLevel: 'destructive',
		description: 'Delete a single session.',
	},
	'sessions.get': {
		riskLevel: 'read',
		description: 'Retrieve a single session.',
	},
	'sessions.getPerson': {
		riskLevel: 'read',
		description:
			'Get the details of someone who engaged with a session (who either registered or attended the session).',
	},
	'sessions.list': {
		riskLevel: 'read',
		description: 'List all your event sessions.',
	},
	'sessions.listChatMessages': {
		riskLevel: 'read',
		description: 'List all the chat messages of a session.',
	},
	'sessions.listPeople': {
		riskLevel: 'read',
		description: 'List all the participants of a session.',
	},
	'sessions.listQuestions': {
		riskLevel: 'read',
		description: 'List all the questions of a session.',
	},
	'sessions.listRecordings': {
		riskLevel: 'read',
		description: 'List all the recordings of a session.',
	},
	'sessions.register': {
		riskLevel: 'destructive',
		description:
			'Register a new participant for a session (either an external registrant or internal team member).',
	},
	'sessions.registerBulk': {
		riskLevel: 'destructive',
		description:
			'Creates a job for registering multiple registrants to a session in the connected Livestorm workspace.',
	},
	'sessions.removePerson': {
		riskLevel: 'destructive',
		description: 'Remove a registrant from a session using his/her ID.',
	},
	'sessions.removePersonByEmail': {
		riskLevel: 'destructive',
		description:
			'Remove a registrant from a session using his/her email address.',
	},
	'sessions.replace': {
		riskLevel: 'destructive',
		description: 'Update a session with its full list of attributes.',
	},
	'sessions.update': {
		riskLevel: 'destructive',
		description: 'Partially update a session with some of its attributes.',
	},
	'sessions.updatePerson': {
		riskLevel: 'destructive',
		description:
			"Update a contact's registration data for a specific session. This endpoint allows updating UTM tracking data (referrer, utm_source, utm_medium, etc.) and custom registration fields. Protected fields like email cannot be modified. For a team member, it also sets their role on this session (session_role). The role adds to the event's default roles, the member's event-level role and their workspace role: a lower session role does not remove what those already allow, so an event organizer set to session viewer stays an organizer. The event owner's session role cannot be set.",
	},
	'users.create': {
		riskLevel: 'destructive',
		description: 'Create a new team member user.',
	},
	'users.delete': {
		riskLevel: 'destructive',
		description: 'Delete a team member user.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List organization team members.',
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		description: 'Create a new webhook subscription.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		description: 'Delete a single webhook subscription.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'List all your webhook subscriptions.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof livestormEndpointsNested
>;
