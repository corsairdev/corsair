// Generated with endpoints/operation-types.ts from Mailgun's OpenAPI spec:
// one entry per operation in mailgun-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { mailgunSchemaEntry } from './openapi-schema';
import { createMailgunOperation as op } from './operations';

export const mailgunEndpointsNested = {
	accountManagement: {
		accounts: {
			update: op('accountManagement.accounts.update'),
		},
		authRecipients: {
			add: op('accountManagement.authRecipients.add'),
			delete: op('accountManagement.authRecipients.delete'),
			list: op('accountManagement.authRecipients.list'),
		},
		features: {
			update: op('accountManagement.features.update'),
		},
		httpSigningKey: {
			create: op('accountManagement.httpSigningKey.create'),
			get: op('accountManagement.httpSigningKey.get'),
		},
		resendActivationEmail: {
			resend: op('accountManagement.resendActivationEmail.resend'),
		},
	},
	accountTemplates: {
		copy: {
			update: op('accountTemplates.copy.update'),
		},
		rename: {
			update: op('accountTemplates.rename.update'),
		},
		templates: {
			create: op('accountTemplates.templates.create'),
			delete: op('accountTemplates.templates.delete'),
			deleteAll: op('accountTemplates.templates.deleteAll'),
			get: op('accountTemplates.templates.get'),
			list: op('accountTemplates.templates.list'),
			update: op('accountTemplates.templates.update'),
		},
		versions: {
			create: op('accountTemplates.versions.create'),
			delete: op('accountTemplates.versions.delete'),
			get: op('accountTemplates.versions.get'),
			list: op('accountTemplates.versions.list'),
			update: op('accountTemplates.versions.update'),
		},
		versionsCopy: {
			update: op('accountTemplates.versionsCopy.update'),
		},
	},
	accountWebhooks: {
		delete: op('accountWebhooks.delete'),
		deleteMany: op('accountWebhooks.deleteMany'),
		list: op('accountWebhooks.list'),
		webhooks: {
			create: op('accountWebhooks.webhooks.create'),
			get: op('accountWebhooks.webhooks.get'),
			update: op('accountWebhooks.webhooks.update'),
		},
	},
	alerts: {
		email: {
			test: op('alerts.email.test'),
		},
		events: {
			list: op('alerts.events.list'),
		},
		settings: {
			list: op('alerts.settings.list'),
		},
		settingsEvents: {
			add: op('alerts.settingsEvents.add'),
			delete: op('alerts.settingsEvents.delete'),
			update: op('alerts.settingsEvents.update'),
		},
		settingsSlack: {
			delete: op('alerts.settingsSlack.delete'),
			update: op('alerts.settingsSlack.update'),
		},
		settingsWebhooksSigningKey: {
			update: op('alerts.settingsWebhooksSigningKey.update'),
		},
		slack: {
			test: op('alerts.slack.test'),
		},
		slackChannels: {
			get: op('alerts.slackChannels.get'),
			list: op('alerts.slackChannels.list'),
		},
		slackOauth: {
			delete: op('alerts.slackOauth.delete'),
		},
		webhooks: {
			test: op('alerts.webhooks.test'),
		},
	},
	allowlist: {
		delete: op('allowlist.delete'),
		deleteMany: op('allowlist.deleteMany'),
		import: {
			create: op('allowlist.import.create'),
		},
		whitelists: {
			add: op('allowlist.whitelists.add'),
			get: op('allowlist.whitelists.get'),
			list: op('allowlist.whitelists.list'),
		},
	},
	bounceClassification: {
		metrics: {
			create: op('bounceClassification.metrics.create'),
		},
	},
	bounces: {
		add: op('bounces.add'),
		delete: op('bounces.delete'),
		deleteAll: op('bounces.deleteAll'),
		get: op('bounces.get'),
		import: {
			create: op('bounces.import.create'),
		},
		list: op('bounces.list'),
	},
	complaints: {
		add: op('complaints.add'),
		delete: op('complaints.delete'),
		deleteAll: op('complaints.deleteAll'),
		get: op('complaints.get'),
		import: {
			create: op('complaints.import.create'),
		},
		list: op('complaints.list'),
	},
	credentials: {
		create: op('credentials.create'),
		delete: op('credentials.delete'),
		deleteAll: op('credentials.deleteAll'),
		list: op('credentials.list'),
		update: op('credentials.update'),
	},
	customMessageLimit: {
		limitCustomEnable: {
			update: op('customMessageLimit.limitCustomEnable.update'),
		},
		limitCustomMonthly: {
			delete: op('customMessageLimit.limitCustomMonthly.delete'),
			get: op('customMessageLimit.limitCustomMonthly.get'),
			update: op('customMessageLimit.limitCustomMonthly.update'),
		},
	},
	delegatedDipps: {
		subaccountsIpPools: {
			list: op('delegatedDipps.subaccountsIpPools.list'),
		},
	},
	dkimSecurity: {
		domains: {
			rotate: op('dkimSecurity.domains.rotate'),
		},
		domainsRotation: {
			update: op('dkimSecurity.domainsRotation.update'),
		},
	},
	domainKeys: {
		dkimAuthority: {
			update: op('domainKeys.dkimAuthority.update'),
		},
		dkimSelector: {
			update: op('domainKeys.dkimSelector.update'),
		},
		keys: {
			activate: op('domainKeys.keys.activate'),
			create: op('domainKeys.keys.create'),
			deactivate: op('domainKeys.keys.deactivate'),
			delete: op('domainKeys.keys.delete'),
		},
		list: op('domainKeys.list'),
		listByDomain: op('domainKeys.listByDomain'),
	},
	domainTemplates: {
		copy: {
			update: op('domainTemplates.copy.update'),
		},
		rename: {
			update: op('domainTemplates.rename.update'),
		},
		templates: {
			create: op('domainTemplates.templates.create'),
			delete: op('domainTemplates.templates.delete'),
			deleteAll: op('domainTemplates.templates.deleteAll'),
			get: op('domainTemplates.templates.get'),
			list: op('domainTemplates.templates.list'),
			update: op('domainTemplates.templates.update'),
		},
		versions: {
			create: op('domainTemplates.versions.create'),
			delete: op('domainTemplates.versions.delete'),
			get: op('domainTemplates.versions.get'),
			list: op('domainTemplates.versions.list'),
			update: op('domainTemplates.versions.update'),
		},
		versionsCopy: {
			update: op('domainTemplates.versionsCopy.update'),
		},
	},
	domainTracking: {
		status: {
			list: op('domainTracking.status.list'),
		},
		tracking: {
			list: op('domainTracking.tracking.list'),
		},
		trackingClick: {
			update: op('domainTracking.trackingClick.update'),
		},
		trackingOpen: {
			update: op('domainTracking.trackingOpen.update'),
		},
		trackingUnsubscribe: {
			update: op('domainTracking.trackingUnsubscribe.update'),
		},
		x509: {
			create: op('domainTracking.x509.create'),
			update: op('domainTracking.x509.update'),
		},
	},
	domainWebhooks: {
		createMany: op('domainWebhooks.createMany'),
		deleteMany: op('domainWebhooks.deleteMany'),
		list: op('domainWebhooks.list'),
		updateMany: op('domainWebhooks.updateMany'),
		webhooks: {
			get: op('domainWebhooks.webhooks.get'),
		},
	},
	domains: {
		create: op('domains.create'),
		delete: op('domains.delete'),
		get: op('domains.get'),
		list: op('domains.list'),
		update: op('domains.update'),
		verify: op('domains.verify'),
	},
	dynamicIpPools: {
		configureDomain: op('dynamicIpPools.configureDomain'),
		domains: {
			list: op('dynamicIpPools.domains.list'),
		},
		domainsHistory: {
			list: op('dynamicIpPools.domainsHistory.list'),
		},
		domainsOverride: {
			delete: op('dynamicIpPools.domainsOverride.delete'),
			update: op('dynamicIpPools.domainsOverride.update'),
		},
		domainsPreview: {
			get: op('dynamicIpPools.domainsPreview.get'),
		},
		dynamicPools: {
			add: op('dynamicIpPools.dynamicPools.add'),
			delete: op('dynamicIpPools.dynamicPools.delete'),
			deleteAll: op('dynamicIpPools.dynamicPools.deleteAll'),
			list: op('dynamicIpPools.dynamicPools.list'),
			update: op('dynamicIpPools.dynamicPools.update'),
		},
		dynamicPoolsAssignable: {
			list: op('dynamicIpPools.dynamicPoolsAssignable.list'),
		},
		dynamicPoolsEnroll: {
			create: op('dynamicIpPools.dynamicPoolsEnroll.create'),
		},
		enrollAll: op('dynamicIpPools.enrollAll'),
		history: {
			list: op('dynamicIpPools.history.list'),
		},
	},
	events: {
		list: op('events.list'),
	},
	forwards: {
		create: op('forwards.create'),
		delete: op('forwards.delete'),
		get: op('forwards.get'),
		list: op('forwards.list'),
		update: op('forwards.update'),
	},
	ipAddressWarmup: {
		ipWarmups: {
			create: op('ipAddressWarmup.ipWarmups.create'),
			delete: op('ipAddressWarmup.ipWarmups.delete'),
			get: op('ipAddressWarmup.ipWarmups.get'),
			list: op('ipAddressWarmup.ipWarmups.list'),
		},
	},
	ipAllowlist: {
		ipWhitelist: {
			add: op('ipAllowlist.ipWhitelist.add'),
			delete: op('ipAllowlist.ipWhitelist.delete'),
			list: op('ipAllowlist.ipWhitelist.list'),
			update: op('ipAllowlist.ipWhitelist.update'),
		},
	},
	ipPools: {
		add: op('ipPools.add'),
		delegate: {
			delete: op('ipPools.delegate.delete'),
			update: op('ipPools.delegate.update'),
		},
		delete: op('ipPools.delete'),
		domains: {
			list: op('ipPools.domains.list'),
		},
		get: op('ipPools.get'),
		ips: {
			add: op('ipPools.ips.add'),
			delete: op('ipPools.ips.delete'),
		},
		ipsJson: {
			add: op('ipPools.ipsJson.add'),
		},
		list: op('ipPools.list'),
		update: op('ipPools.update'),
	},
	ips: {
		accountSettings: {
			list: op('ips.accountSettings.list'),
			update: op('ips.accountSettings.update'),
		},
		delete: op('ips.delete'),
		details: {
			list: op('ips.details.list'),
		},
		domain: {
			get: op('ips.domain.get'),
			update: op('ips.domain.update'),
		},
		domains: {
			assign: op('ips.domains.assign'),
			deleteAll: op('ips.domains.deleteAll'),
			list: op('ips.domains.list'),
		},
		get: op('ips.get'),
		ipBand: {
			create: op('ips.ipBand.create'),
		},
		list: op('ips.list'),
		pool: {
			delete: op('ips.pool.delete'),
		},
		requestNew: {
			add: op('ips.requestNew.add'),
			list: op('ips.requestNew.list'),
		},
		subaccounts: {
			update: op('ips.subaccounts.update'),
		},
	},
	keys: {
		create: op('keys.create'),
		delete: op('keys.delete'),
		list: op('keys.list'),
		public: {
			regenerate: op('keys.public.regenerate'),
		},
	},
	limits: {
		create: op('limits.create'),
		delete: op('limits.delete'),
		get: op('limits.get'),
		limitsPrimary: {
			create: op('limits.limitsPrimary.create'),
			delete: op('limits.limitsPrimary.delete'),
			list: op('limits.limitsPrimary.list'),
			update: op('limits.limitsPrimary.update'),
		},
		list: op('limits.list'),
		update: op('limits.update'),
	},
	logs: {
		create: op('logs.create'),
	},
	mailingLists: {
		lists: {
			create: op('mailingLists.lists.create'),
			delete: op('mailingLists.lists.delete'),
			get: op('mailingLists.lists.get'),
			list: op('mailingLists.lists.list'),
			update: op('mailingLists.lists.update'),
		},
		members: {
			create: op('mailingLists.members.create'),
			delete: op('mailingLists.members.delete'),
			get: op('mailingLists.members.get'),
			list: op('mailingLists.members.list'),
			update: op('mailingLists.members.update'),
		},
		membersCsv: {
			create: op('mailingLists.membersCsv.create'),
		},
		membersJson: {
			create: op('mailingLists.membersJson.create'),
		},
		membersPages: {
			list: op('mailingLists.membersPages.list'),
		},
		pages: {
			list: op('mailingLists.pages.list'),
		},
	},
	messages: {
		envelopes: {
			delete: op('messages.envelopes.delete'),
		},
		get: op('messages.get'),
		resend: op('messages.resend'),
		send: op('messages.send'),
		sendMime: op('messages.sendMime'),
		sendingQueues: {
			list: op('messages.sendingQueues.list'),
		},
	},
	metrics: {
		create: op('metrics.create'),
		usageMetrics: {
			create: op('metrics.usageMetrics.create'),
		},
	},
	routes: {
		create: op('routes.create'),
		delete: op('routes.delete'),
		get: op('routes.get'),
		list: op('routes.list'),
		match: {
			list: op('routes.match.list'),
		},
		update: op('routes.update'),
	},
	sendAlerts: {
		alertsSend: {
			create: op('sendAlerts.alertsSend.create'),
			delete: op('sendAlerts.alertsSend.delete'),
			get: op('sendAlerts.alertsSend.get'),
			list: op('sendAlerts.alertsSend.list'),
			update: op('sendAlerts.alertsSend.update'),
		},
		hits: {
			list: op('sendAlerts.hits.list'),
		},
	},
	subaccounts: {
		create: op('subaccounts.create'),
		delete: op('subaccounts.delete'),
		disable: op('subaccounts.disable'),
		enable: op('subaccounts.enable'),
		get: op('subaccounts.get'),
		list: op('subaccounts.list'),
		subaccountsFeatures: {
			update: op('subaccounts.subaccountsFeatures.update'),
		},
		subaccountsLimitCustomMonthly: {
			delete: op('subaccounts.subaccountsLimitCustomMonthly.delete'),
			get: op('subaccounts.subaccountsLimitCustomMonthly.get'),
			update: op('subaccounts.subaccountsLimitCustomMonthly.update'),
		},
	},
	tagsNew: {
		tags: {
			create: op('tagsNew.tags.create'),
			delete: op('tagsNew.tags.delete'),
			update: op('tagsNew.tags.update'),
		},
		tagsLimits: {
			get: op('tagsNew.tagsLimits.get'),
		},
	},
	unsubscribe: {
		import: {
			create: op('unsubscribe.import.create'),
		},
		unsubscribes: {
			add: op('unsubscribe.unsubscribes.add'),
			delete: op('unsubscribe.unsubscribes.delete'),
			deleteAll: op('unsubscribe.unsubscribes.deleteAll'),
			get: op('unsubscribe.unsubscribes.get'),
			list: op('unsubscribe.unsubscribes.list'),
		},
	},
	users: {
		get: op('users.get'),
		list: op('users.list'),
		me: {
			list: op('users.me.list'),
		},
	},
} as const;

export const mailgunEndpointSchemas = {
	'accountManagement.accounts.update': mailgunSchemaEntry(
		'accountManagement.accounts.update',
	),
	'accountManagement.authRecipients.add': mailgunSchemaEntry(
		'accountManagement.authRecipients.add',
	),
	'accountManagement.authRecipients.delete': mailgunSchemaEntry(
		'accountManagement.authRecipients.delete',
	),
	'accountManagement.authRecipients.list': mailgunSchemaEntry(
		'accountManagement.authRecipients.list',
	),
	'accountManagement.features.update': mailgunSchemaEntry(
		'accountManagement.features.update',
	),
	'accountManagement.httpSigningKey.create': mailgunSchemaEntry(
		'accountManagement.httpSigningKey.create',
	),
	'accountManagement.httpSigningKey.get': mailgunSchemaEntry(
		'accountManagement.httpSigningKey.get',
	),
	'accountManagement.resendActivationEmail.resend': mailgunSchemaEntry(
		'accountManagement.resendActivationEmail.resend',
	),
	'accountTemplates.copy.update': mailgunSchemaEntry(
		'accountTemplates.copy.update',
	),
	'accountTemplates.rename.update': mailgunSchemaEntry(
		'accountTemplates.rename.update',
	),
	'accountTemplates.templates.create': mailgunSchemaEntry(
		'accountTemplates.templates.create',
	),
	'accountTemplates.templates.delete': mailgunSchemaEntry(
		'accountTemplates.templates.delete',
	),
	'accountTemplates.templates.deleteAll': mailgunSchemaEntry(
		'accountTemplates.templates.deleteAll',
	),
	'accountTemplates.templates.get': mailgunSchemaEntry(
		'accountTemplates.templates.get',
	),
	'accountTemplates.templates.list': mailgunSchemaEntry(
		'accountTemplates.templates.list',
	),
	'accountTemplates.templates.update': mailgunSchemaEntry(
		'accountTemplates.templates.update',
	),
	'accountTemplates.versions.create': mailgunSchemaEntry(
		'accountTemplates.versions.create',
	),
	'accountTemplates.versions.delete': mailgunSchemaEntry(
		'accountTemplates.versions.delete',
	),
	'accountTemplates.versions.get': mailgunSchemaEntry(
		'accountTemplates.versions.get',
	),
	'accountTemplates.versions.list': mailgunSchemaEntry(
		'accountTemplates.versions.list',
	),
	'accountTemplates.versions.update': mailgunSchemaEntry(
		'accountTemplates.versions.update',
	),
	'accountTemplates.versionsCopy.update': mailgunSchemaEntry(
		'accountTemplates.versionsCopy.update',
	),
	'accountWebhooks.delete': mailgunSchemaEntry('accountWebhooks.delete'),
	'accountWebhooks.deleteMany': mailgunSchemaEntry(
		'accountWebhooks.deleteMany',
	),
	'accountWebhooks.list': mailgunSchemaEntry('accountWebhooks.list'),
	'accountWebhooks.webhooks.create': mailgunSchemaEntry(
		'accountWebhooks.webhooks.create',
	),
	'accountWebhooks.webhooks.get': mailgunSchemaEntry(
		'accountWebhooks.webhooks.get',
	),
	'accountWebhooks.webhooks.update': mailgunSchemaEntry(
		'accountWebhooks.webhooks.update',
	),
	'alerts.email.test': mailgunSchemaEntry('alerts.email.test'),
	'alerts.events.list': mailgunSchemaEntry('alerts.events.list'),
	'alerts.settings.list': mailgunSchemaEntry('alerts.settings.list'),
	'alerts.settingsEvents.add': mailgunSchemaEntry('alerts.settingsEvents.add'),
	'alerts.settingsEvents.delete': mailgunSchemaEntry(
		'alerts.settingsEvents.delete',
	),
	'alerts.settingsEvents.update': mailgunSchemaEntry(
		'alerts.settingsEvents.update',
	),
	'alerts.settingsSlack.delete': mailgunSchemaEntry(
		'alerts.settingsSlack.delete',
	),
	'alerts.settingsSlack.update': mailgunSchemaEntry(
		'alerts.settingsSlack.update',
	),
	'alerts.settingsWebhooksSigningKey.update': mailgunSchemaEntry(
		'alerts.settingsWebhooksSigningKey.update',
	),
	'alerts.slack.test': mailgunSchemaEntry('alerts.slack.test'),
	'alerts.slackChannels.get': mailgunSchemaEntry('alerts.slackChannels.get'),
	'alerts.slackChannels.list': mailgunSchemaEntry('alerts.slackChannels.list'),
	'alerts.slackOauth.delete': mailgunSchemaEntry('alerts.slackOauth.delete'),
	'alerts.webhooks.test': mailgunSchemaEntry('alerts.webhooks.test'),
	'allowlist.delete': mailgunSchemaEntry('allowlist.delete'),
	'allowlist.deleteMany': mailgunSchemaEntry('allowlist.deleteMany'),
	'allowlist.import.create': mailgunSchemaEntry('allowlist.import.create'),
	'allowlist.whitelists.add': mailgunSchemaEntry('allowlist.whitelists.add'),
	'allowlist.whitelists.get': mailgunSchemaEntry('allowlist.whitelists.get'),
	'allowlist.whitelists.list': mailgunSchemaEntry('allowlist.whitelists.list'),
	'bounceClassification.metrics.create': mailgunSchemaEntry(
		'bounceClassification.metrics.create',
	),
	'bounces.add': mailgunSchemaEntry('bounces.add'),
	'bounces.delete': mailgunSchemaEntry('bounces.delete'),
	'bounces.deleteAll': mailgunSchemaEntry('bounces.deleteAll'),
	'bounces.get': mailgunSchemaEntry('bounces.get'),
	'bounces.import.create': mailgunSchemaEntry('bounces.import.create'),
	'bounces.list': mailgunSchemaEntry('bounces.list'),
	'complaints.add': mailgunSchemaEntry('complaints.add'),
	'complaints.delete': mailgunSchemaEntry('complaints.delete'),
	'complaints.deleteAll': mailgunSchemaEntry('complaints.deleteAll'),
	'complaints.get': mailgunSchemaEntry('complaints.get'),
	'complaints.import.create': mailgunSchemaEntry('complaints.import.create'),
	'complaints.list': mailgunSchemaEntry('complaints.list'),
	'credentials.create': mailgunSchemaEntry('credentials.create'),
	'credentials.delete': mailgunSchemaEntry('credentials.delete'),
	'credentials.deleteAll': mailgunSchemaEntry('credentials.deleteAll'),
	'credentials.list': mailgunSchemaEntry('credentials.list'),
	'credentials.update': mailgunSchemaEntry('credentials.update'),
	'customMessageLimit.limitCustomEnable.update': mailgunSchemaEntry(
		'customMessageLimit.limitCustomEnable.update',
	),
	'customMessageLimit.limitCustomMonthly.delete': mailgunSchemaEntry(
		'customMessageLimit.limitCustomMonthly.delete',
	),
	'customMessageLimit.limitCustomMonthly.get': mailgunSchemaEntry(
		'customMessageLimit.limitCustomMonthly.get',
	),
	'customMessageLimit.limitCustomMonthly.update': mailgunSchemaEntry(
		'customMessageLimit.limitCustomMonthly.update',
	),
	'delegatedDipps.subaccountsIpPools.list': mailgunSchemaEntry(
		'delegatedDipps.subaccountsIpPools.list',
	),
	'dkimSecurity.domains.rotate': mailgunSchemaEntry(
		'dkimSecurity.domains.rotate',
	),
	'dkimSecurity.domainsRotation.update': mailgunSchemaEntry(
		'dkimSecurity.domainsRotation.update',
	),
	'domainKeys.dkimAuthority.update': mailgunSchemaEntry(
		'domainKeys.dkimAuthority.update',
	),
	'domainKeys.dkimSelector.update': mailgunSchemaEntry(
		'domainKeys.dkimSelector.update',
	),
	'domainKeys.keys.activate': mailgunSchemaEntry('domainKeys.keys.activate'),
	'domainKeys.keys.create': mailgunSchemaEntry('domainKeys.keys.create'),
	'domainKeys.keys.deactivate': mailgunSchemaEntry(
		'domainKeys.keys.deactivate',
	),
	'domainKeys.keys.delete': mailgunSchemaEntry('domainKeys.keys.delete'),
	'domainKeys.list': mailgunSchemaEntry('domainKeys.list'),
	'domainKeys.listByDomain': mailgunSchemaEntry('domainKeys.listByDomain'),
	'domainTemplates.copy.update': mailgunSchemaEntry(
		'domainTemplates.copy.update',
	),
	'domainTemplates.rename.update': mailgunSchemaEntry(
		'domainTemplates.rename.update',
	),
	'domainTemplates.templates.create': mailgunSchemaEntry(
		'domainTemplates.templates.create',
	),
	'domainTemplates.templates.delete': mailgunSchemaEntry(
		'domainTemplates.templates.delete',
	),
	'domainTemplates.templates.deleteAll': mailgunSchemaEntry(
		'domainTemplates.templates.deleteAll',
	),
	'domainTemplates.templates.get': mailgunSchemaEntry(
		'domainTemplates.templates.get',
	),
	'domainTemplates.templates.list': mailgunSchemaEntry(
		'domainTemplates.templates.list',
	),
	'domainTemplates.templates.update': mailgunSchemaEntry(
		'domainTemplates.templates.update',
	),
	'domainTemplates.versions.create': mailgunSchemaEntry(
		'domainTemplates.versions.create',
	),
	'domainTemplates.versions.delete': mailgunSchemaEntry(
		'domainTemplates.versions.delete',
	),
	'domainTemplates.versions.get': mailgunSchemaEntry(
		'domainTemplates.versions.get',
	),
	'domainTemplates.versions.list': mailgunSchemaEntry(
		'domainTemplates.versions.list',
	),
	'domainTemplates.versions.update': mailgunSchemaEntry(
		'domainTemplates.versions.update',
	),
	'domainTemplates.versionsCopy.update': mailgunSchemaEntry(
		'domainTemplates.versionsCopy.update',
	),
	'domainTracking.status.list': mailgunSchemaEntry(
		'domainTracking.status.list',
	),
	'domainTracking.tracking.list': mailgunSchemaEntry(
		'domainTracking.tracking.list',
	),
	'domainTracking.trackingClick.update': mailgunSchemaEntry(
		'domainTracking.trackingClick.update',
	),
	'domainTracking.trackingOpen.update': mailgunSchemaEntry(
		'domainTracking.trackingOpen.update',
	),
	'domainTracking.trackingUnsubscribe.update': mailgunSchemaEntry(
		'domainTracking.trackingUnsubscribe.update',
	),
	'domainTracking.x509.create': mailgunSchemaEntry(
		'domainTracking.x509.create',
	),
	'domainTracking.x509.update': mailgunSchemaEntry(
		'domainTracking.x509.update',
	),
	'domainWebhooks.createMany': mailgunSchemaEntry('domainWebhooks.createMany'),
	'domainWebhooks.deleteMany': mailgunSchemaEntry('domainWebhooks.deleteMany'),
	'domainWebhooks.list': mailgunSchemaEntry('domainWebhooks.list'),
	'domainWebhooks.updateMany': mailgunSchemaEntry('domainWebhooks.updateMany'),
	'domainWebhooks.webhooks.get': mailgunSchemaEntry(
		'domainWebhooks.webhooks.get',
	),
	'domains.create': mailgunSchemaEntry('domains.create'),
	'domains.delete': mailgunSchemaEntry('domains.delete'),
	'domains.get': mailgunSchemaEntry('domains.get'),
	'domains.list': mailgunSchemaEntry('domains.list'),
	'domains.update': mailgunSchemaEntry('domains.update'),
	'domains.verify': mailgunSchemaEntry('domains.verify'),
	'dynamicIpPools.configureDomain': mailgunSchemaEntry(
		'dynamicIpPools.configureDomain',
	),
	'dynamicIpPools.domains.list': mailgunSchemaEntry(
		'dynamicIpPools.domains.list',
	),
	'dynamicIpPools.domainsHistory.list': mailgunSchemaEntry(
		'dynamicIpPools.domainsHistory.list',
	),
	'dynamicIpPools.domainsOverride.delete': mailgunSchemaEntry(
		'dynamicIpPools.domainsOverride.delete',
	),
	'dynamicIpPools.domainsOverride.update': mailgunSchemaEntry(
		'dynamicIpPools.domainsOverride.update',
	),
	'dynamicIpPools.domainsPreview.get': mailgunSchemaEntry(
		'dynamicIpPools.domainsPreview.get',
	),
	'dynamicIpPools.dynamicPools.add': mailgunSchemaEntry(
		'dynamicIpPools.dynamicPools.add',
	),
	'dynamicIpPools.dynamicPools.delete': mailgunSchemaEntry(
		'dynamicIpPools.dynamicPools.delete',
	),
	'dynamicIpPools.dynamicPools.deleteAll': mailgunSchemaEntry(
		'dynamicIpPools.dynamicPools.deleteAll',
	),
	'dynamicIpPools.dynamicPools.list': mailgunSchemaEntry(
		'dynamicIpPools.dynamicPools.list',
	),
	'dynamicIpPools.dynamicPools.update': mailgunSchemaEntry(
		'dynamicIpPools.dynamicPools.update',
	),
	'dynamicIpPools.dynamicPoolsAssignable.list': mailgunSchemaEntry(
		'dynamicIpPools.dynamicPoolsAssignable.list',
	),
	'dynamicIpPools.dynamicPoolsEnroll.create': mailgunSchemaEntry(
		'dynamicIpPools.dynamicPoolsEnroll.create',
	),
	'dynamicIpPools.enrollAll': mailgunSchemaEntry('dynamicIpPools.enrollAll'),
	'dynamicIpPools.history.list': mailgunSchemaEntry(
		'dynamicIpPools.history.list',
	),
	'events.list': mailgunSchemaEntry('events.list'),
	'forwards.create': mailgunSchemaEntry('forwards.create'),
	'forwards.delete': mailgunSchemaEntry('forwards.delete'),
	'forwards.get': mailgunSchemaEntry('forwards.get'),
	'forwards.list': mailgunSchemaEntry('forwards.list'),
	'forwards.update': mailgunSchemaEntry('forwards.update'),
	'ipAddressWarmup.ipWarmups.create': mailgunSchemaEntry(
		'ipAddressWarmup.ipWarmups.create',
	),
	'ipAddressWarmup.ipWarmups.delete': mailgunSchemaEntry(
		'ipAddressWarmup.ipWarmups.delete',
	),
	'ipAddressWarmup.ipWarmups.get': mailgunSchemaEntry(
		'ipAddressWarmup.ipWarmups.get',
	),
	'ipAddressWarmup.ipWarmups.list': mailgunSchemaEntry(
		'ipAddressWarmup.ipWarmups.list',
	),
	'ipAllowlist.ipWhitelist.add': mailgunSchemaEntry(
		'ipAllowlist.ipWhitelist.add',
	),
	'ipAllowlist.ipWhitelist.delete': mailgunSchemaEntry(
		'ipAllowlist.ipWhitelist.delete',
	),
	'ipAllowlist.ipWhitelist.list': mailgunSchemaEntry(
		'ipAllowlist.ipWhitelist.list',
	),
	'ipAllowlist.ipWhitelist.update': mailgunSchemaEntry(
		'ipAllowlist.ipWhitelist.update',
	),
	'ipPools.add': mailgunSchemaEntry('ipPools.add'),
	'ipPools.delegate.delete': mailgunSchemaEntry('ipPools.delegate.delete'),
	'ipPools.delegate.update': mailgunSchemaEntry('ipPools.delegate.update'),
	'ipPools.delete': mailgunSchemaEntry('ipPools.delete'),
	'ipPools.domains.list': mailgunSchemaEntry('ipPools.domains.list'),
	'ipPools.get': mailgunSchemaEntry('ipPools.get'),
	'ipPools.ips.add': mailgunSchemaEntry('ipPools.ips.add'),
	'ipPools.ips.delete': mailgunSchemaEntry('ipPools.ips.delete'),
	'ipPools.ipsJson.add': mailgunSchemaEntry('ipPools.ipsJson.add'),
	'ipPools.list': mailgunSchemaEntry('ipPools.list'),
	'ipPools.update': mailgunSchemaEntry('ipPools.update'),
	'ips.accountSettings.list': mailgunSchemaEntry('ips.accountSettings.list'),
	'ips.accountSettings.update': mailgunSchemaEntry(
		'ips.accountSettings.update',
	),
	'ips.delete': mailgunSchemaEntry('ips.delete'),
	'ips.details.list': mailgunSchemaEntry('ips.details.list'),
	'ips.domain.get': mailgunSchemaEntry('ips.domain.get'),
	'ips.domain.update': mailgunSchemaEntry('ips.domain.update'),
	'ips.domains.assign': mailgunSchemaEntry('ips.domains.assign'),
	'ips.domains.deleteAll': mailgunSchemaEntry('ips.domains.deleteAll'),
	'ips.domains.list': mailgunSchemaEntry('ips.domains.list'),
	'ips.get': mailgunSchemaEntry('ips.get'),
	'ips.ipBand.create': mailgunSchemaEntry('ips.ipBand.create'),
	'ips.list': mailgunSchemaEntry('ips.list'),
	'ips.pool.delete': mailgunSchemaEntry('ips.pool.delete'),
	'ips.requestNew.add': mailgunSchemaEntry('ips.requestNew.add'),
	'ips.requestNew.list': mailgunSchemaEntry('ips.requestNew.list'),
	'ips.subaccounts.update': mailgunSchemaEntry('ips.subaccounts.update'),
	'keys.create': mailgunSchemaEntry('keys.create'),
	'keys.delete': mailgunSchemaEntry('keys.delete'),
	'keys.list': mailgunSchemaEntry('keys.list'),
	'keys.public.regenerate': mailgunSchemaEntry('keys.public.regenerate'),
	'limits.create': mailgunSchemaEntry('limits.create'),
	'limits.delete': mailgunSchemaEntry('limits.delete'),
	'limits.get': mailgunSchemaEntry('limits.get'),
	'limits.limitsPrimary.create': mailgunSchemaEntry(
		'limits.limitsPrimary.create',
	),
	'limits.limitsPrimary.delete': mailgunSchemaEntry(
		'limits.limitsPrimary.delete',
	),
	'limits.limitsPrimary.list': mailgunSchemaEntry('limits.limitsPrimary.list'),
	'limits.limitsPrimary.update': mailgunSchemaEntry(
		'limits.limitsPrimary.update',
	),
	'limits.list': mailgunSchemaEntry('limits.list'),
	'limits.update': mailgunSchemaEntry('limits.update'),
	'logs.create': mailgunSchemaEntry('logs.create'),
	'mailingLists.lists.create': mailgunSchemaEntry('mailingLists.lists.create'),
	'mailingLists.lists.delete': mailgunSchemaEntry('mailingLists.lists.delete'),
	'mailingLists.lists.get': mailgunSchemaEntry('mailingLists.lists.get'),
	'mailingLists.lists.list': mailgunSchemaEntry('mailingLists.lists.list'),
	'mailingLists.lists.update': mailgunSchemaEntry('mailingLists.lists.update'),
	'mailingLists.members.create': mailgunSchemaEntry(
		'mailingLists.members.create',
	),
	'mailingLists.members.delete': mailgunSchemaEntry(
		'mailingLists.members.delete',
	),
	'mailingLists.members.get': mailgunSchemaEntry('mailingLists.members.get'),
	'mailingLists.members.list': mailgunSchemaEntry('mailingLists.members.list'),
	'mailingLists.members.update': mailgunSchemaEntry(
		'mailingLists.members.update',
	),
	'mailingLists.membersCsv.create': mailgunSchemaEntry(
		'mailingLists.membersCsv.create',
	),
	'mailingLists.membersJson.create': mailgunSchemaEntry(
		'mailingLists.membersJson.create',
	),
	'mailingLists.membersPages.list': mailgunSchemaEntry(
		'mailingLists.membersPages.list',
	),
	'mailingLists.pages.list': mailgunSchemaEntry('mailingLists.pages.list'),
	'messages.envelopes.delete': mailgunSchemaEntry('messages.envelopes.delete'),
	'messages.get': mailgunSchemaEntry('messages.get'),
	'messages.resend': mailgunSchemaEntry('messages.resend'),
	'messages.send': mailgunSchemaEntry('messages.send'),
	'messages.sendMime': mailgunSchemaEntry('messages.sendMime'),
	'messages.sendingQueues.list': mailgunSchemaEntry(
		'messages.sendingQueues.list',
	),
	'metrics.create': mailgunSchemaEntry('metrics.create'),
	'metrics.usageMetrics.create': mailgunSchemaEntry(
		'metrics.usageMetrics.create',
	),
	'routes.create': mailgunSchemaEntry('routes.create'),
	'routes.delete': mailgunSchemaEntry('routes.delete'),
	'routes.get': mailgunSchemaEntry('routes.get'),
	'routes.list': mailgunSchemaEntry('routes.list'),
	'routes.match.list': mailgunSchemaEntry('routes.match.list'),
	'routes.update': mailgunSchemaEntry('routes.update'),
	'sendAlerts.alertsSend.create': mailgunSchemaEntry(
		'sendAlerts.alertsSend.create',
	),
	'sendAlerts.alertsSend.delete': mailgunSchemaEntry(
		'sendAlerts.alertsSend.delete',
	),
	'sendAlerts.alertsSend.get': mailgunSchemaEntry('sendAlerts.alertsSend.get'),
	'sendAlerts.alertsSend.list': mailgunSchemaEntry(
		'sendAlerts.alertsSend.list',
	),
	'sendAlerts.alertsSend.update': mailgunSchemaEntry(
		'sendAlerts.alertsSend.update',
	),
	'sendAlerts.hits.list': mailgunSchemaEntry('sendAlerts.hits.list'),
	'subaccounts.create': mailgunSchemaEntry('subaccounts.create'),
	'subaccounts.delete': mailgunSchemaEntry('subaccounts.delete'),
	'subaccounts.disable': mailgunSchemaEntry('subaccounts.disable'),
	'subaccounts.enable': mailgunSchemaEntry('subaccounts.enable'),
	'subaccounts.get': mailgunSchemaEntry('subaccounts.get'),
	'subaccounts.list': mailgunSchemaEntry('subaccounts.list'),
	'subaccounts.subaccountsFeatures.update': mailgunSchemaEntry(
		'subaccounts.subaccountsFeatures.update',
	),
	'subaccounts.subaccountsLimitCustomMonthly.delete': mailgunSchemaEntry(
		'subaccounts.subaccountsLimitCustomMonthly.delete',
	),
	'subaccounts.subaccountsLimitCustomMonthly.get': mailgunSchemaEntry(
		'subaccounts.subaccountsLimitCustomMonthly.get',
	),
	'subaccounts.subaccountsLimitCustomMonthly.update': mailgunSchemaEntry(
		'subaccounts.subaccountsLimitCustomMonthly.update',
	),
	'tagsNew.tags.create': mailgunSchemaEntry('tagsNew.tags.create'),
	'tagsNew.tags.delete': mailgunSchemaEntry('tagsNew.tags.delete'),
	'tagsNew.tags.update': mailgunSchemaEntry('tagsNew.tags.update'),
	'tagsNew.tagsLimits.get': mailgunSchemaEntry('tagsNew.tagsLimits.get'),
	'unsubscribe.import.create': mailgunSchemaEntry('unsubscribe.import.create'),
	'unsubscribe.unsubscribes.add': mailgunSchemaEntry(
		'unsubscribe.unsubscribes.add',
	),
	'unsubscribe.unsubscribes.delete': mailgunSchemaEntry(
		'unsubscribe.unsubscribes.delete',
	),
	'unsubscribe.unsubscribes.deleteAll': mailgunSchemaEntry(
		'unsubscribe.unsubscribes.deleteAll',
	),
	'unsubscribe.unsubscribes.get': mailgunSchemaEntry(
		'unsubscribe.unsubscribes.get',
	),
	'unsubscribe.unsubscribes.list': mailgunSchemaEntry(
		'unsubscribe.unsubscribes.list',
	),
	'users.get': mailgunSchemaEntry('users.get'),
	'users.list': mailgunSchemaEntry('users.list'),
	'users.me.list': mailgunSchemaEntry('users.me.list'),
} satisfies RequiredPluginEndpointSchemas<typeof mailgunEndpointsNested>;

export const mailgunEndpointMeta = {
	'accountManagement.accounts.update': {
		riskLevel: 'write',
		description: 'Update variable account settings.',
	},
	'accountManagement.authRecipients.add': {
		riskLevel: 'destructive',
		description: 'Add authorized email recipient for a sandbox domain.',
	},
	'accountManagement.authRecipients.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an authorized sandbox domain email recipient.',
	},
	'accountManagement.authRecipients.list': {
		riskLevel: 'read',
		description: 'Get authorized email recipients for a sandbox domain.',
	},
	'accountManagement.features.update': {
		riskLevel: 'write',
		description: 'Update account feature.',
	},
	'accountManagement.httpSigningKey.create': {
		riskLevel: 'destructive',
		description: 'Create or regenerate webhook signing key on an account.',
	},
	'accountManagement.httpSigningKey.get': {
		riskLevel: 'destructive',
		description: 'Get webhook signing key saved on the account.',
	},
	'accountManagement.resendActivationEmail.resend': {
		riskLevel: 'destructive',
		description: 'Resend account activation email to the account owner.',
	},
	'accountTemplates.copy.update': {
		riskLevel: 'write',
		description: 'Copy a template (PUT /v4/templates/{template_name}/copy).',
	},
	'accountTemplates.rename.update': {
		riskLevel: 'write',
		description:
			'Rename a template (PUT /v4/templates/{template_name}/rename/{new_template_name}).',
	},
	'accountTemplates.templates.create': {
		riskLevel: 'write',
		description: 'Create an account-level template.',
	},
	'accountTemplates.templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an account-level template.',
	},
	'accountTemplates.templates.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all account-level templates.',
	},
	'accountTemplates.templates.get': {
		riskLevel: 'read',
		description: 'Get an account-level template.',
	},
	'accountTemplates.templates.list': {
		riskLevel: 'read',
		description: 'Get account-level templates.',
	},
	'accountTemplates.templates.update': {
		riskLevel: 'write',
		description: 'Update an account-level template.',
	},
	'accountTemplates.versions.create': {
		riskLevel: 'write',
		description: 'Create an account-level template version.',
	},
	'accountTemplates.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an account-level template version.',
	},
	'accountTemplates.versions.get': {
		riskLevel: 'read',
		description: 'Get an account-level template version.',
	},
	'accountTemplates.versions.list': {
		riskLevel: 'read',
		description: 'Get all account-level template versions.',
	},
	'accountTemplates.versions.update': {
		riskLevel: 'write',
		description: 'Update an account-level template version.',
	},
	'accountTemplates.versionsCopy.update': {
		riskLevel: 'write',
		description: 'Copy an account-level template version.',
	},
	'accountWebhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete account-level webhook by ID.',
	},
	'accountWebhooks.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete account-level webhooks.',
	},
	'accountWebhooks.list': {
		riskLevel: 'read',
		description: 'List account-level webhooks.',
	},
	'accountWebhooks.webhooks.create': {
		riskLevel: 'write',
		description: 'Create an account-level webhook.',
	},
	'accountWebhooks.webhooks.get': {
		riskLevel: 'read',
		description: 'Get account-level webhook by ID.',
	},
	'accountWebhooks.webhooks.update': {
		riskLevel: 'write',
		description: 'Update an account-level webhook.',
	},
	'alerts.email.test': {
		riskLevel: 'destructive',
		description: 'Test message (POST /v1/alerts/email/test).',
	},
	'alerts.events.list': {
		riskLevel: 'read',
		description: 'List events (GET /v1/alerts/events).',
	},
	'alerts.settings.list': {
		riskLevel: 'read',
		description: 'List Alerts (GET /v1/alerts/settings).',
	},
	'alerts.settingsEvents.add': {
		riskLevel: 'destructive',
		description: 'Add Alert (POST /v1/alerts/settings/events).',
	},
	'alerts.settingsEvents.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove Alert (DELETE /v1/alerts/settings/events/{id}).',
	},
	'alerts.settingsEvents.update': {
		riskLevel: 'write',
		description: 'Update Alert (PUT /v1/alerts/settings/events/{id}).',
	},
	'alerts.settingsSlack.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Slack settings.',
	},
	'alerts.settingsSlack.update': {
		riskLevel: 'write',
		description: 'Update Slack settings.',
	},
	'alerts.settingsWebhooksSigningKey.update': {
		riskLevel: 'destructive',
		description: 'Reset Webhook Signing Key.',
	},
	'alerts.slack.test': {
		riskLevel: 'destructive',
		description: 'Test message (POST /v1/alerts/slack/test).',
	},
	'alerts.slackChannels.get': {
		riskLevel: 'read',
		description: 'Get Slack channel (GET /v1/alerts/slack/channels/{id}).',
	},
	'alerts.slackChannels.list': {
		riskLevel: 'read',
		description: 'List Slack channels (GET /v1/alerts/slack/channels).',
	},
	'alerts.slackOauth.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke Slack access token.',
	},
	'alerts.webhooks.test': {
		riskLevel: 'destructive',
		description: 'Test webhook (POST /v1/alerts/webhooks/test).',
	},
	'allowlist.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove entry from allowlist.',
	},
	'allowlist.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear allowlist (DELETE /v3/{domain_name}/whitelists).',
	},
	'allowlist.import.create': {
		riskLevel: 'write',
		description: 'Import allowlist (POST /v3/{domain_name}/whitelists/import).',
	},
	'allowlist.whitelists.add': {
		riskLevel: 'write',
		description: 'Add allowlist record.',
	},
	'allowlist.whitelists.get': {
		riskLevel: 'read',
		description: 'Lookup allowlist record.',
	},
	'allowlist.whitelists.list': {
		riskLevel: 'read',
		description: 'List allowlist records for domain.',
	},
	'bounceClassification.metrics.create': {
		riskLevel: 'write',
		description: 'List statistic v2 (POST /v2/bounce-classification/metrics).',
	},
	'bounces.add': {
		riskLevel: 'write',
		description: 'Add bounces (POST /v3/{domain_name}/bounces).',
	},
	'bounces.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove bounce (DELETE /v3/{domain_name}/bounces/{address}).',
	},
	'bounces.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear all bounces (DELETE /v3/{domain_name}/bounces).',
	},
	'bounces.get': {
		riskLevel: 'read',
		description: 'Lookup bounce record.',
	},
	'bounces.import.create': {
		riskLevel: 'write',
		description: 'Import list of bounces.',
	},
	'bounces.list': {
		riskLevel: 'read',
		description: 'List all bounces (GET /v3/{domain_name}/bounces).',
	},
	'complaints.add': {
		riskLevel: 'write',
		description: 'Add complaints (POST /v3/{domain_name}/complaints).',
	},
	'complaints.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove complaint (DELETE /v3/{domain_name}/complaints/{address}).',
	},
	'complaints.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear all complaints.',
	},
	'complaints.get': {
		riskLevel: 'read',
		description: 'Lookup complaint record.',
	},
	'complaints.import.create': {
		riskLevel: 'write',
		description: 'Import complaint list.',
	},
	'complaints.list': {
		riskLevel: 'read',
		description: 'List all complaints (GET /v3/{domain_name}/complaints).',
	},
	'credentials.create': {
		riskLevel: 'destructive',
		description: 'Create Mailgun SMTP credentials for a given domain.',
	},
	'credentials.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Mailgun SMTP credentials.',
	},
	'credentials.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all Mailgun SMTP credentials for a domain.',
	},
	'credentials.list': {
		riskLevel: 'read',
		description: 'List Mailgun SMTP credential metadata for a given domain.',
	},
	'credentials.update': {
		riskLevel: 'destructive',
		description: 'Update Mailgun SMTP credentials.',
	},
	'customMessageLimit.limitCustomEnable.update': {
		riskLevel: 'write',
		description: 'Re-enable account disabled for hitting send limit.',
	},
	'customMessageLimit.limitCustomMonthly.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom sending limit.',
	},
	'customMessageLimit.limitCustomMonthly.get': {
		riskLevel: 'read',
		description: 'Get current custom sending limit.',
	},
	'customMessageLimit.limitCustomMonthly.update': {
		riskLevel: 'write',
		description: 'Set a custom sending limit.',
	},
	'delegatedDipps.subaccountsIpPools.list': {
		riskLevel: 'read',
		description: 'List DIPPs delegated to subaccounts.',
	},
	'dkimSecurity.domains.rotate': {
		riskLevel: 'destructive',
		description: 'Rotate Automatic Sender Security DKIM key for a domain.',
	},
	'dkimSecurity.domainsRotation.update': {
		riskLevel: 'destructive',
		description:
			'Update Automatic Sender Security DKIM key rotation for a domain.',
	},
	'domainKeys.dkimAuthority.update': {
		riskLevel: 'write',
		description: 'Update DKIM authority.',
	},
	'domainKeys.dkimSelector.update': {
		riskLevel: 'write',
		description: 'Update a DKIM selector.',
	},
	'domainKeys.keys.activate': {
		riskLevel: 'destructive',
		description: 'Activate a domain key.',
	},
	'domainKeys.keys.create': {
		riskLevel: 'destructive',
		description: 'Create a domain key (POST /v1/dkim/keys).',
	},
	'domainKeys.keys.deactivate': {
		riskLevel: 'destructive',
		description: 'Deactivate a domain key.',
	},
	'domainKeys.keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a domain key (DELETE /v1/dkim/keys).',
	},
	'domainKeys.list': {
		riskLevel: 'read',
		description: 'List keys for all domains.',
	},
	'domainKeys.listByDomain': {
		riskLevel: 'read',
		description: 'List domain keys (GET /v4/domains/{authority_name}/keys).',
	},
	'domainTemplates.copy.update': {
		riskLevel: 'write',
		description:
			'Copy a template (PUT /v3/{domain_name}/templates/{template_name}/copy).',
	},
	'domainTemplates.rename.update': {
		riskLevel: 'write',
		description:
			'Rename a template (PUT /v3/{domain_name}/templates/{template_name}/rename/{new_template_name}).',
	},
	'domainTemplates.templates.create': {
		riskLevel: 'write',
		description: 'Create a template (POST /v3/{domain_name}/templates).',
	},
	'domainTemplates.templates.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a template (DELETE /v3/{domain_name}/templates/{template_name}).',
	},
	'domainTemplates.templates.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete all templates.',
	},
	'domainTemplates.templates.get': {
		riskLevel: 'read',
		description:
			'Get template (GET /v3/{domain_name}/templates/{template_name}).',
	},
	'domainTemplates.templates.list': {
		riskLevel: 'read',
		description: 'Get templates (GET /v3/{domain_name}/templates).',
	},
	'domainTemplates.templates.update': {
		riskLevel: 'write',
		description:
			'Update template (PUT /v3/{domain_name}/templates/{template_name}).',
	},
	'domainTemplates.versions.create': {
		riskLevel: 'write',
		description: 'Create a template version.',
	},
	'domainTemplates.versions.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a version (DELETE /v3/{domain_name}/templates/{template_name}/versions/{version_name}).',
	},
	'domainTemplates.versions.get': {
		riskLevel: 'read',
		description:
			'Get a version (GET /v3/{domain_name}/templates/{template_name}/versions/{version_name}).',
	},
	'domainTemplates.versions.list': {
		riskLevel: 'read',
		description: 'Get all template versions.',
	},
	'domainTemplates.versions.update': {
		riskLevel: 'write',
		description:
			'Update a version (PUT /v3/{domain_name}/templates/{template_name}/versions/{version_name}).',
	},
	'domainTemplates.versionsCopy.update': {
		riskLevel: 'write',
		description:
			'Copy a version (PUT /v3/{domain_name}/templates/{template_name}/versions/{version_name}/copy/{new_version_name}).',
	},
	'domainTracking.status.list': {
		riskLevel: 'read',
		description: 'Tracking Certificate: Get certificate and status.',
	},
	'domainTracking.tracking.list': {
		riskLevel: 'read',
		description: 'Get tracking settings.',
	},
	'domainTracking.trackingClick.update': {
		riskLevel: 'write',
		description: 'Update click tracking settings.',
	},
	'domainTracking.trackingOpen.update': {
		riskLevel: 'write',
		description: 'Update open tracking settings.',
	},
	'domainTracking.trackingUnsubscribe.update': {
		riskLevel: 'write',
		description: 'Update unsubscribe tracking settings.',
	},
	'domainTracking.x509.create': {
		riskLevel: 'write',
		description: 'Tracking Certificate: Generate.',
	},
	'domainTracking.x509.update': {
		riskLevel: 'write',
		description: 'Tracking Certificate: Regenerate expired certificate.',
	},
	'domainWebhooks.createMany': {
		riskLevel: 'write',
		description: 'Create domain webhooks (v4).',
	},
	'domainWebhooks.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete domain webhooks (v4).',
	},
	'domainWebhooks.list': {
		riskLevel: 'read',
		description: 'Get domain webhooks (GET /v3/domains/{domain}/webhooks).',
	},
	'domainWebhooks.updateMany': {
		riskLevel: 'write',
		description: 'Update domain webhooks (v4).',
	},
	'domainWebhooks.webhooks.get': {
		riskLevel: 'read',
		description: 'Get domain webhooks by type.',
	},
	'domains.create': {
		riskLevel: 'write',
		description: 'Create a domain (POST /v4/domains).',
	},
	'domains.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a domain (DELETE /v3/domains/{name}).',
	},
	'domains.get': {
		riskLevel: 'read',
		description: 'Get domain details (GET /v4/domains/{name}).',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'Get domains (GET /v4/domains).',
	},
	'domains.update': {
		riskLevel: 'write',
		description: 'Update domain (PUT /v4/domains/{name}).',
	},
	'domains.verify': {
		riskLevel: 'write',
		description: 'Verify Domain (PUT /v4/domains/{name}/verify).',
	},
	'dynamicIpPools.configureDomain': {
		riskLevel: 'write',
		description: 'Enroll domain (POST /v3/domains/{name}/dynamic_pools).',
	},
	'dynamicIpPools.domains.list': {
		riskLevel: 'read',
		description: 'List all domains assigned to dynamic IP pools.',
	},
	'dynamicIpPools.domainsHistory.list': {
		riskLevel: 'read',
		description:
			'List domain history (GET /v1/dynamic_pools/domains/{name}/history).',
	},
	'dynamicIpPools.domainsOverride.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove override (DELETE /v1/dynamic_pools/domains/{name}/override).',
	},
	'dynamicIpPools.domainsOverride.update': {
		riskLevel: 'write',
		description: 'Override domain assignment.',
	},
	'dynamicIpPools.domainsPreview.get': {
		riskLevel: 'read',
		description: 'Preview domain assignment.',
	},
	'dynamicIpPools.dynamicPools.add': {
		riskLevel: 'write',
		description: 'Add IP to Dynamic IP Pool.',
	},
	'dynamicIpPools.dynamicPools.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove domain from dynamic IP pools.',
	},
	'dynamicIpPools.dynamicPools.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove all dynamic IP pools.',
	},
	'dynamicIpPools.dynamicPools.list': {
		riskLevel: 'read',
		description: 'List all Dynamic IP pools.',
	},
	'dynamicIpPools.dynamicPools.update': {
		riskLevel: 'write',
		description: 'Update pool IPs (PATCH /v3/dynamic_pools/{pool_name}).',
	},
	'dynamicIpPools.dynamicPoolsAssignable.list': {
		riskLevel: 'read',
		description: 'List assignable domains.',
	},
	'dynamicIpPools.dynamicPoolsEnroll.create': {
		riskLevel: 'write',
		description: 'Enroll all account domains.',
	},
	'dynamicIpPools.enrollAll': {
		riskLevel: 'write',
		description: 'Initialize/set IPs for all pools.',
	},
	'dynamicIpPools.history.list': {
		riskLevel: 'read',
		description: 'List account history.',
	},
	'events.list': {
		riskLevel: 'read',
		description: 'Retrieves a paginated list of events.',
	},
	'forwards.create': {
		riskLevel: 'write',
		description: 'Create a forward rule.',
	},
	'forwards.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a single forward rule by ID.',
	},
	'forwards.get': {
		riskLevel: 'read',
		description: 'Get a single forward rule by ID.',
	},
	'forwards.list': {
		riskLevel: 'read',
		description: 'List forward rules (GET /v3/forwards).',
	},
	'forwards.update': {
		riskLevel: 'write',
		description: 'Update a single forward rule by ID.',
	},
	'ipAddressWarmup.ipWarmups.create': {
		riskLevel: 'write',
		description: 'Creates a warmup plan for an IP Address.',
	},
	'ipAddressWarmup.ipWarmups.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancels the warmup plan for an IP address.',
	},
	'ipAddressWarmup.ipWarmups.get': {
		riskLevel: 'read',
		description: 'Retrieves the status of an in-flight IP warmup.',
	},
	'ipAddressWarmup.ipWarmups.list': {
		riskLevel: 'read',
		description: 'Retrieves the list of in-flight IP address warmup statuses.',
	},
	'ipAllowlist.ipWhitelist.add': {
		riskLevel: 'write',
		description: 'Add Mailgun account IP allowlist entry.',
	},
	'ipAllowlist.ipWhitelist.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Mailgun account IP allowlist entry.',
	},
	'ipAllowlist.ipWhitelist.list': {
		riskLevel: 'read',
		description: 'List Mailgun account IP allowlist entries.',
	},
	'ipAllowlist.ipWhitelist.update': {
		riskLevel: 'write',
		description:
			"Update individual Mailgun account IP allowlist entry's description.",
	},
	'ipPools.add': {
		riskLevel: 'write',
		description: 'Add a new DIPP to the account.',
	},
	'ipPools.delegate.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Revoke DIPP from Subaccount.',
	},
	'ipPools.delegate.update': {
		riskLevel: 'write',
		description: 'Delegate DIPP to Subaccount.',
	},
	'ipPools.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete the DIPP (DELETE /v3/ip_pools/{pool_id}).',
	},
	'ipPools.domains.list': {
		riskLevel: 'read',
		description: 'Get domains linked to DIPP.',
	},
	'ipPools.get': {
		riskLevel: 'read',
		description: 'Get DIPP details (GET /v3/ip_pools/{pool_id}).',
	},
	'ipPools.ips.add': {
		riskLevel: 'write',
		description: 'Add an IP to a DIPP (PUT /v3/ip_pools/{pool_id}/ips/{ip}).',
	},
	'ipPools.ips.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an IP from a DIPP.',
	},
	'ipPools.ipsJson.add': {
		riskLevel: 'write',
		description: 'Add multiple IPs to the DIPP.',
	},
	'ipPools.list': {
		riskLevel: 'read',
		description: 'List dedicated IP pools of the account.',
	},
	'ipPools.update': {
		riskLevel: 'write',
		description: 'Edit DIPP (PATCH /v3/ip_pools/{pool_id}).',
	},
	'ips.accountSettings.list': {
		riskLevel: 'read',
		description: 'Get DIPP spillover settings for an account.',
	},
	'ips.accountSettings.update': {
		riskLevel: 'write',
		description: 'Set or Modify the dedicated IP pool used for IP spillover.',
	},
	'ips.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an IP from the domain pool, unlink a DIPP or remove the domain pool.',
	},
	'ips.details.list': {
		riskLevel: 'read',
		description: 'List account IPs - detailed view.',
	},
	'ips.domain.get': {
		riskLevel: 'read',
		description: 'Get the dedicated IP pool used for spillover for a domain.',
	},
	'ips.domain.update': {
		riskLevel: 'write',
		description:
			'Set or modify the dediciated IP pool used for spillover for a domain.',
	},
	'ips.domains.assign': {
		riskLevel: 'write',
		description: 'Assign an IP to all account domains.',
	},
	'ips.domains.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove an IP from all account domains.',
	},
	'ips.domains.list': {
		riskLevel: 'read',
		description:
			'Get all domains of an account where a specific IP is assigned.',
	},
	'ips.get': {
		riskLevel: 'read',
		description: 'Get details about account IP.',
	},
	'ips.ipBand.create': {
		riskLevel: 'write',
		description: 'Place account IP into a dedicated IP band.',
	},
	'ips.list': {
		riskLevel: 'read',
		description: 'List account IPs (GET /v3/ips).',
	},
	'ips.pool.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove an IP from the domain pool, unlink a DIPP or remove the domain pool.',
	},
	'ips.requestNew.add': {
		riskLevel: 'destructive',
		description: 'Add a new dedicated IP to the account.',
	},
	'ips.requestNew.list': {
		riskLevel: 'read',
		description:
			'Return the number of IPs available to the account per its billing plan.',
	},
	'ips.subaccounts.update': {
		riskLevel: 'write',
		description: 'Update subaccount IP assignments.',
	},
	'keys.create': {
		riskLevel: 'destructive',
		description: 'Create Mailgun API key.',
	},
	'keys.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete Mailgun API key.',
	},
	'keys.list': {
		riskLevel: 'read',
		description: 'List Mailgun API keys.',
	},
	'keys.public.regenerate': {
		riskLevel: 'destructive',
		description: 'Regenerate Mailgun Public API key.',
	},
	'limits.create': {
		riskLevel: 'write',
		description: 'Create a limit for an account or subaccount.',
	},
	'limits.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a limit for an account given the metric name in the path.',
	},
	'limits.get': {
		riskLevel: 'read',
		description:
			'Get a limit for a subaccount for the given metric if it exists, otherwise returns 404. Takes the SubAccountID from the X-Mailgun-On-Behalf-Of header.',
	},
	'limits.limitsPrimary.create': {
		riskLevel: 'write',
		description: 'Create parent-level limit warning settings for an account.',
	},
	'limits.limitsPrimary.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete parent-level limit warning settings for an account.',
	},
	'limits.limitsPrimary.list': {
		riskLevel: 'read',
		description: 'Get parent-level limit warning settings for an account.',
	},
	'limits.limitsPrimary.update': {
		riskLevel: 'write',
		description: 'Update parent-level limit warning settings for an account.',
	},
	'limits.list': {
		riskLevel: 'read',
		description: 'List all limits for a given subaccount.',
	},
	'limits.update': {
		riskLevel: 'write',
		description:
			'Update a limit for an account given the metric name in the path.',
	},
	'logs.create': {
		riskLevel: 'write',
		description: 'List logs (POST /v1/analytics/logs).',
	},
	'mailingLists.lists.create': {
		riskLevel: 'write',
		description: 'Create a mailing list.',
	},
	'mailingLists.lists.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a mailing list.',
	},
	'mailingLists.lists.get': {
		riskLevel: 'read',
		description: 'Get a mailing list by address.',
	},
	'mailingLists.lists.list': {
		riskLevel: 'read',
		description: 'Get mailing lists (GET /v3/lists).',
	},
	'mailingLists.lists.update': {
		riskLevel: 'write',
		description: 'Update a mailing list.',
	},
	'mailingLists.members.create': {
		riskLevel: 'write',
		description: 'Create a mailing list member.',
	},
	'mailingLists.members.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a member (DELETE /v3/lists/{list_address}/members/{member_address}).',
	},
	'mailingLists.members.get': {
		riskLevel: 'read',
		description:
			'Get a member (GET /v3/lists/{list_address}/members/{member_address}).',
	},
	'mailingLists.members.list': {
		riskLevel: 'read',
		description: 'Get mailing lists members.',
	},
	'mailingLists.members.update': {
		riskLevel: 'write',
		description: 'Update a mailing list member.',
	},
	'mailingLists.membersCsv.create': {
		riskLevel: 'write',
		description: 'Bulk upload members to a mailing list (CSV).',
	},
	'mailingLists.membersJson.create': {
		riskLevel: 'write',
		description: 'Bulk upload members to a mailing list (JSON).',
	},
	'mailingLists.membersPages.list': {
		riskLevel: 'read',
		description:
			'Get members by page (GET /v3/lists/{list_address}/members/pages).',
	},
	'mailingLists.pages.list': {
		riskLevel: 'read',
		description: 'Get mailing lists by page.',
	},
	'messages.envelopes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete scheduled and undelivered mail.',
	},
	'messages.get': {
		riskLevel: 'read',
		description: 'Retrieve a stored email.',
	},
	'messages.resend': {
		riskLevel: 'destructive',
		description:
			'Resend an email (POST /v3/domains/{domain_name}/messages/{storage_key}).',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description: 'Send an email (POST /v3/{domain_name}/messages).',
	},
	'messages.sendMime': {
		riskLevel: 'destructive',
		description: 'Send an email in MIME format.',
	},
	'messages.sendingQueues.list': {
		riskLevel: 'read',
		description: 'Get messages queue status.',
	},
	'metrics.create': {
		riskLevel: 'write',
		description: 'Query account metrics.',
	},
	'metrics.usageMetrics.create': {
		riskLevel: 'write',
		description: 'Query account usage metrics.',
	},
	'routes.create': {
		riskLevel: 'write',
		description: 'Create a route (POST /v3/routes).',
	},
	'routes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a route (DELETE /v3/routes/{id}).',
	},
	'routes.get': {
		riskLevel: 'read',
		description: 'Get a route (GET /v3/routes/{id}).',
	},
	'routes.list': {
		riskLevel: 'read',
		description: 'Get all routes (GET /v3/routes).',
	},
	'routes.match.list': {
		riskLevel: 'read',
		description: 'Match address to route.',
	},
	'routes.update': {
		riskLevel: 'write',
		description: 'Update a route (PUT /v3/routes/{id}).',
	},
	'sendAlerts.alertsSend.create': {
		riskLevel: 'destructive',
		description: 'Create a send alert for an account.',
	},
	'sendAlerts.alertsSend.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a send alert (DELETE /v1/thresholds/alerts/send/{name}).',
	},
	'sendAlerts.alertsSend.get': {
		riskLevel: 'read',
		description: 'Get a send alert (GET /v1/thresholds/alerts/send/{name}).',
	},
	'sendAlerts.alertsSend.list': {
		riskLevel: 'read',
		description: 'List send alerts (GET /v1/thresholds/alerts/send).',
	},
	'sendAlerts.alertsSend.update': {
		riskLevel: 'destructive',
		description: 'Update a send alert (PUT /v1/thresholds/alerts/send/{name}).',
	},
	'sendAlerts.hits.list': {
		riskLevel: 'read',
		description: 'List account hits (GET /v1/thresholds/hits).',
	},
	'subaccounts.create': {
		riskLevel: 'destructive',
		description: 'Create a subaccount (POST /v5/accounts/subaccounts).',
	},
	'subaccounts.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a subaccount (DELETE /v5/accounts/subaccounts).',
	},
	'subaccounts.disable': {
		riskLevel: 'destructive',
		description: 'Disable a subaccount.',
	},
	'subaccounts.enable': {
		riskLevel: 'destructive',
		description:
			'Enable a subaccount (POST /v5/accounts/subaccounts/{subaccount_id}/enable).',
	},
	'subaccounts.get': {
		riskLevel: 'read',
		description: 'Get a single subaccount.',
	},
	'subaccounts.list': {
		riskLevel: 'read',
		description: 'List all subaccounts.',
	},
	'subaccounts.subaccountsFeatures.update': {
		riskLevel: 'destructive',
		description: 'Update subaccount feature.',
	},
	'subaccounts.subaccountsLimitCustomMonthly.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a custom sending limit.',
	},
	'subaccounts.subaccountsLimitCustomMonthly.get': {
		riskLevel: 'read',
		description: 'Get current custom sending limit.',
	},
	'subaccounts.subaccountsLimitCustomMonthly.update': {
		riskLevel: 'write',
		description: 'Set a custom sending limit.',
	},
	'tagsNew.tags.create': {
		riskLevel: 'write',
		description: 'Post query to list account tags or search for single tag.',
	},
	'tagsNew.tags.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete account tag (DELETE /v1/analytics/tags).',
	},
	'tagsNew.tags.update': {
		riskLevel: 'write',
		description: 'Update account tag (PUT /v1/analytics/tags).',
	},
	'tagsNew.tagsLimits.get': {
		riskLevel: 'read',
		description: 'Get account tag limit information.',
	},
	'unsubscribe.import.create': {
		riskLevel: 'write',
		description: 'Import unsubscribe list.',
	},
	'unsubscribe.unsubscribes.add': {
		riskLevel: 'write',
		description: 'Add unsubscribes (POST /v3/{domain_name}/unsubscribes).',
	},
	'unsubscribe.unsubscribes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove unsubscribe (DELETE /v3/{domain_name}/unsubscribes/{address}).',
	},
	'unsubscribe.unsubscribes.deleteAll': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Clear all unsubscribes.',
	},
	'unsubscribe.unsubscribes.get': {
		riskLevel: 'read',
		description: 'Lookup unsubscribe record.',
	},
	'unsubscribe.unsubscribes.list': {
		riskLevel: 'read',
		description: 'List all unsubscribes.',
	},
	'users.get': {
		riskLevel: 'read',
		description: "Get a user's details.",
	},
	'users.list': {
		riskLevel: 'read',
		description: 'Get users on an account.',
	},
	'users.me.list': {
		riskLevel: 'read',
		description: "Get one's own user details.",
	},
} as const satisfies RequiredPluginEndpointMeta<typeof mailgunEndpointsNested>;
