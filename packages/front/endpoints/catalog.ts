// Generated with endpoints/operation-types.ts from Front's OpenAPI spec:
// one entry per operation in front-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { frontSchemaEntry } from './openapi-schema';
import { createFrontOperation as op } from './operations';

export const frontEndpointsNested = {
	accounts: {
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		get: op('accounts.get'),
		list: op('accounts.list'),
		listCustomFields: op('accounts.listCustomFields'),
		update: op('accounts.update'),
	},
	analyticsExports: {
		create: op('analyticsExports.create'),
		get: op('analyticsExports.get'),
	},
	analyticsReports: {
		create: op('analyticsReports.create'),
		get: op('analyticsReports.get'),
	},
	applications: {
		createEvents: op('applications.createEvents'),
	},
	articles: {
		create: op('articles.create'),
		createByLocales: op('articles.createByLocales'),
		list: op('articles.list'),
		listByKnowledgeBaseCategories: op('articles.listByKnowledgeBaseCategories'),
	},
	assignee: {
		update: op('assignee.update'),
	},
	attachments: {
		downloadByLink: op('attachments.downloadByLink'),
	},
	categories: {
		create: op('categories.create'),
		createByLocales: op('categories.createByLocales'),
		list: op('categories.list'),
	},
	channels: {
		createByInboxes: op('channels.createByInboxes'),
		get: op('channels.get'),
		list: op('channels.list'),
		listByInboxes: op('channels.listByInboxes'),
		listByTeammates: op('channels.listByTeammates'),
		listByTeams: op('channels.listByTeams'),
		update: op('channels.update'),
		validate: op('channels.validate'),
	},
	children: {
		create: op('children.create'),
		list: op('children.list'),
	},
	comments: {
		add: op('comments.add'),
		get: op('comments.get'),
		list: op('comments.list'),
		update: op('comments.update'),
	},
	contactLists: {
		create: op('contactLists.create'),
		createByTeammates: op('contactLists.createByTeammates'),
		createByTeams: op('contactLists.createByTeams'),
		delete: op('contactLists.delete'),
		list: op('contactLists.list'),
		listByTeammates: op('contactLists.listByTeammates'),
		listByTeams: op('contactLists.listByTeams'),
	},
	contacts: {
		addByAccounts: op('contacts.addByAccounts'),
		addByContactLists: op('contacts.addByContactLists'),
		create: op('contacts.create'),
		createByTeammates: op('contacts.createByTeammates'),
		createByTeams: op('contacts.createByTeams'),
		delete: op('contacts.delete'),
		get: op('contacts.get'),
		list: op('contacts.list'),
		listByAccounts: op('contacts.listByAccounts'),
		listByContactLists: op('contacts.listByContactLists'),
		listByTeammates: op('contacts.listByTeammates'),
		listByTeams: op('contacts.listByTeams'),
		listCustomFields: op('contacts.listCustomFields'),
		merge: op('contacts.merge'),
		removeManyByAccounts: op('contacts.removeManyByAccounts'),
		removeManyByContactGroups: op('contacts.removeManyByContactGroups'),
		removeManyByContactLists: op('contacts.removeManyByContactLists'),
		update: op('contacts.update'),
	},
	content: {
		list: op('content.list'),
		listByKnowledgeBaseArticles: op('content.listByKnowledgeBaseArticles'),
		listByKnowledgeBaseCategories: op('content.listByKnowledgeBaseCategories'),
		update: op('content.update'),
		updateByKnowledgeBaseArticles: op('content.updateByKnowledgeBaseArticles'),
		updateByKnowledgeBaseCategories: op(
			'content.updateByKnowledgeBaseCategories',
		),
	},
	conversations: {
		create: op('conversations.create'),
		delete: op('conversations.delete'),
		get: op('conversations.get'),
		list: op('conversations.list'),
		listByContacts: op('conversations.listByContacts'),
		listByInboxes: op('conversations.listByInboxes'),
		listByLinks: op('conversations.listByLinks'),
		listByTags: op('conversations.listByTags'),
		listByTeammates: op('conversations.listByTeammates'),
		listCustomFields: op('conversations.listCustomFields'),
		listEvents: op('conversations.listEvents'),
		update: op('conversations.update'),
	},
	download: {
		get: op('download.get'),
		getByKnowledgeBaseArticles: op('download.getByKnowledgeBaseArticles'),
		getByMessageTemplates: op('download.getByMessageTemplates'),
		getByMessages: op('download.getByMessages'),
	},
	drafts: {
		create: op('drafts.create'),
		createByConversations: op('drafts.createByConversations'),
		delete: op('drafts.delete'),
		list: op('drafts.list'),
		update: op('drafts.update'),
	},
	events: {
		get: op('events.get'),
		list: op('events.list'),
	},
	followers: {
		add: op('followers.add'),
		deleteMany: op('followers.deleteMany'),
		list: op('followers.list'),
	},
	handles: {
		add: op('handles.add'),
		deleteMany: op('handles.deleteMany'),
	},
	inboxes: {
		addByTeammateGroups: op('inboxes.addByTeammateGroups'),
		create: op('inboxes.create'),
		createByTeams: op('inboxes.createByTeams'),
		get: op('inboxes.get'),
		list: op('inboxes.list'),
		listByConversations: op('inboxes.listByConversations'),
		listByTeammateGroups: op('inboxes.listByTeammateGroups'),
		listByTeams: op('inboxes.listByTeams'),
		listCustomFields: op('inboxes.listCustomFields'),
		removeManyByTeammateGroups: op('inboxes.removeManyByTeammateGroups'),
		update: op('inboxes.update'),
	},
	knowledgeBaseArticles: {
		delete: op('knowledgeBaseArticles.delete'),
		get: op('knowledgeBaseArticles.get'),
		getContent: op('knowledgeBaseArticles.getContent'),
		updateContent: op('knowledgeBaseArticles.updateContent'),
	},
	knowledgeBaseCategories: {
		delete: op('knowledgeBaseCategories.delete'),
		get: op('knowledgeBaseCategories.get'),
		getContent: op('knowledgeBaseCategories.getContent'),
		updateContent: op('knowledgeBaseCategories.updateContent'),
	},
	knowledgeBases: {
		create: op('knowledgeBases.create'),
		get: op('knowledgeBases.get'),
		getContent: op('knowledgeBases.getContent'),
		list: op('knowledgeBases.list'),
		updateContent: op('knowledgeBases.updateContent'),
	},
	linkedConversations: {
		create: op('linkedConversations.create'),
		list: op('linkedConversations.list'),
	},
	links: {
		addByConversations: op('links.addByConversations'),
		create: op('links.create'),
		get: op('links.get'),
		list: op('links.list'),
		listCustomFields: op('links.listCustomFields'),
		removeManyByConversations: op('links.removeManyByConversations'),
		update: op('links.update'),
	},
	mentions: {
		list: op('mentions.list'),
	},
	messageTemplateFolders: {
		create: op('messageTemplateFolders.create'),
		createByMessageTemplateFolders: op(
			'messageTemplateFolders.createByMessageTemplateFolders',
		),
		createByTeammates: op('messageTemplateFolders.createByTeammates'),
		createByTeams: op('messageTemplateFolders.createByTeams'),
		delete: op('messageTemplateFolders.delete'),
		get: op('messageTemplateFolders.get'),
		list: op('messageTemplateFolders.list'),
		listByMessageTemplateFolders: op(
			'messageTemplateFolders.listByMessageTemplateFolders',
		),
		listByTeammates: op('messageTemplateFolders.listByTeammates'),
		listByTeams: op('messageTemplateFolders.listByTeams'),
		update: op('messageTemplateFolders.update'),
	},
	messageTemplates: {
		create: op('messageTemplates.create'),
		createByMessageTemplateFolders: op(
			'messageTemplates.createByMessageTemplateFolders',
		),
		createByTeammates: op('messageTemplates.createByTeammates'),
		createByTeams: op('messageTemplates.createByTeams'),
		delete: op('messageTemplates.delete'),
		get: op('messageTemplates.get'),
		list: op('messageTemplates.list'),
		listByMessageTemplateFolders: op(
			'messageTemplates.listByMessageTemplateFolders',
		),
		listByTeammates: op('messageTemplates.listByTeammates'),
		listByTeams: op('messageTemplates.listByTeams'),
		update: op('messageTemplates.update'),
	},
	messages: {
		createSeen: op('messages.createSeen'),
		get: op('messages.get'),
		import: op('messages.import'),
		list: op('messages.list'),
		listSeen: op('messages.listSeen'),
		receive: op('messages.receive'),
		reply: op('messages.reply'),
		send: op('messages.send'),
	},
	notes: {
		add: op('notes.add'),
		list: op('notes.list'),
	},
	privateInboxes: {
		create: op('privateInboxes.create'),
		list: op('privateInboxes.list'),
	},
	reminders: {
		update: op('reminders.update'),
	},
	replies: {
		add: op('replies.add'),
	},
	rules: {
		get: op('rules.get'),
		list: op('rules.list'),
		listByCompany: op('rules.listByCompany'),
		listByTeammates: op('rules.listByTeammates'),
		listByTeams: op('rules.listByTeams'),
	},
	search: {
		search: op('search.search'),
	},
	shifts: {
		create: op('shifts.create'),
		createByTeams: op('shifts.createByTeams'),
		get: op('shifts.get'),
		list: op('shifts.list'),
		listByTeammates: op('shifts.listByTeammates'),
		listByTeams: op('shifts.listByTeams'),
		update: op('shifts.update'),
	},
	signatures: {
		create: op('signatures.create'),
		createByTeams: op('signatures.createByTeams'),
		delete: op('signatures.delete'),
		get: op('signatures.get'),
		list: op('signatures.list'),
		listByTeams: op('signatures.listByTeams'),
		update: op('signatures.update'),
	},
	statuses: {
		get: op('statuses.get'),
		list: op('statuses.list'),
	},
	tags: {
		addByConversations: op('tags.addByConversations'),
		create: op('tags.create'),
		createByCompany: op('tags.createByCompany'),
		createByTeammates: op('tags.createByTeammates'),
		createByTeams: op('tags.createByTeams'),
		delete: op('tags.delete'),
		get: op('tags.get'),
		list: op('tags.list'),
		listByCompany: op('tags.listByCompany'),
		listByTeammates: op('tags.listByTeammates'),
		listByTeams: op('tags.listByTeams'),
		removeManyByConversations: op('tags.removeManyByConversations'),
		update: op('tags.update'),
	},
	teammateGroups: {
		create: op('teammateGroups.create'),
		delete: op('teammateGroups.delete'),
		get: op('teammateGroups.get'),
		list: op('teammateGroups.list'),
		update: op('teammateGroups.update'),
	},
	teammates: {
		addByInboxes: op('teammates.addByInboxes'),
		addByShifts: op('teammates.addByShifts'),
		addByTeammateGroups: op('teammates.addByTeammateGroups'),
		addByTeams: op('teammates.addByTeams'),
		addByViews: op('teammates.addByViews'),
		deleteManyByInboxes: op('teammates.deleteManyByInboxes'),
		get: op('teammates.get'),
		list: op('teammates.list'),
		listByInboxes: op('teammates.listByInboxes'),
		listByShifts: op('teammates.listByShifts'),
		listByTeammateGroups: op('teammates.listByTeammateGroups'),
		listCustomFields: op('teammates.listCustomFields'),
		removeManyByShifts: op('teammates.removeManyByShifts'),
		removeManyByTeammateGroups: op('teammates.removeManyByTeammateGroups'),
		removeManyByTeams: op('teammates.removeManyByTeams'),
		update: op('teammates.update'),
	},
	teams: {
		addByTeammateGroups: op('teams.addByTeammateGroups'),
		get: op('teams.get'),
		list: op('teams.list'),
		listByTeammateGroups: op('teams.listByTeammateGroups'),
		removeManyByTeammateGroups: op('teams.removeManyByTeammateGroups'),
	},
	timeOffs: {
		create: op('timeOffs.create'),
		delete: op('timeOffs.delete'),
		get: op('timeOffs.get'),
		list: op('timeOffs.list'),
		listByTeams: op('timeOffs.listByTeams'),
		update: op('timeOffs.update'),
	},
	token: {
		get: op('token.get'),
	},
	views: {
		createByTeams: op('views.createByTeams'),
		get: op('views.get'),
		list: op('views.list'),
		listByTeams: op('views.listByTeams'),
		update: op('views.update'),
	},
} as const;

export const frontEndpointSchemas = {
	'accounts.create': frontSchemaEntry('accounts.create'),
	'accounts.delete': frontSchemaEntry('accounts.delete'),
	'accounts.get': frontSchemaEntry('accounts.get'),
	'accounts.list': frontSchemaEntry('accounts.list'),
	'accounts.listCustomFields': frontSchemaEntry('accounts.listCustomFields'),
	'accounts.update': frontSchemaEntry('accounts.update'),
	'analyticsExports.create': frontSchemaEntry('analyticsExports.create'),
	'analyticsExports.get': frontSchemaEntry('analyticsExports.get'),
	'analyticsReports.create': frontSchemaEntry('analyticsReports.create'),
	'analyticsReports.get': frontSchemaEntry('analyticsReports.get'),
	'applications.createEvents': frontSchemaEntry('applications.createEvents'),
	'articles.create': frontSchemaEntry('articles.create'),
	'articles.createByLocales': frontSchemaEntry('articles.createByLocales'),
	'articles.list': frontSchemaEntry('articles.list'),
	'articles.listByKnowledgeBaseCategories': frontSchemaEntry(
		'articles.listByKnowledgeBaseCategories',
	),
	'assignee.update': frontSchemaEntry('assignee.update'),
	'attachments.downloadByLink': frontSchemaEntry('attachments.downloadByLink'),
	'categories.create': frontSchemaEntry('categories.create'),
	'categories.createByLocales': frontSchemaEntry('categories.createByLocales'),
	'categories.list': frontSchemaEntry('categories.list'),
	'channels.createByInboxes': frontSchemaEntry('channels.createByInboxes'),
	'channels.get': frontSchemaEntry('channels.get'),
	'channels.list': frontSchemaEntry('channels.list'),
	'channels.listByInboxes': frontSchemaEntry('channels.listByInboxes'),
	'channels.listByTeammates': frontSchemaEntry('channels.listByTeammates'),
	'channels.listByTeams': frontSchemaEntry('channels.listByTeams'),
	'channels.update': frontSchemaEntry('channels.update'),
	'channels.validate': frontSchemaEntry('channels.validate'),
	'children.create': frontSchemaEntry('children.create'),
	'children.list': frontSchemaEntry('children.list'),
	'comments.add': frontSchemaEntry('comments.add'),
	'comments.get': frontSchemaEntry('comments.get'),
	'comments.list': frontSchemaEntry('comments.list'),
	'comments.update': frontSchemaEntry('comments.update'),
	'contactLists.create': frontSchemaEntry('contactLists.create'),
	'contactLists.createByTeammates': frontSchemaEntry(
		'contactLists.createByTeammates',
	),
	'contactLists.createByTeams': frontSchemaEntry('contactLists.createByTeams'),
	'contactLists.delete': frontSchemaEntry('contactLists.delete'),
	'contactLists.list': frontSchemaEntry('contactLists.list'),
	'contactLists.listByTeammates': frontSchemaEntry(
		'contactLists.listByTeammates',
	),
	'contactLists.listByTeams': frontSchemaEntry('contactLists.listByTeams'),
	'contacts.addByAccounts': frontSchemaEntry('contacts.addByAccounts'),
	'contacts.addByContactLists': frontSchemaEntry('contacts.addByContactLists'),
	'contacts.create': frontSchemaEntry('contacts.create'),
	'contacts.createByTeammates': frontSchemaEntry('contacts.createByTeammates'),
	'contacts.createByTeams': frontSchemaEntry('contacts.createByTeams'),
	'contacts.delete': frontSchemaEntry('contacts.delete'),
	'contacts.get': frontSchemaEntry('contacts.get'),
	'contacts.list': frontSchemaEntry('contacts.list'),
	'contacts.listByAccounts': frontSchemaEntry('contacts.listByAccounts'),
	'contacts.listByContactLists': frontSchemaEntry(
		'contacts.listByContactLists',
	),
	'contacts.listByTeammates': frontSchemaEntry('contacts.listByTeammates'),
	'contacts.listByTeams': frontSchemaEntry('contacts.listByTeams'),
	'contacts.listCustomFields': frontSchemaEntry('contacts.listCustomFields'),
	'contacts.merge': frontSchemaEntry('contacts.merge'),
	'contacts.removeManyByAccounts': frontSchemaEntry(
		'contacts.removeManyByAccounts',
	),
	'contacts.removeManyByContactGroups': frontSchemaEntry(
		'contacts.removeManyByContactGroups',
	),
	'contacts.removeManyByContactLists': frontSchemaEntry(
		'contacts.removeManyByContactLists',
	),
	'contacts.update': frontSchemaEntry('contacts.update'),
	'content.list': frontSchemaEntry('content.list'),
	'content.listByKnowledgeBaseArticles': frontSchemaEntry(
		'content.listByKnowledgeBaseArticles',
	),
	'content.listByKnowledgeBaseCategories': frontSchemaEntry(
		'content.listByKnowledgeBaseCategories',
	),
	'content.update': frontSchemaEntry('content.update'),
	'content.updateByKnowledgeBaseArticles': frontSchemaEntry(
		'content.updateByKnowledgeBaseArticles',
	),
	'content.updateByKnowledgeBaseCategories': frontSchemaEntry(
		'content.updateByKnowledgeBaseCategories',
	),
	'conversations.create': frontSchemaEntry('conversations.create'),
	'conversations.delete': frontSchemaEntry('conversations.delete'),
	'conversations.get': frontSchemaEntry('conversations.get'),
	'conversations.list': frontSchemaEntry('conversations.list'),
	'conversations.listByContacts': frontSchemaEntry(
		'conversations.listByContacts',
	),
	'conversations.listByInboxes': frontSchemaEntry(
		'conversations.listByInboxes',
	),
	'conversations.listByLinks': frontSchemaEntry('conversations.listByLinks'),
	'conversations.listByTags': frontSchemaEntry('conversations.listByTags'),
	'conversations.listByTeammates': frontSchemaEntry(
		'conversations.listByTeammates',
	),
	'conversations.listCustomFields': frontSchemaEntry(
		'conversations.listCustomFields',
	),
	'conversations.listEvents': frontSchemaEntry('conversations.listEvents'),
	'conversations.update': frontSchemaEntry('conversations.update'),
	'download.get': frontSchemaEntry('download.get'),
	'download.getByKnowledgeBaseArticles': frontSchemaEntry(
		'download.getByKnowledgeBaseArticles',
	),
	'download.getByMessageTemplates': frontSchemaEntry(
		'download.getByMessageTemplates',
	),
	'download.getByMessages': frontSchemaEntry('download.getByMessages'),
	'drafts.create': frontSchemaEntry('drafts.create'),
	'drafts.createByConversations': frontSchemaEntry(
		'drafts.createByConversations',
	),
	'drafts.delete': frontSchemaEntry('drafts.delete'),
	'drafts.list': frontSchemaEntry('drafts.list'),
	'drafts.update': frontSchemaEntry('drafts.update'),
	'events.get': frontSchemaEntry('events.get'),
	'events.list': frontSchemaEntry('events.list'),
	'followers.add': frontSchemaEntry('followers.add'),
	'followers.deleteMany': frontSchemaEntry('followers.deleteMany'),
	'followers.list': frontSchemaEntry('followers.list'),
	'handles.add': frontSchemaEntry('handles.add'),
	'handles.deleteMany': frontSchemaEntry('handles.deleteMany'),
	'inboxes.addByTeammateGroups': frontSchemaEntry(
		'inboxes.addByTeammateGroups',
	),
	'inboxes.create': frontSchemaEntry('inboxes.create'),
	'inboxes.createByTeams': frontSchemaEntry('inboxes.createByTeams'),
	'inboxes.get': frontSchemaEntry('inboxes.get'),
	'inboxes.list': frontSchemaEntry('inboxes.list'),
	'inboxes.listByConversations': frontSchemaEntry(
		'inboxes.listByConversations',
	),
	'inboxes.listByTeammateGroups': frontSchemaEntry(
		'inboxes.listByTeammateGroups',
	),
	'inboxes.listByTeams': frontSchemaEntry('inboxes.listByTeams'),
	'inboxes.listCustomFields': frontSchemaEntry('inboxes.listCustomFields'),
	'inboxes.removeManyByTeammateGroups': frontSchemaEntry(
		'inboxes.removeManyByTeammateGroups',
	),
	'inboxes.update': frontSchemaEntry('inboxes.update'),
	'knowledgeBaseArticles.delete': frontSchemaEntry(
		'knowledgeBaseArticles.delete',
	),
	'knowledgeBaseArticles.get': frontSchemaEntry('knowledgeBaseArticles.get'),
	'knowledgeBaseArticles.getContent': frontSchemaEntry(
		'knowledgeBaseArticles.getContent',
	),
	'knowledgeBaseArticles.updateContent': frontSchemaEntry(
		'knowledgeBaseArticles.updateContent',
	),
	'knowledgeBaseCategories.delete': frontSchemaEntry(
		'knowledgeBaseCategories.delete',
	),
	'knowledgeBaseCategories.get': frontSchemaEntry(
		'knowledgeBaseCategories.get',
	),
	'knowledgeBaseCategories.getContent': frontSchemaEntry(
		'knowledgeBaseCategories.getContent',
	),
	'knowledgeBaseCategories.updateContent': frontSchemaEntry(
		'knowledgeBaseCategories.updateContent',
	),
	'knowledgeBases.create': frontSchemaEntry('knowledgeBases.create'),
	'knowledgeBases.get': frontSchemaEntry('knowledgeBases.get'),
	'knowledgeBases.getContent': frontSchemaEntry('knowledgeBases.getContent'),
	'knowledgeBases.list': frontSchemaEntry('knowledgeBases.list'),
	'knowledgeBases.updateContent': frontSchemaEntry(
		'knowledgeBases.updateContent',
	),
	'linkedConversations.create': frontSchemaEntry('linkedConversations.create'),
	'linkedConversations.list': frontSchemaEntry('linkedConversations.list'),
	'links.addByConversations': frontSchemaEntry('links.addByConversations'),
	'links.create': frontSchemaEntry('links.create'),
	'links.get': frontSchemaEntry('links.get'),
	'links.list': frontSchemaEntry('links.list'),
	'links.listCustomFields': frontSchemaEntry('links.listCustomFields'),
	'links.removeManyByConversations': frontSchemaEntry(
		'links.removeManyByConversations',
	),
	'links.update': frontSchemaEntry('links.update'),
	'mentions.list': frontSchemaEntry('mentions.list'),
	'messageTemplateFolders.create': frontSchemaEntry(
		'messageTemplateFolders.create',
	),
	'messageTemplateFolders.createByMessageTemplateFolders': frontSchemaEntry(
		'messageTemplateFolders.createByMessageTemplateFolders',
	),
	'messageTemplateFolders.createByTeammates': frontSchemaEntry(
		'messageTemplateFolders.createByTeammates',
	),
	'messageTemplateFolders.createByTeams': frontSchemaEntry(
		'messageTemplateFolders.createByTeams',
	),
	'messageTemplateFolders.delete': frontSchemaEntry(
		'messageTemplateFolders.delete',
	),
	'messageTemplateFolders.get': frontSchemaEntry('messageTemplateFolders.get'),
	'messageTemplateFolders.list': frontSchemaEntry(
		'messageTemplateFolders.list',
	),
	'messageTemplateFolders.listByMessageTemplateFolders': frontSchemaEntry(
		'messageTemplateFolders.listByMessageTemplateFolders',
	),
	'messageTemplateFolders.listByTeammates': frontSchemaEntry(
		'messageTemplateFolders.listByTeammates',
	),
	'messageTemplateFolders.listByTeams': frontSchemaEntry(
		'messageTemplateFolders.listByTeams',
	),
	'messageTemplateFolders.update': frontSchemaEntry(
		'messageTemplateFolders.update',
	),
	'messageTemplates.create': frontSchemaEntry('messageTemplates.create'),
	'messageTemplates.createByMessageTemplateFolders': frontSchemaEntry(
		'messageTemplates.createByMessageTemplateFolders',
	),
	'messageTemplates.createByTeammates': frontSchemaEntry(
		'messageTemplates.createByTeammates',
	),
	'messageTemplates.createByTeams': frontSchemaEntry(
		'messageTemplates.createByTeams',
	),
	'messageTemplates.delete': frontSchemaEntry('messageTemplates.delete'),
	'messageTemplates.get': frontSchemaEntry('messageTemplates.get'),
	'messageTemplates.list': frontSchemaEntry('messageTemplates.list'),
	'messageTemplates.listByMessageTemplateFolders': frontSchemaEntry(
		'messageTemplates.listByMessageTemplateFolders',
	),
	'messageTemplates.listByTeammates': frontSchemaEntry(
		'messageTemplates.listByTeammates',
	),
	'messageTemplates.listByTeams': frontSchemaEntry(
		'messageTemplates.listByTeams',
	),
	'messageTemplates.update': frontSchemaEntry('messageTemplates.update'),
	'messages.createSeen': frontSchemaEntry('messages.createSeen'),
	'messages.get': frontSchemaEntry('messages.get'),
	'messages.import': frontSchemaEntry('messages.import'),
	'messages.list': frontSchemaEntry('messages.list'),
	'messages.listSeen': frontSchemaEntry('messages.listSeen'),
	'messages.receive': frontSchemaEntry('messages.receive'),
	'messages.reply': frontSchemaEntry('messages.reply'),
	'messages.send': frontSchemaEntry('messages.send'),
	'notes.add': frontSchemaEntry('notes.add'),
	'notes.list': frontSchemaEntry('notes.list'),
	'privateInboxes.create': frontSchemaEntry('privateInboxes.create'),
	'privateInboxes.list': frontSchemaEntry('privateInboxes.list'),
	'reminders.update': frontSchemaEntry('reminders.update'),
	'replies.add': frontSchemaEntry('replies.add'),
	'rules.get': frontSchemaEntry('rules.get'),
	'rules.list': frontSchemaEntry('rules.list'),
	'rules.listByCompany': frontSchemaEntry('rules.listByCompany'),
	'rules.listByTeammates': frontSchemaEntry('rules.listByTeammates'),
	'rules.listByTeams': frontSchemaEntry('rules.listByTeams'),
	'search.search': frontSchemaEntry('search.search'),
	'shifts.create': frontSchemaEntry('shifts.create'),
	'shifts.createByTeams': frontSchemaEntry('shifts.createByTeams'),
	'shifts.get': frontSchemaEntry('shifts.get'),
	'shifts.list': frontSchemaEntry('shifts.list'),
	'shifts.listByTeammates': frontSchemaEntry('shifts.listByTeammates'),
	'shifts.listByTeams': frontSchemaEntry('shifts.listByTeams'),
	'shifts.update': frontSchemaEntry('shifts.update'),
	'signatures.create': frontSchemaEntry('signatures.create'),
	'signatures.createByTeams': frontSchemaEntry('signatures.createByTeams'),
	'signatures.delete': frontSchemaEntry('signatures.delete'),
	'signatures.get': frontSchemaEntry('signatures.get'),
	'signatures.list': frontSchemaEntry('signatures.list'),
	'signatures.listByTeams': frontSchemaEntry('signatures.listByTeams'),
	'signatures.update': frontSchemaEntry('signatures.update'),
	'statuses.get': frontSchemaEntry('statuses.get'),
	'statuses.list': frontSchemaEntry('statuses.list'),
	'tags.addByConversations': frontSchemaEntry('tags.addByConversations'),
	'tags.create': frontSchemaEntry('tags.create'),
	'tags.createByCompany': frontSchemaEntry('tags.createByCompany'),
	'tags.createByTeammates': frontSchemaEntry('tags.createByTeammates'),
	'tags.createByTeams': frontSchemaEntry('tags.createByTeams'),
	'tags.delete': frontSchemaEntry('tags.delete'),
	'tags.get': frontSchemaEntry('tags.get'),
	'tags.list': frontSchemaEntry('tags.list'),
	'tags.listByCompany': frontSchemaEntry('tags.listByCompany'),
	'tags.listByTeammates': frontSchemaEntry('tags.listByTeammates'),
	'tags.listByTeams': frontSchemaEntry('tags.listByTeams'),
	'tags.removeManyByConversations': frontSchemaEntry(
		'tags.removeManyByConversations',
	),
	'tags.update': frontSchemaEntry('tags.update'),
	'teammateGroups.create': frontSchemaEntry('teammateGroups.create'),
	'teammateGroups.delete': frontSchemaEntry('teammateGroups.delete'),
	'teammateGroups.get': frontSchemaEntry('teammateGroups.get'),
	'teammateGroups.list': frontSchemaEntry('teammateGroups.list'),
	'teammateGroups.update': frontSchemaEntry('teammateGroups.update'),
	'teammates.addByInboxes': frontSchemaEntry('teammates.addByInboxes'),
	'teammates.addByShifts': frontSchemaEntry('teammates.addByShifts'),
	'teammates.addByTeammateGroups': frontSchemaEntry(
		'teammates.addByTeammateGroups',
	),
	'teammates.addByTeams': frontSchemaEntry('teammates.addByTeams'),
	'teammates.addByViews': frontSchemaEntry('teammates.addByViews'),
	'teammates.deleteManyByInboxes': frontSchemaEntry(
		'teammates.deleteManyByInboxes',
	),
	'teammates.get': frontSchemaEntry('teammates.get'),
	'teammates.list': frontSchemaEntry('teammates.list'),
	'teammates.listByInboxes': frontSchemaEntry('teammates.listByInboxes'),
	'teammates.listByShifts': frontSchemaEntry('teammates.listByShifts'),
	'teammates.listByTeammateGroups': frontSchemaEntry(
		'teammates.listByTeammateGroups',
	),
	'teammates.listCustomFields': frontSchemaEntry('teammates.listCustomFields'),
	'teammates.removeManyByShifts': frontSchemaEntry(
		'teammates.removeManyByShifts',
	),
	'teammates.removeManyByTeammateGroups': frontSchemaEntry(
		'teammates.removeManyByTeammateGroups',
	),
	'teammates.removeManyByTeams': frontSchemaEntry(
		'teammates.removeManyByTeams',
	),
	'teammates.update': frontSchemaEntry('teammates.update'),
	'teams.addByTeammateGroups': frontSchemaEntry('teams.addByTeammateGroups'),
	'teams.get': frontSchemaEntry('teams.get'),
	'teams.list': frontSchemaEntry('teams.list'),
	'teams.listByTeammateGroups': frontSchemaEntry('teams.listByTeammateGroups'),
	'teams.removeManyByTeammateGroups': frontSchemaEntry(
		'teams.removeManyByTeammateGroups',
	),
	'timeOffs.create': frontSchemaEntry('timeOffs.create'),
	'timeOffs.delete': frontSchemaEntry('timeOffs.delete'),
	'timeOffs.get': frontSchemaEntry('timeOffs.get'),
	'timeOffs.list': frontSchemaEntry('timeOffs.list'),
	'timeOffs.listByTeams': frontSchemaEntry('timeOffs.listByTeams'),
	'timeOffs.update': frontSchemaEntry('timeOffs.update'),
	'token.get': frontSchemaEntry('token.get'),
	'views.createByTeams': frontSchemaEntry('views.createByTeams'),
	'views.get': frontSchemaEntry('views.get'),
	'views.list': frontSchemaEntry('views.list'),
	'views.listByTeams': frontSchemaEntry('views.listByTeams'),
	'views.update': frontSchemaEntry('views.update'),
} satisfies RequiredPluginEndpointSchemas<typeof frontEndpointsNested>;

export const frontEndpointMeta = {
	'accounts.create': {
		riskLevel: 'write',
		description: 'Create a new account. Required scope: `accounts:write`',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an account Required scope: `accounts:delete`',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Fetches an account Required scope: `accounts:read`',
	},
	'accounts.list': {
		riskLevel: 'read',
		description:
			'List the accounts of the company. Required scope: `accounts:read`',
	},
	'accounts.listCustomFields': {
		riskLevel: 'read',
		description:
			'Lists the custom fields that can be attached to an Account. Required scope: `custom_fields:read`',
	},
	'accounts.update': {
		riskLevel: 'write',
		description: 'Updates an account. Required scope: `accounts:write`',
	},
	'analyticsExports.create': {
		riskLevel: 'write',
		description:
			'Create a new analytics export of messages or events (activities) over a specific time span. The export will be executed asynchronously. The response will include a link that can be used to retrieve the export status & result. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read`',
	},
	'analyticsExports.get': {
		riskLevel: 'read',
		description:
			'Fetch an analytics exports. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read`',
	},
	'analyticsReports.create': {
		riskLevel: 'write',
		description:
			'Create a new analytics report for a set of metrics over a specific time span. Different filters (e.g. Inbox v Tag v Teammates) will be joined with AND logic, but the IDs within a filter will be joined with OR logic (e.g. Inbox A or Inbox B, Tag A or Tag B). The report will be executed asynchronously. The response will include a link that can be used to retrieve the report status & result. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read`',
	},
	'analyticsReports.get': {
		riskLevel: 'read',
		description:
			'Fetch an analytics report. Refer to the [Analytics](https://dev.frontapp.com/reference/analytics) topic for details about specific metrics. Required scope: `analytics:read`',
	},
	'applications.createEvents': {
		riskLevel: 'write',
		description:
			'Triggers an event on behalf of an application. These events can trigger Front workflows, like rules. For more information, see the [developer docs](https://dev.frontapp.com/docs/application-triggers#/). Required scope: `feature:app_trigger`',
	},
	'articles.create': {
		riskLevel: 'write',
		description:
			'Creates an article in a knowledge base in the default locale. Required scope: `knowledge_bases:write`',
	},
	'articles.createByLocales': {
		riskLevel: 'write',
		description:
			'Create an article for a given locale in a knowledge base. Required scope: `knowledge_bases:write`',
	},
	'articles.list': {
		riskLevel: 'read',
		description:
			'List articles in a knowledge base Required scope: `knowledge_bases:read`',
	},
	'articles.listByKnowledgeBaseCategories': {
		riskLevel: 'read',
		description:
			'List articles in a category. Required scope: `knowledge_bases:read`',
	},
	'assignee.update': {
		riskLevel: 'write',
		description:
			'Assign or unassign a conversation. Required scope: `conversations:write`',
	},
	'attachments.downloadByLink': {
		riskLevel: 'read',
		description:
			'Download an attachment file. Required scope: `attachments:read`',
	},
	'categories.create': {
		riskLevel: 'write',
		description:
			'Creates a knowledge base category in the default locale. Required scope: `knowledge_bases:write`',
	},
	'categories.createByLocales': {
		riskLevel: 'write',
		description:
			'Creates a knowledge base category for a given locale. Required scope: `knowledge_bases:write`',
	},
	'categories.list': {
		riskLevel: 'read',
		description:
			'List categories in a knowledge base. Required scope: `knowledge_bases:read`',
	},
	'channels.createByInboxes': {
		riskLevel: 'destructive',
		description:
			'Create a channel in an inbox. Required scope: `channels:write`',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Fetch a channel. Required scope: `channels:read`',
	},
	'channels.list': {
		riskLevel: 'read',
		description:
			'List the channels of the company. Required scope: `channels:read`',
	},
	'channels.listByInboxes': {
		riskLevel: 'read',
		description:
			'List the channels in an inbox. Required scope: `channels:read`',
	},
	'channels.listByTeammates': {
		riskLevel: 'read',
		description:
			'List the channels of a teammate. Required scope: `channels:read`',
	},
	'channels.listByTeams': {
		riskLevel: 'read',
		description:
			'List the channels of a team (workspace). Required scope: `channels:read`',
	},
	'channels.update': {
		riskLevel: 'write',
		description: 'Update a channel. Required scope: `channels:write`',
	},
	'channels.validate': {
		riskLevel: 'write',
		description:
			'Asynchronously validate an SMTP channel (this endpoint is irrelevant to other channel types). When you create an SMTP channel via the API, [create a channel](https://dev.frontapp.com/reference/post_inboxes-inbox-id-channels) with type smtp and the send_as set to the needed email address. You then [configure the email provider](https://help.front.com/en/articles/2081), after which you use this endpoint to asynchronously validate the SMTP settings. Required scope: `channels:write`',
	},
	'children.create': {
		riskLevel: 'write',
		description: 'Creates a child tag. Required scope: `tags:write`',
	},
	'children.list': {
		riskLevel: 'read',
		description:
			'List the children of a specific tag. Required scope: `tags:read`',
	},
	'comments.add': {
		riskLevel: 'destructive',
		description:
			'Add a comment to a [conversation](https://dev.frontapp.com/reference/conversations). If you want to create a new comment-only conversation, use the [Create discussion conversation](https://dev.frontapp.com/reference/create-conversation) endpoint. Required scope: `comments:write`',
	},
	'comments.get': {
		riskLevel: 'read',
		description: 'Fetches a comment. Required scope: `comments:read`',
	},
	'comments.list': {
		riskLevel: 'read',
		description:
			'List the comments in a conversation in reverse chronological order (newest first). Required scope: `comments:read`',
	},
	'comments.update': {
		riskLevel: 'destructive',
		description:
			'Update a comment in a [conversation](https://dev.frontapp.com/reference/conversations). Required scope: `comments:write`',
	},
	'contactLists.create': {
		riskLevel: 'write',
		description:
			'Create a new contact list in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team contact list](https://dev.frontapp.com/reference/create-team-contact-list) endpoint instead. Required scope: `contacts:write`',
	},
	'contactLists.createByTeammates': {
		riskLevel: 'write',
		description:
			'Create a new contact list for the requested teammate. Required scope: `contacts:write`',
	},
	'contactLists.createByTeams': {
		riskLevel: 'write',
		description:
			'Create a new contact list for the requested team (workspace). Required scope: `contacts:write`',
	},
	'contactLists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact lists. Required scope: `contacts:delete`',
	},
	'contactLists.list': {
		riskLevel: 'read',
		description: 'List contact lists. Required scope: `contacts:read`',
	},
	'contactLists.listByTeammates': {
		riskLevel: 'read',
		description:
			'List the contact lists belonging to the requested teammate. Required scope: `contacts:read`',
	},
	'contactLists.listByTeams': {
		riskLevel: 'read',
		description:
			'List contact lists belonging to the requested team (workspace). Required scope: `contacts:read`',
	},
	'contacts.addByAccounts': {
		riskLevel: 'write',
		description:
			'Adds a list of contacts to an Account Required scope: `accounts:write`',
	},
	'contacts.addByContactLists': {
		riskLevel: 'write',
		description:
			'Add contacts to the requested contact list. Required scope: `contacts:write`',
	},
	'contacts.create': {
		riskLevel: 'write',
		description:
			'Create a new contact at the company level. Required scope: `contacts:write`',
	},
	'contacts.createByTeammates': {
		riskLevel: 'write',
		description:
			'Create a contact for a teammate. Required scope: `contacts:write`',
	},
	'contacts.createByTeams': {
		riskLevel: 'write',
		description:
			'Create a contact for a team (workspace). Required scope: `contacts:write`',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a contact. Required scope: `contacts:delete`',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Fetch a contact. Required scope: `contacts:read`',
	},
	'contacts.list': {
		riskLevel: 'read',
		description:
			'List the contacts of the company. Required scope: `contacts:read`',
	},
	'contacts.listByAccounts': {
		riskLevel: 'read',
		description:
			'Lists the contacts associated with an Account Required scope: `contacts:read`',
	},
	'contacts.listByContactLists': {
		riskLevel: 'read',
		description:
			'List the contacts belonging to the requested contact list. Required scope: `contacts:read`',
	},
	'contacts.listByTeammates': {
		riskLevel: 'read',
		description:
			'List the contacts of a teammate. Required scope: `contacts:read`',
	},
	'contacts.listByTeams': {
		riskLevel: 'read',
		description:
			'List the contacts of a team (workspace). Required scope: `contacts:read`',
	},
	'contacts.listCustomFields': {
		riskLevel: 'read',
		description:
			'Lists the custom fields that can be attached to a Contact. Required scope: `custom_fields:read`',
	},
	'contacts.merge': {
		riskLevel: 'destructive',
		description:
			"Merges the contacts specified into a single contact, deleting the merged-in contacts. If a target contact ID is supplied, the other contacts will be merged into that one. Otherwise, some contact in the contact ID list will be treated as the target contact. Merge conflicts will be resolved in the following ways: * name will prioritize manually-updated and non-private contact names * descriptions will be concatenated and separated by newlines in order from oldest to newest with the (optional) target contact's description first * all handles, groups, links, and notes will be preserved * other conflicts will use the most recently updated contact's value Required scope: `contacts:write`",
	},
	'contacts.removeManyByAccounts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes a list of contacts from an Account Required scope: `accounts:write`',
	},
	'contacts.removeManyByContactGroups': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove contacts from the requested group. > ⚠️ Deprecated endpoint > > This endpoint has been deprecated. Please use the compatible contact list endpoints instead. > - `DELETE /contact_lists/{contact_list_id}/contacts`. Required scope: `contacts:write`',
	},
	'contacts.removeManyByContactLists': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove contacts from the requested contact list. Required scope: `contacts:write`',
	},
	'contacts.update': {
		riskLevel: 'write',
		description: 'Updates a contact. Required scope: `contacts:write`',
	},
	'content.list': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base with its content in the default locale. Required scope: `knowledge_bases:read`',
	},
	'content.listByKnowledgeBaseArticles': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base article with content in the default locale. Required scope: `knowledge_bases:read`',
	},
	'content.listByKnowledgeBaseCategories': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base category with content in the default locale. Required scope: `knowledge_bases:read`',
	},
	'content.update': {
		riskLevel: 'write',
		description:
			'Updates a knowledge base in the default locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write`',
	},
	'content.updateByKnowledgeBaseArticles': {
		riskLevel: 'write',
		description:
			"Updates an article's content in the default locale Required scope: `knowledge_bases:write`",
	},
	'content.updateByKnowledgeBaseCategories': {
		riskLevel: 'write',
		description:
			'Updates a knowledge base category in the default locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write`',
	},
	'conversations.create': {
		riskLevel: 'write',
		description:
			'Create a new [conversation](https://dev.frontapp.com/reference/conversations#creating-a-new-conversation) of type discussion or task. Both types only support comments. If you want to create a conversation that supports messages, use the [Create message](https://dev.frontapp.com/reference/post_channels-channel-id-messages) endpoint. If you want to add a comment to an existing conversation, use the [Add comment](https://dev.frontapp.com/reference/post_conversations-conversation-id-comments) endpoint. Required scope: `conversations:write`',
	},
	'conversations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Permanently delete a conversation. The conversation must have status "trashed" (in the trash) before it can be permanently deleted. This action cannot be undone. Required scope: `conversations:delete`',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Fetch a conversation. Required scope: `conversations:read`',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			"List the conversations in the company in reverse chronological order (most recently updated first). The order will respect your company's [bump settings](https://help.front.com/t/y729th/customize-when-conversations-bump-up), which determine when conversations bump to the top. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read`",
	},
	'conversations.listByContacts': {
		riskLevel: 'read',
		description:
			'List the conversations for a contact in reverse chronological order (newest first). For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read`',
	},
	'conversations.listByInboxes': {
		riskLevel: 'read',
		description:
			'List the conversations in an inbox. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read`',
	},
	'conversations.listByLinks': {
		riskLevel: 'read',
		description:
			'List the conversations linked to a specific link. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `conversations:read`',
	},
	'conversations.listByTags': {
		riskLevel: 'read',
		description:
			'List the conversations tagged with a tag. For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read`',
	},
	'conversations.listByTeammates': {
		riskLevel: 'read',
		description:
			'List the conversations assigned to a teammate in reverse chronological order (most recently updated first). For more advanced filtering, see the [search endpoint](https://dev.frontapp.com/reference/conversations#search-conversations). Required scope: `conversations:read`',
	},
	'conversations.listCustomFields': {
		riskLevel: 'read',
		description:
			'Lists customer-managed custom fields that can be attached to a Conversation. Front-managed system fields are excluded. Required scope: `custom_fields:read`',
	},
	'conversations.listEvents': {
		riskLevel: 'read',
		description:
			"List the events that occured for a conversation in reverse chronological order (newest first). The order will respect your company's [bump settings](https://help.front.com/t/y729th/customize-when-conversations-bump-up), which determine when conversations bump to the top. Required scope: `events:*:read`",
	},
	'conversations.update': {
		riskLevel: 'write',
		description: 'Update a conversation. Required scope: `conversations:write`',
	},
	'download.get': {
		riskLevel: 'read',
		description:
			'Download an attachment file for a given comment ID Required scope: `attachments:read`',
	},
	'download.getByKnowledgeBaseArticles': {
		riskLevel: 'read',
		description:
			'Downloads the attachment from an article. Required scope: `knowledge_bases:read`',
	},
	'download.getByMessageTemplates': {
		riskLevel: 'read',
		description:
			'Download an attachment file for a given message template ID Required scope: `attachments:read`',
	},
	'download.getByMessages': {
		riskLevel: 'read',
		description:
			'Download an attachment file for a given message id. Should be used by partner channels. Required scope: `attachments:read`',
	},
	'drafts.create': {
		riskLevel: 'write',
		description:
			'Create a draft message which is the first message of a new [conversation](https://dev.frontapp.com/reference/conversations). Required scope: `drafts:write`',
	},
	'drafts.createByConversations': {
		riskLevel: 'write',
		description:
			'Create a new draft as a reply to the last message in the conversation. Required scope: `drafts:write`',
	},
	'drafts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a draft message. Required scope: `drafts:delete`',
	},
	'drafts.list': {
		riskLevel: 'read',
		description:
			'List the drafts in a conversation. Required scope: `drafts:read`',
	},
	'drafts.update': {
		riskLevel: 'write',
		description: 'Edit a draft message. Required scope: `drafts:write`',
	},
	'events.get': {
		riskLevel: 'read',
		description:
			'Fetch an event. Refer to the [Events](https://dev.frontapp.com/reference/events) topic for more information, including sorting and filtering. Required scope: `events:*:read`',
	},
	'events.list': {
		riskLevel: 'read',
		description:
			'Lists all the detailed events which occurred in the inboxes of the company ordered in reverse chronological order (newest first). Refer to the [Events](https://dev.frontapp.com/reference/events) topic for more information, including sorting and filtering. Required scope: `events:*:read`',
	},
	'followers.add': {
		riskLevel: 'write',
		description:
			'Adds teammates to the list of followers of a conversation. Required scope: `conversations:write`',
	},
	'followers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes teammates from the list of followers of a conversation. Required scope: `conversations:write`',
	},
	'followers.list': {
		riskLevel: 'read',
		description:
			'List the teammates following a conversation. Required scope: `teammates:read`',
	},
	'handles.add': {
		riskLevel: 'write',
		description:
			'Adds a new handle to a contact. Required scope: `contacts:write`',
	},
	'handles.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a handle from a contact. Required scope: `contacts:write`',
	},
	'inboxes.addByTeammateGroups': {
		riskLevel: 'write',
		description:
			'Links non-public inboxes to the teammate group. The inbox must be part of a team that has been added to the teammate group. Required scope: `teammate_groups:write`',
	},
	'inboxes.create': {
		riskLevel: 'write',
		description:
			'Create an inbox in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team inbox](https://dev.frontapp.com/reference/create-team-inbox) endpoint instead. Required scope: `inboxes:write`',
	},
	'inboxes.createByTeams': {
		riskLevel: 'write',
		description:
			'Create an inbox for a team (workspace). Required scope: `inboxes:write`',
	},
	'inboxes.get': {
		riskLevel: 'read',
		description: 'Fetch an inbox. Required scope: `inboxes:read`',
	},
	'inboxes.list': {
		riskLevel: 'read',
		description:
			'List the inboxes of the company. Required scope: `inboxes:read`',
	},
	'inboxes.listByConversations': {
		riskLevel: 'read',
		description:
			'List the inboxes in which a conversation is listed. Required scope: `inboxes:read`',
	},
	'inboxes.listByTeammateGroups': {
		riskLevel: 'read',
		description:
			'List inboxes that the teammate group has access to via its associated teams. Required scope: `inboxes:read`',
	},
	'inboxes.listByTeams': {
		riskLevel: 'read',
		description:
			'List the inboxes belonging to a team (workspace). Required scope: `inboxes:read`',
	},
	'inboxes.listCustomFields': {
		riskLevel: 'read',
		description:
			'Lists the custom fields that can be attached to an Inbox. Required scope: `custom_fields:read`',
	},
	'inboxes.removeManyByTeammateGroups': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Unlinks non-public inboxes from the teammate group. Required scope: `teammate_groups:write`',
	},
	'inboxes.update': {
		riskLevel: 'write',
		description: 'Updates an inbox. Required scope: `inboxes:write`',
	},
	'knowledgeBaseArticles.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an article and all its content and translations. Required scope: `knowledge_bases:delete`',
	},
	'knowledgeBaseArticles.get': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base article. Required scope: `knowledge_bases:read`',
	},
	'knowledgeBaseArticles.getContent': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base article with content for a given locale. Required scope: `knowledge_bases:read`',
	},
	'knowledgeBaseArticles.updateContent': {
		riskLevel: 'write',
		description:
			"Updates an article's content for a given locale. Required scope: `knowledge_bases:write`",
	},
	'knowledgeBaseCategories.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a knowledge base category. > ⚠️ Warning > > When a category is deleted, all articles in the category are also deleted. Required scope: `knowledge_bases:delete`',
	},
	'knowledgeBaseCategories.get': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base category. Required scope: `knowledge_bases:read`',
	},
	'knowledgeBaseCategories.getContent': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base category with content for a given locale. Required scope: `knowledge_bases:read`',
	},
	'knowledgeBaseCategories.updateContent': {
		riskLevel: 'write',
		description:
			'Updates a knowledge base category for a given locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write`',
	},
	'knowledgeBases.create': {
		riskLevel: 'write',
		description:
			'Creates a knowledge base. Required scope: `knowledge_bases:write`',
	},
	'knowledgeBases.get': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base. Required scope: `knowledge_bases:read`',
	},
	'knowledgeBases.getContent': {
		riskLevel: 'read',
		description:
			'Fetches a knowledge base with its content for a given locale. Required scope: `knowledge_bases:read`',
	},
	'knowledgeBases.list': {
		riskLevel: 'read',
		description:
			'List the knowledge bases of the company. Required scope: `knowledge_bases:read`',
	},
	'knowledgeBases.updateContent': {
		riskLevel: 'write',
		description:
			'Updates a knowledge base for a given locale. Will republish the knowledge base if the knowledge base is currently published. Required scope: `knowledge_bases:write`',
	},
	'linkedConversations.create': {
		riskLevel: 'write',
		description:
			'Adds conversations to the link group of the conversation in the path, which becomes the original conversation of the group. If it belongs to no group yet, a new one is formed. A conversation belongs to at most one group, and a conversation that was linked to another one cannot become an original conversation. Required scope: `conversations:write`',
	},
	'linkedConversations.list': {
		riskLevel: 'read',
		description:
			'List the conversations linked to the original conversation in the path. Conversations the requester cannot access are omitted, so a page can hold fewer results than requested while more remain. Required scope: `conversations:read`',
	},
	'links.addByConversations': {
		riskLevel: 'write',
		description:
			'Adds one or more links to a conversation For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `conversations:write`',
	},
	'links.create': {
		riskLevel: 'write',
		description:
			'Create a link. You must supply either `pattern` or `external_url` in the request, but not both (`pattern` is for application objects while `external_url` is for standard links). If `pattern` is provided, the API call updates the application objects matching the exact pattern. Keep in mind this endpoint only creates or updates an existing link from an application object. It does not create new application objects. If the link is resolved to an installed links integration, any name retrieved from the integration will override the provided name in the request. Required scope: `links:write`',
	},
	'links.get': {
		riskLevel: 'read',
		description:
			'Fetch a link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `links:read`',
	},
	'links.list': {
		riskLevel: 'read',
		description:
			'List the links of the company paginated by id. Allows filtering by link type via the q.types param. These links include application objects; for more details, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `links:read`',
	},
	'links.listCustomFields': {
		riskLevel: 'read',
		description:
			'Lists the custom fields that can be attached to a Link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `custom_fields:read`',
	},
	'links.removeManyByConversations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes one or more links to a conversation. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `conversations:write`',
	},
	'links.update': {
		riskLevel: 'write',
		description:
			'Update a link. For more information on links, see the [Links](https://dev.frontapp.com/reference/links) topic. Required scope: `links:write`',
	},
	'mentions.list': {
		riskLevel: 'read',
		description:
			'List the teammates mentioned in a comment. Required scope: `teammates:read`',
	},
	'messageTemplateFolders.create': {
		riskLevel: 'write',
		description:
			'Create a new message template folder in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team folder](https://dev.frontapp.com/reference/create-team-folder) endpoint instead. Required scope: `message_templates:write`',
	},
	'messageTemplateFolders.createByMessageTemplateFolders': {
		riskLevel: 'write',
		description:
			'Create a new message template folder as a child of the given folder Required scope: `message_templates:write`',
	},
	'messageTemplateFolders.createByTeammates': {
		riskLevel: 'write',
		description:
			'Create a new message template folder belonging to the requested teammate. Required scope: `message_templates:write`',
	},
	'messageTemplateFolders.createByTeams': {
		riskLevel: 'write',
		description:
			'Create a new message template folder belonging to the requested team (workspace). Required scope: `message_templates:write`',
	},
	'messageTemplateFolders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a message template folder and child folders/templates Required scope: `message_templates:delete`',
	},
	'messageTemplateFolders.get': {
		riskLevel: 'read',
		description:
			'Fetch a message template folder. Required scope: `message_templates:read`',
	},
	'messageTemplateFolders.list': {
		riskLevel: 'read',
		description:
			'List the message template folders. Required scope: `message_templates:read`',
	},
	'messageTemplateFolders.listByMessageTemplateFolders': {
		riskLevel: 'read',
		description:
			'Fetch the child message templates folders of a message template folder. Required scope: `message_templates:read`',
	},
	'messageTemplateFolders.listByTeammates': {
		riskLevel: 'read',
		description:
			'List the message template folders belonging to the requested teammate. Required scope: `message_templates:read`',
	},
	'messageTemplateFolders.listByTeams': {
		riskLevel: 'read',
		description:
			'List the message template folders belonging to the requested team (workspace). Required scope: `message_templates:read`',
	},
	'messageTemplateFolders.update': {
		riskLevel: 'write',
		description:
			'Update message template folder Required scope: `message_templates:write`',
	},
	'messageTemplates.create': {
		riskLevel: 'write',
		description:
			'Create a new message template in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team message template](https://dev.frontapp.com/reference/create-team-message-template) endpoint instead. Required scope: `message_templates:write`',
	},
	'messageTemplates.createByMessageTemplateFolders': {
		riskLevel: 'write',
		description:
			'Create a new message template as a child of the given folder Required scope: `message_templates:write`',
	},
	'messageTemplates.createByTeammates': {
		riskLevel: 'write',
		description:
			'Create a new message template for the given teammate Required scope: `message_templates:write`',
	},
	'messageTemplates.createByTeams': {
		riskLevel: 'write',
		description:
			'Create a new message template for the given team (workspace). Required scope: `message_templates:write`',
	},
	'messageTemplates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a message template Required scope: `message_templates:delete`',
	},
	'messageTemplates.get': {
		riskLevel: 'read',
		description:
			'Fetch a message template. Required scope: `message_templates:read`',
	},
	'messageTemplates.list': {
		riskLevel: 'read',
		description:
			'List the message templates. Required scope: `message_templates:read`',
	},
	'messageTemplates.listByMessageTemplateFolders': {
		riskLevel: 'read',
		description:
			'Fetch the child message templates of a message template folder. Required scope: `message_templates:read`',
	},
	'messageTemplates.listByTeammates': {
		riskLevel: 'read',
		description:
			'List the message templates belonging to the requested teammate. Required scope: `message_templates:read`',
	},
	'messageTemplates.listByTeams': {
		riskLevel: 'read',
		description:
			'List the message templates belonging to the requested team (workspace). Required scope: `message_templates:read`',
	},
	'messageTemplates.update': {
		riskLevel: 'write',
		description:
			'Update a message template. Required scope: `message_templates:write`',
	},
	'messages.createSeen': {
		riskLevel: 'destructive',
		description:
			"Mark an outbound message from Front as seen. Note, the message seen route should only be called in response to an actual end-user's message-seen action. In accordance with this behavior, the route is rate limited to 10 requests per message per hour. Required scope: `messages:write`",
	},
	'messages.get': {
		riskLevel: 'read',
		description:
			'Fetch a message. > ℹ️ The HTTP Header `Accept` can be used to request the message in a different format. > By default, Front will return the documented JSON response. By requesting `message/rfc822`, the response will contain the message in the EML format (for email messages only). Required scope: `messages:read`',
	},
	'messages.import': {
		riskLevel: 'destructive',
		description:
			"Use this endpoint to import conversations into Front without sending data through a channel. Typical use cases include importing historical conversations or creating new conversations from non-standard sources, such as web form submissions that can't use the default Form channel (for example, forms that don't have static URLs or form providers that send email notifications after submission). Avoid using this endpoint for conversations that can be handled by a dedicated Front channel—instead, use the [Create message](https://dev.frontapp.com/reference/create-message) endpoint to send (rather than import) a new message. Required scope: `messages:write`",
	},
	'messages.list': {
		riskLevel: 'read',
		description:
			'List the messages in a conversation in reverse chronological order (newest first). Required scope: `messages:read`',
	},
	'messages.listSeen': {
		riskLevel: 'read',
		description:
			'Get the seen receipts for the given message. If no seen-by information is available, there will be a single entry for the first time the message was seen by any recipient. If seen-by information is available, there will be an entry for each recipient who has seen the message. Required scope: `messages:read`',
	},
	'messages.receive': {
		riskLevel: 'write',
		description:
			'Receive a custom message in Front. This endpoint is available for custom channels **ONLY**. Required scope: `messages:write`',
	},
	'messages.reply': {
		riskLevel: 'destructive',
		description:
			'Reply to a conversation by sending a message and appending it to the conversation. Required scope: `messages:send`',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description:
			'Send a new message from a channel. This is one of the ways to create a new [conversation](https://dev.frontapp.com/reference/conversations#creating-a-new-conversation). The new conversation will support both messages and comments (discussions). Required scope: `messages:send`',
	},
	'notes.add': {
		riskLevel: 'write',
		description:
			'Create a new note on a contact. Required scope: `contacts:write`',
	},
	'notes.list': {
		riskLevel: 'read',
		description:
			'List the notes added to a contact. Required scope: `contacts:read`',
	},
	'privateInboxes.create': {
		riskLevel: 'write',
		description:
			'Create a private inbox for a teammate. Required scope: `inboxes:write`',
	},
	'privateInboxes.list': {
		riskLevel: 'read',
		description:
			'List the private inboxes of a teammate. Required scope: `inboxes:read`',
	},
	'reminders.update': {
		riskLevel: 'write',
		description:
			'Snooze or unsnooze a conversation for the provided user. For private conversations, reminders can only be created and edited through the API for teammates that own the conversation. For shared conversations, reminders created and edited through the API are shared for all teammates within the shared inbox(es) that the conversation belongs to. Required scope: `conversations:write`',
	},
	'replies.add': {
		riskLevel: 'write',
		description:
			'Add a reply to a comment on a [conversation](https://dev.frontapp.com/reference/conversations). Comment replies visually indicate which comment is being responded to, helping users follow the conversation. Required scope: `comments:write`',
	},
	'rules.get': {
		riskLevel: 'read',
		description: 'Fetch a rule. Required scope: `rules:read`',
	},
	'rules.list': {
		riskLevel: 'read',
		description: 'List the rules of the company. Required scope: `rules:read`',
	},
	'rules.listByCompany': {
		riskLevel: 'read',
		description: 'List the company rules. Required scope: `rules:read`',
	},
	'rules.listByTeammates': {
		riskLevel: 'read',
		description: 'List the rules of a teammate. Required scope: `rules:read`',
	},
	'rules.listByTeams': {
		riskLevel: 'read',
		description:
			'List the rules of a team (workspace). Required scope: `rules:read`',
	},
	'search.search': {
		riskLevel: 'read',
		description:
			"Search for conversations. Response will include a count of total matches and an array of conversations in descending order by last activity. See the [search syntax documentation](https://dev.frontapp.com/docs/search-1) for usage examples. **Note:** This endpoint is subject to [proportional rate limiting](https://dev.frontapp.com/docs/rate-limiting#additional-proportional-limiting) at 40% of your company's rate limit. Required scope: `conversations:read`",
	},
	'shifts.create': {
		riskLevel: 'write',
		description:
			'Create a shift in the oldest active workspace that the token has access to. If you need to specify the workspace, we recommend using the [Create team shift](https://dev.frontapp.com/reference/create-team-shift) endpoint instead. Required scope: `shifts:write`',
	},
	'shifts.createByTeams': {
		riskLevel: 'write',
		description:
			'Create a shift for a team (workspace). Required scope: `shifts:write`',
	},
	'shifts.get': {
		riskLevel: 'read',
		description: 'Fetch a shift. Required scope: `shifts:read`',
	},
	'shifts.list': {
		riskLevel: 'read',
		description: 'List the shifts. Required scope: `shifts:read`',
	},
	'shifts.listByTeammates': {
		riskLevel: 'read',
		description:
			'Lists all the shifts for the teammate. Required scope: `shifts:read`',
	},
	'shifts.listByTeams': {
		riskLevel: 'read',
		description:
			'List the shifts for a team (workspace). Required scope: `shifts:read`',
	},
	'shifts.update': {
		riskLevel: 'write',
		description: 'Update a shift. Required scope: `shifts:write`',
	},
	'signatures.create': {
		riskLevel: 'write',
		description:
			'Create a new signature for the given teammate Required scope: `signatures:write`',
	},
	'signatures.createByTeams': {
		riskLevel: 'write',
		description:
			'Create a new signature for the given team (workspace). Required scope: `signatures:write`',
	},
	'signatures.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete signature Required scope: `signatures:delete`',
	},
	'signatures.get': {
		riskLevel: 'read',
		description: 'Get the given signature. Required scope: `signatures:read`',
	},
	'signatures.list': {
		riskLevel: 'read',
		description:
			'List the signatures belonging to the given teammate. Required scope: `signatures:read`',
	},
	'signatures.listByTeams': {
		riskLevel: 'read',
		description:
			'List the signatures belonging to the given team (workspace). Required scope: `signatures:read`',
	},
	'signatures.update': {
		riskLevel: 'write',
		description: 'Update signature Required scope: `signatures:write`',
	},
	'statuses.get': {
		riskLevel: 'read',
		description: 'Fetch a ticket status. Required scope: `statuses:read`',
	},
	'statuses.list': {
		riskLevel: 'read',
		description:
			'List the ticket statuses available for your company. Required scope: `statuses:read`',
	},
	'tags.addByConversations': {
		riskLevel: 'write',
		description:
			'Adds one or more tags to a conversation Required scope: `conversations:write`',
	},
	'tags.create': {
		riskLevel: 'write',
		description:
			'Create a tag in the oldest team (workspace). This is a legacy endpoint. Use the Create company tag, Create team tag, or Create teammate tag endpoints instead. Required scope: `tags:write`',
	},
	'tags.createByCompany': {
		riskLevel: 'write',
		description: 'Create a company tag. Required scope: `tags:write`',
	},
	'tags.createByTeammates': {
		riskLevel: 'write',
		description: 'Create a tag for a teammate. Required scope: `tags:write`',
	},
	'tags.createByTeams': {
		riskLevel: 'write',
		description:
			'Create a tag for a team (workspace). Required scope: `tags:write`',
	},
	'tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a tag. Required scope: `tags:delete`',
	},
	'tags.get': {
		riskLevel: 'read',
		description: 'Fetch a tag. Required scope: `tags:read`',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'List all the tags of the company that the API token has access to, whether they be company tags, team tags, or teammate tags. Required scope: `tags:read`',
	},
	'tags.listByCompany': {
		riskLevel: 'read',
		description: 'List the company tags. Required scope: `tags:read`',
	},
	'tags.listByTeammates': {
		riskLevel: 'read',
		description: 'List the tags for a teammate. Required scope: `tags:read`',
	},
	'tags.listByTeams': {
		riskLevel: 'read',
		description:
			'List the tags for a team (workspace). Required scope: `tags:read`',
	},
	'tags.removeManyByConversations': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes one or more tags to a conversation Required scope: `conversations:write`',
	},
	'tags.update': {
		riskLevel: 'write',
		description: 'Update a tag. Required scope: `tags:write`',
	},
	'teammateGroups.create': {
		riskLevel: 'write',
		description:
			'Create a new teammate group. Required scope: `teammate_groups:write`',
	},
	'teammateGroups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a teammate group. Note - You cannot delete a teammate group that is managed by SCIM. Required scope: `teammate_groups:delete`',
	},
	'teammateGroups.get': {
		riskLevel: 'read',
		description:
			'Fetch a teammate group. Required scope: `teammate_groups:read`',
	},
	'teammateGroups.list': {
		riskLevel: 'read',
		description:
			'List the teammate groups in the company. Required scope: `teammate_groups:read`',
	},
	'teammateGroups.update': {
		riskLevel: 'write',
		description:
			'Updates a teammate group. Note - You cannot modify a teammate group that is managed by SCIM. Required scope: `teammate_groups:write`',
	},
	'teammates.addByInboxes': {
		riskLevel: 'write',
		description:
			'Give access to one or more teammates to an inbox. Required scope: `inboxes:write`',
	},
	'teammates.addByShifts': {
		riskLevel: 'write',
		description:
			'Add teammates to a shift. The selected teammates must be in the team that owns the shift. Required scope: `shifts:write`',
	},
	'teammates.addByTeammateGroups': {
		riskLevel: 'write',
		description:
			'Add teammate group teammates. Note - You cannot modify a teammate group that is managed by SCIM. Required scope: `teammate_groups:write`',
	},
	'teammates.addByTeams': {
		riskLevel: 'write',
		description:
			'Add one or more teammates to a team (workspace). Required scope: `teams:write`',
	},
	'teammates.addByViews': {
		riskLevel: 'write',
		description:
			"Makes this view visible in specified teammates' sidebar navigation. Required scope: `views:write`",
	},
	'teammates.deleteManyByInboxes': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove access of one or more teammates from an inbox. Required scope: `inboxes:write`',
	},
	'teammates.get': {
		riskLevel: 'read',
		description: 'Fetch a teammate. Required scope: `teammates:read`',
	},
	'teammates.list': {
		riskLevel: 'read',
		description:
			'List the teammates in the company. Required scope: `teammates:read`',
	},
	'teammates.listByInboxes': {
		riskLevel: 'read',
		description:
			'List the teammates with access to an inbox. Required scope: `teammates:read`',
	},
	'teammates.listByShifts': {
		riskLevel: 'read',
		description:
			'List the teammates assigned to a shift. Required scope: `teammates:read`',
	},
	'teammates.listByTeammateGroups': {
		riskLevel: 'read',
		description:
			'List teammate group teammates. Required scope: `teammates:read`',
	},
	'teammates.listCustomFields': {
		riskLevel: 'read',
		description:
			'Lists the custom fields that can be attached to a Teammate. Required scope: `custom_fields:read`',
	},
	'teammates.removeManyByShifts': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove teammates from a shift. Required scope: `shifts:write`',
	},
	'teammates.removeManyByTeammateGroups': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove teammate group teammates. Note - You cannot modify a teammate group that is managed by SCIM. Required scope: `teammate_groups:write`',
	},
	'teammates.removeManyByTeams': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove one or more teammates from a team (workspace). Required scope: `teams:write`',
	},
	'teammates.update': {
		riskLevel: 'write',
		description: 'Update a teammate. Required scope: `teammates:write`',
	},
	'teams.addByTeammateGroups': {
		riskLevel: 'write',
		description:
			'Adds teams to the teammate group. Any teams added to the teammate group will automatically link public inboxes. Non-public inboxes can be added to the teammate group separately. Required scope: `teammate_groups:write`',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Fetch a team (workspace). Required scope: `teams:read`',
	},
	'teams.list': {
		riskLevel: 'read',
		description:
			'List the teams (workspaces) in the company. Required scope: `teams:read`',
	},
	'teams.listByTeammateGroups': {
		riskLevel: 'read',
		description:
			'List teams added to the teammate group. Any teams added to the teammate group will automatically link public inboxes. Required scope: `teams:read`',
	},
	'teams.removeManyByTeammateGroups': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove teams from the teammate group. Unlinks to any associated team inboxes. Required scope: `teammate_groups:write`',
	},
	'timeOffs.create': {
		riskLevel: 'write',
		description:
			'Create a time off for a teammate. Required scope: `time_off:write`',
	},
	'timeOffs.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a time off. Required scope: `time_off:delete`',
	},
	'timeOffs.get': {
		riskLevel: 'read',
		description: 'Fetch a time off. Required scope: `time_off:read`',
	},
	'timeOffs.list': {
		riskLevel: 'read',
		description:
			'List the time offs of a teammate. Required scope: `time_off:read`',
	},
	'timeOffs.listByTeams': {
		riskLevel: 'read',
		description:
			'List the time offs of all teammates in a team. Required scope: `time_off:read`',
	},
	'timeOffs.update': {
		riskLevel: 'write',
		description: 'Update a time off. Required scope: `time_off:write`',
	},
	'token.get': {
		riskLevel: 'read',
		description: 'Fetch the details of the API token.',
	},
	'views.createByTeams': {
		riskLevel: 'write',
		description: 'Create a new view for a team. Required scope: `views:write`',
	},
	'views.get': {
		riskLevel: 'read',
		description: 'Fetch a view. Required scope: `views:read`',
	},
	'views.list': {
		riskLevel: 'read',
		description:
			'List the views accessible to the authenticated token. Required scope: `views:read`',
	},
	'views.listByTeams': {
		riskLevel: 'read',
		description: 'List the views of a team. Required scope: `views:read`',
	},
	'views.update': {
		riskLevel: 'write',
		description: 'Update a view. Required scope: `views:write`',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof frontEndpointsNested>;
