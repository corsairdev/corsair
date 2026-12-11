// Generated with endpoints/operation-types.ts from EspoCrm's OpenAPI spec:
// one entry per operation in espocrm-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { espocrmSchemaEntry } from './openapi-schema';
import { createEspoCrmOperation as op } from './operations';

export const espocrmEndpointsNested = {
	accounts: {
		calls: {
			link: op('accounts.calls.link'),
			list: op('accounts.calls.list'),
			unlink: op('accounts.calls.unlink'),
		},
		callsPrimary: {
			link: op('accounts.callsPrimary.link'),
			list: op('accounts.callsPrimary.list'),
			unlink: op('accounts.callsPrimary.unlink'),
		},
		cases: {
			link: op('accounts.cases.link'),
			list: op('accounts.cases.list'),
			unlink: op('accounts.cases.unlink'),
		},
		contacts: {
			link: op('accounts.contacts.link'),
			list: op('accounts.contacts.list'),
			unlink: op('accounts.contacts.unlink'),
		},
		contactsPrimary: {
			link: op('accounts.contactsPrimary.link'),
			list: op('accounts.contactsPrimary.list'),
			unlink: op('accounts.contactsPrimary.unlink'),
		},
		create: op('accounts.create'),
		delete: op('accounts.delete'),
		documents: {
			link: op('accounts.documents.link'),
			list: op('accounts.documents.list'),
			unlink: op('accounts.documents.unlink'),
		},
		emails: {
			link: op('accounts.emails.link'),
			list: op('accounts.emails.list'),
			unlink: op('accounts.emails.unlink'),
		},
		emailsPrimary: {
			link: op('accounts.emailsPrimary.link'),
			list: op('accounts.emailsPrimary.list'),
			unlink: op('accounts.emailsPrimary.unlink'),
		},
		get: op('accounts.get'),
		list: op('accounts.list'),
		meetings: {
			link: op('accounts.meetings.link'),
			list: op('accounts.meetings.list'),
			unlink: op('accounts.meetings.unlink'),
		},
		meetingsPrimary: {
			link: op('accounts.meetingsPrimary.link'),
			list: op('accounts.meetingsPrimary.list'),
			unlink: op('accounts.meetingsPrimary.unlink'),
		},
		opportunities: {
			link: op('accounts.opportunities.link'),
			list: op('accounts.opportunities.list'),
			unlink: op('accounts.opportunities.unlink'),
		},
		portalUsers: {
			link: op('accounts.portalUsers.link'),
			list: op('accounts.portalUsers.list'),
			unlink: op('accounts.portalUsers.unlink'),
		},
		targetLists: {
			link: op('accounts.targetLists.link'),
			list: op('accounts.targetLists.list'),
			unlink: op('accounts.targetLists.unlink'),
		},
		tasks: {
			link: op('accounts.tasks.link'),
			list: op('accounts.tasks.list'),
			unlink: op('accounts.tasks.unlink'),
		},
		tasksPrimary: {
			link: op('accounts.tasksPrimary.link'),
			list: op('accounts.tasksPrimary.list'),
			unlink: op('accounts.tasksPrimary.unlink'),
		},
		teams: {
			link: op('accounts.teams.link'),
			list: op('accounts.teams.list'),
			unlink: op('accounts.teams.unlink'),
		},
		update: op('accounts.update'),
	},
	calls: {
		contacts: {
			link: op('calls.contacts.link'),
			list: op('calls.contacts.list'),
			unlink: op('calls.contacts.unlink'),
		},
		create: op('calls.create'),
		delete: op('calls.delete'),
		get: op('calls.get'),
		leads: {
			link: op('calls.leads.link'),
			list: op('calls.leads.list'),
			unlink: op('calls.leads.unlink'),
		},
		list: op('calls.list'),
		teams: {
			link: op('calls.teams.link'),
			list: op('calls.teams.list'),
			unlink: op('calls.teams.unlink'),
		},
		update: op('calls.update'),
		users: {
			link: op('calls.users.link'),
			list: op('calls.users.list'),
			unlink: op('calls.users.unlink'),
		},
	},
	campaigns: {
		accounts: {
			link: op('campaigns.accounts.link'),
			list: op('campaigns.accounts.list'),
			unlink: op('campaigns.accounts.unlink'),
		},
		contacts: {
			link: op('campaigns.contacts.link'),
			list: op('campaigns.contacts.list'),
			unlink: op('campaigns.contacts.unlink'),
		},
		create: op('campaigns.create'),
		delete: op('campaigns.delete'),
		excludingTargetLists: {
			link: op('campaigns.excludingTargetLists.link'),
			list: op('campaigns.excludingTargetLists.list'),
			unlink: op('campaigns.excludingTargetLists.unlink'),
		},
		get: op('campaigns.get'),
		leads: {
			link: op('campaigns.leads.link'),
			list: op('campaigns.leads.list'),
			unlink: op('campaigns.leads.unlink'),
		},
		list: op('campaigns.list'),
		opportunities: {
			link: op('campaigns.opportunities.link'),
			list: op('campaigns.opportunities.list'),
			unlink: op('campaigns.opportunities.unlink'),
		},
		targetLists: {
			link: op('campaigns.targetLists.link'),
			list: op('campaigns.targetLists.list'),
			unlink: op('campaigns.targetLists.unlink'),
		},
		teams: {
			link: op('campaigns.teams.link'),
			list: op('campaigns.teams.list'),
			unlink: op('campaigns.teams.unlink'),
		},
		update: op('campaigns.update'),
	},
	cases: {
		articles: {
			link: op('cases.articles.link'),
			list: op('cases.articles.list'),
			unlink: op('cases.articles.unlink'),
		},
		calls: {
			link: op('cases.calls.link'),
			list: op('cases.calls.list'),
			unlink: op('cases.calls.unlink'),
		},
		collaborators: {
			link: op('cases.collaborators.link'),
			list: op('cases.collaborators.list'),
			unlink: op('cases.collaborators.unlink'),
		},
		contacts: {
			link: op('cases.contacts.link'),
			list: op('cases.contacts.list'),
			unlink: op('cases.contacts.unlink'),
		},
		create: op('cases.create'),
		delete: op('cases.delete'),
		emails: {
			link: op('cases.emails.link'),
			list: op('cases.emails.list'),
			unlink: op('cases.emails.unlink'),
		},
		get: op('cases.get'),
		list: op('cases.list'),
		meetings: {
			link: op('cases.meetings.link'),
			list: op('cases.meetings.list'),
			unlink: op('cases.meetings.unlink'),
		},
		tasks: {
			link: op('cases.tasks.link'),
			list: op('cases.tasks.list'),
			unlink: op('cases.tasks.unlink'),
		},
		teams: {
			link: op('cases.teams.link'),
			list: op('cases.teams.list'),
			unlink: op('cases.teams.unlink'),
		},
		update: op('cases.update'),
	},
	contacts: {
		accounts: {
			link: op('contacts.accounts.link'),
			list: op('contacts.accounts.list'),
			unlink: op('contacts.accounts.unlink'),
		},
		calls: {
			link: op('contacts.calls.link'),
			list: op('contacts.calls.list'),
			unlink: op('contacts.calls.unlink'),
		},
		cases: {
			link: op('contacts.cases.link'),
			list: op('contacts.cases.list'),
			unlink: op('contacts.cases.unlink'),
		},
		casesPrimary: {
			link: op('contacts.casesPrimary.link'),
			list: op('contacts.casesPrimary.list'),
			unlink: op('contacts.casesPrimary.unlink'),
		},
		create: op('contacts.create'),
		delete: op('contacts.delete'),
		documents: {
			link: op('contacts.documents.link'),
			list: op('contacts.documents.list'),
			unlink: op('contacts.documents.unlink'),
		},
		emails: {
			link: op('contacts.emails.link'),
			list: op('contacts.emails.list'),
			unlink: op('contacts.emails.unlink'),
		},
		get: op('contacts.get'),
		list: op('contacts.list'),
		meetings: {
			link: op('contacts.meetings.link'),
			list: op('contacts.meetings.list'),
			unlink: op('contacts.meetings.unlink'),
		},
		opportunities: {
			link: op('contacts.opportunities.link'),
			list: op('contacts.opportunities.list'),
			unlink: op('contacts.opportunities.unlink'),
		},
		opportunitiesPrimary: {
			link: op('contacts.opportunitiesPrimary.link'),
			list: op('contacts.opportunitiesPrimary.list'),
			unlink: op('contacts.opportunitiesPrimary.unlink'),
		},
		targetLists: {
			link: op('contacts.targetLists.link'),
			list: op('contacts.targetLists.list'),
			unlink: op('contacts.targetLists.unlink'),
		},
		tasks: {
			link: op('contacts.tasks.link'),
			list: op('contacts.tasks.list'),
			unlink: op('contacts.tasks.unlink'),
		},
		tasksPrimary: {
			link: op('contacts.tasksPrimary.link'),
			list: op('contacts.tasksPrimary.list'),
			unlink: op('contacts.tasksPrimary.unlink'),
		},
		teams: {
			link: op('contacts.teams.link'),
			list: op('contacts.teams.list'),
			unlink: op('contacts.teams.unlink'),
		},
		update: op('contacts.update'),
	},
	documents: {
		accounts: {
			link: op('documents.accounts.link'),
			list: op('documents.accounts.list'),
			unlink: op('documents.accounts.unlink'),
		},
		contacts: {
			link: op('documents.contacts.link'),
			list: op('documents.contacts.list'),
			unlink: op('documents.contacts.unlink'),
		},
		create: op('documents.create'),
		delete: op('documents.delete'),
		get: op('documents.get'),
		leads: {
			link: op('documents.leads.link'),
			list: op('documents.leads.list'),
			unlink: op('documents.leads.unlink'),
		},
		list: op('documents.list'),
		opportunities: {
			link: op('documents.opportunities.link'),
			list: op('documents.opportunities.list'),
			unlink: op('documents.opportunities.unlink'),
		},
		teams: {
			link: op('documents.teams.link'),
			list: op('documents.teams.list'),
			unlink: op('documents.teams.unlink'),
		},
		update: op('documents.update'),
	},
	emails: {
		assignedUsers: {
			link: op('emails.assignedUsers.link'),
			list: op('emails.assignedUsers.list'),
			unlink: op('emails.assignedUsers.unlink'),
		},
		create: op('emails.create'),
		delete: op('emails.delete'),
		get: op('emails.get'),
		list: op('emails.list'),
		replies: {
			link: op('emails.replies.link'),
			list: op('emails.replies.list'),
			unlink: op('emails.replies.unlink'),
		},
		tasks: {
			link: op('emails.tasks.link'),
			list: op('emails.tasks.list'),
			unlink: op('emails.tasks.unlink'),
		},
		teams: {
			link: op('emails.teams.link'),
			list: op('emails.teams.list'),
			unlink: op('emails.teams.unlink'),
		},
		update: op('emails.update'),
		users: {
			link: op('emails.users.link'),
			list: op('emails.users.list'),
			unlink: op('emails.users.unlink'),
		},
	},
	knowledgeBaseArticles: {
		cases: {
			link: op('knowledgeBaseArticles.cases.link'),
			list: op('knowledgeBaseArticles.cases.list'),
			unlink: op('knowledgeBaseArticles.cases.unlink'),
		},
		create: op('knowledgeBaseArticles.create'),
		delete: op('knowledgeBaseArticles.delete'),
		get: op('knowledgeBaseArticles.get'),
		list: op('knowledgeBaseArticles.list'),
		teams: {
			link: op('knowledgeBaseArticles.teams.link'),
			list: op('knowledgeBaseArticles.teams.list'),
			unlink: op('knowledgeBaseArticles.teams.unlink'),
		},
		update: op('knowledgeBaseArticles.update'),
	},
	leads: {
		calls: {
			link: op('leads.calls.link'),
			list: op('leads.calls.list'),
			unlink: op('leads.calls.unlink'),
		},
		cases: {
			link: op('leads.cases.link'),
			list: op('leads.cases.list'),
			unlink: op('leads.cases.unlink'),
		},
		create: op('leads.create'),
		delete: op('leads.delete'),
		documents: {
			link: op('leads.documents.link'),
			list: op('leads.documents.list'),
			unlink: op('leads.documents.unlink'),
		},
		emails: {
			link: op('leads.emails.link'),
			list: op('leads.emails.list'),
			unlink: op('leads.emails.unlink'),
		},
		get: op('leads.get'),
		list: op('leads.list'),
		meetings: {
			link: op('leads.meetings.link'),
			list: op('leads.meetings.list'),
			unlink: op('leads.meetings.unlink'),
		},
		targetLists: {
			link: op('leads.targetLists.link'),
			list: op('leads.targetLists.list'),
			unlink: op('leads.targetLists.unlink'),
		},
		tasks: {
			link: op('leads.tasks.link'),
			list: op('leads.tasks.list'),
			unlink: op('leads.tasks.unlink'),
		},
		teams: {
			link: op('leads.teams.link'),
			list: op('leads.teams.list'),
			unlink: op('leads.teams.unlink'),
		},
		update: op('leads.update'),
	},
	meetings: {
		contacts: {
			link: op('meetings.contacts.link'),
			list: op('meetings.contacts.list'),
			unlink: op('meetings.contacts.unlink'),
		},
		create: op('meetings.create'),
		delete: op('meetings.delete'),
		get: op('meetings.get'),
		leads: {
			link: op('meetings.leads.link'),
			list: op('meetings.leads.list'),
			unlink: op('meetings.leads.unlink'),
		},
		list: op('meetings.list'),
		teams: {
			link: op('meetings.teams.link'),
			list: op('meetings.teams.list'),
			unlink: op('meetings.teams.unlink'),
		},
		update: op('meetings.update'),
		users: {
			link: op('meetings.users.link'),
			list: op('meetings.users.list'),
			unlink: op('meetings.users.unlink'),
		},
	},
	opportunities: {
		calls: {
			link: op('opportunities.calls.link'),
			list: op('opportunities.calls.list'),
			unlink: op('opportunities.calls.unlink'),
		},
		contacts: {
			link: op('opportunities.contacts.link'),
			list: op('opportunities.contacts.list'),
			unlink: op('opportunities.contacts.unlink'),
		},
		create: op('opportunities.create'),
		delete: op('opportunities.delete'),
		documents: {
			link: op('opportunities.documents.link'),
			list: op('opportunities.documents.list'),
			unlink: op('opportunities.documents.unlink'),
		},
		emails: {
			link: op('opportunities.emails.link'),
			list: op('opportunities.emails.list'),
			unlink: op('opportunities.emails.unlink'),
		},
		get: op('opportunities.get'),
		list: op('opportunities.list'),
		meetings: {
			link: op('opportunities.meetings.link'),
			list: op('opportunities.meetings.list'),
			unlink: op('opportunities.meetings.unlink'),
		},
		tasks: {
			link: op('opportunities.tasks.link'),
			list: op('opportunities.tasks.list'),
			unlink: op('opportunities.tasks.unlink'),
		},
		teams: {
			link: op('opportunities.teams.link'),
			list: op('opportunities.teams.list'),
			unlink: op('opportunities.teams.unlink'),
		},
		update: op('opportunities.update'),
	},
	targetLists: {
		accounts: {
			link: op('targetLists.accounts.link'),
			list: op('targetLists.accounts.list'),
			unlink: op('targetLists.accounts.unlink'),
		},
		campaigns: {
			link: op('targetLists.campaigns.link'),
			list: op('targetLists.campaigns.list'),
			unlink: op('targetLists.campaigns.unlink'),
		},
		campaignsExcluding: {
			link: op('targetLists.campaignsExcluding.link'),
			list: op('targetLists.campaignsExcluding.list'),
			unlink: op('targetLists.campaignsExcluding.unlink'),
		},
		contacts: {
			link: op('targetLists.contacts.link'),
			list: op('targetLists.contacts.list'),
			unlink: op('targetLists.contacts.unlink'),
		},
		create: op('targetLists.create'),
		delete: op('targetLists.delete'),
		get: op('targetLists.get'),
		leads: {
			link: op('targetLists.leads.link'),
			list: op('targetLists.leads.list'),
			unlink: op('targetLists.leads.unlink'),
		},
		list: op('targetLists.list'),
		teams: {
			link: op('targetLists.teams.link'),
			list: op('targetLists.teams.list'),
			unlink: op('targetLists.teams.unlink'),
		},
		update: op('targetLists.update'),
		users: {
			link: op('targetLists.users.link'),
			list: op('targetLists.users.list'),
			unlink: op('targetLists.users.unlink'),
		},
	},
	tasks: {
		collaborators: {
			link: op('tasks.collaborators.link'),
			list: op('tasks.collaborators.list'),
			unlink: op('tasks.collaborators.unlink'),
		},
		create: op('tasks.create'),
		delete: op('tasks.delete'),
		get: op('tasks.get'),
		list: op('tasks.list'),
		teams: {
			link: op('tasks.teams.link'),
			list: op('tasks.teams.list'),
			unlink: op('tasks.teams.unlink'),
		},
		update: op('tasks.update'),
	},
	teams: {
		get: op('teams.get'),
		list: op('teams.list'),
	},
	users: {
		accounts: {
			link: op('users.accounts.link'),
			list: op('users.accounts.list'),
			unlink: op('users.accounts.unlink'),
		},
		calls: {
			link: op('users.calls.link'),
			list: op('users.calls.list'),
			unlink: op('users.calls.unlink'),
		},
		emails: {
			link: op('users.emails.link'),
			list: op('users.emails.list'),
			unlink: op('users.emails.unlink'),
		},
		get: op('users.get'),
		list: op('users.list'),
		meetings: {
			link: op('users.meetings.link'),
			list: op('users.meetings.list'),
			unlink: op('users.meetings.unlink'),
		},
		targetLists: {
			link: op('users.targetLists.link'),
			list: op('users.targetLists.list'),
			unlink: op('users.targetLists.unlink'),
		},
		tasks: {
			link: op('users.tasks.link'),
			list: op('users.tasks.list'),
			unlink: op('users.tasks.unlink'),
		},
		teams: {
			link: op('users.teams.link'),
			list: op('users.teams.list'),
			unlink: op('users.teams.unlink'),
		},
		update: op('users.update'),
	},
} as const;

export const espocrmEndpointSchemas = {
	'accounts.calls.link': espocrmSchemaEntry('accounts.calls.link'),
	'accounts.calls.list': espocrmSchemaEntry('accounts.calls.list'),
	'accounts.calls.unlink': espocrmSchemaEntry('accounts.calls.unlink'),
	'accounts.callsPrimary.link': espocrmSchemaEntry(
		'accounts.callsPrimary.link',
	),
	'accounts.callsPrimary.list': espocrmSchemaEntry(
		'accounts.callsPrimary.list',
	),
	'accounts.callsPrimary.unlink': espocrmSchemaEntry(
		'accounts.callsPrimary.unlink',
	),
	'accounts.cases.link': espocrmSchemaEntry('accounts.cases.link'),
	'accounts.cases.list': espocrmSchemaEntry('accounts.cases.list'),
	'accounts.cases.unlink': espocrmSchemaEntry('accounts.cases.unlink'),
	'accounts.contacts.link': espocrmSchemaEntry('accounts.contacts.link'),
	'accounts.contacts.list': espocrmSchemaEntry('accounts.contacts.list'),
	'accounts.contacts.unlink': espocrmSchemaEntry('accounts.contacts.unlink'),
	'accounts.contactsPrimary.link': espocrmSchemaEntry(
		'accounts.contactsPrimary.link',
	),
	'accounts.contactsPrimary.list': espocrmSchemaEntry(
		'accounts.contactsPrimary.list',
	),
	'accounts.contactsPrimary.unlink': espocrmSchemaEntry(
		'accounts.contactsPrimary.unlink',
	),
	'accounts.create': espocrmSchemaEntry('accounts.create'),
	'accounts.delete': espocrmSchemaEntry('accounts.delete'),
	'accounts.documents.link': espocrmSchemaEntry('accounts.documents.link'),
	'accounts.documents.list': espocrmSchemaEntry('accounts.documents.list'),
	'accounts.documents.unlink': espocrmSchemaEntry('accounts.documents.unlink'),
	'accounts.emails.link': espocrmSchemaEntry('accounts.emails.link'),
	'accounts.emails.list': espocrmSchemaEntry('accounts.emails.list'),
	'accounts.emails.unlink': espocrmSchemaEntry('accounts.emails.unlink'),
	'accounts.emailsPrimary.link': espocrmSchemaEntry(
		'accounts.emailsPrimary.link',
	),
	'accounts.emailsPrimary.list': espocrmSchemaEntry(
		'accounts.emailsPrimary.list',
	),
	'accounts.emailsPrimary.unlink': espocrmSchemaEntry(
		'accounts.emailsPrimary.unlink',
	),
	'accounts.get': espocrmSchemaEntry('accounts.get'),
	'accounts.list': espocrmSchemaEntry('accounts.list'),
	'accounts.meetings.link': espocrmSchemaEntry('accounts.meetings.link'),
	'accounts.meetings.list': espocrmSchemaEntry('accounts.meetings.list'),
	'accounts.meetings.unlink': espocrmSchemaEntry('accounts.meetings.unlink'),
	'accounts.meetingsPrimary.link': espocrmSchemaEntry(
		'accounts.meetingsPrimary.link',
	),
	'accounts.meetingsPrimary.list': espocrmSchemaEntry(
		'accounts.meetingsPrimary.list',
	),
	'accounts.meetingsPrimary.unlink': espocrmSchemaEntry(
		'accounts.meetingsPrimary.unlink',
	),
	'accounts.opportunities.link': espocrmSchemaEntry(
		'accounts.opportunities.link',
	),
	'accounts.opportunities.list': espocrmSchemaEntry(
		'accounts.opportunities.list',
	),
	'accounts.opportunities.unlink': espocrmSchemaEntry(
		'accounts.opportunities.unlink',
	),
	'accounts.portalUsers.link': espocrmSchemaEntry('accounts.portalUsers.link'),
	'accounts.portalUsers.list': espocrmSchemaEntry('accounts.portalUsers.list'),
	'accounts.portalUsers.unlink': espocrmSchemaEntry(
		'accounts.portalUsers.unlink',
	),
	'accounts.targetLists.link': espocrmSchemaEntry('accounts.targetLists.link'),
	'accounts.targetLists.list': espocrmSchemaEntry('accounts.targetLists.list'),
	'accounts.targetLists.unlink': espocrmSchemaEntry(
		'accounts.targetLists.unlink',
	),
	'accounts.tasks.link': espocrmSchemaEntry('accounts.tasks.link'),
	'accounts.tasks.list': espocrmSchemaEntry('accounts.tasks.list'),
	'accounts.tasks.unlink': espocrmSchemaEntry('accounts.tasks.unlink'),
	'accounts.tasksPrimary.link': espocrmSchemaEntry(
		'accounts.tasksPrimary.link',
	),
	'accounts.tasksPrimary.list': espocrmSchemaEntry(
		'accounts.tasksPrimary.list',
	),
	'accounts.tasksPrimary.unlink': espocrmSchemaEntry(
		'accounts.tasksPrimary.unlink',
	),
	'accounts.teams.link': espocrmSchemaEntry('accounts.teams.link'),
	'accounts.teams.list': espocrmSchemaEntry('accounts.teams.list'),
	'accounts.teams.unlink': espocrmSchemaEntry('accounts.teams.unlink'),
	'accounts.update': espocrmSchemaEntry('accounts.update'),
	'calls.contacts.link': espocrmSchemaEntry('calls.contacts.link'),
	'calls.contacts.list': espocrmSchemaEntry('calls.contacts.list'),
	'calls.contacts.unlink': espocrmSchemaEntry('calls.contacts.unlink'),
	'calls.create': espocrmSchemaEntry('calls.create'),
	'calls.delete': espocrmSchemaEntry('calls.delete'),
	'calls.get': espocrmSchemaEntry('calls.get'),
	'calls.leads.link': espocrmSchemaEntry('calls.leads.link'),
	'calls.leads.list': espocrmSchemaEntry('calls.leads.list'),
	'calls.leads.unlink': espocrmSchemaEntry('calls.leads.unlink'),
	'calls.list': espocrmSchemaEntry('calls.list'),
	'calls.teams.link': espocrmSchemaEntry('calls.teams.link'),
	'calls.teams.list': espocrmSchemaEntry('calls.teams.list'),
	'calls.teams.unlink': espocrmSchemaEntry('calls.teams.unlink'),
	'calls.update': espocrmSchemaEntry('calls.update'),
	'calls.users.link': espocrmSchemaEntry('calls.users.link'),
	'calls.users.list': espocrmSchemaEntry('calls.users.list'),
	'calls.users.unlink': espocrmSchemaEntry('calls.users.unlink'),
	'campaigns.accounts.link': espocrmSchemaEntry('campaigns.accounts.link'),
	'campaigns.accounts.list': espocrmSchemaEntry('campaigns.accounts.list'),
	'campaigns.accounts.unlink': espocrmSchemaEntry('campaigns.accounts.unlink'),
	'campaigns.contacts.link': espocrmSchemaEntry('campaigns.contacts.link'),
	'campaigns.contacts.list': espocrmSchemaEntry('campaigns.contacts.list'),
	'campaigns.contacts.unlink': espocrmSchemaEntry('campaigns.contacts.unlink'),
	'campaigns.create': espocrmSchemaEntry('campaigns.create'),
	'campaigns.delete': espocrmSchemaEntry('campaigns.delete'),
	'campaigns.excludingTargetLists.link': espocrmSchemaEntry(
		'campaigns.excludingTargetLists.link',
	),
	'campaigns.excludingTargetLists.list': espocrmSchemaEntry(
		'campaigns.excludingTargetLists.list',
	),
	'campaigns.excludingTargetLists.unlink': espocrmSchemaEntry(
		'campaigns.excludingTargetLists.unlink',
	),
	'campaigns.get': espocrmSchemaEntry('campaigns.get'),
	'campaigns.leads.link': espocrmSchemaEntry('campaigns.leads.link'),
	'campaigns.leads.list': espocrmSchemaEntry('campaigns.leads.list'),
	'campaigns.leads.unlink': espocrmSchemaEntry('campaigns.leads.unlink'),
	'campaigns.list': espocrmSchemaEntry('campaigns.list'),
	'campaigns.opportunities.link': espocrmSchemaEntry(
		'campaigns.opportunities.link',
	),
	'campaigns.opportunities.list': espocrmSchemaEntry(
		'campaigns.opportunities.list',
	),
	'campaigns.opportunities.unlink': espocrmSchemaEntry(
		'campaigns.opportunities.unlink',
	),
	'campaigns.targetLists.link': espocrmSchemaEntry(
		'campaigns.targetLists.link',
	),
	'campaigns.targetLists.list': espocrmSchemaEntry(
		'campaigns.targetLists.list',
	),
	'campaigns.targetLists.unlink': espocrmSchemaEntry(
		'campaigns.targetLists.unlink',
	),
	'campaigns.teams.link': espocrmSchemaEntry('campaigns.teams.link'),
	'campaigns.teams.list': espocrmSchemaEntry('campaigns.teams.list'),
	'campaigns.teams.unlink': espocrmSchemaEntry('campaigns.teams.unlink'),
	'campaigns.update': espocrmSchemaEntry('campaigns.update'),
	'cases.articles.link': espocrmSchemaEntry('cases.articles.link'),
	'cases.articles.list': espocrmSchemaEntry('cases.articles.list'),
	'cases.articles.unlink': espocrmSchemaEntry('cases.articles.unlink'),
	'cases.calls.link': espocrmSchemaEntry('cases.calls.link'),
	'cases.calls.list': espocrmSchemaEntry('cases.calls.list'),
	'cases.calls.unlink': espocrmSchemaEntry('cases.calls.unlink'),
	'cases.collaborators.link': espocrmSchemaEntry('cases.collaborators.link'),
	'cases.collaborators.list': espocrmSchemaEntry('cases.collaborators.list'),
	'cases.collaborators.unlink': espocrmSchemaEntry(
		'cases.collaborators.unlink',
	),
	'cases.contacts.link': espocrmSchemaEntry('cases.contacts.link'),
	'cases.contacts.list': espocrmSchemaEntry('cases.contacts.list'),
	'cases.contacts.unlink': espocrmSchemaEntry('cases.contacts.unlink'),
	'cases.create': espocrmSchemaEntry('cases.create'),
	'cases.delete': espocrmSchemaEntry('cases.delete'),
	'cases.emails.link': espocrmSchemaEntry('cases.emails.link'),
	'cases.emails.list': espocrmSchemaEntry('cases.emails.list'),
	'cases.emails.unlink': espocrmSchemaEntry('cases.emails.unlink'),
	'cases.get': espocrmSchemaEntry('cases.get'),
	'cases.list': espocrmSchemaEntry('cases.list'),
	'cases.meetings.link': espocrmSchemaEntry('cases.meetings.link'),
	'cases.meetings.list': espocrmSchemaEntry('cases.meetings.list'),
	'cases.meetings.unlink': espocrmSchemaEntry('cases.meetings.unlink'),
	'cases.tasks.link': espocrmSchemaEntry('cases.tasks.link'),
	'cases.tasks.list': espocrmSchemaEntry('cases.tasks.list'),
	'cases.tasks.unlink': espocrmSchemaEntry('cases.tasks.unlink'),
	'cases.teams.link': espocrmSchemaEntry('cases.teams.link'),
	'cases.teams.list': espocrmSchemaEntry('cases.teams.list'),
	'cases.teams.unlink': espocrmSchemaEntry('cases.teams.unlink'),
	'cases.update': espocrmSchemaEntry('cases.update'),
	'contacts.accounts.link': espocrmSchemaEntry('contacts.accounts.link'),
	'contacts.accounts.list': espocrmSchemaEntry('contacts.accounts.list'),
	'contacts.accounts.unlink': espocrmSchemaEntry('contacts.accounts.unlink'),
	'contacts.calls.link': espocrmSchemaEntry('contacts.calls.link'),
	'contacts.calls.list': espocrmSchemaEntry('contacts.calls.list'),
	'contacts.calls.unlink': espocrmSchemaEntry('contacts.calls.unlink'),
	'contacts.cases.link': espocrmSchemaEntry('contacts.cases.link'),
	'contacts.cases.list': espocrmSchemaEntry('contacts.cases.list'),
	'contacts.cases.unlink': espocrmSchemaEntry('contacts.cases.unlink'),
	'contacts.casesPrimary.link': espocrmSchemaEntry(
		'contacts.casesPrimary.link',
	),
	'contacts.casesPrimary.list': espocrmSchemaEntry(
		'contacts.casesPrimary.list',
	),
	'contacts.casesPrimary.unlink': espocrmSchemaEntry(
		'contacts.casesPrimary.unlink',
	),
	'contacts.create': espocrmSchemaEntry('contacts.create'),
	'contacts.delete': espocrmSchemaEntry('contacts.delete'),
	'contacts.documents.link': espocrmSchemaEntry('contacts.documents.link'),
	'contacts.documents.list': espocrmSchemaEntry('contacts.documents.list'),
	'contacts.documents.unlink': espocrmSchemaEntry('contacts.documents.unlink'),
	'contacts.emails.link': espocrmSchemaEntry('contacts.emails.link'),
	'contacts.emails.list': espocrmSchemaEntry('contacts.emails.list'),
	'contacts.emails.unlink': espocrmSchemaEntry('contacts.emails.unlink'),
	'contacts.get': espocrmSchemaEntry('contacts.get'),
	'contacts.list': espocrmSchemaEntry('contacts.list'),
	'contacts.meetings.link': espocrmSchemaEntry('contacts.meetings.link'),
	'contacts.meetings.list': espocrmSchemaEntry('contacts.meetings.list'),
	'contacts.meetings.unlink': espocrmSchemaEntry('contacts.meetings.unlink'),
	'contacts.opportunities.link': espocrmSchemaEntry(
		'contacts.opportunities.link',
	),
	'contacts.opportunities.list': espocrmSchemaEntry(
		'contacts.opportunities.list',
	),
	'contacts.opportunities.unlink': espocrmSchemaEntry(
		'contacts.opportunities.unlink',
	),
	'contacts.opportunitiesPrimary.link': espocrmSchemaEntry(
		'contacts.opportunitiesPrimary.link',
	),
	'contacts.opportunitiesPrimary.list': espocrmSchemaEntry(
		'contacts.opportunitiesPrimary.list',
	),
	'contacts.opportunitiesPrimary.unlink': espocrmSchemaEntry(
		'contacts.opportunitiesPrimary.unlink',
	),
	'contacts.targetLists.link': espocrmSchemaEntry('contacts.targetLists.link'),
	'contacts.targetLists.list': espocrmSchemaEntry('contacts.targetLists.list'),
	'contacts.targetLists.unlink': espocrmSchemaEntry(
		'contacts.targetLists.unlink',
	),
	'contacts.tasks.link': espocrmSchemaEntry('contacts.tasks.link'),
	'contacts.tasks.list': espocrmSchemaEntry('contacts.tasks.list'),
	'contacts.tasks.unlink': espocrmSchemaEntry('contacts.tasks.unlink'),
	'contacts.tasksPrimary.link': espocrmSchemaEntry(
		'contacts.tasksPrimary.link',
	),
	'contacts.tasksPrimary.list': espocrmSchemaEntry(
		'contacts.tasksPrimary.list',
	),
	'contacts.tasksPrimary.unlink': espocrmSchemaEntry(
		'contacts.tasksPrimary.unlink',
	),
	'contacts.teams.link': espocrmSchemaEntry('contacts.teams.link'),
	'contacts.teams.list': espocrmSchemaEntry('contacts.teams.list'),
	'contacts.teams.unlink': espocrmSchemaEntry('contacts.teams.unlink'),
	'contacts.update': espocrmSchemaEntry('contacts.update'),
	'documents.accounts.link': espocrmSchemaEntry('documents.accounts.link'),
	'documents.accounts.list': espocrmSchemaEntry('documents.accounts.list'),
	'documents.accounts.unlink': espocrmSchemaEntry('documents.accounts.unlink'),
	'documents.contacts.link': espocrmSchemaEntry('documents.contacts.link'),
	'documents.contacts.list': espocrmSchemaEntry('documents.contacts.list'),
	'documents.contacts.unlink': espocrmSchemaEntry('documents.contacts.unlink'),
	'documents.create': espocrmSchemaEntry('documents.create'),
	'documents.delete': espocrmSchemaEntry('documents.delete'),
	'documents.get': espocrmSchemaEntry('documents.get'),
	'documents.leads.link': espocrmSchemaEntry('documents.leads.link'),
	'documents.leads.list': espocrmSchemaEntry('documents.leads.list'),
	'documents.leads.unlink': espocrmSchemaEntry('documents.leads.unlink'),
	'documents.list': espocrmSchemaEntry('documents.list'),
	'documents.opportunities.link': espocrmSchemaEntry(
		'documents.opportunities.link',
	),
	'documents.opportunities.list': espocrmSchemaEntry(
		'documents.opportunities.list',
	),
	'documents.opportunities.unlink': espocrmSchemaEntry(
		'documents.opportunities.unlink',
	),
	'documents.teams.link': espocrmSchemaEntry('documents.teams.link'),
	'documents.teams.list': espocrmSchemaEntry('documents.teams.list'),
	'documents.teams.unlink': espocrmSchemaEntry('documents.teams.unlink'),
	'documents.update': espocrmSchemaEntry('documents.update'),
	'emails.assignedUsers.link': espocrmSchemaEntry('emails.assignedUsers.link'),
	'emails.assignedUsers.list': espocrmSchemaEntry('emails.assignedUsers.list'),
	'emails.assignedUsers.unlink': espocrmSchemaEntry(
		'emails.assignedUsers.unlink',
	),
	'emails.create': espocrmSchemaEntry('emails.create'),
	'emails.delete': espocrmSchemaEntry('emails.delete'),
	'emails.get': espocrmSchemaEntry('emails.get'),
	'emails.list': espocrmSchemaEntry('emails.list'),
	'emails.replies.link': espocrmSchemaEntry('emails.replies.link'),
	'emails.replies.list': espocrmSchemaEntry('emails.replies.list'),
	'emails.replies.unlink': espocrmSchemaEntry('emails.replies.unlink'),
	'emails.tasks.link': espocrmSchemaEntry('emails.tasks.link'),
	'emails.tasks.list': espocrmSchemaEntry('emails.tasks.list'),
	'emails.tasks.unlink': espocrmSchemaEntry('emails.tasks.unlink'),
	'emails.teams.link': espocrmSchemaEntry('emails.teams.link'),
	'emails.teams.list': espocrmSchemaEntry('emails.teams.list'),
	'emails.teams.unlink': espocrmSchemaEntry('emails.teams.unlink'),
	'emails.update': espocrmSchemaEntry('emails.update'),
	'emails.users.link': espocrmSchemaEntry('emails.users.link'),
	'emails.users.list': espocrmSchemaEntry('emails.users.list'),
	'emails.users.unlink': espocrmSchemaEntry('emails.users.unlink'),
	'knowledgeBaseArticles.cases.link': espocrmSchemaEntry(
		'knowledgeBaseArticles.cases.link',
	),
	'knowledgeBaseArticles.cases.list': espocrmSchemaEntry(
		'knowledgeBaseArticles.cases.list',
	),
	'knowledgeBaseArticles.cases.unlink': espocrmSchemaEntry(
		'knowledgeBaseArticles.cases.unlink',
	),
	'knowledgeBaseArticles.create': espocrmSchemaEntry(
		'knowledgeBaseArticles.create',
	),
	'knowledgeBaseArticles.delete': espocrmSchemaEntry(
		'knowledgeBaseArticles.delete',
	),
	'knowledgeBaseArticles.get': espocrmSchemaEntry('knowledgeBaseArticles.get'),
	'knowledgeBaseArticles.list': espocrmSchemaEntry(
		'knowledgeBaseArticles.list',
	),
	'knowledgeBaseArticles.teams.link': espocrmSchemaEntry(
		'knowledgeBaseArticles.teams.link',
	),
	'knowledgeBaseArticles.teams.list': espocrmSchemaEntry(
		'knowledgeBaseArticles.teams.list',
	),
	'knowledgeBaseArticles.teams.unlink': espocrmSchemaEntry(
		'knowledgeBaseArticles.teams.unlink',
	),
	'knowledgeBaseArticles.update': espocrmSchemaEntry(
		'knowledgeBaseArticles.update',
	),
	'leads.calls.link': espocrmSchemaEntry('leads.calls.link'),
	'leads.calls.list': espocrmSchemaEntry('leads.calls.list'),
	'leads.calls.unlink': espocrmSchemaEntry('leads.calls.unlink'),
	'leads.cases.link': espocrmSchemaEntry('leads.cases.link'),
	'leads.cases.list': espocrmSchemaEntry('leads.cases.list'),
	'leads.cases.unlink': espocrmSchemaEntry('leads.cases.unlink'),
	'leads.create': espocrmSchemaEntry('leads.create'),
	'leads.delete': espocrmSchemaEntry('leads.delete'),
	'leads.documents.link': espocrmSchemaEntry('leads.documents.link'),
	'leads.documents.list': espocrmSchemaEntry('leads.documents.list'),
	'leads.documents.unlink': espocrmSchemaEntry('leads.documents.unlink'),
	'leads.emails.link': espocrmSchemaEntry('leads.emails.link'),
	'leads.emails.list': espocrmSchemaEntry('leads.emails.list'),
	'leads.emails.unlink': espocrmSchemaEntry('leads.emails.unlink'),
	'leads.get': espocrmSchemaEntry('leads.get'),
	'leads.list': espocrmSchemaEntry('leads.list'),
	'leads.meetings.link': espocrmSchemaEntry('leads.meetings.link'),
	'leads.meetings.list': espocrmSchemaEntry('leads.meetings.list'),
	'leads.meetings.unlink': espocrmSchemaEntry('leads.meetings.unlink'),
	'leads.targetLists.link': espocrmSchemaEntry('leads.targetLists.link'),
	'leads.targetLists.list': espocrmSchemaEntry('leads.targetLists.list'),
	'leads.targetLists.unlink': espocrmSchemaEntry('leads.targetLists.unlink'),
	'leads.tasks.link': espocrmSchemaEntry('leads.tasks.link'),
	'leads.tasks.list': espocrmSchemaEntry('leads.tasks.list'),
	'leads.tasks.unlink': espocrmSchemaEntry('leads.tasks.unlink'),
	'leads.teams.link': espocrmSchemaEntry('leads.teams.link'),
	'leads.teams.list': espocrmSchemaEntry('leads.teams.list'),
	'leads.teams.unlink': espocrmSchemaEntry('leads.teams.unlink'),
	'leads.update': espocrmSchemaEntry('leads.update'),
	'meetings.contacts.link': espocrmSchemaEntry('meetings.contacts.link'),
	'meetings.contacts.list': espocrmSchemaEntry('meetings.contacts.list'),
	'meetings.contacts.unlink': espocrmSchemaEntry('meetings.contacts.unlink'),
	'meetings.create': espocrmSchemaEntry('meetings.create'),
	'meetings.delete': espocrmSchemaEntry('meetings.delete'),
	'meetings.get': espocrmSchemaEntry('meetings.get'),
	'meetings.leads.link': espocrmSchemaEntry('meetings.leads.link'),
	'meetings.leads.list': espocrmSchemaEntry('meetings.leads.list'),
	'meetings.leads.unlink': espocrmSchemaEntry('meetings.leads.unlink'),
	'meetings.list': espocrmSchemaEntry('meetings.list'),
	'meetings.teams.link': espocrmSchemaEntry('meetings.teams.link'),
	'meetings.teams.list': espocrmSchemaEntry('meetings.teams.list'),
	'meetings.teams.unlink': espocrmSchemaEntry('meetings.teams.unlink'),
	'meetings.update': espocrmSchemaEntry('meetings.update'),
	'meetings.users.link': espocrmSchemaEntry('meetings.users.link'),
	'meetings.users.list': espocrmSchemaEntry('meetings.users.list'),
	'meetings.users.unlink': espocrmSchemaEntry('meetings.users.unlink'),
	'opportunities.calls.link': espocrmSchemaEntry('opportunities.calls.link'),
	'opportunities.calls.list': espocrmSchemaEntry('opportunities.calls.list'),
	'opportunities.calls.unlink': espocrmSchemaEntry(
		'opportunities.calls.unlink',
	),
	'opportunities.contacts.link': espocrmSchemaEntry(
		'opportunities.contacts.link',
	),
	'opportunities.contacts.list': espocrmSchemaEntry(
		'opportunities.contacts.list',
	),
	'opportunities.contacts.unlink': espocrmSchemaEntry(
		'opportunities.contacts.unlink',
	),
	'opportunities.create': espocrmSchemaEntry('opportunities.create'),
	'opportunities.delete': espocrmSchemaEntry('opportunities.delete'),
	'opportunities.documents.link': espocrmSchemaEntry(
		'opportunities.documents.link',
	),
	'opportunities.documents.list': espocrmSchemaEntry(
		'opportunities.documents.list',
	),
	'opportunities.documents.unlink': espocrmSchemaEntry(
		'opportunities.documents.unlink',
	),
	'opportunities.emails.link': espocrmSchemaEntry('opportunities.emails.link'),
	'opportunities.emails.list': espocrmSchemaEntry('opportunities.emails.list'),
	'opportunities.emails.unlink': espocrmSchemaEntry(
		'opportunities.emails.unlink',
	),
	'opportunities.get': espocrmSchemaEntry('opportunities.get'),
	'opportunities.list': espocrmSchemaEntry('opportunities.list'),
	'opportunities.meetings.link': espocrmSchemaEntry(
		'opportunities.meetings.link',
	),
	'opportunities.meetings.list': espocrmSchemaEntry(
		'opportunities.meetings.list',
	),
	'opportunities.meetings.unlink': espocrmSchemaEntry(
		'opportunities.meetings.unlink',
	),
	'opportunities.tasks.link': espocrmSchemaEntry('opportunities.tasks.link'),
	'opportunities.tasks.list': espocrmSchemaEntry('opportunities.tasks.list'),
	'opportunities.tasks.unlink': espocrmSchemaEntry(
		'opportunities.tasks.unlink',
	),
	'opportunities.teams.link': espocrmSchemaEntry('opportunities.teams.link'),
	'opportunities.teams.list': espocrmSchemaEntry('opportunities.teams.list'),
	'opportunities.teams.unlink': espocrmSchemaEntry(
		'opportunities.teams.unlink',
	),
	'opportunities.update': espocrmSchemaEntry('opportunities.update'),
	'targetLists.accounts.link': espocrmSchemaEntry('targetLists.accounts.link'),
	'targetLists.accounts.list': espocrmSchemaEntry('targetLists.accounts.list'),
	'targetLists.accounts.unlink': espocrmSchemaEntry(
		'targetLists.accounts.unlink',
	),
	'targetLists.campaigns.link': espocrmSchemaEntry(
		'targetLists.campaigns.link',
	),
	'targetLists.campaigns.list': espocrmSchemaEntry(
		'targetLists.campaigns.list',
	),
	'targetLists.campaigns.unlink': espocrmSchemaEntry(
		'targetLists.campaigns.unlink',
	),
	'targetLists.campaignsExcluding.link': espocrmSchemaEntry(
		'targetLists.campaignsExcluding.link',
	),
	'targetLists.campaignsExcluding.list': espocrmSchemaEntry(
		'targetLists.campaignsExcluding.list',
	),
	'targetLists.campaignsExcluding.unlink': espocrmSchemaEntry(
		'targetLists.campaignsExcluding.unlink',
	),
	'targetLists.contacts.link': espocrmSchemaEntry('targetLists.contacts.link'),
	'targetLists.contacts.list': espocrmSchemaEntry('targetLists.contacts.list'),
	'targetLists.contacts.unlink': espocrmSchemaEntry(
		'targetLists.contacts.unlink',
	),
	'targetLists.create': espocrmSchemaEntry('targetLists.create'),
	'targetLists.delete': espocrmSchemaEntry('targetLists.delete'),
	'targetLists.get': espocrmSchemaEntry('targetLists.get'),
	'targetLists.leads.link': espocrmSchemaEntry('targetLists.leads.link'),
	'targetLists.leads.list': espocrmSchemaEntry('targetLists.leads.list'),
	'targetLists.leads.unlink': espocrmSchemaEntry('targetLists.leads.unlink'),
	'targetLists.list': espocrmSchemaEntry('targetLists.list'),
	'targetLists.teams.link': espocrmSchemaEntry('targetLists.teams.link'),
	'targetLists.teams.list': espocrmSchemaEntry('targetLists.teams.list'),
	'targetLists.teams.unlink': espocrmSchemaEntry('targetLists.teams.unlink'),
	'targetLists.update': espocrmSchemaEntry('targetLists.update'),
	'targetLists.users.link': espocrmSchemaEntry('targetLists.users.link'),
	'targetLists.users.list': espocrmSchemaEntry('targetLists.users.list'),
	'targetLists.users.unlink': espocrmSchemaEntry('targetLists.users.unlink'),
	'tasks.collaborators.link': espocrmSchemaEntry('tasks.collaborators.link'),
	'tasks.collaborators.list': espocrmSchemaEntry('tasks.collaborators.list'),
	'tasks.collaborators.unlink': espocrmSchemaEntry(
		'tasks.collaborators.unlink',
	),
	'tasks.create': espocrmSchemaEntry('tasks.create'),
	'tasks.delete': espocrmSchemaEntry('tasks.delete'),
	'tasks.get': espocrmSchemaEntry('tasks.get'),
	'tasks.list': espocrmSchemaEntry('tasks.list'),
	'tasks.teams.link': espocrmSchemaEntry('tasks.teams.link'),
	'tasks.teams.list': espocrmSchemaEntry('tasks.teams.list'),
	'tasks.teams.unlink': espocrmSchemaEntry('tasks.teams.unlink'),
	'tasks.update': espocrmSchemaEntry('tasks.update'),
	'teams.get': espocrmSchemaEntry('teams.get'),
	'teams.list': espocrmSchemaEntry('teams.list'),
	'users.accounts.link': espocrmSchemaEntry('users.accounts.link'),
	'users.accounts.list': espocrmSchemaEntry('users.accounts.list'),
	'users.accounts.unlink': espocrmSchemaEntry('users.accounts.unlink'),
	'users.calls.link': espocrmSchemaEntry('users.calls.link'),
	'users.calls.list': espocrmSchemaEntry('users.calls.list'),
	'users.calls.unlink': espocrmSchemaEntry('users.calls.unlink'),
	'users.emails.link': espocrmSchemaEntry('users.emails.link'),
	'users.emails.list': espocrmSchemaEntry('users.emails.list'),
	'users.emails.unlink': espocrmSchemaEntry('users.emails.unlink'),
	'users.get': espocrmSchemaEntry('users.get'),
	'users.list': espocrmSchemaEntry('users.list'),
	'users.meetings.link': espocrmSchemaEntry('users.meetings.link'),
	'users.meetings.list': espocrmSchemaEntry('users.meetings.list'),
	'users.meetings.unlink': espocrmSchemaEntry('users.meetings.unlink'),
	'users.targetLists.link': espocrmSchemaEntry('users.targetLists.link'),
	'users.targetLists.list': espocrmSchemaEntry('users.targetLists.list'),
	'users.targetLists.unlink': espocrmSchemaEntry('users.targetLists.unlink'),
	'users.tasks.link': espocrmSchemaEntry('users.tasks.link'),
	'users.tasks.list': espocrmSchemaEntry('users.tasks.list'),
	'users.tasks.unlink': espocrmSchemaEntry('users.tasks.unlink'),
	'users.teams.link': espocrmSchemaEntry('users.teams.link'),
	'users.teams.list': espocrmSchemaEntry('users.teams.list'),
	'users.teams.unlink': espocrmSchemaEntry('users.teams.unlink'),
	'users.update': espocrmSchemaEntry('users.update'),
} satisfies RequiredPluginEndpointSchemas<typeof espocrmEndpointsNested>;

export const espocrmEndpointMeta = {
	'accounts.calls.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the calls relationship of this Account record.',
	},
	'accounts.calls.list': {
		riskLevel: 'read',
		description:
			'List calls linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.calls.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the calls relationship of this Account record.',
	},
	'accounts.callsPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the callsPrimary relationship of this Account record.',
	},
	'accounts.callsPrimary.list': {
		riskLevel: 'read',
		description:
			'List callsPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.callsPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the callsPrimary relationship of this Account record.',
	},
	'accounts.cases.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the cases relationship of this Account record.',
	},
	'accounts.cases.list': {
		riskLevel: 'read',
		description:
			'List cases linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.cases.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the cases relationship of this Account record.',
	},
	'accounts.contacts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the contacts relationship of this Account record.',
	},
	'accounts.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this Account record.',
	},
	'accounts.contactsPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the contactsPrimary relationship of this Account record.',
	},
	'accounts.contactsPrimary.list': {
		riskLevel: 'read',
		description:
			'List contactsPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.contactsPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contactsPrimary relationship of this Account record.',
	},
	'accounts.create': {
		riskLevel: 'destructive',
		description:
			'Create an Account record with the writable fields available to the connected API user.',
	},
	'accounts.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Account record by ID.',
	},
	'accounts.documents.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the documents relationship of this Account record.',
	},
	'accounts.documents.list': {
		riskLevel: 'read',
		description:
			'List documents linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.documents.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the documents relationship of this Account record.',
	},
	'accounts.emails.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the emails relationship of this Account record.',
	},
	'accounts.emails.list': {
		riskLevel: 'read',
		description:
			'List emails linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.emails.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the emails relationship of this Account record.',
	},
	'accounts.emailsPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the emailsPrimary relationship of this Account record.',
	},
	'accounts.emailsPrimary.list': {
		riskLevel: 'read',
		description:
			'List emailsPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.emailsPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the emailsPrimary relationship of this Account record.',
	},
	'accounts.get': {
		riskLevel: 'read',
		description: 'Read an existing Account record by its EspoCRM ID.',
	},
	'accounts.list': {
		riskLevel: 'read',
		description: 'List accounts. Use offset and maxSize to select a page.',
	},
	'accounts.meetings.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the meetings relationship of this Account record.',
	},
	'accounts.meetings.list': {
		riskLevel: 'read',
		description:
			'List meetings linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.meetings.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the meetings relationship of this Account record.',
	},
	'accounts.meetingsPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the meetingsPrimary relationship of this Account record.',
	},
	'accounts.meetingsPrimary.list': {
		riskLevel: 'read',
		description:
			'List meetingsPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.meetingsPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the meetingsPrimary relationship of this Account record.',
	},
	'accounts.opportunities.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the opportunities relationship of this Account record.',
	},
	'accounts.opportunities.list': {
		riskLevel: 'read',
		description:
			'List opportunities linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.opportunities.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the opportunities relationship of this Account record.',
	},
	'accounts.portalUsers.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the portalUsers relationship of this Account record.',
	},
	'accounts.portalUsers.list': {
		riskLevel: 'read',
		description:
			'List portalUsers linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.portalUsers.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the portalUsers relationship of this Account record.',
	},
	'accounts.targetLists.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the targetLists relationship of this Account record.',
	},
	'accounts.targetLists.list': {
		riskLevel: 'read',
		description:
			'List targetLists linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.targetLists.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the targetLists relationship of this Account record.',
	},
	'accounts.tasks.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the tasks relationship of this Account record.',
	},
	'accounts.tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.tasks.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasks relationship of this Account record.',
	},
	'accounts.tasksPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the tasksPrimary relationship of this Account record.',
	},
	'accounts.tasksPrimary.list': {
		riskLevel: 'read',
		description:
			'List tasksPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.tasksPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasksPrimary relationship of this Account record.',
	},
	'accounts.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Account record.',
	},
	'accounts.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'accounts.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Account record.',
	},
	'accounts.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Account record.',
	},
	'calls.contacts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the contacts relationship of this Call record.',
	},
	'calls.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'calls.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this Call record.',
	},
	'calls.create': {
		riskLevel: 'destructive',
		description:
			'Create an Call record with the writable fields available to the connected API user.',
	},
	'calls.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Call record by ID.',
	},
	'calls.get': {
		riskLevel: 'read',
		description: 'Read an existing Call record by its EspoCRM ID.',
	},
	'calls.leads.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the leads relationship of this Call record.',
	},
	'calls.leads.list': {
		riskLevel: 'read',
		description:
			'List leads linked to the record. Use offset and maxSize to select a page.',
	},
	'calls.leads.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the leads relationship of this Call record.',
	},
	'calls.list': {
		riskLevel: 'read',
		description: 'List calls. Use offset and maxSize to select a page.',
	},
	'calls.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Call record.',
	},
	'calls.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'calls.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Call record.',
	},
	'calls.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Call record.',
	},
	'calls.users.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the users relationship of this Call record.',
	},
	'calls.users.list': {
		riskLevel: 'read',
		description:
			'List users linked to the record. Use offset and maxSize to select a page.',
	},
	'calls.users.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the users relationship of this Call record.',
	},
	'campaigns.accounts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the accounts relationship of this Campaign record.',
	},
	'campaigns.accounts.list': {
		riskLevel: 'read',
		description:
			'List accounts linked to the record. Use offset and maxSize to select a page.',
	},
	'campaigns.accounts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the accounts relationship of this Campaign record.',
	},
	'campaigns.contacts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the contacts relationship of this Campaign record.',
	},
	'campaigns.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'campaigns.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this Campaign record.',
	},
	'campaigns.create': {
		riskLevel: 'destructive',
		description:
			'Create an Campaign record with the writable fields available to the connected API user.',
	},
	'campaigns.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Campaign record by ID.',
	},
	'campaigns.excludingTargetLists.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the excludingTargetLists relationship of this Campaign record.',
	},
	'campaigns.excludingTargetLists.list': {
		riskLevel: 'read',
		description:
			'List excludingTargetLists linked to the record. Use offset and maxSize to select a page.',
	},
	'campaigns.excludingTargetLists.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the excludingTargetLists relationship of this Campaign record.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'Read an existing Campaign record by its EspoCRM ID.',
	},
	'campaigns.leads.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the leads relationship of this Campaign record.',
	},
	'campaigns.leads.list': {
		riskLevel: 'read',
		description:
			'List leads linked to the record. Use offset and maxSize to select a page.',
	},
	'campaigns.leads.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the leads relationship of this Campaign record.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description: 'List campaigns. Use offset and maxSize to select a page.',
	},
	'campaigns.opportunities.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the opportunities relationship of this Campaign record.',
	},
	'campaigns.opportunities.list': {
		riskLevel: 'read',
		description:
			'List opportunities linked to the record. Use offset and maxSize to select a page.',
	},
	'campaigns.opportunities.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the opportunities relationship of this Campaign record.',
	},
	'campaigns.targetLists.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the targetLists relationship of this Campaign record.',
	},
	'campaigns.targetLists.list': {
		riskLevel: 'read',
		description:
			'List targetLists linked to the record. Use offset and maxSize to select a page.',
	},
	'campaigns.targetLists.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the targetLists relationship of this Campaign record.',
	},
	'campaigns.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Campaign record.',
	},
	'campaigns.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'campaigns.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Campaign record.',
	},
	'campaigns.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Campaign record.',
	},
	'cases.articles.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the articles relationship of this Case record.',
	},
	'cases.articles.list': {
		riskLevel: 'read',
		description:
			'List articles linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.articles.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the articles relationship of this Case record.',
	},
	'cases.calls.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the calls relationship of this Case record.',
	},
	'cases.calls.list': {
		riskLevel: 'read',
		description:
			'List calls linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.calls.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the calls relationship of this Case record.',
	},
	'cases.collaborators.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the collaborators relationship of this Case record.',
	},
	'cases.collaborators.list': {
		riskLevel: 'read',
		description:
			'List collaborators linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.collaborators.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the collaborators relationship of this Case record.',
	},
	'cases.contacts.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the contacts relationship of this Case record.',
	},
	'cases.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this Case record.',
	},
	'cases.create': {
		riskLevel: 'write',
		description:
			'Create an Case record with the writable fields available to the connected API user.',
	},
	'cases.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Case record by ID.',
	},
	'cases.emails.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the emails relationship of this Case record.',
	},
	'cases.emails.list': {
		riskLevel: 'read',
		description:
			'List emails linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.emails.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the emails relationship of this Case record.',
	},
	'cases.get': {
		riskLevel: 'read',
		description: 'Read an existing Case record by its EspoCRM ID.',
	},
	'cases.list': {
		riskLevel: 'read',
		description: 'List cases. Use offset and maxSize to select a page.',
	},
	'cases.meetings.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the meetings relationship of this Case record.',
	},
	'cases.meetings.list': {
		riskLevel: 'read',
		description:
			'List meetings linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.meetings.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the meetings relationship of this Case record.',
	},
	'cases.tasks.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the tasks relationship of this Case record.',
	},
	'cases.tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.tasks.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasks relationship of this Case record.',
	},
	'cases.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Case record.',
	},
	'cases.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'cases.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Case record.',
	},
	'cases.update': {
		riskLevel: 'write',
		description: 'Update supplied fields on an existing Case record.',
	},
	'contacts.accounts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the accounts relationship of this Contact record.',
	},
	'contacts.accounts.list': {
		riskLevel: 'read',
		description:
			'List accounts linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.accounts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the accounts relationship of this Contact record.',
	},
	'contacts.calls.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the calls relationship of this Contact record.',
	},
	'contacts.calls.list': {
		riskLevel: 'read',
		description:
			'List calls linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.calls.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the calls relationship of this Contact record.',
	},
	'contacts.cases.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the cases relationship of this Contact record.',
	},
	'contacts.cases.list': {
		riskLevel: 'read',
		description:
			'List cases linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.cases.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the cases relationship of this Contact record.',
	},
	'contacts.casesPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the casesPrimary relationship of this Contact record.',
	},
	'contacts.casesPrimary.list': {
		riskLevel: 'read',
		description:
			'List casesPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.casesPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the casesPrimary relationship of this Contact record.',
	},
	'contacts.create': {
		riskLevel: 'destructive',
		description:
			'Create an Contact record with the writable fields available to the connected API user.',
	},
	'contacts.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Contact record by ID.',
	},
	'contacts.documents.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the documents relationship of this Contact record.',
	},
	'contacts.documents.list': {
		riskLevel: 'read',
		description:
			'List documents linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.documents.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the documents relationship of this Contact record.',
	},
	'contacts.emails.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the emails relationship of this Contact record.',
	},
	'contacts.emails.list': {
		riskLevel: 'read',
		description:
			'List emails linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.emails.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the emails relationship of this Contact record.',
	},
	'contacts.get': {
		riskLevel: 'read',
		description: 'Read an existing Contact record by its EspoCRM ID.',
	},
	'contacts.list': {
		riskLevel: 'read',
		description: 'List contacts. Use offset and maxSize to select a page.',
	},
	'contacts.meetings.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the meetings relationship of this Contact record.',
	},
	'contacts.meetings.list': {
		riskLevel: 'read',
		description:
			'List meetings linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.meetings.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the meetings relationship of this Contact record.',
	},
	'contacts.opportunities.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the opportunities relationship of this Contact record.',
	},
	'contacts.opportunities.list': {
		riskLevel: 'read',
		description:
			'List opportunities linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.opportunities.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the opportunities relationship of this Contact record.',
	},
	'contacts.opportunitiesPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the opportunitiesPrimary relationship of this Contact record.',
	},
	'contacts.opportunitiesPrimary.list': {
		riskLevel: 'read',
		description:
			'List opportunitiesPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.opportunitiesPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the opportunitiesPrimary relationship of this Contact record.',
	},
	'contacts.targetLists.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the targetLists relationship of this Contact record.',
	},
	'contacts.targetLists.list': {
		riskLevel: 'read',
		description:
			'List targetLists linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.targetLists.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the targetLists relationship of this Contact record.',
	},
	'contacts.tasks.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the tasks relationship of this Contact record.',
	},
	'contacts.tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.tasks.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasks relationship of this Contact record.',
	},
	'contacts.tasksPrimary.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the tasksPrimary relationship of this Contact record.',
	},
	'contacts.tasksPrimary.list': {
		riskLevel: 'read',
		description:
			'List tasksPrimary linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.tasksPrimary.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasksPrimary relationship of this Contact record.',
	},
	'contacts.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Contact record.',
	},
	'contacts.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'contacts.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Contact record.',
	},
	'contacts.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Contact record.',
	},
	'documents.accounts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the accounts relationship of this Document record.',
	},
	'documents.accounts.list': {
		riskLevel: 'read',
		description:
			'List accounts linked to the record. Use offset and maxSize to select a page.',
	},
	'documents.accounts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the accounts relationship of this Document record.',
	},
	'documents.contacts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the contacts relationship of this Document record.',
	},
	'documents.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'documents.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this Document record.',
	},
	'documents.create': {
		riskLevel: 'destructive',
		description:
			'Create an Document record with the writable fields available to the connected API user.',
	},
	'documents.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Document record by ID.',
	},
	'documents.get': {
		riskLevel: 'read',
		description: 'Read an existing Document record by its EspoCRM ID.',
	},
	'documents.leads.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the leads relationship of this Document record.',
	},
	'documents.leads.list': {
		riskLevel: 'read',
		description:
			'List leads linked to the record. Use offset and maxSize to select a page.',
	},
	'documents.leads.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the leads relationship of this Document record.',
	},
	'documents.list': {
		riskLevel: 'read',
		description: 'List documents. Use offset and maxSize to select a page.',
	},
	'documents.opportunities.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the opportunities relationship of this Document record.',
	},
	'documents.opportunities.list': {
		riskLevel: 'read',
		description:
			'List opportunities linked to the record. Use offset and maxSize to select a page.',
	},
	'documents.opportunities.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the opportunities relationship of this Document record.',
	},
	'documents.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Document record.',
	},
	'documents.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'documents.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Document record.',
	},
	'documents.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Document record.',
	},
	'emails.assignedUsers.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the assignedUsers relationship of this Email record.',
	},
	'emails.assignedUsers.list': {
		riskLevel: 'read',
		description:
			'List assignedUsers linked to the record. Use offset and maxSize to select a page.',
	},
	'emails.assignedUsers.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the assignedUsers relationship of this Email record.',
	},
	'emails.create': {
		riskLevel: 'destructive',
		description:
			'Create an Email record with the writable fields available to the connected API user.',
	},
	'emails.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Email record by ID.',
	},
	'emails.get': {
		riskLevel: 'read',
		description: 'Read an existing Email record by its EspoCRM ID.',
	},
	'emails.list': {
		riskLevel: 'read',
		description: 'List emails. Use offset and maxSize to select a page.',
	},
	'emails.replies.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the replies relationship of this Email record.',
	},
	'emails.replies.list': {
		riskLevel: 'read',
		description:
			'List replies linked to the record. Use offset and maxSize to select a page.',
	},
	'emails.replies.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the replies relationship of this Email record.',
	},
	'emails.tasks.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the tasks relationship of this Email record.',
	},
	'emails.tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks linked to the record. Use offset and maxSize to select a page.',
	},
	'emails.tasks.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasks relationship of this Email record.',
	},
	'emails.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Email record.',
	},
	'emails.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'emails.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Email record.',
	},
	'emails.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Email record.',
	},
	'emails.users.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the users relationship of this Email record.',
	},
	'emails.users.list': {
		riskLevel: 'read',
		description:
			'List users linked to the record. Use offset and maxSize to select a page.',
	},
	'emails.users.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the users relationship of this Email record.',
	},
	'knowledgeBaseArticles.cases.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the cases relationship of this KnowledgeBaseArticle record.',
	},
	'knowledgeBaseArticles.cases.list': {
		riskLevel: 'read',
		description:
			'List cases linked to the record. Use offset and maxSize to select a page.',
	},
	'knowledgeBaseArticles.cases.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the cases relationship of this KnowledgeBaseArticle record.',
	},
	'knowledgeBaseArticles.create': {
		riskLevel: 'destructive',
		description:
			'Create an KnowledgeBaseArticle record with the writable fields available to the connected API user.',
	},
	'knowledgeBaseArticles.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing KnowledgeBaseArticle record by ID.',
	},
	'knowledgeBaseArticles.get': {
		riskLevel: 'read',
		description:
			'Read an existing KnowledgeBaseArticle record by its EspoCRM ID.',
	},
	'knowledgeBaseArticles.list': {
		riskLevel: 'read',
		description:
			'List knowledgeBaseArticles. Use offset and maxSize to select a page.',
	},
	'knowledgeBaseArticles.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this KnowledgeBaseArticle record.',
	},
	'knowledgeBaseArticles.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'knowledgeBaseArticles.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this KnowledgeBaseArticle record.',
	},
	'knowledgeBaseArticles.update': {
		riskLevel: 'destructive',
		description:
			'Update supplied fields on an existing KnowledgeBaseArticle record.',
	},
	'leads.calls.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the calls relationship of this Lead record.',
	},
	'leads.calls.list': {
		riskLevel: 'read',
		description:
			'List calls linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.calls.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the calls relationship of this Lead record.',
	},
	'leads.cases.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the cases relationship of this Lead record.',
	},
	'leads.cases.list': {
		riskLevel: 'read',
		description:
			'List cases linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.cases.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the cases relationship of this Lead record.',
	},
	'leads.create': {
		riskLevel: 'destructive',
		description:
			'Create an Lead record with the writable fields available to the connected API user.',
	},
	'leads.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Lead record by ID.',
	},
	'leads.documents.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the documents relationship of this Lead record.',
	},
	'leads.documents.list': {
		riskLevel: 'read',
		description:
			'List documents linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.documents.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the documents relationship of this Lead record.',
	},
	'leads.emails.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the emails relationship of this Lead record.',
	},
	'leads.emails.list': {
		riskLevel: 'read',
		description:
			'List emails linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.emails.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the emails relationship of this Lead record.',
	},
	'leads.get': {
		riskLevel: 'read',
		description: 'Read an existing Lead record by its EspoCRM ID.',
	},
	'leads.list': {
		riskLevel: 'read',
		description: 'List leads. Use offset and maxSize to select a page.',
	},
	'leads.meetings.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the meetings relationship of this Lead record.',
	},
	'leads.meetings.list': {
		riskLevel: 'read',
		description:
			'List meetings linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.meetings.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the meetings relationship of this Lead record.',
	},
	'leads.targetLists.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the targetLists relationship of this Lead record.',
	},
	'leads.targetLists.list': {
		riskLevel: 'read',
		description:
			'List targetLists linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.targetLists.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the targetLists relationship of this Lead record.',
	},
	'leads.tasks.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the tasks relationship of this Lead record.',
	},
	'leads.tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.tasks.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasks relationship of this Lead record.',
	},
	'leads.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Lead record.',
	},
	'leads.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'leads.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Lead record.',
	},
	'leads.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Lead record.',
	},
	'meetings.contacts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the contacts relationship of this Meeting record.',
	},
	'meetings.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'meetings.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this Meeting record.',
	},
	'meetings.create': {
		riskLevel: 'destructive',
		description:
			'Create an Meeting record with the writable fields available to the connected API user.',
	},
	'meetings.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Meeting record by ID.',
	},
	'meetings.get': {
		riskLevel: 'read',
		description: 'Read an existing Meeting record by its EspoCRM ID.',
	},
	'meetings.leads.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the leads relationship of this Meeting record.',
	},
	'meetings.leads.list': {
		riskLevel: 'read',
		description:
			'List leads linked to the record. Use offset and maxSize to select a page.',
	},
	'meetings.leads.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the leads relationship of this Meeting record.',
	},
	'meetings.list': {
		riskLevel: 'read',
		description: 'List meetings. Use offset and maxSize to select a page.',
	},
	'meetings.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Meeting record.',
	},
	'meetings.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'meetings.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Meeting record.',
	},
	'meetings.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Meeting record.',
	},
	'meetings.users.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the users relationship of this Meeting record.',
	},
	'meetings.users.list': {
		riskLevel: 'read',
		description:
			'List users linked to the record. Use offset and maxSize to select a page.',
	},
	'meetings.users.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the users relationship of this Meeting record.',
	},
	'opportunities.calls.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the calls relationship of this Opportunity record.',
	},
	'opportunities.calls.list': {
		riskLevel: 'read',
		description:
			'List calls linked to the record. Use offset and maxSize to select a page.',
	},
	'opportunities.calls.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the calls relationship of this Opportunity record.',
	},
	'opportunities.contacts.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the contacts relationship of this Opportunity record.',
	},
	'opportunities.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'opportunities.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this Opportunity record.',
	},
	'opportunities.create': {
		riskLevel: 'write',
		description:
			'Create an Opportunity record with the writable fields available to the connected API user.',
	},
	'opportunities.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Opportunity record by ID.',
	},
	'opportunities.documents.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the documents relationship of this Opportunity record.',
	},
	'opportunities.documents.list': {
		riskLevel: 'read',
		description:
			'List documents linked to the record. Use offset and maxSize to select a page.',
	},
	'opportunities.documents.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the documents relationship of this Opportunity record.',
	},
	'opportunities.emails.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the emails relationship of this Opportunity record.',
	},
	'opportunities.emails.list': {
		riskLevel: 'read',
		description:
			'List emails linked to the record. Use offset and maxSize to select a page.',
	},
	'opportunities.emails.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the emails relationship of this Opportunity record.',
	},
	'opportunities.get': {
		riskLevel: 'read',
		description: 'Read an existing Opportunity record by its EspoCRM ID.',
	},
	'opportunities.list': {
		riskLevel: 'read',
		description: 'List opportunities. Use offset and maxSize to select a page.',
	},
	'opportunities.meetings.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the meetings relationship of this Opportunity record.',
	},
	'opportunities.meetings.list': {
		riskLevel: 'read',
		description:
			'List meetings linked to the record. Use offset and maxSize to select a page.',
	},
	'opportunities.meetings.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the meetings relationship of this Opportunity record.',
	},
	'opportunities.tasks.link': {
		riskLevel: 'write',
		description:
			'Add existing records on the tasks relationship of this Opportunity record.',
	},
	'opportunities.tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks linked to the record. Use offset and maxSize to select a page.',
	},
	'opportunities.tasks.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasks relationship of this Opportunity record.',
	},
	'opportunities.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Opportunity record.',
	},
	'opportunities.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'opportunities.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Opportunity record.',
	},
	'opportunities.update': {
		riskLevel: 'write',
		description: 'Update supplied fields on an existing Opportunity record.',
	},
	'targetLists.accounts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the accounts relationship of this TargetList record.',
	},
	'targetLists.accounts.list': {
		riskLevel: 'read',
		description:
			'List accounts linked to the record. Use offset and maxSize to select a page.',
	},
	'targetLists.accounts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the accounts relationship of this TargetList record.',
	},
	'targetLists.campaigns.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the campaigns relationship of this TargetList record.',
	},
	'targetLists.campaigns.list': {
		riskLevel: 'read',
		description:
			'List campaigns linked to the record. Use offset and maxSize to select a page.',
	},
	'targetLists.campaigns.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the campaigns relationship of this TargetList record.',
	},
	'targetLists.campaignsExcluding.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the campaignsExcluding relationship of this TargetList record.',
	},
	'targetLists.campaignsExcluding.list': {
		riskLevel: 'read',
		description:
			'List campaignsExcluding linked to the record. Use offset and maxSize to select a page.',
	},
	'targetLists.campaignsExcluding.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the campaignsExcluding relationship of this TargetList record.',
	},
	'targetLists.contacts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the contacts relationship of this TargetList record.',
	},
	'targetLists.contacts.list': {
		riskLevel: 'read',
		description:
			'List contacts linked to the record. Use offset and maxSize to select a page.',
	},
	'targetLists.contacts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the contacts relationship of this TargetList record.',
	},
	'targetLists.create': {
		riskLevel: 'destructive',
		description:
			'Create an TargetList record with the writable fields available to the connected API user.',
	},
	'targetLists.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing TargetList record by ID.',
	},
	'targetLists.get': {
		riskLevel: 'read',
		description: 'Read an existing TargetList record by its EspoCRM ID.',
	},
	'targetLists.leads.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the leads relationship of this TargetList record.',
	},
	'targetLists.leads.list': {
		riskLevel: 'read',
		description:
			'List leads linked to the record. Use offset and maxSize to select a page.',
	},
	'targetLists.leads.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the leads relationship of this TargetList record.',
	},
	'targetLists.list': {
		riskLevel: 'read',
		description: 'List targetLists. Use offset and maxSize to select a page.',
	},
	'targetLists.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this TargetList record.',
	},
	'targetLists.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'targetLists.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this TargetList record.',
	},
	'targetLists.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing TargetList record.',
	},
	'targetLists.users.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the users relationship of this TargetList record.',
	},
	'targetLists.users.list': {
		riskLevel: 'read',
		description:
			'List users linked to the record. Use offset and maxSize to select a page.',
	},
	'targetLists.users.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the users relationship of this TargetList record.',
	},
	'tasks.collaborators.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the collaborators relationship of this Task record.',
	},
	'tasks.collaborators.list': {
		riskLevel: 'read',
		description:
			'List collaborators linked to the record. Use offset and maxSize to select a page.',
	},
	'tasks.collaborators.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the collaborators relationship of this Task record.',
	},
	'tasks.create': {
		riskLevel: 'destructive',
		description:
			'Create an Task record with the writable fields available to the connected API user.',
	},
	'tasks.delete': {
		riskLevel: 'destructive',
		description: 'Delete one existing Task record by ID.',
	},
	'tasks.get': {
		riskLevel: 'read',
		description: 'Read an existing Task record by its EspoCRM ID.',
	},
	'tasks.list': {
		riskLevel: 'read',
		description: 'List tasks. Use offset and maxSize to select a page.',
	},
	'tasks.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this Task record.',
	},
	'tasks.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'tasks.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this Task record.',
	},
	'tasks.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing Task record.',
	},
	'teams.get': {
		riskLevel: 'read',
		description: 'Read an existing Team record by its EspoCRM ID.',
	},
	'teams.list': {
		riskLevel: 'read',
		description: 'List teams. Use offset and maxSize to select a page.',
	},
	'users.accounts.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the accounts relationship of this User record.',
	},
	'users.accounts.list': {
		riskLevel: 'read',
		description:
			'List accounts linked to the record. Use offset and maxSize to select a page.',
	},
	'users.accounts.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the accounts relationship of this User record.',
	},
	'users.calls.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the calls relationship of this User record.',
	},
	'users.calls.list': {
		riskLevel: 'read',
		description:
			'List calls linked to the record. Use offset and maxSize to select a page.',
	},
	'users.calls.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the calls relationship of this User record.',
	},
	'users.emails.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the emails relationship of this User record.',
	},
	'users.emails.list': {
		riskLevel: 'read',
		description:
			'List emails linked to the record. Use offset and maxSize to select a page.',
	},
	'users.emails.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the emails relationship of this User record.',
	},
	'users.get': {
		riskLevel: 'read',
		description: 'Read an existing User record by its EspoCRM ID.',
	},
	'users.list': {
		riskLevel: 'read',
		description: 'List users. Use offset and maxSize to select a page.',
	},
	'users.meetings.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the meetings relationship of this User record.',
	},
	'users.meetings.list': {
		riskLevel: 'read',
		description:
			'List meetings linked to the record. Use offset and maxSize to select a page.',
	},
	'users.meetings.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the meetings relationship of this User record.',
	},
	'users.targetLists.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the targetLists relationship of this User record.',
	},
	'users.targetLists.list': {
		riskLevel: 'read',
		description:
			'List targetLists linked to the record. Use offset and maxSize to select a page.',
	},
	'users.targetLists.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the targetLists relationship of this User record.',
	},
	'users.tasks.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the tasks relationship of this User record.',
	},
	'users.tasks.list': {
		riskLevel: 'read',
		description:
			'List tasks linked to the record. Use offset and maxSize to select a page.',
	},
	'users.tasks.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the tasks relationship of this User record.',
	},
	'users.teams.link': {
		riskLevel: 'destructive',
		description:
			'Add existing records on the teams relationship of this User record.',
	},
	'users.teams.list': {
		riskLevel: 'read',
		description:
			'List teams linked to the record. Use offset and maxSize to select a page.',
	},
	'users.teams.unlink': {
		riskLevel: 'destructive',
		description:
			'Remove existing records on the teams relationship of this User record.',
	},
	'users.update': {
		riskLevel: 'destructive',
		description: 'Update supplied fields on an existing User record.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof espocrmEndpointsNested>;
