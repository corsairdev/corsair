// Generated with endpoints/operation-types.ts from Namely's OpenAPI spec:
// one entry per operation in namely-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { namelySchemaEntry } from './openapi-schema';
import { createNamelyOperation as op } from './operations';

export const namelyEndpointsNested = {
	announcements: {
		create: op('announcements.create'),
		delete: op('announcements.delete'),
	},
	commentLikes: {
		create: op('commentLikes.create'),
		delete: op('commentLikes.delete'),
		list: op('commentLikes.list'),
	},
	comments: {
		create: op('comments.create'),
		delete: op('comments.delete'),
		list: op('comments.list'),
	},
	company: {
		get: op('company.get'),
	},
	countries: {
		get: op('countries.get'),
		list: op('countries.list'),
	},
	eventLikes: {
		create: op('eventLikes.create'),
		delete: op('eventLikes.delete'),
		list: op('eventLikes.list'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		list: op('folders.list'),
		update: op('folders.update'),
	},
	groupTypes: {
		get: op('groupTypes.get'),
		list: op('groupTypes.list'),
	},
	groups: {
		get: op('groups.get'),
		list: op('groups.list'),
		listByType: op('groups.listByType'),
	},
	jobTiers: {
		create: op('jobTiers.create'),
		get: op('jobTiers.get'),
		list: op('jobTiers.list'),
		update: op('jobTiers.update'),
	},
	jobTitles: {
		create: op('jobTitles.create'),
		get: op('jobTitles.get'),
		list: op('jobTitles.list'),
		update: op('jobTitles.update'),
	},
	notifications: {
		list: op('notifications.list'),
		listForProfile: op('notifications.listForProfile'),
	},
	profileFieldSections: {
		get: op('profileFieldSections.get'),
		list: op('profileFieldSections.list'),
		update: op('profileFieldSections.update'),
	},
	profileFields: {
		create: op('profileFields.create'),
		get: op('profileFields.get'),
		list: op('profileFields.list'),
		update: op('profileFields.update'),
	},
	profiles: {
		create: op('profiles.create'),
		get: op('profiles.get'),
		getCurrent: op('profiles.getCurrent'),
		list: op('profiles.list'),
		update: op('profiles.update'),
	},
	resources: {
		get: op('resources.get'),
		listInFolder: op('resources.listInFolder'),
		listUnfiled: op('resources.listUnfiled'),
	},
	teams: {
		get: op('teams.get'),
		list: op('teams.list'),
	},
} as const;

export const namelyEndpointSchemas = {
	'announcements.create': namelySchemaEntry('announcements.create'),
	'announcements.delete': namelySchemaEntry('announcements.delete'),
	'commentLikes.create': namelySchemaEntry('commentLikes.create'),
	'commentLikes.delete': namelySchemaEntry('commentLikes.delete'),
	'commentLikes.list': namelySchemaEntry('commentLikes.list'),
	'comments.create': namelySchemaEntry('comments.create'),
	'comments.delete': namelySchemaEntry('comments.delete'),
	'comments.list': namelySchemaEntry('comments.list'),
	'company.get': namelySchemaEntry('company.get'),
	'countries.get': namelySchemaEntry('countries.get'),
	'countries.list': namelySchemaEntry('countries.list'),
	'eventLikes.create': namelySchemaEntry('eventLikes.create'),
	'eventLikes.delete': namelySchemaEntry('eventLikes.delete'),
	'eventLikes.list': namelySchemaEntry('eventLikes.list'),
	'events.get': namelySchemaEntry('events.get'),
	'events.list': namelySchemaEntry('events.list'),
	'folders.create': namelySchemaEntry('folders.create'),
	'folders.delete': namelySchemaEntry('folders.delete'),
	'folders.list': namelySchemaEntry('folders.list'),
	'folders.update': namelySchemaEntry('folders.update'),
	'groupTypes.get': namelySchemaEntry('groupTypes.get'),
	'groupTypes.list': namelySchemaEntry('groupTypes.list'),
	'groups.get': namelySchemaEntry('groups.get'),
	'groups.list': namelySchemaEntry('groups.list'),
	'groups.listByType': namelySchemaEntry('groups.listByType'),
	'jobTiers.create': namelySchemaEntry('jobTiers.create'),
	'jobTiers.get': namelySchemaEntry('jobTiers.get'),
	'jobTiers.list': namelySchemaEntry('jobTiers.list'),
	'jobTiers.update': namelySchemaEntry('jobTiers.update'),
	'jobTitles.create': namelySchemaEntry('jobTitles.create'),
	'jobTitles.get': namelySchemaEntry('jobTitles.get'),
	'jobTitles.list': namelySchemaEntry('jobTitles.list'),
	'jobTitles.update': namelySchemaEntry('jobTitles.update'),
	'notifications.list': namelySchemaEntry('notifications.list'),
	'notifications.listForProfile': namelySchemaEntry(
		'notifications.listForProfile',
	),
	'profileFieldSections.get': namelySchemaEntry('profileFieldSections.get'),
	'profileFieldSections.list': namelySchemaEntry('profileFieldSections.list'),
	'profileFieldSections.update': namelySchemaEntry(
		'profileFieldSections.update',
	),
	'profileFields.create': namelySchemaEntry('profileFields.create'),
	'profileFields.get': namelySchemaEntry('profileFields.get'),
	'profileFields.list': namelySchemaEntry('profileFields.list'),
	'profileFields.update': namelySchemaEntry('profileFields.update'),
	'profiles.create': namelySchemaEntry('profiles.create'),
	'profiles.get': namelySchemaEntry('profiles.get'),
	'profiles.getCurrent': namelySchemaEntry('profiles.getCurrent'),
	'profiles.list': namelySchemaEntry('profiles.list'),
	'profiles.update': namelySchemaEntry('profiles.update'),
	'resources.get': namelySchemaEntry('resources.get'),
	'resources.listInFolder': namelySchemaEntry('resources.listInFolder'),
	'resources.listUnfiled': namelySchemaEntry('resources.listUnfiled'),
	'teams.get': namelySchemaEntry('teams.get'),
	'teams.list': namelySchemaEntry('teams.list'),
} satisfies RequiredPluginEndpointSchemas<typeof namelyEndpointsNested>;

export const namelyEndpointMeta = {
	'announcements.create': {
		riskLevel: 'destructive',
		description:
			'Creates an announcement. Other event types are auto-generated and cannot be manually created. The file parameters allow you to include a file which is located in the announcement. As with uploading a file to a profile, the file must be previously uploaded via the file create endpoint.',
	},
	'announcements.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a particular event.',
	},
	'commentLikes.create': {
		riskLevel: 'destructive',
		description:
			'Like a particular comment simply by POSTing to the endpoint with its id in the path parameters.',
	},
	'commentLikes.delete': {
		riskLevel: 'destructive',
		description:
			'Delete your like from a particular comment. You can only delete your own like (from the profile related to the token).',
	},
	'commentLikes.list': {
		riskLevel: 'read',
		description:
			'Returns a list of profiles that liked a particular comment on a particular event.',
	},
	'comments.create': {
		riskLevel: 'destructive',
		description: 'Creates a comment on a particular event.',
	},
	'comments.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a particular comment on an event.',
	},
	'comments.list': {
		riskLevel: 'read',
		description: 'Returns all comments associated with a particular event.',
	},
	'company.get': {
		riskLevel: 'read',
		description:
			'Read the company name, permalink, login methods and branding for the connected Namely subdomain.',
	},
	'countries.get': {
		riskLevel: 'read',
		description:
			'Returns one country, as well as a list of a country’s subdivisions (e.g. a list of its states or provinces).',
	},
	'countries.list': {
		riskLevel: 'read',
		description:
			'Returns all valid countries in Namely. A country is universal and may not be modified.',
	},
	'eventLikes.create': {
		riskLevel: 'destructive',
		description:
			'Like a particular event simply by POSTing to the endpoint with its id in the path parameters.',
	},
	'eventLikes.delete': {
		riskLevel: 'destructive',
		description: 'Delete a particular like from an event.',
	},
	'eventLikes.list': {
		riskLevel: 'read',
		description: 'Returns a list of profiles that liked a particular event.',
	},
	'events.get': {
		riskLevel: 'read',
		description: 'Returns information about a single event.',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Returns all events, paginated. Linked to the event is an array of any profiles that commented on the event. Only events associated with the profiles of active employees are eligible to appear.',
	},
	'folders.create': {
		riskLevel: 'write',
		description:
			'To create a folder, a title is required. An array of folders will be returned upon success, similar to folders index endpoint.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'You must pass in the folder id to delete a specific folder.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'This endpoint returns a list of folders and their information.',
	},
	'folders.update': {
		riskLevel: 'write',
		description: 'Updates the name of a folder.',
	},
	'groupTypes.get': {
		riskLevel: 'read',
		description: 'Get one group type and its linked profiles.',
	},
	'groupTypes.list': {
		riskLevel: 'read',
		description:
			'Returns an array of all group types. Although not present in this endpoint, every group must belong to one and only one group type. Each group type can have zero to many associated groups. Each group type can also have zero to many associated profiles (i.e. people within groups that belong to those group types).',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get one organizational group and the profiles linked to it.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Returns an array of all groups. Every group must belong to one and only one group type. Each group type can have zero to many associated groups. Although not present in this endpoint, each group can also have zero to many associated profiles (i.e. people within groups). Office Locations and Departments are groups.',
	},
	'groups.listByType': {
		riskLevel: 'read',
		description:
			'Returns an array of all groups associated with the id of the group_type.',
	},
	'jobTiers.create': {
		riskLevel: 'write',
		description: 'Creates a job tier.',
	},
	'jobTiers.get': {
		riskLevel: 'read',
		description: 'Returns information about a single job tier.',
	},
	'jobTiers.list': {
		riskLevel: 'read',
		description:
			'Returns an array of all job tiers. Each job tier can have zero to many linked job titles (while each job title must have one and only one linked job tier).',
	},
	'jobTiers.update': {
		riskLevel: 'write',
		description: 'Rename a job tier. Use the ID returned by jobTiers.list.',
	},
	'jobTitles.create': {
		riskLevel: 'write',
		description:
			'Create a job title with its parent job tier. Use a parent ID from jobTiers.list.',
	},
	'jobTitles.get': {
		riskLevel: 'read',
		description: 'Get one job title and its linked job tier.',
	},
	'jobTitles.list': {
		riskLevel: 'read',
		description:
			'List job titles and their linked job tiers. A profile can refer to a title by ID or exact title.',
	},
	'jobTitles.update': {
		riskLevel: 'write',
		description:
			'Replace the title and parent job tier for a job title. Supply the current value for either field you want to keep.',
	},
	'notifications.list': {
		riskLevel: 'read',
		description:
			'List notifications for the token owner, including time off, mentions and other notifications.',
	},
	'notifications.listForProfile': {
		riskLevel: 'read',
		description:
			'List notifications for one employee profile. Namely defaults to 30 per page and allows up to 50.',
	},
	'profileFieldSections.get': {
		riskLevel: 'read',
		description: 'Returns information about a single Profile Field Section.',
	},
	'profileFieldSections.list': {
		riskLevel: 'read',
		description: 'List profile field sections and the fields linked to them.',
	},
	'profileFieldSections.update': {
		riskLevel: 'write',
		description: 'Updates the name/label of a profile field section.',
	},
	'profileFields.create': {
		riskLevel: 'write',
		description: 'Creates a profile field within a profile field section.',
	},
	'profileFields.get': {
		riskLevel: 'read',
		description: 'Returns information about a single Profile Field.',
	},
	'profileFields.list': {
		riskLevel: 'read',
		description:
			'List standard and custom profile field definitions available through the API.',
	},
	'profileFields.update': {
		riskLevel: 'write',
		description:
			'Updates a profile field within a profile field section. Supports changing the label and the profile field section in which it sits.',
	},
	'profiles.create': {
		riskLevel: 'destructive',
		description:
			'Create an employee profile or a draft onboarding session. Draft onboarding requires the company to have Onboarding enabled. Creating an active profile can affect access, compensation or tax jurisdiction.',
	},
	'profiles.get': {
		riskLevel: 'read',
		description: 'Get a single employee profile by ID.',
	},
	'profiles.getCurrent': {
		riskLevel: 'read',
		description: 'Get the employee profile that owns the access token.',
	},
	'profiles.list': {
		riskLevel: 'read',
		description:
			'List active and inactive employee profiles. Use page and per_page to page through results. Namely returns meta.count and meta.total_count when available.',
	},
	'profiles.update': {
		riskLevel: 'destructive',
		description:
			'Update the supplied fields of one employee profile. A salary start date must be at least two days after the prior salary start date. Email, address, status and compensation changes can affect access or payroll.',
	},
	'resources.get': {
		riskLevel: 'read',
		description:
			'Specify the id of the resource to get a complete description. Please see "Download Resource" documentation to actually download a specific resource.',
	},
	'resources.listInFolder': {
		riskLevel: 'read',
		description:
			'This method returns an array of resources, whose format and content will be the same as the show resource endpoint.',
	},
	'resources.listUnfiled': {
		riskLevel: 'read',
		description:
			'List company resources outside folders and read the accepted file extensions.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Get one team by ID and read its linked records.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'Returns an array of all teams as well as linked, a list of team categories. Every team can belong to zero to many team categories. Each team category can have zero to many associated teams. Although not present in this endpoint, each team can also have zero to many associated profiles (i.e. people within teams).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof namelyEndpointsNested>;
