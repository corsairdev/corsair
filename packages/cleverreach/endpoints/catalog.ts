// Generated with endpoints/operation-types.ts from CleverReach's OpenAPI spec:
// one entry per operation in cleverreach-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { cleverreachSchemaEntry } from './openapi-schema';
import { createCleverReachOperation as op } from './operations';

export const cleverreachEndpointsNested = {
	account: {
		get: op('account.get'),
	},
	attributes: {
		create: op('attributes.create'),
		delete: op('attributes.delete'),
		get: op('attributes.get'),
		getLimits: op('attributes.getLimits'),
		list: op('attributes.list'),
		update: op('attributes.update'),
	},
	blacklist: {
		add: op('blacklist.add'),
		addMany: op('blacklist.addMany'),
		clear: op('blacklist.clear'),
		filterEmails: op('blacklist.filterEmails'),
		get: op('blacklist.get'),
		list: op('blacklist.list'),
		remove: op('blacklist.remove'),
		removeMany: op('blacklist.removeMany'),
		update: op('blacklist.update'),
	},
	bounces: {
		list: op('bounces.list'),
	},
	filters: {
		create: op('filters.create'),
		delete: op('filters.delete'),
		get: op('filters.get'),
		getCount: op('filters.getCount'),
		getStats: op('filters.getStats'),
		list: op('filters.list'),
		listReceivers: op('filters.listReceivers'),
		preview: op('filters.preview'),
		previewStats: op('filters.previewStats'),
		update: op('filters.update'),
	},
	flows: {
		create: op('flows.create'),
		delete: op('flows.delete'),
		get: op('flows.get'),
		getCaptchaDifficulty: op('flows.getCaptchaDifficulty'),
		getEmbedCode: op('flows.getEmbedCode'),
		getSettings: op('flows.getSettings'),
		list: op('flows.list'),
		listHistory: op('flows.listHistory'),
		resetCaptchaDifficulty: op('flows.resetCaptchaDifficulty'),
		restoreVersion: op('flows.restoreVersion'),
		setCaptchaDifficulty: op('flows.setCaptchaDifficulty'),
	},
	groups: {
		addToBlacklist: op('groups.addToBlacklist'),
		clear: op('groups.clear'),
		create: op('groups.create'),
		createAttribute: op('groups.createAttribute'),
		delete: op('groups.delete'),
		deleteAttribute: op('groups.deleteAttribute'),
		get: op('groups.get'),
		getAdvancedStats: op('groups.getAdvancedStats'),
		getStats: op('groups.getStats'),
		list: op('groups.list'),
		listAttributes: op('groups.listAttributes'),
		listBasic: op('groups.listBasic'),
		listBlacklist: op('groups.listBlacklist'),
		removeFromBlacklist: op('groups.removeFromBlacklist'),
		update: op('groups.update'),
		updateAttribute: op('groups.updateAttribute'),
	},
	imprints: {
		list: op('imprints.list'),
	},
	mailings: {
		create: op('mailings.create'),
		createTemplate: op('mailings.createTemplate'),
		deleteChannel: op('mailings.deleteChannel'),
		get: op('mailings.get'),
		getChannel: op('mailings.getChannel'),
		getRandomReceiver: op('mailings.getRandomReceiver'),
		list: op('mailings.list'),
		listAgencyTemplates: op('mailings.listAgencyTemplates'),
		listChannels: op('mailings.listChannels'),
		listLinks: op('mailings.listLinks'),
		listOrders: op('mailings.listOrders'),
		listUserTemplates: op('mailings.listUserTemplates'),
		sendPreview: op('mailings.sendPreview'),
		update: op('mailings.update'),
	},
	myContent: {
		create: op('myContent.create'),
		delete: op('myContent.delete'),
		get: op('myContent.get'),
		list: op('myContent.list'),
		update: op('myContent.update'),
	},
	playbooks: {
		get: op('playbooks.get'),
		getStep: op('playbooks.getStep'),
	},
	receivers: {
		activate: op('receivers.activate'),
		addEvent: op('receivers.addEvent'),
		addEventInGroup: op('receivers.addEventInGroup'),
		addOrder: op('receivers.addOrder'),
		addOrderInGroup: op('receivers.addOrderInGroup'),
		addTags: op('receivers.addTags'),
		addTagsInGroup: op('receivers.addTagsInGroup'),
		changeEmail: op('receivers.changeEmail'),
		clone: op('receivers.clone'),
		create: op('receivers.create'),
		deactivate: op('receivers.deactivate'),
		delete: op('receivers.delete'),
		deleteFromGroup: op('receivers.deleteFromGroup'),
		deleteMany: op('receivers.deleteMany'),
		deleteManyFromGroup: op('receivers.deleteManyFromGroup'),
		deleteOrder: op('receivers.deleteOrder'),
		deleteOrderInGroup: op('receivers.deleteOrderInGroup'),
		get: op('receivers.get'),
		getAttributes: op('receivers.getAttributes'),
		getInGroup: op('receivers.getInGroup'),
		getTags: op('receivers.getTags'),
		insertMany: op('receivers.insertMany'),
		list: op('receivers.list'),
		listBounced: op('receivers.listBounced'),
		listByPost: op('receivers.listByPost'),
		listEvents: op('receivers.listEvents'),
		listEventsInGroup: op('receivers.listEventsInGroup'),
		listGroups: op('receivers.listGroups'),
		listOrders: op('receivers.listOrders'),
		listOrdersInGroup: op('receivers.listOrdersInGroup'),
		listUsedTags: op('receivers.listUsedTags'),
		removeFromGroups: op('receivers.removeFromGroups'),
		removeTags: op('receivers.removeTags'),
		removeTagsByOrigin: op('receivers.removeTagsByOrigin'),
		search: op('receivers.search'),
		setAttribute: op('receivers.setAttribute'),
		setAttributeInGroup: op('receivers.setAttributeInGroup'),
		update: op('receivers.update'),
		updateMany: op('receivers.updateMany'),
		updateManyPlus: op('receivers.updateManyPlus'),
		updateOrder: op('receivers.updateOrder'),
		updateOrderInGroup: op('receivers.updateOrderInGroup'),
		upsertMany: op('receivers.upsertMany'),
		upsertManyPlus: op('receivers.upsertManyPlus'),
		validateEmails: op('receivers.validateEmails'),
	},
	reports: {
		delete: op('reports.delete'),
		get: op('reports.get'),
		getStats: op('reports.getStats'),
		list: op('reports.list'),
		listReceivers: op('reports.listReceivers'),
	},
	tags: {
		countReceivers: op('tags.countReceivers'),
		countReceiversMatching: op('tags.countReceiversMatching'),
		list: op('tags.list'),
		listSuper: op('tags.listSuper'),
	},
	token: {
		getTtl: op('token.getTtl'),
		validate: op('token.validate'),
	},
	webhooks: {
		delete: op('webhooks.delete'),
		deleteForCondition: op('webhooks.deleteForCondition'),
		list: op('webhooks.list'),
		register: op('webhooks.register'),
	},
} as const;

export const cleverreachEndpointSchemas = {
	'account.get': cleverreachSchemaEntry('account.get'),
	'attributes.create': cleverreachSchemaEntry('attributes.create'),
	'attributes.delete': cleverreachSchemaEntry('attributes.delete'),
	'attributes.get': cleverreachSchemaEntry('attributes.get'),
	'attributes.getLimits': cleverreachSchemaEntry('attributes.getLimits'),
	'attributes.list': cleverreachSchemaEntry('attributes.list'),
	'attributes.update': cleverreachSchemaEntry('attributes.update'),
	'blacklist.add': cleverreachSchemaEntry('blacklist.add'),
	'blacklist.addMany': cleverreachSchemaEntry('blacklist.addMany'),
	'blacklist.clear': cleverreachSchemaEntry('blacklist.clear'),
	'blacklist.filterEmails': cleverreachSchemaEntry('blacklist.filterEmails'),
	'blacklist.get': cleverreachSchemaEntry('blacklist.get'),
	'blacklist.list': cleverreachSchemaEntry('blacklist.list'),
	'blacklist.remove': cleverreachSchemaEntry('blacklist.remove'),
	'blacklist.removeMany': cleverreachSchemaEntry('blacklist.removeMany'),
	'blacklist.update': cleverreachSchemaEntry('blacklist.update'),
	'bounces.list': cleverreachSchemaEntry('bounces.list'),
	'filters.create': cleverreachSchemaEntry('filters.create'),
	'filters.delete': cleverreachSchemaEntry('filters.delete'),
	'filters.get': cleverreachSchemaEntry('filters.get'),
	'filters.getCount': cleverreachSchemaEntry('filters.getCount'),
	'filters.getStats': cleverreachSchemaEntry('filters.getStats'),
	'filters.list': cleverreachSchemaEntry('filters.list'),
	'filters.listReceivers': cleverreachSchemaEntry('filters.listReceivers'),
	'filters.preview': cleverreachSchemaEntry('filters.preview'),
	'filters.previewStats': cleverreachSchemaEntry('filters.previewStats'),
	'filters.update': cleverreachSchemaEntry('filters.update'),
	'flows.create': cleverreachSchemaEntry('flows.create'),
	'flows.delete': cleverreachSchemaEntry('flows.delete'),
	'flows.get': cleverreachSchemaEntry('flows.get'),
	'flows.getCaptchaDifficulty': cleverreachSchemaEntry(
		'flows.getCaptchaDifficulty',
	),
	'flows.getEmbedCode': cleverreachSchemaEntry('flows.getEmbedCode'),
	'flows.getSettings': cleverreachSchemaEntry('flows.getSettings'),
	'flows.list': cleverreachSchemaEntry('flows.list'),
	'flows.listHistory': cleverreachSchemaEntry('flows.listHistory'),
	'flows.resetCaptchaDifficulty': cleverreachSchemaEntry(
		'flows.resetCaptchaDifficulty',
	),
	'flows.restoreVersion': cleverreachSchemaEntry('flows.restoreVersion'),
	'flows.setCaptchaDifficulty': cleverreachSchemaEntry(
		'flows.setCaptchaDifficulty',
	),
	'groups.addToBlacklist': cleverreachSchemaEntry('groups.addToBlacklist'),
	'groups.clear': cleverreachSchemaEntry('groups.clear'),
	'groups.create': cleverreachSchemaEntry('groups.create'),
	'groups.createAttribute': cleverreachSchemaEntry('groups.createAttribute'),
	'groups.delete': cleverreachSchemaEntry('groups.delete'),
	'groups.deleteAttribute': cleverreachSchemaEntry('groups.deleteAttribute'),
	'groups.get': cleverreachSchemaEntry('groups.get'),
	'groups.getAdvancedStats': cleverreachSchemaEntry('groups.getAdvancedStats'),
	'groups.getStats': cleverreachSchemaEntry('groups.getStats'),
	'groups.list': cleverreachSchemaEntry('groups.list'),
	'groups.listAttributes': cleverreachSchemaEntry('groups.listAttributes'),
	'groups.listBasic': cleverreachSchemaEntry('groups.listBasic'),
	'groups.listBlacklist': cleverreachSchemaEntry('groups.listBlacklist'),
	'groups.removeFromBlacklist': cleverreachSchemaEntry(
		'groups.removeFromBlacklist',
	),
	'groups.update': cleverreachSchemaEntry('groups.update'),
	'groups.updateAttribute': cleverreachSchemaEntry('groups.updateAttribute'),
	'imprints.list': cleverreachSchemaEntry('imprints.list'),
	'mailings.create': cleverreachSchemaEntry('mailings.create'),
	'mailings.createTemplate': cleverreachSchemaEntry('mailings.createTemplate'),
	'mailings.deleteChannel': cleverreachSchemaEntry('mailings.deleteChannel'),
	'mailings.get': cleverreachSchemaEntry('mailings.get'),
	'mailings.getChannel': cleverreachSchemaEntry('mailings.getChannel'),
	'mailings.getRandomReceiver': cleverreachSchemaEntry(
		'mailings.getRandomReceiver',
	),
	'mailings.list': cleverreachSchemaEntry('mailings.list'),
	'mailings.listAgencyTemplates': cleverreachSchemaEntry(
		'mailings.listAgencyTemplates',
	),
	'mailings.listChannels': cleverreachSchemaEntry('mailings.listChannels'),
	'mailings.listLinks': cleverreachSchemaEntry('mailings.listLinks'),
	'mailings.listOrders': cleverreachSchemaEntry('mailings.listOrders'),
	'mailings.listUserTemplates': cleverreachSchemaEntry(
		'mailings.listUserTemplates',
	),
	'mailings.sendPreview': cleverreachSchemaEntry('mailings.sendPreview'),
	'mailings.update': cleverreachSchemaEntry('mailings.update'),
	'myContent.create': cleverreachSchemaEntry('myContent.create'),
	'myContent.delete': cleverreachSchemaEntry('myContent.delete'),
	'myContent.get': cleverreachSchemaEntry('myContent.get'),
	'myContent.list': cleverreachSchemaEntry('myContent.list'),
	'myContent.update': cleverreachSchemaEntry('myContent.update'),
	'playbooks.get': cleverreachSchemaEntry('playbooks.get'),
	'playbooks.getStep': cleverreachSchemaEntry('playbooks.getStep'),
	'receivers.activate': cleverreachSchemaEntry('receivers.activate'),
	'receivers.addEvent': cleverreachSchemaEntry('receivers.addEvent'),
	'receivers.addEventInGroup': cleverreachSchemaEntry(
		'receivers.addEventInGroup',
	),
	'receivers.addOrder': cleverreachSchemaEntry('receivers.addOrder'),
	'receivers.addOrderInGroup': cleverreachSchemaEntry(
		'receivers.addOrderInGroup',
	),
	'receivers.addTags': cleverreachSchemaEntry('receivers.addTags'),
	'receivers.addTagsInGroup': cleverreachSchemaEntry(
		'receivers.addTagsInGroup',
	),
	'receivers.changeEmail': cleverreachSchemaEntry('receivers.changeEmail'),
	'receivers.clone': cleverreachSchemaEntry('receivers.clone'),
	'receivers.create': cleverreachSchemaEntry('receivers.create'),
	'receivers.deactivate': cleverreachSchemaEntry('receivers.deactivate'),
	'receivers.delete': cleverreachSchemaEntry('receivers.delete'),
	'receivers.deleteFromGroup': cleverreachSchemaEntry(
		'receivers.deleteFromGroup',
	),
	'receivers.deleteMany': cleverreachSchemaEntry('receivers.deleteMany'),
	'receivers.deleteManyFromGroup': cleverreachSchemaEntry(
		'receivers.deleteManyFromGroup',
	),
	'receivers.deleteOrder': cleverreachSchemaEntry('receivers.deleteOrder'),
	'receivers.deleteOrderInGroup': cleverreachSchemaEntry(
		'receivers.deleteOrderInGroup',
	),
	'receivers.get': cleverreachSchemaEntry('receivers.get'),
	'receivers.getAttributes': cleverreachSchemaEntry('receivers.getAttributes'),
	'receivers.getInGroup': cleverreachSchemaEntry('receivers.getInGroup'),
	'receivers.getTags': cleverreachSchemaEntry('receivers.getTags'),
	'receivers.insertMany': cleverreachSchemaEntry('receivers.insertMany'),
	'receivers.list': cleverreachSchemaEntry('receivers.list'),
	'receivers.listBounced': cleverreachSchemaEntry('receivers.listBounced'),
	'receivers.listByPost': cleverreachSchemaEntry('receivers.listByPost'),
	'receivers.listEvents': cleverreachSchemaEntry('receivers.listEvents'),
	'receivers.listEventsInGroup': cleverreachSchemaEntry(
		'receivers.listEventsInGroup',
	),
	'receivers.listGroups': cleverreachSchemaEntry('receivers.listGroups'),
	'receivers.listOrders': cleverreachSchemaEntry('receivers.listOrders'),
	'receivers.listOrdersInGroup': cleverreachSchemaEntry(
		'receivers.listOrdersInGroup',
	),
	'receivers.listUsedTags': cleverreachSchemaEntry('receivers.listUsedTags'),
	'receivers.removeFromGroups': cleverreachSchemaEntry(
		'receivers.removeFromGroups',
	),
	'receivers.removeTags': cleverreachSchemaEntry('receivers.removeTags'),
	'receivers.removeTagsByOrigin': cleverreachSchemaEntry(
		'receivers.removeTagsByOrigin',
	),
	'receivers.search': cleverreachSchemaEntry('receivers.search'),
	'receivers.setAttribute': cleverreachSchemaEntry('receivers.setAttribute'),
	'receivers.setAttributeInGroup': cleverreachSchemaEntry(
		'receivers.setAttributeInGroup',
	),
	'receivers.update': cleverreachSchemaEntry('receivers.update'),
	'receivers.updateMany': cleverreachSchemaEntry('receivers.updateMany'),
	'receivers.updateManyPlus': cleverreachSchemaEntry(
		'receivers.updateManyPlus',
	),
	'receivers.updateOrder': cleverreachSchemaEntry('receivers.updateOrder'),
	'receivers.updateOrderInGroup': cleverreachSchemaEntry(
		'receivers.updateOrderInGroup',
	),
	'receivers.upsertMany': cleverreachSchemaEntry('receivers.upsertMany'),
	'receivers.upsertManyPlus': cleverreachSchemaEntry(
		'receivers.upsertManyPlus',
	),
	'receivers.validateEmails': cleverreachSchemaEntry(
		'receivers.validateEmails',
	),
	'reports.delete': cleverreachSchemaEntry('reports.delete'),
	'reports.get': cleverreachSchemaEntry('reports.get'),
	'reports.getStats': cleverreachSchemaEntry('reports.getStats'),
	'reports.list': cleverreachSchemaEntry('reports.list'),
	'reports.listReceivers': cleverreachSchemaEntry('reports.listReceivers'),
	'tags.countReceivers': cleverreachSchemaEntry('tags.countReceivers'),
	'tags.countReceiversMatching': cleverreachSchemaEntry(
		'tags.countReceiversMatching',
	),
	'tags.list': cleverreachSchemaEntry('tags.list'),
	'tags.listSuper': cleverreachSchemaEntry('tags.listSuper'),
	'token.getTtl': cleverreachSchemaEntry('token.getTtl'),
	'token.validate': cleverreachSchemaEntry('token.validate'),
	'webhooks.delete': cleverreachSchemaEntry('webhooks.delete'),
	'webhooks.deleteForCondition': cleverreachSchemaEntry(
		'webhooks.deleteForCondition',
	),
	'webhooks.list': cleverreachSchemaEntry('webhooks.list'),
	'webhooks.register': cleverreachSchemaEntry('webhooks.register'),
} satisfies RequiredPluginEndpointSchemas<typeof cleverreachEndpointsNested>;

export const cleverreachEndpointMeta = {
	'account.get': {
		riskLevel: 'read',
		description:
			'Returns the CleverReach account the token belongs to: customer ID, company, contact name, email, address, phone and login domain.',
	},
	'attributes.create': {
		riskLevel: 'write',
		description:
			'Creates an attribute (custom receiver field): global, or local to the group in `group_id`. `name` and `type` (text, number, gender or date) are required.',
	},
	'attributes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an attribute with its value on every receiver. It can't be undone.",
	},
	'attributes.get': {
		riskLevel: 'read',
		description:
			'Returns one attribute: name, type, description, preview and default value, and its group for a local one.',
	},
	'attributes.getLimits': {
		riskLevel: 'read',
		description:
			'Returns how many attributes the account has, the most it can have, how many are left and whether it can create more.',
	},
	'attributes.list': {
		riskLevel: 'read',
		description:
			"Lists attributes: the global ones shared by every group, or a group's local ones with `group_id`.",
	},
	'attributes.update': {
		riskLevel: 'write',
		description:
			"Changes an attribute's type, description, preview value or group. Its name can't change.",
	},
	'blacklist.add': {
		riskLevel: 'write',
		description:
			'Adds an email address to the account-wide blacklist with an optional comment, so no mailing reaches it.',
	},
	'blacklist.addMany': {
		riskLevel: 'write',
		description:
			'Adds several email addresses to the account-wide blacklist at once; `items` holds one object per address with `email` and an optional `comment`. Returns how many were imported, skipped and failed.',
	},
	'blacklist.clear': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes every entry from the account-wide blacklist, so mailings can reach all of those addresses again. It can't be undone. An empty blacklist answers 404 `Not Found`.",
	},
	'blacklist.filterEmails': {
		riskLevel: 'read',
		description:
			"Returns the emails from `emails` that are not blacklisted; with a `group_id`, the group's own blocklist counts too, and `invert` returns the blacklisted ones instead.",
	},
	'blacklist.get': {
		riskLevel: 'read',
		description:
			"Returns one blacklisted email address with its comment and the time it was added; 404 when the address isn't on the blacklist.",
	},
	'blacklist.list': {
		riskLevel: 'read',
		description:
			'Lists the account-wide blacklist: each email with its comment, the time it was added and whether CleverReach added it itself; `search` filters, `pagesize` and `page` page.',
	},
	'blacklist.remove': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes an email address from the account-wide blacklist, so mailings can reach it again.',
	},
	'blacklist.removeMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes several email addresses from the account-wide blacklist at once, so mailings can reach them again; `list` holds the addresses.',
	},
	'blacklist.update': {
		riskLevel: 'write',
		description:
			'Changes the comment of a blacklisted email address (the email identifies the entry).',
	},
	'bounces.list': {
		riskLevel: 'read',
		description:
			"Lists the account's bounces with the email, category (hardbounce, softbounce, blocked, delayed or spam), whether a mailing or a double opt-in mail caused it, and that mailing's or form's ID.",
	},
	'filters.create': {
		riskLevel: 'write',
		description:
			'Creates a saved filter (segment) in a group. `rules` are objects with `field` (email, source, registered, activated, an attribute name...), `logic` (eq, neq, sm, bg, isnull, notisnull, contains, begins, ends) and `condition`; `operator` AND (default) or OR combines them.',
	},
	'filters.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a saved filter (segment) from a group. It can't be undone.",
	},
	'filters.get': {
		riskLevel: 'read',
		description:
			'Returns one saved filter (segment) of a group with its rules and operator.',
	},
	'filters.getCount': {
		riskLevel: 'read',
		description:
			'Returns how many receivers of the group a saved filter matches.',
	},
	'filters.getStats': {
		riskLevel: 'read',
		description:
			"Returns a group's receiver statistics counted over the receivers a saved filter matches.",
	},
	'filters.list': {
		riskLevel: 'read',
		description:
			"Lists a group's saved filters (segments) with their names, rules and operator.",
	},
	'filters.listReceivers': {
		riskLevel: 'read',
		description:
			'Lists the receivers a saved filter matches, with paging (`pagesize`, zero-based `page`).',
	},
	'filters.preview': {
		riskLevel: 'read',
		description:
			'Returns the receivers of `groups` that match `rules` without saving a filter: the rules take the same `field`, `logic` and `condition` as filters.create. Pages with `pagesize` and zero-based `page`.',
	},
	'filters.previewStats': {
		riskLevel: 'read',
		description:
			'Returns receiver statistics for `groups` filtered by `rules` without saving a filter (rules as in filters.create).',
	},
	'filters.update': {
		riskLevel: 'write',
		description:
			"Changes a saved filter's name, description, rules or operator; rules take the same `field`, `logic` and `condition` as filters.create.",
	},
	'flows.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Creates a flow (a signup or unsubscribe form with its pages and double opt-in mail) from a `playbook` such as subscribe_embedded; `setup` takes `groupid` (the group signups join), `sender_email`, `sender_name`, `domain` (flow.cleverreach.com) and `source`. Its public signup page is live at once, without auth.',
	},
	'flows.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a flow; its form stops accepting signups. It can't be undone.",
	},
	'flows.get': {
		riskLevel: 'read',
		description:
			'Returns one flow: name, description, playbook, setup (group, sender, domain, language) and the settings of each step (form, confirmation email and pages).',
	},
	'flows.getCaptchaDifficulty': {
		riskLevel: 'read',
		description: "Returns the captcha difficulty a flow's form uses.",
	},
	'flows.getEmbedCode': {
		riskLevel: 'read',
		description:
			"Returns the HTML code that embeds a flow's form on a website.",
	},
	'flows.getSettings': {
		riskLevel: 'read',
		description:
			'Returns the settings of one step of a flow (a form, page or email in its playbook).',
	},
	'flows.list': {
		riskLevel: 'read',
		description:
			"Lists the account's flows: signup and unsubscribe forms with their landing pages and double opt-in emails, which replace the old forms.",
	},
	'flows.listHistory': {
		riskLevel: 'read',
		description:
			"Lists a flow's saved earlier versions, with the IDs flows.restoreVersion takes.",
	},
	'flows.resetCaptchaDifficulty': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes a flow's custom captcha difficulty, so the form goes back to the default.",
	},
	'flows.restoreVersion': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Restores a flow to one of its earlier versions from flows.listHistory, replacing its current settings.',
	},
	'flows.setCaptchaDifficulty': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Sets a custom captcha difficulty for a flow's public signup form. A lower difficulty lets more automated signups through, and each one gets a double opt-in email from the account.",
	},
	'groups.addToBlacklist': {
		riskLevel: 'write',
		description:
			"Adds an email address to one group's blocklist, so that group's mailings skip it.",
	},
	'groups.clear': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes every receiver in a group but keeps the group and its settings. It can't be undone.",
	},
	'groups.create': {
		riskLevel: 'write',
		description:
			'Creates a group (receiver list). `name` is required; `receiver_info` describes who is on it, `locked` protects the group from being deleted, `backup` keeps a backup and `imprint` takes an imprint ID (imprints.list).',
	},
	'groups.createAttribute': {
		riskLevel: 'write',
		description:
			'Creates a local attribute (custom receiver field) in one group. `name` and `type` (text, number, gender or date) are required.',
	},
	'groups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a group (receiver list) with its receivers. It can't be undone.",
	},
	'groups.deleteAttribute': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a local attribute from a group, with its value on every receiver there. It can't be undone.",
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			'Returns one group (receiver list): name, receiver info, locked and backup flags, and its dates.',
	},
	'groups.getAdvancedStats': {
		riskLevel: 'read',
		description:
			"Returns a group's detailed statistics, such as receiver growth and quality, beyond groups.getStats. A group with no mailing history answers 404 `Not Found: No stats found`.",
	},
	'groups.getStats': {
		riskLevel: 'read',
		description:
			"Returns a group's receiver counts (total, active, inactive, bounced), average points, quality and order count.",
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			"Lists the account's groups (receiver lists): name, receiver info, locked and backup flags, imprint, and the created, changed and last-mailing times; `search` filters by name, `order` sorts by created or changed date.",
	},
	'groups.listAttributes': {
		riskLevel: 'read',
		description:
			"Lists a group's local attributes (custom receiver fields that exist only in that group) with their names, types and default values.",
	},
	'groups.listBasic': {
		riskLevel: 'read',
		description:
			"Lists the account's groups (receiver lists) with fewer fields than groups.list, for picking a group ID quickly.",
	},
	'groups.listBlacklist': {
		riskLevel: 'read',
		description:
			"Lists the email addresses on one group's blocklist (a group-only blacklist, on top of the account-wide one).",
	},
	'groups.removeFromBlacklist': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes an email address from one group's blocklist, so that group's mailings can reach it again.",
	},
	'groups.update': {
		riskLevel: 'write',
		description:
			"Changes a group's name, receiver info, locked or backup flag, or imprint. Only the fields sent change.",
	},
	'groups.updateAttribute': {
		riskLevel: 'write',
		description:
			"Changes a group attribute's type, description or preview value. Its name can't change.",
	},
	'imprints.list': {
		riskLevel: 'read',
		description:
			"Lists the account's imprints (the sender address blocks a mailing footer shows), with the ID a group's `imprint` field takes.",
	},
	'mailings.create': {
		riskLevel: 'write',
		description:
			"Creates a draft mailing: `name`, `subject`, `sender_name` and `sender_email` are required; `content` holds the type (html, text or html/text) and bodies, `receivers` the group IDs or a filter ID, and `settings` the editor and tracking options. It doesn't send.",
	},
	'mailings.createTemplate': {
		riskLevel: 'write',
		description:
			'Creates a mailing template from `name` and `html`, with optional `tags`.',
	},
	'mailings.deleteChannel': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes a mailing channel (category). It can't be undone.",
	},
	'mailings.get': {
		riskLevel: 'read',
		description:
			'Returns one mailing by ID: name, subject, sender, HTML and text bodies, groups, tags, and its created, changed, scheduled and sent times.',
	},
	'mailings.getChannel': {
		riskLevel: 'read',
		description: 'Returns one mailing channel (category) by ID.',
	},
	'mailings.getRandomReceiver': {
		riskLevel: 'read',
		description:
			"Returns one random receiver from a mailing's recipients, for a preview with real data.",
	},
	'mailings.list': {
		riskLevel: 'read',
		description:
			'Lists mailings by `state` (all, finished, draft, waiting, running, automation); `start` and `end` filter by the time that fits the state (finished, created, scheduled or started), `channel_id` by channel, and `omit_body` leaves out the HTML and text.',
	},
	'mailings.listAgencyTemplates': {
		riskLevel: 'read',
		description:
			"Lists the templates the account's agency shares, with their categories.",
	},
	'mailings.listChannels': {
		riskLevel: 'read',
		description:
			"Lists the account's mailing channels (categories that group mailings, used by mailings.list `channel_id`).",
	},
	'mailings.listLinks': {
		riskLevel: 'read',
		description:
			'Lists the links in a mailing with their IDs, for click reports (reports.listReceivers with `linkid`).',
	},
	'mailings.listOrders': {
		riskLevel: 'read',
		description:
			'Lists the orders attributed to a mailing (conversion tracking).',
	},
	'mailings.listUserTemplates': {
		riskLevel: 'read',
		description:
			"Lists the account's own mailing templates, with their categories.",
	},
	'mailings.sendPreview': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Sends a preview of a mailing to `receivers`, which must be email addresses of users of this CleverReach account; `previewText` is added to the subject (" - PREVIEW" if left out).',
	},
	'mailings.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes a mailing's name, subject, sender, content, receivers or settings. The content sent replaces the old one, which isn't kept.",
	},
	'myContent.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds a My Content source: a `name` and the feed `url`, with an optional `type`, `icon`, `cors` flag and a `password` the feed needs.',
	},
	'myContent.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes a My Content source. It can't be undone.",
	},
	'myContent.get': {
		riskLevel: 'destructive',
		description:
			'Returns one My Content source by ID, with its feed `password` as stored, unmasked.',
	},
	'myContent.list': {
		riskLevel: 'destructive',
		description:
			"Lists the account's My Content sources (external feeds whose items the mailing editor can insert), each with its feed `password` as stored, unmasked.",
	},
	'myContent.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes a My Content source's name, URL, type, icon, CORS flag or feed password.",
	},
	'playbooks.get': {
		riskLevel: 'read',
		description:
			'Returns a playbook (a flow blueprint such as subscribe_embedded): its preset, required setup, routes and steps, to see what flows.create needs.',
	},
	'playbooks.getStep': {
		riskLevel: 'read',
		description: 'Returns one step of a playbook with its default settings.',
	},
	'receivers.activate': {
		riskLevel: 'destructive',
		description:
			'Activates a receiver in a group at once, so its mailings reach them, without a double opt-in confirmation.',
	},
	'receivers.addEvent': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Adds a custom event to a receiver's history: `value` is the text, with an optional `type`, `type_id`, `mailing_id` and `group_id`.",
	},
	'receivers.addEventInGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Adds a custom event to a receiver's history in one group: `value` is the text, with an optional `type`, `type_id` and `mailing_id`.",
	},
	'receivers.addOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds an order item to a receiver: `order_id` and `product` are required, with optional product ID, price, quantity, currency (default EUR), time, source and the mailing that led to it.',
	},
	'receivers.addOrderInGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds an order item to a receiver in one group: `order_id` and `product` are required, with the same optional fields as receivers.addOrder.',
	},
	'receivers.addTags': {
		riskLevel: 'write',
		description:
			'Adds tags to a receiver (by ID or email). Tags use letters, digits, "_" and "-" (others become "_"); "origin.tag" gives a tag an origin (up to 50 characters). Returns the tags added.',
	},
	'receivers.addTagsInGroup': {
		riskLevel: 'write',
		description:
			'Adds tags to a receiver in a given group, with the same tag rules as receivers.addTags. Returns the tags added.',
	},
	'receivers.changeEmail': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes a receiver's email address in every group it's in; `overwrite` replaces a receiver that already has the new address. The old address isn't kept.",
	},
	'receivers.clone': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Copies a receiver with its data to another group under a new `email`; `overwrite` replaces a receiver that already has that email there. The copy is active at once, even when the source receiver is inactive. On 12-08 CleverReach answered 400 `Bad Request` to 3 of 5 clones and made the copy each time, so look the new email up (receivers.get) before retrying; a retry answers 409 `Conflict: email already exists`.',
	},
	'receivers.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Adds one receiver to a group. Sent without `registered`, `activated` and `deactivated`, the new receiver is active at once and can receive mailings. For one who must confirm a double opt-in first, send `registered` (the current Unix time) with `activated: 0`: the receiver stays inactive until it confirms the double opt-in mail, which a CleverReach flow or form sends (this call sends none). `check_blacklist` refuses blacklisted addresses.',
	},
	'receivers.deactivate': {
		riskLevel: 'destructive',
		description:
			'Deactivates a receiver in a group, so its mailings no longer reach them. receivers.activate reverses it.',
	},
	'receivers.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes a receiver by ID or email. It can't be undone.",
	},
	'receivers.deleteFromGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a receiver from one group; `pool_id` is the receiver's ID or email. It can't be undone.",
	},
	'receivers.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes several receivers by ID or email (`receivers`), from every group or only the one in `group_id`. It can't be undone.",
	},
	'receivers.deleteManyFromGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes several receivers from one group by ID or email (`receivers`). It can't be undone.",
	},
	'receivers.deleteOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Deletes an order item from a receiver. It can't be undone.",
	},
	'receivers.deleteOrderInGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes an order item from a receiver in one group. It can't be undone.",
	},
	'receivers.get': {
		riskLevel: 'read',
		description:
			'Returns a receiver by ID or email. Pass `group_id` for its group-specific data (local attributes, activation); without it those fields are empty.',
	},
	'receivers.getAttributes': {
		riskLevel: 'read',
		description:
			"Returns a receiver's attribute values by attribute name; `id` is the receiver's ID or email.",
	},
	'receivers.getInGroup': {
		riskLevel: 'read',
		description:
			"Returns one receiver of a group with its group attributes; `pool_id` is the receiver's ID or email.",
	},
	'receivers.getTags': {
		riskLevel: 'read',
		description: 'Lists the tags set on a receiver (by ID or email).',
	},
	'receivers.insertMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Adds several receivers to a group in one call and returns each one's ID and status. New receivers without `registered`, `activated` and `deactivated` are active at once; send `registered` with `activated: 0` for one who must confirm a double opt-in first.",
	},
	'receivers.list': {
		riskLevel: 'read',
		description:
			"Lists a group's receivers. `type` picks all, active, inactive or bounced ones; `detail` adds events (1), orders (2) or tags (4), combined bitwise; pages with `pagesize` (up to 5,000) and zero-based `page`, or `last_id` for keyset paging.",
	},
	'receivers.listBounced': {
		riskLevel: 'read',
		description:
			'Lists receivers whose mail bounced, across groups. On 12-08 a new account with no bounces got 500 `Internal Server Error` here once and an empty list on later calls.',
	},
	'receivers.listByPost': {
		riskLevel: 'read',
		description:
			"Lists a group's receivers like receivers.list but takes the filters as JSON, for long `email_list` or `id_list` filters that don't fit a URL.",
	},
	'receivers.listEvents': {
		riskLevel: 'read',
		description:
			"Lists a receiver's events (log entries such as custom events you added), each with its time, type, value and mailing.",
	},
	'receivers.listEventsInGroup': {
		riskLevel: 'read',
		description: "Lists a receiver's events in one group.",
	},
	'receivers.listGroups': {
		riskLevel: 'read',
		description: 'Lists the groups a receiver (by ID or email) belongs to.',
	},
	'receivers.listOrders': {
		riskLevel: 'read',
		description:
			"Lists a receiver's orders (purchases tracked for e-commerce reports and segments). Pass `group_id`: on 12-08 it answered an empty list without it for a receiver with orders in a group.",
	},
	'receivers.listOrdersInGroup': {
		riskLevel: 'read',
		description: "Lists a receiver's orders in one group.",
	},
	'receivers.listUsedTags': {
		riskLevel: 'read',
		description: 'Lists every tag set on any receiver of the account.',
	},
	'receivers.removeFromGroups': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes one receiver (by ID or email) from each group in `group_ids`. It can't be undone.",
	},
	'receivers.removeTags': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Removes one tag or a comma-separated list of tags from a receiver (by ID or email).',
	},
	'receivers.removeTagsByOrigin': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Removes every tag with the given origin from every receiver of the account. It can't be undone.",
	},
	'receivers.search': {
		riskLevel: 'read',
		description:
			'Searches receivers across `groups` by `rules` (as in filters.create) without saving a filter; `activeonly`, `detail`, `orderby`, `pagesize` and zero-based `page` shape the result.',
	},
	'receivers.setAttribute': {
		riskLevel: 'write',
		description:
			"Sets one attribute's value on a receiver; `id` is the attribute ID.",
	},
	'receivers.setAttributeInGroup': {
		riskLevel: 'write',
		description:
			"Sets one attribute's value on a receiver in a given group; `id` is the attribute ID.",
	},
	'receivers.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Changes a receiver in a group: attributes, global attributes, tags, source or activation dates. The email can't change here (receivers.changeEmail). `deactivated` other than 0 deactivates, 0 can reactivate.",
	},
	'receivers.updateMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates the receivers whose email is already in the group and returns each one's ID and status. `deactivated` other than 0 deactivates and 0 can reactivate.",
	},
	'receivers.updateManyPlus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Like receivers.updateMany, but a numeric attribute value with a leading "+" or "-" adds to or subtracts from the stored one, and a tag with a leading "-" is removed.',
	},
	'receivers.updateOrder': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Changes an order item of a receiver: product, product ID, price, quantity, currency, time, source or mailing.',
	},
	'receivers.updateOrderInGroup': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Changes an order item of a receiver in one group.',
	},
	'receivers.upsertMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates the receivers whose email is in the group and adds the rest; returns each one's ID and status. New receivers without `registered`, `activated` and `deactivated` are active at once (send `registered` with `activated: 0` for one who must confirm a double opt-in first); `deactivated` other than 0 deactivates and 0 can reactivate.",
	},
	'receivers.upsertManyPlus': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Like receivers.upsertMany, but a numeric attribute value with a leading "+" or "-" adds to or subtracts from the stored one, and a tag with a leading "-" is removed ("-origin.*" removes a tag origin).',
	},
	'receivers.validateEmails': {
		riskLevel: 'read',
		description:
			'Returns the emails from `emails` that are not blacklisted; with a `group_id`, also only those active in that group. `invert` returns the others.',
	},
	'reports.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a mailing report with its statistics. It can't be undone.",
	},
	'reports.get': {
		riskLevel: 'read',
		description:
			"Returns one mailing report. A split test's report holds its versions as complete reports in `versions`; calling a version directly gives 403 with the parent's ID.",
	},
	'reports.getStats': {
		riskLevel: 'read',
		description:
			"Returns a report's statistics in one `mode`: full, clients, mediaclients, countries, quality, firsthours, traffic, daily (with `start` and `end`), links, conversion or custom.",
	},
	'reports.list': {
		riskLevel: 'read',
		description:
			'Lists the reports of sent mailings; `channel_id`, `group_id`, `start` and `end` filter.',
	},
	'reports.listReceivers': {
		riskLevel: 'read',
		description:
			"Lists a report's receivers in one `state`: sent, opened, clicked, notopened, notclicked, bounced or unsubscribed; `linkid` narrows clicks to one link, `from`/`to` the event time.",
	},
	'tags.countReceivers': {
		riskLevel: 'read',
		description:
			'Returns how many receivers have a given tag (`tag`), optionally in one group.',
	},
	'tags.countReceiversMatching': {
		riskLevel: 'read',
		description:
			'Returns how many receivers match a combination of tags (`tags`), optionally in one group.',
	},
	'tags.list': {
		riskLevel: 'read',
		description:
			'Lists tags with how many receivers have each; `group_id` and `origin` filter ("*" for every origin), `order_by` sorts by tag, origin or count.',
	},
	'tags.listSuper': {
		riskLevel: 'read',
		description:
			"Lists supertags (CleverReach's priority tags), optionally with how many receivers have each (`get_count`).",
	},
	'token.getTtl': {
		riskLevel: 'read',
		description:
			'Returns how many seconds the calling access token has left before it expires (tokens last 30 days; refresh before then).',
	},
	'token.validate': {
		riskLevel: 'read',
		description:
			'Checks whether the calling access token is still valid; CleverReach answers the string "true" when it is.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the webhook registration for an event or category. CleverReach answers 404 `nothing to delete` when there is none.',
	},
	'webhooks.deleteForCondition': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the webhook registration for an event or category with one condition (a group, flow or automation collection ID). CleverReach answers 404 `nothing to delete` when there is none.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description:
			"Lists the account's webhook registrations: each event or category, its condition and URL; JSON null when there are none. Rated destructive like a read of secrets: the live run couldn't make a registration to see whether the list includes each one's call token.",
	},
	'webhooks.register': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Registers a webhook for an event or category on `url`. CleverReach first checks the endpoint with a GET; the call answers it with this tenant's verify token, which it makes and stores on the tenant when there is none. CleverReach's call token (sent as `x-cr-calltoken` on every event) and encryption secret are stored on the tenant too and never returned; `tokens_stored` says whether they were. Put the tenant in `url` (`?tenantId=<tenant>`): a delivery names no account.",
	},
} as const satisfies RequiredPluginEndpointMeta<
	typeof cleverreachEndpointsNested
>;
