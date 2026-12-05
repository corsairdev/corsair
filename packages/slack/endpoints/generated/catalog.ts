// Generated from docs.slack.dev method reference (2026-12-05). Run the Slack generator (corsair-brain kits/plugin-gen/slack) to update.
import { schemaEntry } from '../openapi-schema';
import { createSlackOperation as op } from '../operations';

export const slackGeneratedEndpointsNested = {
	auth: {
		teamsList: op('auth.teamsList'),
		test: op('auth.test'),
	},
	bookmarks: {
		add: op('bookmarks.add'),
		edit: op('bookmarks.edit'),
		list: op('bookmarks.list'),
		remove: op('bookmarks.remove'),
	},
	bots: {
		get: op('bots.get'),
	},
	calls: {
		add: op('calls.add'),
		end: op('calls.end'),
		get: op('calls.get'),
		participantsAdd: op('calls.participantsAdd'),
		participantsRemove: op('calls.participantsRemove'),
		update: op('calls.update'),
	},
	canvases: {
		accessDelete: op('canvases.accessDelete'),
		accessSet: op('canvases.accessSet'),
		create: op('canvases.create'),
		delete: op('canvases.delete'),
		edit: op('canvases.edit'),
		findSections: op('canvases.findSections'),
		getContent: op('canvases.getContent'),
	},
	channels: {
		acceptSharedInvite: op('channels.acceptSharedInvite'),
		approveSharedInvite: op('channels.approveSharedInvite'),
		createCanvas: op('channels.createCanvas'),
		declineSharedInvite: op('channels.declineSharedInvite'),
		externalInvitePermissionsSet: op('channels.externalInvitePermissionsSet'),
		inviteShared: op('channels.inviteShared'),
		listConnectInvites: op('channels.listConnectInvites'),
		markRead: op('channels.markRead'),
		requestSharedInviteApprove: op('channels.requestSharedInviteApprove'),
		requestSharedInviteDeny: op('channels.requestSharedInviteDeny'),
		requestSharedInviteList: op('channels.requestSharedInviteList'),
	},
	dnd: {
		endDnd: op('dnd.endDnd'),
		endSnooze: op('dnd.endSnooze'),
		get: op('dnd.get'),
		getTeam: op('dnd.getTeam'),
		setSnooze: op('dnd.setSnooze'),
	},
	emoji: {
		list: op('emoji.list'),
	},
	files: {
		commentsDelete: op('files.commentsDelete'),
		delete: op('files.delete'),
		remoteAdd: op('files.remoteAdd'),
		remoteGet: op('files.remoteGet'),
		remoteList: op('files.remoteList'),
		remoteRemove: op('files.remoteRemove'),
		remoteShare: op('files.remoteShare'),
		remoteUpdate: op('files.remoteUpdate'),
		revokePublicURL: op('files.revokePublicURL'),
		search: op('files.search'),
		sharedPublicURL: op('files.sharedPublicURL'),
	},
	lists: {
		accessDelete: op('lists.accessDelete'),
		accessSet: op('lists.accessSet'),
		create: op('lists.create'),
		downloadGet: op('lists.downloadGet'),
		downloadStart: op('lists.downloadStart'),
		itemsCreate: op('lists.itemsCreate'),
		itemsDelete: op('lists.itemsDelete'),
		itemsDeleteMultiple: op('lists.itemsDeleteMultiple'),
		itemsGet: op('lists.itemsGet'),
		itemsList: op('lists.itemsList'),
		itemsUpdate: op('lists.itemsUpdate'),
		update: op('lists.update'),
	},
	messages: {
		deleteScheduled: op('messages.deleteScheduled'),
		listScheduled: op('messages.listScheduled'),
		postEphemeral: op('messages.postEphemeral'),
		postMeMessage: op('messages.postMeMessage'),
		schedule: op('messages.schedule'),
		searchAll: op('messages.searchAll'),
		searchRealTime: op('messages.searchRealTime'),
	},
	pins: {
		add: op('pins.add'),
		list: op('pins.list'),
		remove: op('pins.remove'),
	},
	reactions: {
		list: op('reactions.list'),
	},
	reminders: {
		add: op('reminders.add'),
	},
	team: {
		accessLogs: op('team.accessLogs'),
		billableInfo: op('team.billableInfo'),
		billingInfo: op('team.billingInfo'),
		externalTeamsDisconnect: op('team.externalTeamsDisconnect'),
		externalTeamsList: op('team.externalTeamsList'),
		get: op('team.get'),
		getProfile: op('team.getProfile'),
		integrationLogs: op('team.integrationLogs'),
		preferencesList: op('team.preferencesList'),
	},
	userGroups: {
		listUsers: op('userGroups.listUsers'),
		setUsers: op('userGroups.setUsers'),
	},
	users: {
		deletePhoto: op('users.deletePhoto'),
		discoverableContactsLookup: op('users.discoverableContactsLookup'),
		getByEmail: op('users.getByEmail'),
		setPresence: op('users.setPresence'),
	},
	workflows: {
		featuredAdd: op('workflows.featuredAdd'),
		featuredList: op('workflows.featuredList'),
		featuredRemove: op('workflows.featuredRemove'),
		featuredSet: op('workflows.featuredSet'),
		triggersPermissionsAdd: op('workflows.triggersPermissionsAdd'),
		triggersPermissionsList: op('workflows.triggersPermissionsList'),
		triggersPermissionsRemove: op('workflows.triggersPermissionsRemove'),
		triggersPermissionsSet: op('workflows.triggersPermissionsSet'),
	},
} as const;

export const slackGeneratedEndpointSchemas = {
	'messages.searchRealTime': schemaEntry('messages.searchRealTime'),
	'auth.teamsList': schemaEntry('auth.teamsList'),
	'auth.test': schemaEntry('auth.test'),
	'bookmarks.add': schemaEntry('bookmarks.add'),
	'bookmarks.edit': schemaEntry('bookmarks.edit'),
	'bookmarks.list': schemaEntry('bookmarks.list'),
	'bookmarks.remove': schemaEntry('bookmarks.remove'),
	'bots.get': schemaEntry('bots.get'),
	'calls.add': schemaEntry('calls.add'),
	'calls.end': schemaEntry('calls.end'),
	'calls.get': schemaEntry('calls.get'),
	'calls.participantsAdd': schemaEntry('calls.participantsAdd'),
	'calls.participantsRemove': schemaEntry('calls.participantsRemove'),
	'calls.update': schemaEntry('calls.update'),
	'canvases.accessDelete': schemaEntry('canvases.accessDelete'),
	'canvases.accessSet': schemaEntry('canvases.accessSet'),
	'canvases.create': schemaEntry('canvases.create'),
	'canvases.delete': schemaEntry('canvases.delete'),
	'canvases.edit': schemaEntry('canvases.edit'),
	'canvases.getContent': schemaEntry('canvases.getContent'),
	'canvases.findSections': schemaEntry('canvases.findSections'),
	'messages.deleteScheduled': schemaEntry('messages.deleteScheduled'),
	'messages.postMeMessage': schemaEntry('messages.postMeMessage'),
	'messages.postEphemeral': schemaEntry('messages.postEphemeral'),
	'messages.schedule': schemaEntry('messages.schedule'),
	'messages.listScheduled': schemaEntry('messages.listScheduled'),
	'channels.acceptSharedInvite': schemaEntry('channels.acceptSharedInvite'),
	'channels.approveSharedInvite': schemaEntry('channels.approveSharedInvite'),
	'channels.createCanvas': schemaEntry('channels.createCanvas'),
	'channels.declineSharedInvite': schemaEntry('channels.declineSharedInvite'),
	'channels.externalInvitePermissionsSet': schemaEntry(
		'channels.externalInvitePermissionsSet',
	),
	'channels.inviteShared': schemaEntry('channels.inviteShared'),
	'channels.listConnectInvites': schemaEntry('channels.listConnectInvites'),
	'channels.markRead': schemaEntry('channels.markRead'),
	'channels.requestSharedInviteApprove': schemaEntry(
		'channels.requestSharedInviteApprove',
	),
	'channels.requestSharedInviteDeny': schemaEntry(
		'channels.requestSharedInviteDeny',
	),
	'channels.requestSharedInviteList': schemaEntry(
		'channels.requestSharedInviteList',
	),
	'dnd.endDnd': schemaEntry('dnd.endDnd'),
	'dnd.endSnooze': schemaEntry('dnd.endSnooze'),
	'dnd.get': schemaEntry('dnd.get'),
	'dnd.setSnooze': schemaEntry('dnd.setSnooze'),
	'dnd.getTeam': schemaEntry('dnd.getTeam'),
	'emoji.list': schemaEntry('emoji.list'),
	'files.commentsDelete': schemaEntry('files.commentsDelete'),
	'files.delete': schemaEntry('files.delete'),
	'files.remoteAdd': schemaEntry('files.remoteAdd'),
	'files.remoteGet': schemaEntry('files.remoteGet'),
	'files.remoteList': schemaEntry('files.remoteList'),
	'files.remoteRemove': schemaEntry('files.remoteRemove'),
	'files.remoteShare': schemaEntry('files.remoteShare'),
	'files.remoteUpdate': schemaEntry('files.remoteUpdate'),
	'files.revokePublicURL': schemaEntry('files.revokePublicURL'),
	'files.sharedPublicURL': schemaEntry('files.sharedPublicURL'),
	'pins.add': schemaEntry('pins.add'),
	'pins.list': schemaEntry('pins.list'),
	'pins.remove': schemaEntry('pins.remove'),
	'reactions.list': schemaEntry('reactions.list'),
	'reminders.add': schemaEntry('reminders.add'),
	'messages.searchAll': schemaEntry('messages.searchAll'),
	'files.search': schemaEntry('files.search'),
	'lists.accessDelete': schemaEntry('lists.accessDelete'),
	'lists.accessSet': schemaEntry('lists.accessSet'),
	'lists.create': schemaEntry('lists.create'),
	'lists.downloadGet': schemaEntry('lists.downloadGet'),
	'lists.downloadStart': schemaEntry('lists.downloadStart'),
	'lists.itemsCreate': schemaEntry('lists.itemsCreate'),
	'lists.itemsDelete': schemaEntry('lists.itemsDelete'),
	'lists.itemsDeleteMultiple': schemaEntry('lists.itemsDeleteMultiple'),
	'lists.itemsGet': schemaEntry('lists.itemsGet'),
	'lists.itemsList': schemaEntry('lists.itemsList'),
	'lists.itemsUpdate': schemaEntry('lists.itemsUpdate'),
	'lists.update': schemaEntry('lists.update'),
	'team.accessLogs': schemaEntry('team.accessLogs'),
	'team.billableInfo': schemaEntry('team.billableInfo'),
	'team.billingInfo': schemaEntry('team.billingInfo'),
	'team.externalTeamsDisconnect': schemaEntry('team.externalTeamsDisconnect'),
	'team.externalTeamsList': schemaEntry('team.externalTeamsList'),
	'team.get': schemaEntry('team.get'),
	'team.integrationLogs': schemaEntry('team.integrationLogs'),
	'team.preferencesList': schemaEntry('team.preferencesList'),
	'team.getProfile': schemaEntry('team.getProfile'),
	'userGroups.listUsers': schemaEntry('userGroups.listUsers'),
	'userGroups.setUsers': schemaEntry('userGroups.setUsers'),
	'users.deletePhoto': schemaEntry('users.deletePhoto'),
	'users.discoverableContactsLookup': schemaEntry(
		'users.discoverableContactsLookup',
	),
	'users.getByEmail': schemaEntry('users.getByEmail'),
	'users.setPresence': schemaEntry('users.setPresence'),
	'workflows.featuredAdd': schemaEntry('workflows.featuredAdd'),
	'workflows.featuredList': schemaEntry('workflows.featuredList'),
	'workflows.featuredRemove': schemaEntry('workflows.featuredRemove'),
	'workflows.featuredSet': schemaEntry('workflows.featuredSet'),
	'workflows.triggersPermissionsAdd': schemaEntry(
		'workflows.triggersPermissionsAdd',
	),
	'workflows.triggersPermissionsList': schemaEntry(
		'workflows.triggersPermissionsList',
	),
	'workflows.triggersPermissionsRemove': schemaEntry(
		'workflows.triggersPermissionsRemove',
	),
	'workflows.triggersPermissionsSet': schemaEntry(
		'workflows.triggersPermissionsSet',
	),
} as const;

export const slackGeneratedEndpointMeta = {
	'messages.searchRealTime': {
		riskLevel: 'read',
		description:
			"Searches messages, files, channels and users across your Slack organization. Slack's Real-time Search. Slack allows it only for apps listed in the Slack Marketplace and internal apps; for other apps use messages.search.",
	},
	'auth.teamsList': {
		riskLevel: 'read',
		description:
			'Obtain a full list of workspaces your org-wide app has been approved for.',
	},
	'auth.test': {
		riskLevel: 'read',
		description: 'Checks authentication & identity.',
	},
	'bookmarks.add': {
		riskLevel: 'write',
		description: 'Add bookmark to a channel.',
	},
	'bookmarks.edit': {
		riskLevel: 'write',
		description: 'Edit bookmark.',
	},
	'bookmarks.list': {
		riskLevel: 'read',
		description: 'List bookmark for the channel.',
	},
	'bookmarks.remove': {
		riskLevel: 'destructive',
		description: 'Remove bookmark from the channel.',
	},
	'bots.get': {
		riskLevel: 'read',
		description: 'Gets information about a bot user.',
	},
	'calls.add': {
		riskLevel: 'write',
		description: 'Registers a new Call.',
	},
	'calls.end': {
		riskLevel: 'write',
		description: 'Ends a Call.',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Returns information about a Call.',
	},
	'calls.participantsAdd': {
		riskLevel: 'write',
		description: 'Registers new participants added to a Call.',
	},
	'calls.participantsRemove': {
		riskLevel: 'write',
		description: 'Registers participants removed from a Call.',
	},
	'calls.update': {
		riskLevel: 'write',
		description: 'Updates information about a Call.',
	},
	'canvases.accessDelete': {
		riskLevel: 'destructive',
		description: 'Remove access to a canvas for specified entities',
	},
	'canvases.accessSet': {
		riskLevel: 'write',
		description: 'Sets the access level to a canvas for specified entities',
	},
	'canvases.create': {
		riskLevel: 'write',
		description: 'Create canvas for a user',
	},
	'canvases.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a canvas',
	},
	'canvases.edit': {
		riskLevel: 'write',
		description: 'Update an existing canvas',
	},
	'canvases.getContent': {
		riskLevel: 'read',
		description: 'Get the content of a canvas as markdown (default) or HTML.',
	},
	'canvases.findSections': {
		riskLevel: 'read',
		description: 'Find sections matching the provided criteria',
	},
	'messages.deleteScheduled': {
		riskLevel: 'destructive',
		description:
			'Deletes a pending scheduled message from the queue. Use the same as_user the message was scheduled with. Fails within 60 seconds of the post time.',
	},
	'messages.postMeMessage': {
		riskLevel: 'destructive',
		description: 'Share a me message into a channel.',
	},
	'messages.postEphemeral': {
		riskLevel: 'destructive',
		description:
			"Sends an ephemeral message to a user in a channel. Visible only to the given user, and not kept: it can't be read back or edited.",
	},
	'messages.schedule': {
		riskLevel: 'destructive',
		description:
			'Schedules a message to be sent to a channel. post_at is a Unix time in seconds, at most 120 days ahead; Slack takes at most 30 per channel per 5 minutes. messages.listScheduled and messages.deleteScheduled only see messages scheduled with the same token, so pass the same as_user to them.',
	},
	'messages.listScheduled': {
		riskLevel: 'read',
		description:
			"Returns a list of scheduled messages. Only messages scheduled through the API with the same token: as_user true for ones scheduled as the person, false (default) for the bot's. Messages scheduled in the Slack app don't appear.",
	},
	'channels.acceptSharedInvite': {
		riskLevel: 'write',
		description: 'Accepts an invitation to a Slack Connect channel.',
	},
	'channels.approveSharedInvite': {
		riskLevel: 'write',
		description: 'Approves an invitation to a Slack Connect channel',
	},
	'channels.createCanvas': {
		riskLevel: 'write',
		description: 'Create a channel canvas for a channel',
	},
	'channels.declineSharedInvite': {
		riskLevel: 'write',
		description: 'Declines a Slack Connect channel invite.',
	},
	'channels.externalInvitePermissionsSet': {
		riskLevel: 'write',
		description:
			"Upgrade or downgrade Slack Connect channel permissions between 'can post only' and 'can post and invite'.",
	},
	'channels.inviteShared': {
		riskLevel: 'destructive',
		description: 'Sends an invitation to a Slack Connect channel',
	},
	'channels.listConnectInvites': {
		riskLevel: 'read',
		description:
			'Lists shared channel invites that have been generated or received but have not been approved by all parties',
	},
	'channels.markRead': {
		riskLevel: 'write',
		description:
			"Sets the read cursor in a channel. Moves the person's read cursor in the conversation.",
	},
	'channels.requestSharedInviteApprove': {
		riskLevel: 'write',
		description:
			'Approves a request to add an external user to a channel and sends them a Slack Connect invite',
	},
	'channels.requestSharedInviteDeny': {
		riskLevel: 'write',
		description: 'Denies a request to invite an external user to a channel',
	},
	'channels.requestSharedInviteList': {
		riskLevel: 'read',
		description:
			'Lists requests to add external users to channels with ability to filter.',
	},
	'dnd.endDnd': {
		riskLevel: 'write',
		description:
			"Ends the current user's Do Not Disturb session immediately. Needs the person's own Slack sign-in (a user token).",
	},
	'dnd.endSnooze': {
		riskLevel: 'write',
		description:
			"Ends the current user's snooze mode immediately. Needs the person's own Slack sign-in (a user token).",
	},
	'dnd.get': {
		riskLevel: 'read',
		description: "Retrieves a user's current Do Not Disturb status.",
	},
	'dnd.setSnooze': {
		riskLevel: 'write',
		description:
			"Turns on Do Not Disturb mode for the current user, or changes its duration. Needs the person's own Slack sign-in (a user token).",
	},
	'dnd.getTeam': {
		riskLevel: 'read',
		description:
			'Retrieves the Do Not Disturb status for up to 50 users on a team.',
	},
	'emoji.list': {
		riskLevel: 'read',
		description: 'Lists custom emoji for a team.',
	},
	'files.commentsDelete': {
		riskLevel: 'destructive',
		description: 'Deletes an existing comment on a file.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description: 'Deletes a file.',
	},
	'files.remoteAdd': {
		riskLevel: 'write',
		description: 'Adds a file from a remote service',
	},
	'files.remoteGet': {
		riskLevel: 'read',
		description: 'Retrieve information about a remote file added to Slack',
	},
	'files.remoteList': {
		riskLevel: 'read',
		description: 'Retrieve information about a remote file added to Slack',
	},
	'files.remoteRemove': {
		riskLevel: 'destructive',
		description: 'Remove a remote file.',
	},
	'files.remoteShare': {
		riskLevel: 'write',
		description: 'Share a remote file into a channel.',
	},
	'files.remoteUpdate': {
		riskLevel: 'write',
		description: 'Updates an existing remote file.',
	},
	'files.revokePublicURL': {
		riskLevel: 'write',
		description: 'Revokes public/external sharing access for a file',
	},
	'files.sharedPublicURL': {
		riskLevel: 'destructive',
		description:
			"Enables a file for public/external sharing. Needs the person's own Slack sign-in (a user token).",
	},
	'pins.add': {
		riskLevel: 'write',
		description: 'Pins an item to a channel.',
	},
	'pins.list': {
		riskLevel: 'read',
		description: 'Lists items pinned to a channel.',
	},
	'pins.remove': {
		riskLevel: 'destructive',
		description: 'Un-pins an item from a channel.',
	},
	'reactions.list': {
		riskLevel: 'read',
		description: 'Lists reactions made by a user.',
	},
	'reminders.add': {
		riskLevel: 'write',
		description:
			"Creates a reminder. Creates the reminder for the person (it shows in their Later tab). time takes a Unix time, seconds from now, or natural language such as 'in 15 minutes' or 'every Thursday'. Slack retired reading, completing and deleting reminders through the API in 2023, so it can't be listed or undone here. Needs the person's own Slack sign-in (a user token).",
	},
	'messages.searchAll': {
		riskLevel: 'read',
		description:
			"Searches for messages and files matching a query. Legacy search (search:read). Needs the person's own Slack sign-in (a user token).",
	},
	'files.search': {
		riskLevel: 'read',
		description:
			"Searches for files matching a query. Legacy search (search:read). Needs the person's own Slack sign-in (a user token).",
	},
	'lists.accessDelete': {
		riskLevel: 'destructive',
		description: 'Revoke access to a List for specified entities.',
	},
	'lists.accessSet': {
		riskLevel: 'write',
		description: 'Set the access level to a List for specified entities.',
	},
	'lists.create': {
		riskLevel: 'write',
		description: 'Create a List.',
	},
	'lists.downloadGet': {
		riskLevel: 'read',
		description:
			'Retrieve List download URL from an export job to download List contents.',
	},
	'lists.downloadStart': {
		riskLevel: 'read',
		description: 'Initiate a job to export List contents.',
	},
	'lists.itemsCreate': {
		riskLevel: 'write',
		description: 'Add a new item to an existing List.',
	},
	'lists.itemsDelete': {
		riskLevel: 'destructive',
		description: 'Deletes an item from an existing List.',
	},
	'lists.itemsDeleteMultiple': {
		riskLevel: 'destructive',
		description: 'Deletes multiple items from an existing List.',
	},
	'lists.itemsGet': {
		riskLevel: 'read',
		description: 'Get a row from a List.',
	},
	'lists.itemsList': {
		riskLevel: 'read',
		description: 'Get records from a List.',
	},
	'lists.itemsUpdate': {
		riskLevel: 'write',
		description: 'Updates cells in a List.',
	},
	'lists.update': {
		riskLevel: 'write',
		description: 'Update a List.',
	},
	'team.accessLogs': {
		riskLevel: 'read',
		description:
			"Gets the access logs for the current team. Needs the person's own Slack sign-in (a user token).",
	},
	'team.billableInfo': {
		riskLevel: 'read',
		description:
			"Gets billable users information for the current team. Needs the person's own Slack sign-in (a user token).",
	},
	'team.billingInfo': {
		riskLevel: 'read',
		description: "Reads a workspace's billing plan information.",
	},
	'team.externalTeamsDisconnect': {
		riskLevel: 'destructive',
		description: 'Disconnect an external organization.',
	},
	'team.externalTeamsList': {
		riskLevel: 'read',
		description:
			'Returns a list of all the external teams connected and details about the connection.',
	},
	'team.get': {
		riskLevel: 'read',
		description: 'Gets information about the current team.',
	},
	'team.integrationLogs': {
		riskLevel: 'read',
		description:
			"Gets the integration logs for the current team. Needs the person's own Slack sign-in (a user token).",
	},
	'team.preferencesList': {
		riskLevel: 'read',
		description: "Retrieve a list of a workspace's team preferences.",
	},
	'team.getProfile': {
		riskLevel: 'read',
		description: "Retrieve a team's profile.",
	},
	'userGroups.listUsers': {
		riskLevel: 'read',
		description: 'List all users in a User Group.',
	},
	'userGroups.setUsers': {
		riskLevel: 'write',
		description: 'Update the list of users for a user group.',
	},
	'users.deletePhoto': {
		riskLevel: 'destructive',
		description:
			"Delete the user profile photo Needs the person's own Slack sign-in (a user token).",
	},
	'users.discoverableContactsLookup': {
		riskLevel: 'read',
		description:
			'Look up an email address to see if someone is discoverable on Slack',
	},
	'users.getByEmail': {
		riskLevel: 'read',
		description: 'Find a user with an email address.',
	},
	'users.setPresence': {
		riskLevel: 'write',
		description: 'Manually sets user presence.',
	},
	'workflows.featuredAdd': {
		riskLevel: 'write',
		description: 'Add featured workflows to a channel.',
	},
	'workflows.featuredList': {
		riskLevel: 'read',
		description: 'List the featured workflows for specified channels.',
	},
	'workflows.featuredRemove': {
		riskLevel: 'destructive',
		description: 'Remove featured workflows from a channel.',
	},
	'workflows.featuredSet': {
		riskLevel: 'write',
		description: 'Set featured workflows for a channel.',
	},
	'workflows.triggersPermissionsAdd': {
		riskLevel: 'write',
		description:
			'Allows users to run a trigger that has its permission type set to named_entities',
	},
	'workflows.triggersPermissionsList': {
		riskLevel: 'read',
		description:
			'Returns the permission type of a trigger and if applicable, includes the entities that have been granted access',
	},
	'workflows.triggersPermissionsRemove': {
		riskLevel: 'destructive',
		description:
			"Revoke an entity's access to a trigger that has its permission type set to named_entities",
	},
	'workflows.triggersPermissionsSet': {
		riskLevel: 'write',
		description: 'Set the permission type for who can run a trigger',
	},
} as const;
