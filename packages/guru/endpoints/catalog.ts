// Generated with endpoints/operation-types.ts from Guru's OpenAPI spec:
// one entry per operation in guru-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { guruSchemaEntry } from './openapi-schema';
import { createGuruOperation as op } from './operations';

export const guruEndpointsNested = {
	analytics: {
		list: op('analytics.list'),
	},
	announcementStats: {
		exportUsers: op('announcementStats.exportUsers'),
		get: op('announcementStats.get'),
		getSummary: op('announcementStats.getSummary'),
		listUsers: op('announcementStats.listUsers'),
	},
	announcements: {
		create: op('announcements.create'),
		delete: op('announcements.delete'),
		get: op('announcements.get'),
		list: op('announcements.list'),
		listForTeam: op('announcements.listForTeam'),
		markRead: op('announcements.markRead'),
		sendReminder: op('announcements.sendReminder'),
	},
	answers: {
		archive: op('answers.archive'),
		assign: op('answers.assign'),
		restore: op('answers.restore'),
		unassign: op('answers.unassign'),
	},
	cardComments: {
		create: op('cardComments.create'),
		delete: op('cardComments.delete'),
		get: op('cardComments.get'),
		list: op('cardComments.list'),
		listAll: op('cardComments.listAll'),
		reopen: op('cardComments.reopen'),
		resolve: op('cardComments.resolve'),
		update: op('cardComments.update'),
	},
	cardFavoriteLists: {
		list: op('cardFavoriteLists.list'),
	},
	cardFolders: {
		list: op('cardFolders.list'),
	},
	cardManager: {
		search: op('cardManager.search'),
		searchByQuery: op('cardManager.searchByQuery'),
	},
	cardTemplates: {
		create: op('cardTemplates.create'),
		delete: op('cardTemplates.delete'),
		get: op('cardTemplates.get'),
		list: op('cardTemplates.list'),
		update: op('cardTemplates.update'),
	},
	cardVerifiers: {
		get: op('cardVerifiers.get'),
		list: op('cardVerifiers.list'),
		replace: op('cardVerifiers.replace'),
	},
	cardVersions: {
		get: op('cardVersions.get'),
		list: op('cardVersions.list'),
	},
	cards: {
		create: op('cards.create'),
		delete: op('cards.delete'),
		get: op('cards.get'),
		listUnverified: op('cards.listUnverified'),
		search: op('cards.search'),
		unverify: op('cards.unverify'),
		update: op('cards.update'),
		verify: op('cards.verify'),
	},
	collectionAccess: {
		create: op('collectionAccess.create'),
		delete: op('collectionAccess.delete'),
		list: op('collectionAccess.list'),
		update: op('collectionAccess.update'),
	},
	collectionAuthors: {
		list: op('collectionAuthors.list'),
	},
	collections: {
		create: op('collections.create'),
		delete: op('collections.delete'),
		get: op('collections.get'),
		list: op('collections.list'),
		update: op('collections.update'),
	},
	commentReplies: {
		create: op('commentReplies.create'),
		delete: op('commentReplies.delete'),
		list: op('commentReplies.list'),
		update: op('commentReplies.update'),
	},
	documents: {
		search: op('documents.search'),
	},
	folderItems: {
		list: op('folderItems.list'),
	},
	folderPermissions: {
		list: op('folderPermissions.list'),
		listEffective: op('folderPermissions.listEffective'),
	},
	folders: {
		create: op('folders.create'),
		delete: op('folders.delete'),
		exportPdf: op('folders.exportPdf'),
		get: op('folders.get'),
		getParent: op('folders.getParent'),
		list: op('folders.list'),
		search: op('folders.search'),
		update: op('folders.update'),
	},
	groupCollections: {
		list: op('groupCollections.list'),
	},
	groupMembers: {
		addMany: op('groupMembers.addMany'),
		list: op('groupMembers.list'),
		remove: op('groupMembers.remove'),
	},
	groups: {
		create: op('groups.create'),
		delete: op('groups.delete'),
		get: op('groups.get'),
		list: op('groups.list'),
		update: op('groups.update'),
	},
	knowledgeAgentAccess: {
		create: op('knowledgeAgentAccess.create'),
		delete: op('knowledgeAgentAccess.delete'),
		list: op('knowledgeAgentAccess.list'),
		update: op('knowledgeAgentAccess.update'),
	},
	knowledgeAgentSources: {
		list: op('knowledgeAgentSources.list'),
	},
	knowledgeAgents: {
		create: op('knowledgeAgents.create'),
		get: op('knowledgeAgents.get'),
		list: op('knowledgeAgents.list'),
		update: op('knowledgeAgents.update'),
	},
	mentions: {
		list: op('mentions.list'),
	},
	people: {
		get: op('people.get'),
		listDirectReports: op('people.listDirectReports'),
		update: op('people.update'),
	},
	questions: {
		ask: op('questions.ask'),
		getResult: op('questions.getResult'),
	},
	tagCategories: {
		create: op('tagCategories.create'),
		delete: op('tagCategories.delete'),
		list: op('tagCategories.list'),
		update: op('tagCategories.update'),
	},
	tags: {
		create: op('tags.create'),
		get: op('tags.get'),
		update: op('tags.update'),
	},
	teamMembers: {
		list: op('teamMembers.list'),
	},
	teams: {
		getStats: op('teams.getStats'),
		list: op('teams.list'),
	},
	users: {
		me: op('users.me'),
	},
} as const;

export const guruEndpointSchemas = {
	'analytics.list': guruSchemaEntry('analytics.list'),
	'announcementStats.exportUsers': guruSchemaEntry(
		'announcementStats.exportUsers',
	),
	'announcementStats.get': guruSchemaEntry('announcementStats.get'),
	'announcementStats.getSummary': guruSchemaEntry(
		'announcementStats.getSummary',
	),
	'announcementStats.listUsers': guruSchemaEntry('announcementStats.listUsers'),
	'announcements.create': guruSchemaEntry('announcements.create'),
	'announcements.delete': guruSchemaEntry('announcements.delete'),
	'announcements.get': guruSchemaEntry('announcements.get'),
	'announcements.list': guruSchemaEntry('announcements.list'),
	'announcements.listForTeam': guruSchemaEntry('announcements.listForTeam'),
	'announcements.markRead': guruSchemaEntry('announcements.markRead'),
	'announcements.sendReminder': guruSchemaEntry('announcements.sendReminder'),
	'answers.archive': guruSchemaEntry('answers.archive'),
	'answers.assign': guruSchemaEntry('answers.assign'),
	'answers.restore': guruSchemaEntry('answers.restore'),
	'answers.unassign': guruSchemaEntry('answers.unassign'),
	'cardComments.create': guruSchemaEntry('cardComments.create'),
	'cardComments.delete': guruSchemaEntry('cardComments.delete'),
	'cardComments.get': guruSchemaEntry('cardComments.get'),
	'cardComments.list': guruSchemaEntry('cardComments.list'),
	'cardComments.listAll': guruSchemaEntry('cardComments.listAll'),
	'cardComments.reopen': guruSchemaEntry('cardComments.reopen'),
	'cardComments.resolve': guruSchemaEntry('cardComments.resolve'),
	'cardComments.update': guruSchemaEntry('cardComments.update'),
	'cardFavoriteLists.list': guruSchemaEntry('cardFavoriteLists.list'),
	'cardFolders.list': guruSchemaEntry('cardFolders.list'),
	'cardManager.search': guruSchemaEntry('cardManager.search'),
	'cardManager.searchByQuery': guruSchemaEntry('cardManager.searchByQuery'),
	'cardTemplates.create': guruSchemaEntry('cardTemplates.create'),
	'cardTemplates.delete': guruSchemaEntry('cardTemplates.delete'),
	'cardTemplates.get': guruSchemaEntry('cardTemplates.get'),
	'cardTemplates.list': guruSchemaEntry('cardTemplates.list'),
	'cardTemplates.update': guruSchemaEntry('cardTemplates.update'),
	'cardVerifiers.get': guruSchemaEntry('cardVerifiers.get'),
	'cardVerifiers.list': guruSchemaEntry('cardVerifiers.list'),
	'cardVerifiers.replace': guruSchemaEntry('cardVerifiers.replace'),
	'cardVersions.get': guruSchemaEntry('cardVersions.get'),
	'cardVersions.list': guruSchemaEntry('cardVersions.list'),
	'cards.create': guruSchemaEntry('cards.create'),
	'cards.delete': guruSchemaEntry('cards.delete'),
	'cards.get': guruSchemaEntry('cards.get'),
	'cards.listUnverified': guruSchemaEntry('cards.listUnverified'),
	'cards.search': guruSchemaEntry('cards.search'),
	'cards.unverify': guruSchemaEntry('cards.unverify'),
	'cards.update': guruSchemaEntry('cards.update'),
	'cards.verify': guruSchemaEntry('cards.verify'),
	'collectionAccess.create': guruSchemaEntry('collectionAccess.create'),
	'collectionAccess.delete': guruSchemaEntry('collectionAccess.delete'),
	'collectionAccess.list': guruSchemaEntry('collectionAccess.list'),
	'collectionAccess.update': guruSchemaEntry('collectionAccess.update'),
	'collectionAuthors.list': guruSchemaEntry('collectionAuthors.list'),
	'collections.create': guruSchemaEntry('collections.create'),
	'collections.delete': guruSchemaEntry('collections.delete'),
	'collections.get': guruSchemaEntry('collections.get'),
	'collections.list': guruSchemaEntry('collections.list'),
	'collections.update': guruSchemaEntry('collections.update'),
	'commentReplies.create': guruSchemaEntry('commentReplies.create'),
	'commentReplies.delete': guruSchemaEntry('commentReplies.delete'),
	'commentReplies.list': guruSchemaEntry('commentReplies.list'),
	'commentReplies.update': guruSchemaEntry('commentReplies.update'),
	'documents.search': guruSchemaEntry('documents.search'),
	'folderItems.list': guruSchemaEntry('folderItems.list'),
	'folderPermissions.list': guruSchemaEntry('folderPermissions.list'),
	'folderPermissions.listEffective': guruSchemaEntry(
		'folderPermissions.listEffective',
	),
	'folders.create': guruSchemaEntry('folders.create'),
	'folders.delete': guruSchemaEntry('folders.delete'),
	'folders.exportPdf': guruSchemaEntry('folders.exportPdf'),
	'folders.get': guruSchemaEntry('folders.get'),
	'folders.getParent': guruSchemaEntry('folders.getParent'),
	'folders.list': guruSchemaEntry('folders.list'),
	'folders.search': guruSchemaEntry('folders.search'),
	'folders.update': guruSchemaEntry('folders.update'),
	'groupCollections.list': guruSchemaEntry('groupCollections.list'),
	'groupMembers.addMany': guruSchemaEntry('groupMembers.addMany'),
	'groupMembers.list': guruSchemaEntry('groupMembers.list'),
	'groupMembers.remove': guruSchemaEntry('groupMembers.remove'),
	'groups.create': guruSchemaEntry('groups.create'),
	'groups.delete': guruSchemaEntry('groups.delete'),
	'groups.get': guruSchemaEntry('groups.get'),
	'groups.list': guruSchemaEntry('groups.list'),
	'groups.update': guruSchemaEntry('groups.update'),
	'knowledgeAgentAccess.create': guruSchemaEntry('knowledgeAgentAccess.create'),
	'knowledgeAgentAccess.delete': guruSchemaEntry('knowledgeAgentAccess.delete'),
	'knowledgeAgentAccess.list': guruSchemaEntry('knowledgeAgentAccess.list'),
	'knowledgeAgentAccess.update': guruSchemaEntry('knowledgeAgentAccess.update'),
	'knowledgeAgentSources.list': guruSchemaEntry('knowledgeAgentSources.list'),
	'knowledgeAgents.create': guruSchemaEntry('knowledgeAgents.create'),
	'knowledgeAgents.get': guruSchemaEntry('knowledgeAgents.get'),
	'knowledgeAgents.list': guruSchemaEntry('knowledgeAgents.list'),
	'knowledgeAgents.update': guruSchemaEntry('knowledgeAgents.update'),
	'mentions.list': guruSchemaEntry('mentions.list'),
	'people.get': guruSchemaEntry('people.get'),
	'people.listDirectReports': guruSchemaEntry('people.listDirectReports'),
	'people.update': guruSchemaEntry('people.update'),
	'questions.ask': guruSchemaEntry('questions.ask'),
	'questions.getResult': guruSchemaEntry('questions.getResult'),
	'tagCategories.create': guruSchemaEntry('tagCategories.create'),
	'tagCategories.delete': guruSchemaEntry('tagCategories.delete'),
	'tagCategories.list': guruSchemaEntry('tagCategories.list'),
	'tagCategories.update': guruSchemaEntry('tagCategories.update'),
	'tags.create': guruSchemaEntry('tags.create'),
	'tags.get': guruSchemaEntry('tags.get'),
	'tags.update': guruSchemaEntry('tags.update'),
	'teamMembers.list': guruSchemaEntry('teamMembers.list'),
	'teams.getStats': guruSchemaEntry('teams.getStats'),
	'teams.list': guruSchemaEntry('teams.list'),
	'users.me': guruSchemaEntry('users.me'),
} satisfies RequiredPluginEndpointSchemas<typeof guruEndpointsNested>;

export const guruEndpointMeta = {
	'analytics.list': {
		riskLevel: 'read',
		description:
			'Returns all events for the team. Date range parameters can be added. A maximum of 500 events will be returned. If more than 500 events exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'announcementStats.exportUsers': {
		riskLevel: 'destructive',
		description:
			'Initiates the export of user details for the announcement with the given announcementId. Results will be emailed when available.',
	},
	'announcementStats.get': {
		riskLevel: 'read',
		description:
			'Get Full Announcement Stats in the authenticated Guru workspace.',
	},
	'announcementStats.getSummary': {
		riskLevel: 'read',
		description:
			'Get Announcement Stats Summary in the authenticated Guru workspace.',
	},
	'announcementStats.listUsers': {
		riskLevel: 'read',
		description:
			'Get Announcement User Stats in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'announcements.create': {
		riskLevel: 'destructive',
		description: 'Create an announcement in the authenticated Guru workspace.',
	},
	'announcements.delete': {
		riskLevel: 'destructive',
		description: 'Delete an announcement in the authenticated Guru workspace.',
	},
	'announcements.get': {
		riskLevel: 'read',
		description:
			'Get full Announcement by ID in the authenticated Guru workspace.',
	},
	'announcements.list': {
		riskLevel: 'read',
		description:
			'Returns all announcements owned by the authenticated user. A maximum of 50 announcements will be returned. If more than 50 announcements exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'announcements.listForTeam': {
		riskLevel: 'read',
		description:
			'Get Team Announcements in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'announcements.markRead': {
		riskLevel: 'write',
		description:
			'Mark an announcement as read in the authenticated Guru workspace.',
	},
	'announcements.sendReminder': {
		riskLevel: 'destructive',
		description:
			'Sends announcement reminders to any users who have not yet read the announcement.',
	},
	'answers.archive': {
		riskLevel: 'destructive',
		description: 'Archive an answer in the authenticated Guru workspace.',
	},
	'answers.assign': {
		riskLevel: 'destructive',
		description:
			'Assign an answer to an expert in the authenticated Guru workspace.',
	},
	'answers.restore': {
		riskLevel: 'destructive',
		description:
			'Restore an archived answer in the authenticated Guru workspace.',
	},
	'answers.unassign': {
		riskLevel: 'destructive',
		description:
			'Unassign an answer from an expert in the authenticated Guru workspace.',
	},
	'cardComments.create': {
		riskLevel: 'destructive',
		description: 'Comment content is required.',
	},
	'cardComments.delete': {
		riskLevel: 'destructive',
		description: 'Delete a card comment in the authenticated Guru workspace.',
	},
	'cardComments.get': {
		riskLevel: 'read',
		description:
			'Find a card comment by ID in the authenticated Guru workspace.',
	},
	'cardComments.list': {
		riskLevel: 'read',
		description:
			'Returns all undeleted card comments accessible to the authenticated user. A maximum of 25 card comments will be returned. If more than 25 card comments exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'cardComments.listAll': {
		riskLevel: 'read',
		description:
			'Get comments across all cards visible to the current user in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'cardComments.reopen': {
		riskLevel: 'write',
		description:
			"Set a comment's status to open in the authenticated Guru workspace.",
	},
	'cardComments.resolve': {
		riskLevel: 'write',
		description:
			"Set a comment's status to resolved in the authenticated Guru workspace.",
	},
	'cardComments.update': {
		riskLevel: 'destructive',
		description: 'Update a card comment in the authenticated Guru workspace.',
	},
	'cardFavoriteLists.list': {
		riskLevel: 'read',
		description:
			'List favorite lists including this card in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'cardFolders.list': {
		riskLevel: 'read',
		description:
			'List folders a card is on in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'cardManager.search': {
		riskLevel: 'read',
		description:
			'A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'cardManager.searchByQuery': {
		riskLevel: 'read',
		description:
			'A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'cardTemplates.create': {
		riskLevel: 'write',
		description: 'Create a card template in the authenticated Guru workspace.',
	},
	'cardTemplates.delete': {
		riskLevel: 'destructive',
		description: 'Delete a card template in the authenticated Guru workspace.',
	},
	'cardTemplates.get': {
		riskLevel: 'read',
		description: 'Get a card template in the authenticated Guru workspace.',
	},
	'cardTemplates.list': {
		riskLevel: 'read',
		description:
			'List card templates in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'cardTemplates.update': {
		riskLevel: 'write',
		description: 'Update a card template in the authenticated Guru workspace.',
	},
	'cardVerifiers.get': {
		riskLevel: 'read',
		description: 'Get a card verifier in the authenticated Guru workspace.',
	},
	'cardVerifiers.list': {
		riskLevel: 'read',
		description:
			'List card verifiers in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'cardVerifiers.replace': {
		riskLevel: 'destructive',
		description: 'Create a card verifier and delete all existing verifiers.',
	},
	'cardVersions.get': {
		riskLevel: 'read',
		description:
			"version may be 'lastVerified' which will return the most recently verified version of the card.",
	},
	'cardVersions.list': {
		riskLevel: 'read',
		description:
			"List a card's version history in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.",
	},
	'cards.create': {
		riskLevel: 'destructive',
		description:
			'Content and title are required. Card share status should be set to TEAM to make a card team shared. Omitting the share status value or setting it to PRIVATE will result in a card that is only accessible by the card owner. This endpoint allows the verifier to be set upon card creation, rather than requiring a separate call. A card with TEAM share status is shared with the workspace.',
	},
	'cards.delete': {
		riskLevel: 'destructive',
		description: 'Delete card in the authenticated Guru workspace.',
	},
	'cards.get': {
		riskLevel: 'read',
		description:
			'Load the card and the card teams and collaborators. If there are more than 25 teams or collaborators, a Link header will be provided for the next page of results. Pass nextPageToken as token to continue listing.',
	},
	'cards.listUnverified': {
		riskLevel: 'read',
		description:
			'Returns all unverified cards accessible by the authenticated user. A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'cards.search': {
		riskLevel: 'read',
		description:
			'A maximum of 50 cards will be returned. If more than 50 cards exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'cards.unverify': {
		riskLevel: 'write',
		description: 'Mark the card with the given cardId as unverified.',
	},
	'cards.update': {
		riskLevel: 'destructive',
		description:
			'This endpoint allows the verifier to be set upon card creation, rather than requiring a separate call. Content and title are required. Card share status should be set to TEAM to make a card team shared. Omitting the share status value or setting it to PRIVATE will result in a card that is only accessible by the card owner. If tags are omitted or an empty list, then all existing tags will be removed from the card. A card with TEAM share status is shared with the workspace.',
	},
	'cards.verify': {
		riskLevel: 'write',
		description: 'Verify card in the authenticated Guru workspace.',
	},
	'collectionAccess.create': {
		riskLevel: 'destructive',
		description:
			'Give a group access to a collection in the authenticated Guru workspace.',
	},
	'collectionAccess.delete': {
		riskLevel: 'destructive',
		description:
			"Delete a group's access to a collection in the authenticated Guru workspace.",
	},
	'collectionAccess.list': {
		riskLevel: 'read',
		description:
			'Get details of all groups with access to a collection. Pass nextPageToken as token to continue listing.',
	},
	'collectionAccess.update': {
		riskLevel: 'destructive',
		description:
			"Update a group's access to a collection in the authenticated Guru workspace.",
	},
	'collectionAuthors.list': {
		riskLevel: 'read',
		description:
			'Get details of all groups with author access to a collection. Pass nextPageToken as token to continue listing.',
	},
	'collections.create': {
		riskLevel: 'write',
		description: 'Create a collection in the authenticated Guru workspace.',
	},
	'collections.delete': {
		riskLevel: 'destructive',
		description: 'Delete a collection in the authenticated Guru workspace.',
	},
	'collections.get': {
		riskLevel: 'read',
		description: 'Find a collection by ID in the authenticated Guru workspace.',
	},
	'collections.list': {
		riskLevel: 'read',
		description:
			'Returns all undeleted collections accessible to the authenticated user Pass nextPageToken as token to continue listing.',
	},
	'collections.update': {
		riskLevel: 'destructive',
		description: 'Update a collection in the authenticated Guru workspace.',
	},
	'commentReplies.create': {
		riskLevel: 'destructive',
		description:
			'Create a new reply to a comment in the authenticated Guru workspace.',
	},
	'commentReplies.delete': {
		riskLevel: 'destructive',
		description: 'Delete a comment reply in the authenticated Guru workspace.',
	},
	'commentReplies.list': {
		riskLevel: 'read',
		description:
			'Returns all replies to a single comment accessible to the authenticated user. A maximum of 25 card comments will be returned. If more than 25 card comments exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'commentReplies.update': {
		riskLevel: 'destructive',
		description: 'Update a comment reply in the authenticated Guru workspace.',
	},
	'documents.search': {
		riskLevel: 'read',
		description:
			'Search across Guru and your connected Sources. Pass nextPageToken as token to continue listing.',
	},
	'folderItems.list': {
		riskLevel: 'read',
		description:
			'Gets items (cards and folders) that live directly within a folder. A maximum of 50 folder items will be returned. If more than 50 items exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'folderPermissions.list': {
		riskLevel: 'read',
		description:
			'Get folder permissions in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'folderPermissions.listEffective': {
		riskLevel: 'read',
		description:
			'Get permissions that are applied to a folder - this includes permissions configured on the folder itself, as well as permissions that are configured at a folder higher up in the hierarchy.',
	},
	'folders.create': {
		riskLevel: 'write',
		description: 'Title is required in the authenticated Guru workspace.',
	},
	'folders.delete': {
		riskLevel: 'destructive',
		description: 'Delete folder in the authenticated Guru workspace.',
	},
	'folders.exportPdf': {
		riskLevel: 'read',
		description:
			'Timeout set to 2 minutes. If you experience a timeout, please contact our support team.',
	},
	'folders.get': {
		riskLevel: 'read',
		description:
			"Including a Folder's ID will load information about a single folder with its cards and sections. With this call, you can also return a 'Home Folder', which is what we call the structure that lists what Folders exist within a collection. To return this information, set the `folderId` to `homeBoardSlug` from the collection's response.",
	},
	'folders.getParent': {
		riskLevel: 'read',
		description: 'Get folder parent in the authenticated Guru workspace.',
	},
	'folders.list': {
		riskLevel: 'read',
		description:
			'Returns all undeleted folders the current user has access to. A maximum of 110 folders will be returned. If more than 110 folders exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'folders.search': {
		riskLevel: 'read',
		description:
			'Search for folders in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'folders.update': {
		riskLevel: 'destructive',
		description: 'Update folder in the authenticated Guru workspace.',
	},
	'groupCollections.list': {
		riskLevel: 'read',
		description:
			'List group collection access in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'groupMembers.addMany': {
		riskLevel: 'destructive',
		description:
			'Add a user group member in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'groupMembers.list': {
		riskLevel: 'read',
		description:
			'Returns all group members. A maximum of 100 group members will be returned. If more than 100 group members exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'groupMembers.remove': {
		riskLevel: 'destructive',
		description:
			'Delete a user group member in the authenticated Guru workspace.',
	},
	'groups.create': {
		riskLevel: 'write',
		description: 'Add a user group in the authenticated Guru workspace.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		description: 'Delete a user group in the authenticated Guru workspace.',
	},
	'groups.get': {
		riskLevel: 'read',
		description: 'Get a user group in the authenticated Guru workspace.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			'Returns all groups on the team. Pass nextPageToken as token to continue listing.',
	},
	'groups.update': {
		riskLevel: 'write',
		description: 'Update a user group in the authenticated Guru workspace.',
	},
	'knowledgeAgentAccess.create': {
		riskLevel: 'destructive',
		description:
			'Create Knowledge Agent Groups in the authenticated Guru workspace.',
	},
	'knowledgeAgentAccess.delete': {
		riskLevel: 'destructive',
		description:
			'Delete Knowledge Agent Groups in the authenticated Guru workspace.',
	},
	'knowledgeAgentAccess.list': {
		riskLevel: 'read',
		description:
			'Get Knowledge Agent Groups in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'knowledgeAgentAccess.update': {
		riskLevel: 'destructive',
		description:
			'Update Knowledge Agent Groups in the authenticated Guru workspace.',
	},
	'knowledgeAgentSources.list': {
		riskLevel: 'read',
		description:
			'Get accessible sources for a Knowledge Agent in the authenticated Guru workspace.',
	},
	'knowledgeAgents.create': {
		riskLevel: 'destructive',
		description: 'Create Knowledge Agent in the authenticated Guru workspace.',
	},
	'knowledgeAgents.get': {
		riskLevel: 'read',
		description: 'Get Knowledge Agent in the authenticated Guru workspace.',
	},
	'knowledgeAgents.list': {
		riskLevel: 'read',
		description:
			'Get Knowledge Agents in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'knowledgeAgents.update': {
		riskLevel: 'destructive',
		description: 'Update Knowledge Agent in the authenticated Guru workspace.',
	},
	'mentions.list': {
		riskLevel: 'read',
		description:
			'List user mentions in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'people.get': {
		riskLevel: 'read',
		description:
			'Get the profile for a person in the authenticated Guru workspace.',
	},
	'people.listDirectReports': {
		riskLevel: 'read',
		description:
			'Lists all users that report to this user in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'people.update': {
		riskLevel: 'destructive',
		description:
			'Update the profile for a person in the authenticated Guru workspace.',
	},
	'questions.ask': {
		riskLevel: 'destructive',
		description:
			'Ask a question asynchronously in the authenticated Guru workspace. Read the result using questions.getResult.',
	},
	'questions.getResult': {
		riskLevel: 'read',
		description:
			'Get the result of an async ask operation in the authenticated Guru workspace.',
	},
	'tagCategories.create': {
		riskLevel: 'write',
		description: 'Create a tag category in the authenticated Guru workspace.',
	},
	'tagCategories.delete': {
		riskLevel: 'destructive',
		description: 'Delete a tag category in the authenticated Guru workspace.',
	},
	'tagCategories.list': {
		riskLevel: 'read',
		description:
			'List tag categories in the authenticated Guru workspace. Pass nextPageToken as token to continue listing.',
	},
	'tagCategories.update': {
		riskLevel: 'write',
		description: 'Update a tag category in the authenticated Guru workspace.',
	},
	'tags.create': {
		riskLevel: 'write',
		description: 'Create a tag in the authenticated Guru workspace.',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Get a tag in the authenticated Guru workspace.',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update a tag in the authenticated Guru workspace.',
	},
	'teamMembers.list': {
		riskLevel: 'read',
		description:
			'Returns all team members. A maximum of 50 team members will be returned. If more than 50 team members exist, a link to the next page of results will be included in the Link header Pass nextPageToken as token to continue listing.',
	},
	'teams.getStats': {
		riskLevel: 'read',
		description:
			'Team stats will include counts of trusted and unverified cards, as well as overall trust score and team card count.',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'List Guru teams available to the authenticated token. Pass nextPageToken as token to continue listing.',
	},
	'users.me': {
		riskLevel: 'read',
		description:
			'Get basic information about the authenticated user or collection, including their team, and their authentication token.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof guruEndpointsNested>;
