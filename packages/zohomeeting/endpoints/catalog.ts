// Generated with endpoints/operation-types.ts from the ZohoMeeting API reference:
// one entry per operation in zohomeeting-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { zohomeetingSchemaEntry } from './openapi-schema';
import { createZohoMeetingOperation as op } from './operations';

export const zohomeetingEndpointsNested = {
	departments: {
		get: op('departments.get'),
		getByName: op('departments.getByName'),
		list: op('departments.list'),
		listAdmins: op('departments.listAdmins'),
		listMembers: op('departments.listMembers'),
		listUsers: op('departments.listUsers'),
	},
	languages: {
		getCurrent: op('languages.getCurrent'),
		list: op('languages.list'),
	},
	licenses: {
		get: op('licenses.get'),
	},
	meetings: {
		create: op('meetings.create'),
		delete: op('meetings.delete'),
		get: op('meetings.get'),
		list: op('meetings.list'),
		listParticipants: op('meetings.listParticipants'),
		update: op('meetings.update'),
	},
	polls: {
		create: op('polls.create'),
		delete: op('polls.delete'),
		list: op('polls.list'),
		update: op('polls.update'),
	},
	recordings: {
		delete: op('recordings.delete'),
		download: op('recordings.download'),
		get: op('recordings.get'),
		list: op('recordings.list'),
	},
	reports: {
		listAttendees: op('reports.listAttendees'),
		listPollResults: op('reports.listPollResults'),
		listQuestions: op('reports.listQuestions'),
	},
	sdkSessions: {
		convert: op('sdkSessions.convert'),
		get: op('sdkSessions.get'),
		list: op('sdkSessions.list'),
		schedule: op('sdkSessions.schedule'),
		start: op('sdkSessions.start'),
	},
	timeZones: {
		list: op('timeZones.list'),
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		me: op('users.me'),
	},
	webinars: {
		create: op('webinars.create'),
		delete: op('webinars.delete'),
		get: op('webinars.get'),
		list: op('webinars.list'),
		listAttendees: op('webinars.listAttendees'),
		listRegistrants: op('webinars.listRegistrants'),
		registerMany: op('webinars.registerMany'),
		update: op('webinars.update'),
	},
} as const;

export const zohomeetingEndpointSchemas = {
	'departments.get': zohomeetingSchemaEntry('departments.get'),
	'departments.getByName': zohomeetingSchemaEntry('departments.getByName'),
	'departments.list': zohomeetingSchemaEntry('departments.list'),
	'departments.listAdmins': zohomeetingSchemaEntry('departments.listAdmins'),
	'departments.listMembers': zohomeetingSchemaEntry('departments.listMembers'),
	'departments.listUsers': zohomeetingSchemaEntry('departments.listUsers'),
	'languages.getCurrent': zohomeetingSchemaEntry('languages.getCurrent'),
	'languages.list': zohomeetingSchemaEntry('languages.list'),
	'licenses.get': zohomeetingSchemaEntry('licenses.get'),
	'meetings.create': zohomeetingSchemaEntry('meetings.create'),
	'meetings.delete': zohomeetingSchemaEntry('meetings.delete'),
	'meetings.get': zohomeetingSchemaEntry('meetings.get'),
	'meetings.list': zohomeetingSchemaEntry('meetings.list'),
	'meetings.listParticipants': zohomeetingSchemaEntry(
		'meetings.listParticipants',
	),
	'meetings.update': zohomeetingSchemaEntry('meetings.update'),
	'polls.create': zohomeetingSchemaEntry('polls.create'),
	'polls.delete': zohomeetingSchemaEntry('polls.delete'),
	'polls.list': zohomeetingSchemaEntry('polls.list'),
	'polls.update': zohomeetingSchemaEntry('polls.update'),
	'recordings.delete': zohomeetingSchemaEntry('recordings.delete'),
	'recordings.download': zohomeetingSchemaEntry('recordings.download'),
	'recordings.get': zohomeetingSchemaEntry('recordings.get'),
	'recordings.list': zohomeetingSchemaEntry('recordings.list'),
	'reports.listAttendees': zohomeetingSchemaEntry('reports.listAttendees'),
	'reports.listPollResults': zohomeetingSchemaEntry('reports.listPollResults'),
	'reports.listQuestions': zohomeetingSchemaEntry('reports.listQuestions'),
	'sdkSessions.convert': zohomeetingSchemaEntry('sdkSessions.convert'),
	'sdkSessions.get': zohomeetingSchemaEntry('sdkSessions.get'),
	'sdkSessions.list': zohomeetingSchemaEntry('sdkSessions.list'),
	'sdkSessions.schedule': zohomeetingSchemaEntry('sdkSessions.schedule'),
	'sdkSessions.start': zohomeetingSchemaEntry('sdkSessions.start'),
	'timeZones.list': zohomeetingSchemaEntry('timeZones.list'),
	'users.get': zohomeetingSchemaEntry('users.get'),
	'users.list': zohomeetingSchemaEntry('users.list'),
	'users.me': zohomeetingSchemaEntry('users.me'),
	'webinars.create': zohomeetingSchemaEntry('webinars.create'),
	'webinars.delete': zohomeetingSchemaEntry('webinars.delete'),
	'webinars.get': zohomeetingSchemaEntry('webinars.get'),
	'webinars.list': zohomeetingSchemaEntry('webinars.list'),
	'webinars.listAttendees': zohomeetingSchemaEntry('webinars.listAttendees'),
	'webinars.listRegistrants': zohomeetingSchemaEntry(
		'webinars.listRegistrants',
	),
	'webinars.registerMany': zohomeetingSchemaEntry('webinars.registerMany'),
	'webinars.update': zohomeetingSchemaEntry('webinars.update'),
} satisfies RequiredPluginEndpointSchemas<typeof zohomeetingEndpointsNested>;

export const zohomeetingEndpointMeta = {
	'departments.get': {
		riskLevel: 'read',
		description: 'Get specific department details using department Id.',
	},
	'departments.getByName': {
		riskLevel: 'read',
		description: 'Get specific department details using department name.',
	},
	'departments.list': {
		riskLevel: 'read',
		description: 'Get details of all departments.',
	},
	'departments.listAdmins': {
		riskLevel: 'read',
		description: 'Get list of admins in a department.',
	},
	'departments.listMembers': {
		riskLevel: 'read',
		description: 'Get list of members in a department.',
	},
	'departments.listUsers': {
		riskLevel: 'read',
		description: 'Get list of users in a department.',
	},
	'languages.getCurrent': {
		riskLevel: 'read',
		description: 'Get current language.',
	},
	'languages.list': {
		riskLevel: 'read',
		description: 'Get list of languages.',
	},
	'licenses.get': {
		riskLevel: 'read',
		description: 'Get Current License Details.',
	},
	'meetings.create': {
		riskLevel: 'destructive',
		description:
			'Schedule a meeting. Zoho may invite the supplied participants.',
	},
	'meetings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Meeting API.',
	},
	'meetings.get': {
		riskLevel: 'read',
		description: 'Get Meeting API.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description: 'List of Meeting API.',
	},
	'meetings.listParticipants': {
		riskLevel: 'read',
		description: 'Meeting Participant Report.',
	},
	'meetings.update': {
		riskLevel: 'destructive',
		description:
			'Change a scheduled meeting. Zoho may notify the participants.',
	},
	'polls.create': {
		riskLevel: 'write',
		description: 'Create Poll.',
	},
	'polls.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Poll.',
	},
	'polls.list': {
		riskLevel: 'read',
		description: 'Poll List.',
	},
	'polls.update': {
		riskLevel: 'write',
		description: 'Update Poll.',
	},
	'recordings.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete specific recording using the erecording Id.',
	},
	'recordings.download': {
		riskLevel: 'read',
		description:
			'Download a recording using the event ID and service from its download URL.',
	},
	'recordings.get': {
		riskLevel: 'read',
		description: 'Get specific recording using the meeting key.',
	},
	'recordings.list': {
		riskLevel: 'read',
		description: 'Get all recordings.',
	},
	'reports.listAttendees': {
		riskLevel: 'read',
		description: 'Attendee Report.',
	},
	'reports.listPollResults': {
		riskLevel: 'read',
		description: 'Poll Report.',
	},
	'reports.listQuestions': {
		riskLevel: 'read',
		description: 'Question Report.',
	},
	'sdkSessions.convert': {
		riskLevel: 'destructive',
		description: 'Convert an existing Zoho Meeting into an AV SDK session.',
	},
	'sdkSessions.get': {
		riskLevel: 'read',
		description: 'Get SDK Session.',
	},
	'sdkSessions.list': {
		riskLevel: 'read',
		description: 'Get List of SDK Sessions.',
	},
	'sdkSessions.schedule': {
		riskLevel: 'destructive',
		description: 'Schedule a SDK session.',
	},
	'sdkSessions.start': {
		riskLevel: 'destructive',
		description: 'Create an Instant Session.',
	},
	'timeZones.list': {
		riskLevel: 'read',
		description: 'Get list of time zones.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Get the details of a specific user.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get the List of Users.',
	},
	'users.me': {
		riskLevel: 'read',
		description: 'Get User Details.',
	},
	'webinars.create': {
		riskLevel: 'destructive',
		description: 'Create a Webinar.',
	},
	'webinars.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Webinar API.',
	},
	'webinars.get': {
		riskLevel: 'read',
		description: 'Get Webinar API.',
	},
	'webinars.list': {
		riskLevel: 'read',
		description: 'List of Webinar API.',
	},
	'webinars.listAttendees': {
		riskLevel: 'read',
		description: 'Webinar Attendee Report.',
	},
	'webinars.listRegistrants': {
		riskLevel: 'read',
		description: 'Registration.',
	},
	'webinars.registerMany': {
		riskLevel: 'destructive',
		description:
			'Register multiple people for a webinar. Use sendMail to request email notifications.',
	},
	'webinars.update': {
		riskLevel: 'destructive',
		description: 'Change a scheduled webinar and notify its registrants.',
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof zohomeetingEndpointsNested
>;
