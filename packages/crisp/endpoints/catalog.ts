// Generated with endpoints/operation-types.ts from the published Crisp REST reference:
// one entry per operation in crisp-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { crispSchemaEntry } from './openapi-schema';
import { createCrispOperation as op } from './operations';

export const crispEndpointsNested = {
	analytics: {
		generate: {
			create: op('analytics.generate.create'),
		},
	},
	audit: {
		log: {
			create: op('audit.log.create'),
		},
	},
	availability: {
		operators: {
			list: op('availability.operators.list'),
		},
		status: {
			get: op('availability.status.get'),
		},
	},
	bucket: {
		urlGenerate: {
			create: op('bucket.urlGenerate.create'),
		},
	},
	campaigns: {
		template: {
			check: op('campaigns.template.check'),
			create: op('campaigns.template.create'),
			delete: op('campaigns.template.delete'),
			get: op('campaigns.template.get'),
			replace: op('campaigns.template.replace'),
			update: op('campaigns.template.update'),
		},
		templates: {
			list: op('campaigns.templates.list'),
		},
	},
	connect: {
		endpoints: {
			get: op('connect.endpoints.get'),
		},
	},
	conversations: {
		block: {
			get: op('conversations.block.get'),
			update: op('conversations.block.update'),
		},
		browsing: {
			create: op('conversations.browsing.create'),
			list: op('conversations.browsing.list'),
			update: op('conversations.browsing.update'),
		},
		browsingAssist: {
			update: op('conversations.browsingAssist.update'),
		},
		call: {
			create: op('conversations.call.create'),
			delete: op('conversations.call.delete'),
			get: op('conversations.call.get'),
		},
		callSignaling: {
			update: op('conversations.callSignaling.update'),
		},
		check: op('conversations.check'),
		compose: {
			update: op('conversations.compose.update'),
		},
		create: op('conversations.create'),
		delete: op('conversations.delete'),
		delivered: {
			update: op('conversations.delivered.update'),
		},
		events: {
			list: op('conversations.events.list'),
		},
		feedback: {
			create: op('conversations.feedback.create'),
		},
		files: {
			list: op('conversations.files.list'),
		},
		get: op('conversations.get'),
		inbox: {
			update: op('conversations.inbox.update'),
		},
		initiate: {
			create: op('conversations.initiate.create'),
		},
		list: op('conversations.list'),
		lock: {
			get: op('conversations.lock.get'),
			update: op('conversations.lock.update'),
		},
		messages: {
			delete: op('conversations.messages.delete'),
			get: op('conversations.messages.get'),
			list: op('conversations.messages.list'),
			send: op('conversations.messages.send'),
			update: op('conversations.messages.update'),
		},
		meta: {
			get: op('conversations.meta.get'),
			update: op('conversations.meta.update'),
		},
		open: {
			update: op('conversations.open.update'),
		},
		original: {
			get: op('conversations.original.get'),
		},
		pages: {
			list: op('conversations.pages.list'),
		},
		participants: {
			get: op('conversations.participants.get'),
			replace: op('conversations.participants.replace'),
		},
		purge: {
			create: op('conversations.purge.create'),
		},
		read: {
			update: op('conversations.read.update'),
		},
		relations: {
			get: op('conversations.relations.get'),
		},
		reminder: {
			create: op('conversations.reminder.create'),
		},
		report: {
			create: op('conversations.report.create'),
		},
		routing: {
			get: op('conversations.routing.get'),
			update: op('conversations.routing.update'),
		},
		state: {
			get: op('conversations.state.get'),
			update: op('conversations.state.update'),
		},
		suggestData: {
			delete: op('conversations.suggestData.delete'),
			list: op('conversations.suggestData.list'),
		},
		suggestSegment: {
			delete: op('conversations.suggestSegment.delete'),
		},
		suggestSegments: {
			list: op('conversations.suggestSegments.list'),
		},
		tool: {
			create: op('conversations.tool.create'),
		},
		transcript: {
			create: op('conversations.transcript.create'),
		},
		unread: {
			update: op('conversations.unread.update'),
		},
		verify: {
			get: op('conversations.verify.get'),
			update: op('conversations.verify.update'),
		},
		verifyIdentity: {
			create: op('conversations.verifyIdentity.create'),
		},
	},
	helpdesk: {
		check: op('helpdesk.check'),
		feedbackList: {
			list: op('helpdesk.feedbackList.list'),
		},
		feedbackRatings: {
			get: op('helpdesk.feedbackRatings.get'),
		},
		get: op('helpdesk.get'),
		locale: {
			check: op('helpdesk.locale.check'),
			create: op('helpdesk.locale.create'),
			delete: op('helpdesk.locale.delete'),
			get: op('helpdesk.locale.get'),
		},
		locales: {
			list: op('helpdesk.locales.list'),
		},
		pageEntity: {
			get: op('helpdesk.pageEntity.get'),
		},
		pageList: {
			list: op('helpdesk.pageList.list'),
		},
		redirection: {
			check: op('helpdesk.redirection.check'),
			create: op('helpdesk.redirection.create'),
			delete: op('helpdesk.redirection.delete'),
			get: op('helpdesk.redirection.get'),
		},
		redirections: {
			list: op('helpdesk.redirections.list'),
		},
		settings: {
			get: op('helpdesk.settings.get'),
			update: op('helpdesk.settings.update'),
		},
		treeAlternates: {
			list: op('helpdesk.treeAlternates.list'),
			update: op('helpdesk.treeAlternates.update'),
		},
		treeContent: {
			get: op('helpdesk.treeContent.get'),
			replace: op('helpdesk.treeContent.replace'),
		},
		treeList: {
			list: op('helpdesk.treeList.list'),
		},
		treeMetadata: {
			get: op('helpdesk.treeMetadata.get'),
			update: op('helpdesk.treeMetadata.update'),
		},
		treePage: {
			get: op('helpdesk.treePage.get'),
		},
		treePath: {
			create: op('helpdesk.treePath.create'),
			delete: op('helpdesk.treePath.delete'),
			get: op('helpdesk.treePath.get'),
			update: op('helpdesk.treePath.update'),
		},
	},
	inbox: {
		check: op('inbox.check'),
		get: op('inbox.get'),
	},
	inboxes: {
		list: {
			list: op('inboxes.list.list'),
		},
	},
	operator: {
		get: op('operator.get'),
	},
	operators: {
		active: {
			list: op('operators.active.list'),
		},
		email: {
			create: op('operators.email.create'),
		},
		list: {
			list: op('operators.list.list'),
		},
	},
	people: {
		check: op('people.check'),
		conversationsList: {
			list: op('people.conversationsList.list'),
		},
		create: op('people.create'),
		data: {
			get: op('people.data.get'),
			replace: op('people.data.replace'),
			update: op('people.data.update'),
		},
		delete: op('people.delete'),
		events: {
			create: op('people.events.create'),
		},
		eventsList: {
			list: op('people.eventsList.list'),
		},
		get: op('people.get'),
		list: op('people.list'),
		replace: op('people.replace'),
		stats: {
			get: op('people.stats.get'),
		},
		subscription: {
			get: op('people.subscription.get'),
			update: op('people.subscription.update'),
		},
		suggestData: {
			delete: op('people.suggestData.delete'),
			list: op('people.suggestData.list'),
		},
		suggestEvent: {
			delete: op('people.suggestEvent.delete'),
		},
		suggestEvents: {
			list: op('people.suggestEvents.list'),
		},
		suggestSegment: {
			delete: op('people.suggestSegment.delete'),
		},
		suggestSegments: {
			list: op('people.suggestSegments.list'),
		},
		update: op('people.update'),
	},
	plans: {
		subscription: {
			get: op('plans.subscription.get'),
		},
	},
	plugin: {
		connectAccount: {
			get: op('plugin.connectAccount.get'),
		},
		connectEndpoints: {
			get: op('plugin.connectEndpoints.get'),
		},
		connectSession: {
			check: op('plugin.connectSession.check'),
		},
		connectWebsitesAll: {
			list: op('plugin.connectWebsitesAll.list'),
		},
		connectWebsitesSince: {
			list: op('plugin.connectWebsitesSince.list'),
		},
	},
	plugins: {
		subscription: {
			get: op('plugins.subscription.get'),
		},
		subscriptionSettings: {
			get: op('plugins.subscriptionSettings.get'),
			replace: op('plugins.subscriptionSettings.replace'),
			update: op('plugins.subscriptionSettings.update'),
		},
	},
	settings: {
		get: op('settings.get'),
		update: op('settings.update'),
	},
	team: {
		check: op('team.check'),
		get: op('team.get'),
	},
	teams: {
		list: {
			list: op('teams.list.list'),
		},
	},
	verify: {
		key: {
			create: op('verify.key.create'),
			get: op('verify.key.get'),
		},
		settings: {
			get: op('verify.settings.get'),
			update: op('verify.settings.update'),
		},
	},
	visitors: {
		count: {
			get: op('visitors.count.get'),
		},
		list: {
			list: op('visitors.list.list'),
		},
		map: {
			get: op('visitors.map.get'),
		},
		token: {
			get: op('visitors.token.get'),
		},
	},
	website: {
		check: op('website.check'),
		get: op('website.get'),
	},
} as const;

export const crispEndpointSchemas = {
	'analytics.generate.create': crispSchemaEntry('analytics.generate.create'),
	'audit.log.create': crispSchemaEntry('audit.log.create'),
	'availability.operators.list': crispSchemaEntry(
		'availability.operators.list',
	),
	'availability.status.get': crispSchemaEntry('availability.status.get'),
	'bucket.urlGenerate.create': crispSchemaEntry('bucket.urlGenerate.create'),
	'campaigns.template.check': crispSchemaEntry('campaigns.template.check'),
	'campaigns.template.create': crispSchemaEntry('campaigns.template.create'),
	'campaigns.template.delete': crispSchemaEntry('campaigns.template.delete'),
	'campaigns.template.get': crispSchemaEntry('campaigns.template.get'),
	'campaigns.template.replace': crispSchemaEntry('campaigns.template.replace'),
	'campaigns.template.update': crispSchemaEntry('campaigns.template.update'),
	'campaigns.templates.list': crispSchemaEntry('campaigns.templates.list'),
	'connect.endpoints.get': crispSchemaEntry('connect.endpoints.get'),
	'conversations.block.get': crispSchemaEntry('conversations.block.get'),
	'conversations.block.update': crispSchemaEntry('conversations.block.update'),
	'conversations.browsing.create': crispSchemaEntry(
		'conversations.browsing.create',
	),
	'conversations.browsing.list': crispSchemaEntry(
		'conversations.browsing.list',
	),
	'conversations.browsing.update': crispSchemaEntry(
		'conversations.browsing.update',
	),
	'conversations.browsingAssist.update': crispSchemaEntry(
		'conversations.browsingAssist.update',
	),
	'conversations.call.create': crispSchemaEntry('conversations.call.create'),
	'conversations.call.delete': crispSchemaEntry('conversations.call.delete'),
	'conversations.call.get': crispSchemaEntry('conversations.call.get'),
	'conversations.callSignaling.update': crispSchemaEntry(
		'conversations.callSignaling.update',
	),
	'conversations.check': crispSchemaEntry('conversations.check'),
	'conversations.compose.update': crispSchemaEntry(
		'conversations.compose.update',
	),
	'conversations.create': crispSchemaEntry('conversations.create'),
	'conversations.delete': crispSchemaEntry('conversations.delete'),
	'conversations.delivered.update': crispSchemaEntry(
		'conversations.delivered.update',
	),
	'conversations.events.list': crispSchemaEntry('conversations.events.list'),
	'conversations.feedback.create': crispSchemaEntry(
		'conversations.feedback.create',
	),
	'conversations.files.list': crispSchemaEntry('conversations.files.list'),
	'conversations.get': crispSchemaEntry('conversations.get'),
	'conversations.inbox.update': crispSchemaEntry('conversations.inbox.update'),
	'conversations.initiate.create': crispSchemaEntry(
		'conversations.initiate.create',
	),
	'conversations.list': crispSchemaEntry('conversations.list'),
	'conversations.lock.get': crispSchemaEntry('conversations.lock.get'),
	'conversations.lock.update': crispSchemaEntry('conversations.lock.update'),
	'conversations.messages.delete': crispSchemaEntry(
		'conversations.messages.delete',
	),
	'conversations.messages.get': crispSchemaEntry('conversations.messages.get'),
	'conversations.messages.list': crispSchemaEntry(
		'conversations.messages.list',
	),
	'conversations.messages.send': crispSchemaEntry(
		'conversations.messages.send',
	),
	'conversations.messages.update': crispSchemaEntry(
		'conversations.messages.update',
	),
	'conversations.meta.get': crispSchemaEntry('conversations.meta.get'),
	'conversations.meta.update': crispSchemaEntry('conversations.meta.update'),
	'conversations.open.update': crispSchemaEntry('conversations.open.update'),
	'conversations.original.get': crispSchemaEntry('conversations.original.get'),
	'conversations.pages.list': crispSchemaEntry('conversations.pages.list'),
	'conversations.participants.get': crispSchemaEntry(
		'conversations.participants.get',
	),
	'conversations.participants.replace': crispSchemaEntry(
		'conversations.participants.replace',
	),
	'conversations.purge.create': crispSchemaEntry('conversations.purge.create'),
	'conversations.read.update': crispSchemaEntry('conversations.read.update'),
	'conversations.relations.get': crispSchemaEntry(
		'conversations.relations.get',
	),
	'conversations.reminder.create': crispSchemaEntry(
		'conversations.reminder.create',
	),
	'conversations.report.create': crispSchemaEntry(
		'conversations.report.create',
	),
	'conversations.routing.get': crispSchemaEntry('conversations.routing.get'),
	'conversations.routing.update': crispSchemaEntry(
		'conversations.routing.update',
	),
	'conversations.state.get': crispSchemaEntry('conversations.state.get'),
	'conversations.state.update': crispSchemaEntry('conversations.state.update'),
	'conversations.suggestData.delete': crispSchemaEntry(
		'conversations.suggestData.delete',
	),
	'conversations.suggestData.list': crispSchemaEntry(
		'conversations.suggestData.list',
	),
	'conversations.suggestSegment.delete': crispSchemaEntry(
		'conversations.suggestSegment.delete',
	),
	'conversations.suggestSegments.list': crispSchemaEntry(
		'conversations.suggestSegments.list',
	),
	'conversations.tool.create': crispSchemaEntry('conversations.tool.create'),
	'conversations.transcript.create': crispSchemaEntry(
		'conversations.transcript.create',
	),
	'conversations.unread.update': crispSchemaEntry(
		'conversations.unread.update',
	),
	'conversations.verify.get': crispSchemaEntry('conversations.verify.get'),
	'conversations.verify.update': crispSchemaEntry(
		'conversations.verify.update',
	),
	'conversations.verifyIdentity.create': crispSchemaEntry(
		'conversations.verifyIdentity.create',
	),
	'helpdesk.check': crispSchemaEntry('helpdesk.check'),
	'helpdesk.feedbackList.list': crispSchemaEntry('helpdesk.feedbackList.list'),
	'helpdesk.feedbackRatings.get': crispSchemaEntry(
		'helpdesk.feedbackRatings.get',
	),
	'helpdesk.get': crispSchemaEntry('helpdesk.get'),
	'helpdesk.locale.check': crispSchemaEntry('helpdesk.locale.check'),
	'helpdesk.locale.create': crispSchemaEntry('helpdesk.locale.create'),
	'helpdesk.locale.delete': crispSchemaEntry('helpdesk.locale.delete'),
	'helpdesk.locale.get': crispSchemaEntry('helpdesk.locale.get'),
	'helpdesk.locales.list': crispSchemaEntry('helpdesk.locales.list'),
	'helpdesk.pageEntity.get': crispSchemaEntry('helpdesk.pageEntity.get'),
	'helpdesk.pageList.list': crispSchemaEntry('helpdesk.pageList.list'),
	'helpdesk.redirection.check': crispSchemaEntry('helpdesk.redirection.check'),
	'helpdesk.redirection.create': crispSchemaEntry(
		'helpdesk.redirection.create',
	),
	'helpdesk.redirection.delete': crispSchemaEntry(
		'helpdesk.redirection.delete',
	),
	'helpdesk.redirection.get': crispSchemaEntry('helpdesk.redirection.get'),
	'helpdesk.redirections.list': crispSchemaEntry('helpdesk.redirections.list'),
	'helpdesk.settings.get': crispSchemaEntry('helpdesk.settings.get'),
	'helpdesk.settings.update': crispSchemaEntry('helpdesk.settings.update'),
	'helpdesk.treeAlternates.list': crispSchemaEntry(
		'helpdesk.treeAlternates.list',
	),
	'helpdesk.treeAlternates.update': crispSchemaEntry(
		'helpdesk.treeAlternates.update',
	),
	'helpdesk.treeContent.get': crispSchemaEntry('helpdesk.treeContent.get'),
	'helpdesk.treeContent.replace': crispSchemaEntry(
		'helpdesk.treeContent.replace',
	),
	'helpdesk.treeList.list': crispSchemaEntry('helpdesk.treeList.list'),
	'helpdesk.treeMetadata.get': crispSchemaEntry('helpdesk.treeMetadata.get'),
	'helpdesk.treeMetadata.update': crispSchemaEntry(
		'helpdesk.treeMetadata.update',
	),
	'helpdesk.treePage.get': crispSchemaEntry('helpdesk.treePage.get'),
	'helpdesk.treePath.create': crispSchemaEntry('helpdesk.treePath.create'),
	'helpdesk.treePath.delete': crispSchemaEntry('helpdesk.treePath.delete'),
	'helpdesk.treePath.get': crispSchemaEntry('helpdesk.treePath.get'),
	'helpdesk.treePath.update': crispSchemaEntry('helpdesk.treePath.update'),
	'inbox.check': crispSchemaEntry('inbox.check'),
	'inbox.get': crispSchemaEntry('inbox.get'),
	'inboxes.list.list': crispSchemaEntry('inboxes.list.list'),
	'operator.get': crispSchemaEntry('operator.get'),
	'operators.active.list': crispSchemaEntry('operators.active.list'),
	'operators.email.create': crispSchemaEntry('operators.email.create'),
	'operators.list.list': crispSchemaEntry('operators.list.list'),
	'people.check': crispSchemaEntry('people.check'),
	'people.conversationsList.list': crispSchemaEntry(
		'people.conversationsList.list',
	),
	'people.create': crispSchemaEntry('people.create'),
	'people.data.get': crispSchemaEntry('people.data.get'),
	'people.data.replace': crispSchemaEntry('people.data.replace'),
	'people.data.update': crispSchemaEntry('people.data.update'),
	'people.delete': crispSchemaEntry('people.delete'),
	'people.events.create': crispSchemaEntry('people.events.create'),
	'people.eventsList.list': crispSchemaEntry('people.eventsList.list'),
	'people.get': crispSchemaEntry('people.get'),
	'people.list': crispSchemaEntry('people.list'),
	'people.replace': crispSchemaEntry('people.replace'),
	'people.stats.get': crispSchemaEntry('people.stats.get'),
	'people.subscription.get': crispSchemaEntry('people.subscription.get'),
	'people.subscription.update': crispSchemaEntry('people.subscription.update'),
	'people.suggestData.delete': crispSchemaEntry('people.suggestData.delete'),
	'people.suggestData.list': crispSchemaEntry('people.suggestData.list'),
	'people.suggestEvent.delete': crispSchemaEntry('people.suggestEvent.delete'),
	'people.suggestEvents.list': crispSchemaEntry('people.suggestEvents.list'),
	'people.suggestSegment.delete': crispSchemaEntry(
		'people.suggestSegment.delete',
	),
	'people.suggestSegments.list': crispSchemaEntry(
		'people.suggestSegments.list',
	),
	'people.update': crispSchemaEntry('people.update'),
	'plans.subscription.get': crispSchemaEntry('plans.subscription.get'),
	'plugin.connectAccount.get': crispSchemaEntry('plugin.connectAccount.get'),
	'plugin.connectEndpoints.get': crispSchemaEntry(
		'plugin.connectEndpoints.get',
	),
	'plugin.connectSession.check': crispSchemaEntry(
		'plugin.connectSession.check',
	),
	'plugin.connectWebsitesAll.list': crispSchemaEntry(
		'plugin.connectWebsitesAll.list',
	),
	'plugin.connectWebsitesSince.list': crispSchemaEntry(
		'plugin.connectWebsitesSince.list',
	),
	'plugins.subscription.get': crispSchemaEntry('plugins.subscription.get'),
	'plugins.subscriptionSettings.get': crispSchemaEntry(
		'plugins.subscriptionSettings.get',
	),
	'plugins.subscriptionSettings.replace': crispSchemaEntry(
		'plugins.subscriptionSettings.replace',
	),
	'plugins.subscriptionSettings.update': crispSchemaEntry(
		'plugins.subscriptionSettings.update',
	),
	'settings.get': crispSchemaEntry('settings.get'),
	'settings.update': crispSchemaEntry('settings.update'),
	'team.check': crispSchemaEntry('team.check'),
	'team.get': crispSchemaEntry('team.get'),
	'teams.list.list': crispSchemaEntry('teams.list.list'),
	'verify.key.create': crispSchemaEntry('verify.key.create'),
	'verify.key.get': crispSchemaEntry('verify.key.get'),
	'verify.settings.get': crispSchemaEntry('verify.settings.get'),
	'verify.settings.update': crispSchemaEntry('verify.settings.update'),
	'visitors.count.get': crispSchemaEntry('visitors.count.get'),
	'visitors.list.list': crispSchemaEntry('visitors.list.list'),
	'visitors.map.get': crispSchemaEntry('visitors.map.get'),
	'visitors.token.get': crispSchemaEntry('visitors.token.get'),
	'website.check': crispSchemaEntry('website.check'),
	'website.get': crispSchemaEntry('website.get'),
} satisfies RequiredPluginEndpointSchemas<typeof crispEndpointsNested>;

export const crispEndpointMeta = {
	'analytics.generate.create': {
		riskLevel: 'read',
		description:
			'Generate Analytics (POST /v1/website/{website_id}/analytics/generate).',
	},
	'audit.log.create': {
		riskLevel: 'write',
		description: 'Create Audit Log (POST /v1/website/{website_id}/audit/log).',
	},
	'availability.operators.list': {
		riskLevel: 'read',
		description: 'List Website Operator Availabilities.',
	},
	'availability.status.get': {
		riskLevel: 'read',
		description: 'Get Website Availability Status.',
	},
	'bucket.urlGenerate.create': {
		riskLevel: 'destructive',
		description: 'Generate Bucket URL.',
	},
	'campaigns.template.check': {
		riskLevel: 'read',
		description: 'Check If Campaign Template Exists.',
	},
	'campaigns.template.create': {
		riskLevel: 'write',
		description: 'Create A New Campaign Template.',
	},
	'campaigns.template.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove A Campaign Template.',
	},
	'campaigns.template.get': {
		riskLevel: 'read',
		description: 'Get A Campaign Template.',
	},
	'campaigns.template.replace': {
		riskLevel: 'write',
		description: 'Save A Campaign Template.',
	},
	'campaigns.template.update': {
		riskLevel: 'write',
		description: 'Update A Campaign Template.',
	},
	'campaigns.templates.list': {
		riskLevel: 'read',
		description: 'List Campaign Templates.',
	},
	'connect.endpoints.get': {
		riskLevel: 'read',
		description: 'Get Website Connect Endpoints.',
	},
	'conversations.block.get': {
		riskLevel: 'read',
		description: 'Get Block Status For Conversation.',
	},
	'conversations.block.update': {
		riskLevel: 'write',
		description: 'Block Incoming Messages For Conversation.',
	},
	'conversations.browsing.create': {
		riskLevel: 'destructive',
		description: 'Initiate Browsing Session For Conversation.',
	},
	'conversations.browsing.list': {
		riskLevel: 'read',
		description: 'List Browsing Sessions For Conversation.',
	},
	'conversations.browsing.update': {
		riskLevel: 'destructive',
		description: 'Send Action To An Existing Browsing Session.',
	},
	'conversations.browsingAssist.update': {
		riskLevel: 'destructive',
		description: 'Assist An Existing Browsing Session.',
	},
	'conversations.call.create': {
		riskLevel: 'destructive',
		description: 'Initiate New Call Session For Conversation.',
	},
	'conversations.call.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Abort Ongoing Call Session For Conversation.',
	},
	'conversations.call.get': {
		riskLevel: 'read',
		description: 'Get Ongoing Call Session For Conversation.',
	},
	'conversations.callSignaling.update': {
		riskLevel: 'destructive',
		description: 'Transmit Signaling On Ongoing Call Session.',
	},
	'conversations.check': {
		riskLevel: 'read',
		description: 'Check If Conversation Exists.',
	},
	'conversations.compose.update': {
		riskLevel: 'destructive',
		description: 'Compose A Message In Conversation.',
	},
	'conversations.create': {
		riskLevel: 'write',
		description: 'Create A New Conversation.',
	},
	'conversations.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove A Conversation.',
	},
	'conversations.delivered.update': {
		riskLevel: 'destructive',
		description: 'Mark Messages As Delivered In Conversation.',
	},
	'conversations.events.list': {
		riskLevel: 'read',
		description: 'List Conversation Events.',
	},
	'conversations.feedback.create': {
		riskLevel: 'destructive',
		description: 'Request User Feedback For Conversation.',
	},
	'conversations.files.list': {
		riskLevel: 'read',
		description: 'List Conversation Files.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description:
			'Get A Conversation (GET /v1/website/{website_id}/conversation/{session_id}).',
	},
	'conversations.inbox.update': {
		riskLevel: 'write',
		description: 'Update Conversation Inbox.',
	},
	'conversations.initiate.create': {
		riskLevel: 'write',
		description: 'Initiate A Conversation With Existing Session.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'List Conversations (GET /v1/website/{website_id}/conversations/{page_number}).',
	},
	'conversations.lock.get': {
		riskLevel: 'read',
		description: 'Get Lock Status For Conversation.',
	},
	'conversations.lock.update': {
		riskLevel: 'write',
		description: 'Lock Or Unlock Conversation.',
	},
	'conversations.messages.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove A Message In Conversation.',
	},
	'conversations.messages.get': {
		riskLevel: 'read',
		description: 'Get A Message In Conversation.',
	},
	'conversations.messages.list': {
		riskLevel: 'read',
		description: 'Get Messages In Conversation.',
	},
	'conversations.messages.send': {
		riskLevel: 'destructive',
		description: 'Send A Message In Conversation.',
	},
	'conversations.messages.update': {
		riskLevel: 'destructive',
		description: 'Update A Message In Conversation.',
	},
	'conversations.meta.get': {
		riskLevel: 'read',
		description: 'Get Conversation Metas.',
	},
	'conversations.meta.update': {
		riskLevel: 'write',
		description: 'Update Conversation Metas.',
	},
	'conversations.open.update': {
		riskLevel: 'write',
		description: 'Update Conversation Open State.',
	},
	'conversations.original.get': {
		riskLevel: 'read',
		description: 'Get An Original Message In Conversation.',
	},
	'conversations.pages.list': {
		riskLevel: 'read',
		description: 'List Conversation Pages.',
	},
	'conversations.participants.get': {
		riskLevel: 'read',
		description: 'Get Conversation Participants.',
	},
	'conversations.participants.replace': {
		riskLevel: 'write',
		description: 'Save Conversation Participants.',
	},
	'conversations.purge.create': {
		riskLevel: 'destructive',
		description: 'Request Chatbox Binding Purge For Conversation.',
	},
	'conversations.read.update': {
		riskLevel: 'destructive',
		description: 'Mark Messages As Read In Conversation.',
	},
	'conversations.relations.get': {
		riskLevel: 'read',
		description: 'Get Conversation Relations.',
	},
	'conversations.reminder.create': {
		riskLevel: 'destructive',
		description: 'Schedule A Reminder For Conversation.',
	},
	'conversations.report.create': {
		riskLevel: 'destructive',
		description: 'Report Conversation.',
	},
	'conversations.routing.get': {
		riskLevel: 'read',
		description: 'Get Conversation Routing Assign.',
	},
	'conversations.routing.update': {
		riskLevel: 'write',
		description: 'Assign Conversation Routing.',
	},
	'conversations.state.get': {
		riskLevel: 'read',
		description: 'Get Conversation State.',
	},
	'conversations.state.update': {
		riskLevel: 'write',
		description: 'Change Conversation State.',
	},
	'conversations.suggestData.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Suggested Conversation Data Key.',
	},
	'conversations.suggestData.list': {
		riskLevel: 'read',
		description: 'List Suggested Conversation Data Keys.',
	},
	'conversations.suggestSegment.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Suggested Conversation Segment.',
	},
	'conversations.suggestSegments.list': {
		riskLevel: 'read',
		description: 'List Suggested Conversation Segments.',
	},
	'conversations.tool.create': {
		riskLevel: 'destructive',
		description: 'Request Tool Call For Conversation.',
	},
	'conversations.transcript.create': {
		riskLevel: 'destructive',
		description: 'Request Email Transcript For Conversation.',
	},
	'conversations.unread.update': {
		riskLevel: 'write',
		description: 'Mark Conversation As Unread.',
	},
	'conversations.verify.get': {
		riskLevel: 'read',
		description: 'Get Verify Status For Conversation.',
	},
	'conversations.verify.update': {
		riskLevel: 'write',
		description: 'Update Verify Status For Conversation.',
	},
	'conversations.verifyIdentity.create': {
		riskLevel: 'destructive',
		description: 'Request Identity Verification For Conversation.',
	},
	'helpdesk.check': {
		riskLevel: 'read',
		description: 'Check If Helpdesk Exists.',
	},
	'helpdesk.feedbackList.list': {
		riskLevel: 'read',
		description: 'List Helpdesk Locale Feedbacks.',
	},
	'helpdesk.feedbackRatings.get': {
		riskLevel: 'read',
		description: 'Map Helpdesk Locale Feedback Ratings.',
	},
	'helpdesk.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk (GET /v1/website/{website_id}/helpdesk).',
	},
	'helpdesk.locale.check': {
		riskLevel: 'read',
		description: 'Check If Helpdesk Locale Exists.',
	},
	'helpdesk.locale.create': {
		riskLevel: 'write',
		description: 'Add Helpdesk Locale.',
	},
	'helpdesk.locale.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Helpdesk Locale.',
	},
	'helpdesk.locale.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Locale.',
	},
	'helpdesk.locales.list': {
		riskLevel: 'read',
		description: 'List Helpdesk Locales.',
	},
	'helpdesk.pageEntity.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Page Entity.',
	},
	'helpdesk.pageList.list': {
		riskLevel: 'read',
		description: 'List Helpdesk Pages.',
	},
	'helpdesk.redirection.check': {
		riskLevel: 'read',
		description: 'Check If Helpdesk Redirection Exists.',
	},
	'helpdesk.redirection.create': {
		riskLevel: 'write',
		description: 'Add Helpdesk Redirection.',
	},
	'helpdesk.redirection.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Helpdesk Redirection.',
	},
	'helpdesk.redirection.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Redirection.',
	},
	'helpdesk.redirections.list': {
		riskLevel: 'read',
		description: 'List Helpdesk Redirections.',
	},
	'helpdesk.settings.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Settings.',
	},
	'helpdesk.settings.update': {
		riskLevel: 'write',
		description: 'Save Helpdesk Settings.',
	},
	'helpdesk.treeAlternates.list': {
		riskLevel: 'read',
		description: 'List Helpdesk Tree Alternates.',
	},
	'helpdesk.treeAlternates.update': {
		riskLevel: 'write',
		description: 'Update Helpdesk Tree Alternates.',
	},
	'helpdesk.treeContent.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Tree Content.',
	},
	'helpdesk.treeContent.replace': {
		riskLevel: 'write',
		description: 'Save Helpdesk Tree Content.',
	},
	'helpdesk.treeList.list': {
		riskLevel: 'read',
		description:
			'List Helpdesk Tree (GET /v1/website/{website_id}/helpdesk/tree/list/{locale}/{type}/{page_number}).',
	},
	'helpdesk.treeMetadata.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Tree Metadata.',
	},
	'helpdesk.treeMetadata.update': {
		riskLevel: 'write',
		description: 'Update Helpdesk Tree Metadata.',
	},
	'helpdesk.treePage.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Tree Page.',
	},
	'helpdesk.treePath.create': {
		riskLevel: 'write',
		description: 'Create Helpdesk Tree Path.',
	},
	'helpdesk.treePath.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Helpdesk Tree Path.',
	},
	'helpdesk.treePath.get': {
		riskLevel: 'read',
		description: 'Resolve Helpdesk Tree Path.',
	},
	'helpdesk.treePath.update': {
		riskLevel: 'write',
		description: 'Update Helpdesk Tree Path.',
	},
	'inbox.check': {
		riskLevel: 'read',
		description: 'Check If Website Inbox Exists.',
	},
	'inbox.get': {
		riskLevel: 'read',
		description:
			'Get Website Inbox (GET /v1/website/{website_id}/inbox/{inbox_id}).',
	},
	'inboxes.list.list': {
		riskLevel: 'read',
		description: 'List Website Inboxes.',
	},
	'operator.get': {
		riskLevel: 'read',
		description: 'Get A Website Operator.',
	},
	'operators.active.list': {
		riskLevel: 'read',
		description: 'List Last Active Website Operators.',
	},
	'operators.email.create': {
		riskLevel: 'destructive',
		description: 'Send Email To Website Operators.',
	},
	'operators.list.list': {
		riskLevel: 'read',
		description: 'List Website Operators.',
	},
	'people.check': {
		riskLevel: 'read',
		description: 'Check If People Profile Exists.',
	},
	'people.conversationsList.list': {
		riskLevel: 'read',
		description: 'List People Conversations.',
	},
	'people.create': {
		riskLevel: 'write',
		description: 'Add New People Profile.',
	},
	'people.data.get': {
		riskLevel: 'read',
		description:
			'Get People Data (GET /v1/website/{website_id}/people/data/{people_id}).',
	},
	'people.data.replace': {
		riskLevel: 'write',
		description:
			'Save People Data (PUT /v1/website/{website_id}/people/data/{people_id}).',
	},
	'people.data.update': {
		riskLevel: 'write',
		description:
			'Update People Data (PATCH /v1/website/{website_id}/people/data/{people_id}).',
	},
	'people.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove People Profile.',
	},
	'people.events.create': {
		riskLevel: 'write',
		description:
			'Add A People Event (POST /v1/website/{website_id}/people/events/{people_id}).',
	},
	'people.eventsList.list': {
		riskLevel: 'read',
		description:
			'List People Events (GET /v1/website/{website_id}/people/events/{people_id}/list/{page_number}).',
	},
	'people.get': {
		riskLevel: 'read',
		description:
			'Get People Profile (GET /v1/website/{website_id}/people/profile/{people_id}).',
	},
	'people.list': {
		riskLevel: 'read',
		description: 'List People Profiles.',
	},
	'people.replace': {
		riskLevel: 'write',
		description: 'Save People Profile.',
	},
	'people.stats.get': {
		riskLevel: 'read',
		description: 'Get People Statistics.',
	},
	'people.subscription.get': {
		riskLevel: 'read',
		description: 'Get People Subscription Status.',
	},
	'people.subscription.update': {
		riskLevel: 'write',
		description: 'Update People Subscription Status.',
	},
	'people.suggestData.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Suggested People Data Key.',
	},
	'people.suggestData.list': {
		riskLevel: 'read',
		description: 'List Suggested People Data Keys.',
	},
	'people.suggestEvent.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Suggested People Event.',
	},
	'people.suggestEvents.list': {
		riskLevel: 'read',
		description: 'List Suggested People Events.',
	},
	'people.suggestSegment.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Suggested People Segment.',
	},
	'people.suggestSegments.list': {
		riskLevel: 'read',
		description: 'List Suggested People Segments.',
	},
	'people.update': {
		riskLevel: 'write',
		description: 'Update People Profile.',
	},
	'plans.subscription.get': {
		riskLevel: 'read',
		description: 'Get Plan Subscription For A Website.',
	},
	'plugin.connectAccount.get': {
		riskLevel: 'read',
		description: 'Get Connect Account.',
	},
	'plugin.connectEndpoints.get': {
		riskLevel: 'read',
		description: 'Get Connect Endpoints.',
	},
	'plugin.connectSession.check': {
		riskLevel: 'read',
		description: 'Check Connect Session Validity.',
	},
	'plugin.connectWebsitesAll.list': {
		riskLevel: 'read',
		description: 'List All Connect Websites.',
	},
	'plugin.connectWebsitesSince.list': {
		riskLevel: 'read',
		description: 'List Connect Websites Since.',
	},
	'plugins.subscription.get': {
		riskLevel: 'read',
		description: 'Get Subscription Details.',
	},
	'plugins.subscriptionSettings.get': {
		riskLevel: 'read',
		description: 'Get Subscription Settings.',
	},
	'plugins.subscriptionSettings.replace': {
		riskLevel: 'write',
		description: 'Save Subscription Settings.',
	},
	'plugins.subscriptionSettings.update': {
		riskLevel: 'write',
		description: 'Update Subscription Settings.',
	},
	'settings.get': {
		riskLevel: 'read',
		description: 'Get Website Settings.',
	},
	'settings.update': {
		riskLevel: 'write',
		description: 'Update Website Settings.',
	},
	'team.check': {
		riskLevel: 'read',
		description: 'Check If Team Exists.',
	},
	'team.get': {
		riskLevel: 'read',
		description: 'Get A Team (GET /v1/website/{website_id}/team/{team_id}).',
	},
	'teams.list.list': {
		riskLevel: 'read',
		description:
			'List Teams (GET /v1/website/{website_id}/teams/list/{page_number}).',
	},
	'verify.key.create': {
		riskLevel: 'destructive',
		description: 'Roll Verify Key (POST /v1/website/{website_id}/verify/key).',
	},
	'verify.key.get': {
		riskLevel: 'read',
		description: 'Get Verify Key (GET /v1/website/{website_id}/verify/key).',
	},
	'verify.settings.get': {
		riskLevel: 'read',
		description: 'Get Verify Settings.',
	},
	'verify.settings.update': {
		riskLevel: 'write',
		description: 'Update Verify Settings.',
	},
	'visitors.count.get': {
		riskLevel: 'read',
		description:
			'Count Visitors (GET /v1/website/{website_id}/visitors/count).',
	},
	'visitors.list.list': {
		riskLevel: 'read',
		description:
			'List Visitors (GET /v1/website/{website_id}/visitors/list/{page_number}).',
	},
	'visitors.map.get': {
		riskLevel: 'read',
		description: 'Pinpoint Visitors On A Map.',
	},
	'visitors.token.get': {
		riskLevel: 'read',
		description: 'Get Session Identifier From Token.',
	},
	'website.check': {
		riskLevel: 'read',
		description: 'Check If Website Exists.',
	},
	'website.get': {
		riskLevel: 'read',
		description: 'Get A Website (GET /v1/website/{website_id}).',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof crispEndpointsNested>;
