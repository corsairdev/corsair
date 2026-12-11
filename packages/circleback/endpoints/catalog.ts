// Generated with endpoints/operation-types.ts from Circleback's OpenAPI spec:
// one entry per operation in circleback-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { circlebackSchemaEntry } from './openapi-schema';
import { createCirclebackOperation as op } from './operations';

export const circlebackEndpointsNested = {
	account: {
		getCurrent: op('account.getCurrent'),
	},
	actionItems: {
		create: op('actionItems.create'),
		delete: op('actionItems.delete'),
		list: op('actionItems.list'),
		update: op('actionItems.update'),
	},
	calendar: {
		listEvents: op('calendar.listEvents'),
		updateMeeting: op('calendar.updateMeeting'),
	},
	companies: {
		get: op('companies.get'),
		list: op('companies.list'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		get: op('folders.get'),
		list: op('folders.list'),
		share: op('folders.share'),
		update: op('folders.update'),
	},
	meetings: {
		delete: op('meetings.delete'),
		get: op('meetings.get'),
		getTranscript: op('meetings.getTranscript'),
		import: op('meetings.import'),
		list: op('meetings.list'),
		search: op('meetings.search'),
		share: op('meetings.share'),
		update: op('meetings.update'),
	},
	people: {
		get: op('people.get'),
		list: op('people.list'),
	},
	tags: {
		create: op('tags.create'),
		delete: op('tags.delete'),
		list: op('tags.list'),
		update: op('tags.update'),
	},
} as const;

export const circlebackEndpointSchemas = {
	'account.getCurrent': circlebackSchemaEntry('account.getCurrent'),
	'actionItems.create': circlebackSchemaEntry('actionItems.create'),
	'actionItems.delete': circlebackSchemaEntry('actionItems.delete'),
	'actionItems.list': circlebackSchemaEntry('actionItems.list'),
	'actionItems.update': circlebackSchemaEntry('actionItems.update'),
	'calendar.listEvents': circlebackSchemaEntry('calendar.listEvents'),
	'calendar.updateMeeting': circlebackSchemaEntry('calendar.updateMeeting'),
	'companies.get': circlebackSchemaEntry('companies.get'),
	'companies.list': circlebackSchemaEntry('companies.list'),
	'folders.create': circlebackSchemaEntry('folders.create'),
	'folders.delete': circlebackSchemaEntry('folders.delete'),
	'folders.get': circlebackSchemaEntry('folders.get'),
	'folders.list': circlebackSchemaEntry('folders.list'),
	'folders.share': circlebackSchemaEntry('folders.share'),
	'folders.update': circlebackSchemaEntry('folders.update'),
	'meetings.delete': circlebackSchemaEntry('meetings.delete'),
	'meetings.get': circlebackSchemaEntry('meetings.get'),
	'meetings.getTranscript': circlebackSchemaEntry('meetings.getTranscript'),
	'meetings.import': circlebackSchemaEntry('meetings.import'),
	'meetings.list': circlebackSchemaEntry('meetings.list'),
	'meetings.search': circlebackSchemaEntry('meetings.search'),
	'meetings.share': circlebackSchemaEntry('meetings.share'),
	'meetings.update': circlebackSchemaEntry('meetings.update'),
	'people.get': circlebackSchemaEntry('people.get'),
	'people.list': circlebackSchemaEntry('people.list'),
	'tags.create': circlebackSchemaEntry('tags.create'),
	'tags.delete': circlebackSchemaEntry('tags.delete'),
	'tags.list': circlebackSchemaEntry('tags.list'),
	'tags.update': circlebackSchemaEntry('tags.update'),
} satisfies RequiredPluginEndpointSchemas<typeof circlebackEndpointsNested>;

export const circlebackEndpointMeta = {
	'account.getCurrent': {
		riskLevel: 'read',
		description: 'Get the current account.',
	},
	'actionItems.create': {
		riskLevel: 'write',
		description: 'Creates an action item owned by the authenticated user.',
	},
	'actionItems.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes an action item. Returns the deleted action item.',
	},
	'actionItems.list': {
		riskLevel: 'read',
		description:
			"Returns a page of action items across the authenticated user's meetings, filtered by assignee, status, tags, attendees, and attendee domains.",
	},
	'actionItems.update': {
		riskLevel: 'write',
		description:
			'Updates the title, description, status, or assignee of an action item. Returns the updated action item.',
	},
	'calendar.listEvents': {
		riskLevel: 'read',
		description:
			"Returns upcoming calendar events from the authenticated user's connected calendars, with pagination and a configurable time window.",
	},
	'calendar.updateMeeting': {
		riskLevel: 'destructive',
		description:
			'Sets your private notes or tags on the Circleback meeting for a calendar event, creating the meeting if needed. Each field you provide replaces its current value, and fields you leave out stay the same. Returns the meeting.',
	},
	'companies.get': {
		riskLevel: 'read',
		description:
			'Returns a company by its domain, including its people and external links.',
	},
	'companies.list': {
		riskLevel: 'read',
		description:
			"Returns the companies whose people attend the authenticated user's meetings, with optional tag filters.",
	},
	'folders.create': {
		riskLevel: 'destructive',
		description:
			'Creates a shared folder in a workspace, with optional rules that file new meetings into it.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description:
			"Deletes a shared folder. Its meetings stay with their owners. Meetings that were only in this folder go back to their creators' Private.",
	},
	'folders.get': {
		riskLevel: 'read',
		description:
			'Returns folders with their members, teams, and rules. Pending invitations are only listed to people who manage the folder. People who open a folder by its link get no members, teams, or rules.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			"Returns the folders the authenticated user can see, including closed folders they haven't joined and, for workspace admins, their workspace's hidden folders.",
	},
	'folders.share': {
		riskLevel: 'destructive',
		description:
			"Shares a folder with people, teams, workspaces, or anyone with its link, changes their access, or removes them. People outside the folder's workspace, even without an account, can be added by email. On the workspace folder, only a workspace's access can change. Returns the updated folder.",
	},
	'folders.update': {
		riskLevel: 'destructive',
		description:
			"Updates a folder's name, description, icon, icon color, visibility, or rules. Fields you leave out stay the same, and ruleGroups replaces all of the folder's rules. Returns the folder.",
	},
	'meetings.delete': {
		riskLevel: 'destructive',
		description:
			'Deletes a meeting. Only the owner of the meeting can delete it. Returns the deleted meeting.',
	},
	'meetings.get': {
		riskLevel: 'read',
		description:
			'Returns a meeting by its ID, including the notes, attendees, and recording details the caller has permission to view.',
	},
	'meetings.getTranscript': {
		riskLevel: 'read',
		description:
			'Read the final transcript or poll the live transcript as JSON. Pass the returned cursor to read new segments and wait the returned retry interval before polling again. If the API returns 410, restart without the cursor.',
	},
	'meetings.import': {
		riskLevel: 'destructive',
		description:
			'Imports an existing meeting with notes, a transcript, and attendees. Imported meetings work like any other meeting in Circleback.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description:
			'Returns a page of meetings for the authenticated user, optionally filtered by attendees, attendee domains, tags, ownership, status, creation time, and folder.',
	},
	'meetings.search': {
		riskLevel: 'read',
		description:
			"Searches the authenticated user's meetings by name, content, and transcripts, with optional filters for specific meetings, tags, and people.",
	},
	'meetings.share': {
		riskLevel: 'destructive',
		description:
			'Shares a meeting with people, teams, workspaces, or the link, or removes their access. Returns the updated meeting.',
	},
	'meetings.update': {
		riskLevel: 'destructive',
		description:
			"Updates a meeting's name, notes, private notes, tags, or folders. Each field you provide replaces its current value, and fields you leave out stay the same. To add to notes, tags, or folders, get the meeting first and include what's already there. Returns the meeting.",
	},
	'people.get': {
		riskLevel: 'read',
		description:
			'Returns a person by their profile ID, including their profile details and external links.',
	},
	'people.list': {
		riskLevel: 'read',
		description:
			"Returns the people who attend the authenticated user's meetings, ordered by most recent meeting, with optional company and tag filters.",
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Creates a new tag. If a tag with the same name already exists, a conflict error is returned.',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		description:
			'Permanently deletes a tag and removes it from every meeting it was applied to.',
	},
	'tags.list': {
		riskLevel: 'read',
		description: 'Returns every tag available to the authenticated user.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: "Updates a tag's name or description.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof circlebackEndpointsNested
>;
