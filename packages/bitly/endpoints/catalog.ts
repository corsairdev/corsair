// Generated with endpoints/operation-types.ts from Bitly's OpenAPI spec:
// one entry per operation in bitly-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { bitlySchemaEntry } from './openapi-schema';
import { createBitlyOperation as op } from './operations';

export const bitlyEndpointsNested = {
	bitlinks: {
		create: op('bitlinks.create'),
		delete: op('bitlinks.delete'),
		expand: op('bitlinks.expand'),
		get: op('bitlinks.get'),
		getAgenticTraffic: op('bitlinks.getAgenticTraffic'),
		getClicks: op('bitlinks.getClicks'),
		getClicksSummary: op('bitlinks.getClicksSummary'),
		getEngagements: op('bitlinks.getEngagements'),
		getEngagementsSummary: op('bitlinks.getEngagementsSummary'),
		getMetricsByCity: op('bitlinks.getMetricsByCity'),
		getMetricsByCountry: op('bitlinks.getMetricsByCountry'),
		getMetricsByDevice: op('bitlinks.getMetricsByDevice'),
		getMetricsByReferrer: op('bitlinks.getMetricsByReferrer'),
		getMetricsByReferrerName: op('bitlinks.getMetricsByReferrerName'),
		getMetricsByReferringDomain: op('bitlinks.getMetricsByReferringDomain'),
		getReferrersByDomain: op('bitlinks.getReferrersByDomain'),
		list: op('bitlinks.list'),
		listSorted: op('bitlinks.listSorted'),
		shorten: op('bitlinks.shorten'),
		update: op('bitlinks.update'),
		updateMany: op('bitlinks.updateMany'),
	},
	bulkUploads: {
		create: op('bulkUploads.create'),
		get: op('bulkUploads.get'),
		list: op('bulkUploads.list'),
	},
	campaigns: {
		create: op('campaigns.create'),
		get: op('campaigns.get'),
		list: op('campaigns.list'),
		update: op('campaigns.update'),
	},
	channels: {
		addBitlinks: op('channels.addBitlinks'),
		create: op('channels.create'),
		get: op('channels.get'),
		list: op('channels.list'),
		update: op('channels.update'),
	},
	customBitlinks: {
		create: op('customBitlinks.create'),
		get: op('customBitlinks.get'),
		getClicks: op('customBitlinks.getClicks'),
		getClicksByDestination: op('customBitlinks.getClicksByDestination'),
		update: op('customBitlinks.update'),
	},
	customDomains: {
		create: op('customDomains.create'),
		get: op('customDomains.get'),
		getDns: op('customDomains.getDns'),
		list: op('customDomains.list'),
		update: op('customDomains.update'),
	},
	domains: {
		getAgreements: op('domains.getAgreements'),
		listShortenable: op('domains.listShortenable'),
		purchase: op('domains.purchase'),
		search: op('domains.search'),
	},
	groups: {
		createExport: op('groups.createExport'),
		get: op('groups.get'),
		getAgenticTrafficRollup: op('groups.getAgenticTrafficRollup'),
		getClicks: op('groups.getClicks'),
		getEngagementsOverTime: op('groups.getEngagementsOverTime'),
		getFeatureUsage: op('groups.getFeatureUsage'),
		getHistoricalUsage: op('groups.getHistoricalUsage'),
		getLinkClicksByCity: op('groups.getLinkClicksByCity'),
		getLinkClicksByCountry: op('groups.getLinkClicksByCountry'),
		getLinkClicksByDevice: op('groups.getLinkClicksByDevice'),
		getLinkClicksByReferrer: op('groups.getLinkClicksByReferrer'),
		getLinkClicksOverTime: op('groups.getLinkClicksOverTime'),
		getMetricsByCity: op('groups.getMetricsByCity'),
		getMetricsByCountry: op('groups.getMetricsByCountry'),
		getMetricsByDevice: op('groups.getMetricsByDevice'),
		getMetricsByReferrer: op('groups.getMetricsByReferrer'),
		getMetricsByReferringNetwork: op('groups.getMetricsByReferringNetwork'),
		getPreferences: op('groups.getPreferences'),
		getScansByCity: op('groups.getScansByCity'),
		getScansByCountry: op('groups.getScansByCountry'),
		getScansOverTime: op('groups.getScansOverTime'),
		getShortenCounts: op('groups.getShortenCounts'),
		getTopLinksAndQrCodes: op('groups.getTopLinksAndQrCodes'),
		getTopLinksByClicks: op('groups.getTopLinksByClicks'),
		getTopLinksByEngagement: op('groups.getTopLinksByEngagement'),
		getTopQrCodesByScans: op('groups.getTopQrCodesByScans'),
		list: op('groups.list'),
		listTags: op('groups.listTags'),
		update: op('groups.update'),
		updatePreferences: op('groups.updatePreferences'),
	},
	oauthApps: {
		get: op('oauthApps.get'),
	},
	organizations: {
		get: op('organizations.get'),
		getPlanLimits: op('organizations.getPlanLimits'),
		getShortenCounts: op('organizations.getShortenCounts'),
		getShortenCountsByGroup: op('organizations.getShortenCountsByGroup'),
		list: op('organizations.list'),
	},
	qrCodes: {
		create: op('qrCodes.create'),
		delete: op('qrCodes.delete'),
		get: op('qrCodes.get'),
		getImage: op('qrCodes.getImage'),
		getScans: op('qrCodes.getScans'),
		getScansByBrowser: op('qrCodes.getScansByBrowser'),
		getScansByCity: op('qrCodes.getScansByCity'),
		getScansByCountry: op('qrCodes.getScansByCountry'),
		getScansByDeviceOs: op('qrCodes.getScansByDeviceOs'),
		getScansSummary: op('qrCodes.getScansSummary'),
		list: op('qrCodes.list'),
		redirect: op('qrCodes.redirect'),
		update: op('qrCodes.update'),
		updateMany: op('qrCodes.updateMany'),
		upgradeToBitlink: op('qrCodes.upgradeToBitlink'),
	},
	siteMetrics: {
		getButtonClicksByCity: op('siteMetrics.getButtonClicksByCity'),
		getButtonClicksByCountry: op('siteMetrics.getButtonClicksByCountry'),
		getButtonClicksByDevice: op('siteMetrics.getButtonClicksByDevice'),
		getButtonClicksOverTime: op('siteMetrics.getButtonClicksOverTime'),
		getCardDownloadsOverTime: op('siteMetrics.getCardDownloadsOverTime'),
		getOverview: op('siteMetrics.getOverview'),
		getTopButtons: op('siteMetrics.getTopButtons'),
		getViewsByCity: op('siteMetrics.getViewsByCity'),
		getViewsByCountry: op('siteMetrics.getViewsByCountry'),
		getViewsByDevice: op('siteMetrics.getViewsByDevice'),
		getViewsByReferrer: op('siteMetrics.getViewsByReferrer'),
		getViewsOverTime: op('siteMetrics.getViewsOverTime'),
	},
	sites: {
		addImage: op('sites.addImage'),
		applyTemplate: op('sites.applyTemplate'),
		clone: op('sites.clone'),
		create: op('sites.create'),
		createBlock: op('sites.createBlock'),
		createContainer: op('sites.createContainer'),
		delete: op('sites.delete'),
		deleteBlock: op('sites.deleteBlock'),
		deleteRedirect: op('sites.deleteRedirect'),
		discardDraft: op('sites.discardDraft'),
		get: op('sites.get'),
		getLinkPerformance: op('sites.getLinkPerformance'),
		getMetricsByCity: op('sites.getMetricsByCity'),
		getMetricsByCountry: op('sites.getMetricsByCountry'),
		getMetricsByDevice: op('sites.getMetricsByDevice'),
		getMetricsByReferrer: op('sites.getMetricsByReferrer'),
		getViews: op('sites.getViews'),
		getViewsSummary: op('sites.getViewsSummary'),
		list: op('sites.list'),
		listTemplates: op('sites.listTemplates'),
		prevalidateYoutubeVideo: op('sites.prevalidateYoutubeVideo'),
		publish: op('sites.publish'),
		update: op('sites.update'),
		updateAppearance: op('sites.updateAppearance'),
		updateBlock: op('sites.updateBlock'),
	},
	user: {
		get: op('user.get'),
		getPlatformLimits: op('user.getPlatformLimits'),
		update: op('user.update'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
		verify: op('webhooks.verify'),
	},
} as const;

export const bitlyEndpointSchemas = {
	'bitlinks.create': bitlySchemaEntry('bitlinks.create'),
	'bitlinks.delete': bitlySchemaEntry('bitlinks.delete'),
	'bitlinks.expand': bitlySchemaEntry('bitlinks.expand'),
	'bitlinks.get': bitlySchemaEntry('bitlinks.get'),
	'bitlinks.getAgenticTraffic': bitlySchemaEntry('bitlinks.getAgenticTraffic'),
	'bitlinks.getClicks': bitlySchemaEntry('bitlinks.getClicks'),
	'bitlinks.getClicksSummary': bitlySchemaEntry('bitlinks.getClicksSummary'),
	'bitlinks.getEngagements': bitlySchemaEntry('bitlinks.getEngagements'),
	'bitlinks.getEngagementsSummary': bitlySchemaEntry(
		'bitlinks.getEngagementsSummary',
	),
	'bitlinks.getMetricsByCity': bitlySchemaEntry('bitlinks.getMetricsByCity'),
	'bitlinks.getMetricsByCountry': bitlySchemaEntry(
		'bitlinks.getMetricsByCountry',
	),
	'bitlinks.getMetricsByDevice': bitlySchemaEntry(
		'bitlinks.getMetricsByDevice',
	),
	'bitlinks.getMetricsByReferrer': bitlySchemaEntry(
		'bitlinks.getMetricsByReferrer',
	),
	'bitlinks.getMetricsByReferrerName': bitlySchemaEntry(
		'bitlinks.getMetricsByReferrerName',
	),
	'bitlinks.getMetricsByReferringDomain': bitlySchemaEntry(
		'bitlinks.getMetricsByReferringDomain',
	),
	'bitlinks.getReferrersByDomain': bitlySchemaEntry(
		'bitlinks.getReferrersByDomain',
	),
	'bitlinks.list': bitlySchemaEntry('bitlinks.list'),
	'bitlinks.listSorted': bitlySchemaEntry('bitlinks.listSorted'),
	'bitlinks.shorten': bitlySchemaEntry('bitlinks.shorten'),
	'bitlinks.update': bitlySchemaEntry('bitlinks.update'),
	'bitlinks.updateMany': bitlySchemaEntry('bitlinks.updateMany'),
	'bulkUploads.create': bitlySchemaEntry('bulkUploads.create'),
	'bulkUploads.get': bitlySchemaEntry('bulkUploads.get'),
	'bulkUploads.list': bitlySchemaEntry('bulkUploads.list'),
	'campaigns.create': bitlySchemaEntry('campaigns.create'),
	'campaigns.get': bitlySchemaEntry('campaigns.get'),
	'campaigns.list': bitlySchemaEntry('campaigns.list'),
	'campaigns.update': bitlySchemaEntry('campaigns.update'),
	'channels.addBitlinks': bitlySchemaEntry('channels.addBitlinks'),
	'channels.create': bitlySchemaEntry('channels.create'),
	'channels.get': bitlySchemaEntry('channels.get'),
	'channels.list': bitlySchemaEntry('channels.list'),
	'channels.update': bitlySchemaEntry('channels.update'),
	'customBitlinks.create': bitlySchemaEntry('customBitlinks.create'),
	'customBitlinks.get': bitlySchemaEntry('customBitlinks.get'),
	'customBitlinks.getClicks': bitlySchemaEntry('customBitlinks.getClicks'),
	'customBitlinks.getClicksByDestination': bitlySchemaEntry(
		'customBitlinks.getClicksByDestination',
	),
	'customBitlinks.update': bitlySchemaEntry('customBitlinks.update'),
	'customDomains.create': bitlySchemaEntry('customDomains.create'),
	'customDomains.get': bitlySchemaEntry('customDomains.get'),
	'customDomains.getDns': bitlySchemaEntry('customDomains.getDns'),
	'customDomains.list': bitlySchemaEntry('customDomains.list'),
	'customDomains.update': bitlySchemaEntry('customDomains.update'),
	'domains.getAgreements': bitlySchemaEntry('domains.getAgreements'),
	'domains.listShortenable': bitlySchemaEntry('domains.listShortenable'),
	'domains.purchase': bitlySchemaEntry('domains.purchase'),
	'domains.search': bitlySchemaEntry('domains.search'),
	'groups.createExport': bitlySchemaEntry('groups.createExport'),
	'groups.get': bitlySchemaEntry('groups.get'),
	'groups.getAgenticTrafficRollup': bitlySchemaEntry(
		'groups.getAgenticTrafficRollup',
	),
	'groups.getClicks': bitlySchemaEntry('groups.getClicks'),
	'groups.getEngagementsOverTime': bitlySchemaEntry(
		'groups.getEngagementsOverTime',
	),
	'groups.getFeatureUsage': bitlySchemaEntry('groups.getFeatureUsage'),
	'groups.getHistoricalUsage': bitlySchemaEntry('groups.getHistoricalUsage'),
	'groups.getLinkClicksByCity': bitlySchemaEntry('groups.getLinkClicksByCity'),
	'groups.getLinkClicksByCountry': bitlySchemaEntry(
		'groups.getLinkClicksByCountry',
	),
	'groups.getLinkClicksByDevice': bitlySchemaEntry(
		'groups.getLinkClicksByDevice',
	),
	'groups.getLinkClicksByReferrer': bitlySchemaEntry(
		'groups.getLinkClicksByReferrer',
	),
	'groups.getLinkClicksOverTime': bitlySchemaEntry(
		'groups.getLinkClicksOverTime',
	),
	'groups.getMetricsByCity': bitlySchemaEntry('groups.getMetricsByCity'),
	'groups.getMetricsByCountry': bitlySchemaEntry('groups.getMetricsByCountry'),
	'groups.getMetricsByDevice': bitlySchemaEntry('groups.getMetricsByDevice'),
	'groups.getMetricsByReferrer': bitlySchemaEntry(
		'groups.getMetricsByReferrer',
	),
	'groups.getMetricsByReferringNetwork': bitlySchemaEntry(
		'groups.getMetricsByReferringNetwork',
	),
	'groups.getPreferences': bitlySchemaEntry('groups.getPreferences'),
	'groups.getScansByCity': bitlySchemaEntry('groups.getScansByCity'),
	'groups.getScansByCountry': bitlySchemaEntry('groups.getScansByCountry'),
	'groups.getScansOverTime': bitlySchemaEntry('groups.getScansOverTime'),
	'groups.getShortenCounts': bitlySchemaEntry('groups.getShortenCounts'),
	'groups.getTopLinksAndQrCodes': bitlySchemaEntry(
		'groups.getTopLinksAndQrCodes',
	),
	'groups.getTopLinksByClicks': bitlySchemaEntry('groups.getTopLinksByClicks'),
	'groups.getTopLinksByEngagement': bitlySchemaEntry(
		'groups.getTopLinksByEngagement',
	),
	'groups.getTopQrCodesByScans': bitlySchemaEntry(
		'groups.getTopQrCodesByScans',
	),
	'groups.list': bitlySchemaEntry('groups.list'),
	'groups.listTags': bitlySchemaEntry('groups.listTags'),
	'groups.update': bitlySchemaEntry('groups.update'),
	'groups.updatePreferences': bitlySchemaEntry('groups.updatePreferences'),
	'oauthApps.get': bitlySchemaEntry('oauthApps.get'),
	'organizations.get': bitlySchemaEntry('organizations.get'),
	'organizations.getPlanLimits': bitlySchemaEntry(
		'organizations.getPlanLimits',
	),
	'organizations.getShortenCounts': bitlySchemaEntry(
		'organizations.getShortenCounts',
	),
	'organizations.getShortenCountsByGroup': bitlySchemaEntry(
		'organizations.getShortenCountsByGroup',
	),
	'organizations.list': bitlySchemaEntry('organizations.list'),
	'qrCodes.create': bitlySchemaEntry('qrCodes.create'),
	'qrCodes.delete': bitlySchemaEntry('qrCodes.delete'),
	'qrCodes.get': bitlySchemaEntry('qrCodes.get'),
	'qrCodes.getImage': bitlySchemaEntry('qrCodes.getImage'),
	'qrCodes.getScans': bitlySchemaEntry('qrCodes.getScans'),
	'qrCodes.getScansByBrowser': bitlySchemaEntry('qrCodes.getScansByBrowser'),
	'qrCodes.getScansByCity': bitlySchemaEntry('qrCodes.getScansByCity'),
	'qrCodes.getScansByCountry': bitlySchemaEntry('qrCodes.getScansByCountry'),
	'qrCodes.getScansByDeviceOs': bitlySchemaEntry('qrCodes.getScansByDeviceOs'),
	'qrCodes.getScansSummary': bitlySchemaEntry('qrCodes.getScansSummary'),
	'qrCodes.list': bitlySchemaEntry('qrCodes.list'),
	'qrCodes.redirect': bitlySchemaEntry('qrCodes.redirect'),
	'qrCodes.update': bitlySchemaEntry('qrCodes.update'),
	'qrCodes.updateMany': bitlySchemaEntry('qrCodes.updateMany'),
	'qrCodes.upgradeToBitlink': bitlySchemaEntry('qrCodes.upgradeToBitlink'),
	'siteMetrics.getButtonClicksByCity': bitlySchemaEntry(
		'siteMetrics.getButtonClicksByCity',
	),
	'siteMetrics.getButtonClicksByCountry': bitlySchemaEntry(
		'siteMetrics.getButtonClicksByCountry',
	),
	'siteMetrics.getButtonClicksByDevice': bitlySchemaEntry(
		'siteMetrics.getButtonClicksByDevice',
	),
	'siteMetrics.getButtonClicksOverTime': bitlySchemaEntry(
		'siteMetrics.getButtonClicksOverTime',
	),
	'siteMetrics.getCardDownloadsOverTime': bitlySchemaEntry(
		'siteMetrics.getCardDownloadsOverTime',
	),
	'siteMetrics.getOverview': bitlySchemaEntry('siteMetrics.getOverview'),
	'siteMetrics.getTopButtons': bitlySchemaEntry('siteMetrics.getTopButtons'),
	'siteMetrics.getViewsByCity': bitlySchemaEntry('siteMetrics.getViewsByCity'),
	'siteMetrics.getViewsByCountry': bitlySchemaEntry(
		'siteMetrics.getViewsByCountry',
	),
	'siteMetrics.getViewsByDevice': bitlySchemaEntry(
		'siteMetrics.getViewsByDevice',
	),
	'siteMetrics.getViewsByReferrer': bitlySchemaEntry(
		'siteMetrics.getViewsByReferrer',
	),
	'siteMetrics.getViewsOverTime': bitlySchemaEntry(
		'siteMetrics.getViewsOverTime',
	),
	'sites.addImage': bitlySchemaEntry('sites.addImage'),
	'sites.applyTemplate': bitlySchemaEntry('sites.applyTemplate'),
	'sites.clone': bitlySchemaEntry('sites.clone'),
	'sites.create': bitlySchemaEntry('sites.create'),
	'sites.createBlock': bitlySchemaEntry('sites.createBlock'),
	'sites.createContainer': bitlySchemaEntry('sites.createContainer'),
	'sites.delete': bitlySchemaEntry('sites.delete'),
	'sites.deleteBlock': bitlySchemaEntry('sites.deleteBlock'),
	'sites.deleteRedirect': bitlySchemaEntry('sites.deleteRedirect'),
	'sites.discardDraft': bitlySchemaEntry('sites.discardDraft'),
	'sites.get': bitlySchemaEntry('sites.get'),
	'sites.getLinkPerformance': bitlySchemaEntry('sites.getLinkPerformance'),
	'sites.getMetricsByCity': bitlySchemaEntry('sites.getMetricsByCity'),
	'sites.getMetricsByCountry': bitlySchemaEntry('sites.getMetricsByCountry'),
	'sites.getMetricsByDevice': bitlySchemaEntry('sites.getMetricsByDevice'),
	'sites.getMetricsByReferrer': bitlySchemaEntry('sites.getMetricsByReferrer'),
	'sites.getViews': bitlySchemaEntry('sites.getViews'),
	'sites.getViewsSummary': bitlySchemaEntry('sites.getViewsSummary'),
	'sites.list': bitlySchemaEntry('sites.list'),
	'sites.listTemplates': bitlySchemaEntry('sites.listTemplates'),
	'sites.prevalidateYoutubeVideo': bitlySchemaEntry(
		'sites.prevalidateYoutubeVideo',
	),
	'sites.publish': bitlySchemaEntry('sites.publish'),
	'sites.update': bitlySchemaEntry('sites.update'),
	'sites.updateAppearance': bitlySchemaEntry('sites.updateAppearance'),
	'sites.updateBlock': bitlySchemaEntry('sites.updateBlock'),
	'user.get': bitlySchemaEntry('user.get'),
	'user.getPlatformLimits': bitlySchemaEntry('user.getPlatformLimits'),
	'user.update': bitlySchemaEntry('user.update'),
	'webhooks.create': bitlySchemaEntry('webhooks.create'),
	'webhooks.delete': bitlySchemaEntry('webhooks.delete'),
	'webhooks.get': bitlySchemaEntry('webhooks.get'),
	'webhooks.list': bitlySchemaEntry('webhooks.list'),
	'webhooks.update': bitlySchemaEntry('webhooks.update'),
	'webhooks.verify': bitlySchemaEntry('webhooks.verify'),
} satisfies RequiredPluginEndpointSchemas<typeof bitlyEndpointsNested>;

export const bitlyEndpointMeta = {
	'bitlinks.create': {
		riskLevel: 'write',
		description:
			'Converts a long url to a Bitlink and sets additional parameters. You may see errors returned from this endpoint - "DNS_CONFIGURATION_ERROR" occurs if you are attempting to shorten links against a custom domain which doesn\'t have DNS properly configured.',
	},
	'bitlinks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a Bitlink whose back-half Bitly generated (a hash link) and that was never edited, and returns the deleted links. Other links can only be archived, with `archived` in `bitlinks.update`.',
	},
	'bitlinks.expand': {
		riskLevel: 'read',
		description: 'Returns the short link and long URL for the specified link.',
	},
	'bitlinks.get': {
		riskLevel: 'read',
		description: 'Returns information for the specified link.',
	},
	'bitlinks.getAgenticTraffic': {
		riskLevel: 'read',
		description:
			'Returns agentic traffic (AI agents and assistants) for the specified link over time, broken down by agent. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getClicks': {
		riskLevel: 'read',
		description:
			'Returns the click counts for the specified link in an array based on a date. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getClicksSummary': {
		riskLevel: 'read',
		description:
			'Returns the click counts for the specified link rolled up into a single field. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getEngagements': {
		riskLevel: 'read',
		description:
			'Returns an array of engagement counts for the specified link. The array is comprised of button click, click and scan counts for each time window, where the window is based on the provided unit. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getEngagementsSummary': {
		riskLevel: 'read',
		description:
			'Returns the engagement counts for the specified link rolled up into a single field. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getMetricsByCity': {
		riskLevel: 'read',
		description:
			'Returns the city origins of click traffic for the specified link. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getMetricsByCountry': {
		riskLevel: 'read',
		description:
			'Returns the country origins of click traffic for the specified link. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getMetricsByDevice': {
		riskLevel: 'read',
		description:
			'Returns the device types generating click traffic to the specified link. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getMetricsByReferrer': {
		riskLevel: 'read',
		description:
			'Returns referrer click counts for the specified link. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getMetricsByReferrerName': {
		riskLevel: 'read',
		description:
			'Returns referrer click counts for the specified link. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getMetricsByReferringDomain': {
		riskLevel: 'read',
		description:
			'Returns the referring domain click counts for the specified link. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.getReferrersByDomain': {
		riskLevel: 'read',
		description:
			'Returns click metrics grouped by referrers for the specified link. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'bitlinks.list': {
		riskLevel: 'read',
		description:
			'Returns a paginated collection of Bitlinks for a group. The list of custom bitlinks has newest entries first.',
	},
	'bitlinks.listSorted': {
		riskLevel: 'read',
		description:
			'Returns a list of Bitlinks sorted by group. The list of custom bitlinks has newest entries first.',
	},
	'bitlinks.shorten': {
		riskLevel: 'write',
		description:
			'Converts a long url to a Bitlink. You may see errors returned from this endpoint - "DNS_CONFIGURATION_ERROR" occurs if you are attempting to shorten links against a custom domain which doesn\'t have DNS properly configured.',
	},
	'bitlinks.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Updates fields in the specified link. To redirect the link (i.e. to update the Long URL), use the long_url parameter. This will always charge an encode limit.',
	},
	'bitlinks.updateMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Bulk update can add or remove tags or archive up to 100 links at a time; The response includes a list of bitlink ids that were updated.',
	},
	'bulkUploads.create': {
		riskLevel: 'write',
		description:
			'Creates a bulk upload in a group of the organization and returns a signed URL and headers for the file upload. To complete a bulk upload: 1. Call this endpoint with the `group_guid` for the new links. Set `domain` to a custom domain of the group. Set `upload_type` to the item that each row creates: `link` for a link, `qr_code` for a QR code, or `coupled_link` for a link and its QR code. For `qr_code` and `coupled_link`, also set `template_id`. 2.',
	},
	'bulkUploads.get': {
		riskLevel: 'read',
		description:
			'Returns the status of one bulk upload. The status is `pending` after the file is uploaded and before processing starts, then `in_progress`, and then `success`, `partial_success`, or `failure`. When processing is complete, `report_url` links to the report. Every member of the organization can see the bulk uploads of all its groups. A bulk upload whose file was not uploaded returns 404.',
	},
	'bulkUploads.list': {
		riskLevel: 'read',
		description:
			"Returns the organization's bulk uploads from all of its groups, newest first. Every member of the organization can see them. A bulk upload appears in the list when processing starts. Use `GET /organizations/{organization_guid}/bulk_uploads/{bulk_upload_id}` to check an upload before that.",
	},
	'campaigns.create': {
		riskLevel: 'write',
		description:
			'Creates a campaign in a group, with a `name`, `description` and the `channel_guids` of the channels it runs on.',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description:
			'Returns one campaign: its name, description, group, creator and timestamps.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Returns the campaigns for the current authenticated user. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'campaigns.update': {
		riskLevel: 'write',
		description:
			"Updates a campaign's `name`, `description`, group or `channel_guids`.",
	},
	'channels.addBitlinks': {
		riskLevel: 'write',
		description:
			"Adds the given bitlinks to a channel without affecting any bitlinks already associated with it, unlike Update a Channel which replaces the channel's entire bitlink membership. All bitlinks in a single request are associated with the same campaign_guid. If the given campaign has not already been associated with this channel, that association is created on first use before the bitlinks are added.",
	},
	'channels.create': {
		riskLevel: 'write',
		description:
			'Creates a channel in a group, with a `name` and optional `bitlinks` (each a `bitlink_id` and the `campaign_guid` it belongs to).',
	},
	'channels.get': {
		riskLevel: 'read',
		description: 'Returns one channel: its name, group and timestamps.',
	},
	'channels.list': {
		riskLevel: 'read',
		description: 'Returns the channels available to a user.',
	},
	'channels.update': {
		riskLevel: 'write',
		description:
			"Updates a channel's `name`, group or `bitlinks` (each a `bitlink_id` and the `campaign_guid` it belongs to).",
	},
	'customBitlinks.create': {
		riskLevel: 'write',
		description:
			'Add a keyword (or "custom back-half") to a Bitlink with a Custom Domain (domains must match). This endpoint can also be used for initial redirects to a link.',
	},
	'customBitlinks.get': {
		riskLevel: 'read',
		description: 'Returns the details and history of the specified link.',
	},
	'customBitlinks.getClicks': {
		riskLevel: 'read',
		description:
			'Returns the click counts for the specified link. This returns an array with clicks based on a date.',
	},
	'customBitlinks.getClicksByDestination': {
		riskLevel: 'read',
		description:
			'Returns click metrics for the specified link by its historical destinations.',
	},
	'customBitlinks.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Move a keyword (or custom back-half) to a different Bitlink (domains must match).',
	},
	'customDomains.create': {
		riskLevel: 'write',
		description:
			'Add a domain you already own to an organization and queue it for DNS verification. Set prevalidate to true to check the domain without adding it. The caller must be an organization admin. Verification runs asynchronously and takes up to 24 hours, so read GET /custom_domains for the validation_status when your user returns. The request fails when another Bitly account already holds the domain.',
	},
	'customDomains.get': {
		riskLevel: 'read',
		description:
			'Get one custom domain, with its verification state, group assignments, and SSL status. Any member of a group the domain is assigned to can call it, and so can an administrator of the organization that holds it, which is the only way to read a domain that still waits on DNS verification. Only for a custom domain the account has added, a paid Bitly feature; any other domain answers 403.',
	},
	'customDomains.getDns': {
		riskLevel: 'read',
		description:
			'Get the records to create at your registrar, the records that resolve today, and whether they match. A root domain needs the A records. A subdomain needs the CNAME record. Only for a custom domain the account has added, a paid Bitly feature; any other domain answers 403.',
	},
	'customDomains.list': {
		riskLevel: 'read',
		description:
			'Get the custom domains of an organization, each with its verification state and group assignments. Without the organization_guid filter, the response covers every organization where the caller is an admin. Organizations where the caller is not an admin are left out.',
	},
	'customDomains.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Change the settings of a custom domain. Send only the settings to change. An empty root_redirect or wildcard_redirect clears that redirect. The domain must be verified, because a domain that waits on DNS has no settings yet. Organization admins only.',
	},
	'domains.getAgreements': {
		riskLevel: 'read',
		description:
			'Get the registrar agreements that a user must accept before Bitly registers a domain. Pass each agreement_key to POST /domains.',
	},
	'domains.listShortenable': {
		riskLevel: 'read',
		description:
			'Fetch the names of the custom domains the authenticated user can shorten links with, across every organization and group they belong to. The list holds verified domains only, and any member of a group can call it. For setup and verification state, use GET /custom_domains, which returns each domain with its validation_status and group assignments and requires an organization admin.',
	},
	'domains.purchase': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Register a domain that the organization's plan includes, and configure its DNS. Send the agreement_keys from GET /domains/{domain}/agreements. The caller must be an organization admin. Once the organization reaches the number of domains its plan includes, the request fails with ALREADY_RECEIVED_COMPLIMENTARY_DOMAIN. A domain priced at or above the complimentary limit fails with DOMAIN_NOT_COMPLIMENTARY.",
	},
	'domains.search': {
		riskLevel: 'read',
		description:
			'Search the domains Bitly can register for an organization. The results hold available domains, and input_domain reports the status of the exact name you searched for. Register one with POST /domains.',
	},
	'groups.createExport': {
		riskLevel: 'read',
		description:
			'Build a CSV export synchronously and return it inline as a base64 data URI plus metadata. The export_type field selects the CSV shape: link_engagements_batch (engagement metrics for explicit bitlinks or a filter), links_list (link metadata roster), or qr_codes_list (QR code metadata roster). Row caps apply per request: 200 rows when metrics are included (link_engagements_batch, or include_metrics on a list export); 1000 rows for metadata-only list exports.',
	},
	'groups.get': {
		riskLevel: 'read',
		description:
			"Returns one group: its name, the user's role in it, whether it is active, its organization, and the custom domains (`bsds`) it can shorten with.",
	},
	'groups.getAgenticTrafficRollup': {
		riskLevel: 'read',
		description:
			'Get the total agentic traffic (AI agents and assistants) count over the last 90 days for a group.',
	},
	'groups.getClicks': {
		riskLevel: 'read',
		description:
			"Returns the number of clicks on a group's links, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getEngagementsOverTime': {
		riskLevel: 'read',
		description:
			'Get group engagement metrics over time for all links in a group. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.getFeatureUsage': {
		riskLevel: 'read',
		description:
			"Get a group's current feature limit usage, optionally provide limit name(s) for usage on specific limit(s).",
	},
	'groups.getHistoricalUsage': {
		riskLevel: 'read',
		description:
			"Get a group's historical usage for specific limit(s) and date range. Refer to GET /v4/groups/{group_guid}/feature_usage endpoint response for available limit names.",
	},
	'groups.getLinkClicksByCity': {
		riskLevel: 'read',
		description:
			"Returns clicks on a group's links by city, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getLinkClicksByCountry': {
		riskLevel: 'read',
		description:
			"Returns clicks on a group's links by country, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getLinkClicksByDevice': {
		riskLevel: 'read',
		description:
			"Returns clicks on a group's links by device type, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getLinkClicksByReferrer': {
		riskLevel: 'read',
		description:
			"Returns clicks on a group's links by referrer, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getLinkClicksOverTime': {
		riskLevel: 'read',
		description:
			"Returns clicks on a group's links over time, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getMetricsByCity': {
		riskLevel: 'read',
		description:
			'Returns the geographic origins of click traffic by city for the specified group. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.getMetricsByCountry': {
		riskLevel: 'read',
		description:
			'Returns the geographic origins of click traffic by country for the specified group. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.getMetricsByDevice': {
		riskLevel: 'read',
		description:
			"Returns the device types generating click traffic to the specified group's links. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getMetricsByReferrer': {
		riskLevel: 'read',
		description:
			"Returns metrics by referrer for the specified group's links. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getMetricsByReferringNetwork': {
		riskLevel: 'read',
		description:
			"Returns metrics by referring networks for the specified group's links. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getPreferences': {
		riskLevel: 'read',
		description:
			"Returns a group's preferences: its `domain_preference`, the domain new links use when no `domain` is given.",
	},
	'groups.getScansByCity': {
		riskLevel: 'read',
		description:
			'Get QR code scan metrics for a group broken down by city. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.getScansByCountry': {
		riskLevel: 'read',
		description:
			'Get QR code scan metrics for a group broken down by country. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.getScansOverTime': {
		riskLevel: 'read',
		description:
			'Returns QR code scan counts for a group over time, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.getShortenCounts': {
		riskLevel: 'read',
		description:
			'Returns how many links were created in a group, one count per `unit` (minute, hour, day, week or month) for the last `units` units (-1 for all), ending at `unit_reference` (default: now). Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.getTopLinksAndQrCodes': {
		riskLevel: 'read',
		description:
			"Returns the bitlinks and decoupled QR codes in a group with the most engagements over the requested time window, ranked together in descending order by engagement count. Bitlinks and decoupled QR codes are returned in separate lists; `sorted_links` preserves the unified descending-by-count ordering across both, with each entry's id referencing either a bitlink or a QR code guid.",
	},
	'groups.getTopLinksByClicks': {
		riskLevel: 'read',
		description:
			"Returns a group's links ranked by clicks, over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getTopLinksByEngagement': {
		riskLevel: 'read',
		description:
			"Returns a group's links ranked by engagements (clicks plus QR code scans), over the last `units` `unit`s (minute, hour, day, week or month; -1 for all time), ending at `unit_reference` (default: now); `size` caps the rows. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.",
	},
	'groups.getTopQrCodesByScans': {
		riskLevel: 'read',
		description:
			'Get top performing QR codes by scan count for all codes in a group. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'groups.list': {
		riskLevel: 'read',
		description:
			"Returns the groups the user belongs to, with each group's name, role, organization and the custom domains (`bsds`) it can shorten with. Pass `organization_guid` to list one organization's groups.",
	},
	'groups.listTags': {
		riskLevel: 'read',
		description:
			'Returns the tags currently used in the specified group. Maximum 1000.',
	},
	'groups.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Renames a group, moves it to another `organization_guid`, or sets the custom domains (`bsds`) it can shorten with.',
	},
	'groups.updatePreferences': {
		riskLevel: 'write',
		description:
			"Sets a group's `domain_preference`, the domain new links use when no `domain` is given.",
	},
	'oauthApps.get': {
		riskLevel: 'read',
		description:
			"Retrieve the details for the provided OAuth App client ID. Only for an OAuth app the signed-in user registered; another app's client id answers 403.",
	},
	'organizations.get': {
		riskLevel: 'read',
		description: 'Retrive details for the specified organization.',
	},
	'organizations.getPlanLimits': {
		riskLevel: 'read',
		description:
			'Returns all plan limits and counts available for an organization.',
	},
	'organizations.getShortenCounts': {
		riskLevel: 'read',
		description:
			'Returns the shorten counts for a specific organization over a specified time period. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'organizations.getShortenCountsByGroup': {
		riskLevel: 'read',
		description:
			'Returns the shorten counts for a specific organization by group for the current month.',
	},
	'organizations.list': {
		riskLevel: 'read',
		description:
			"Retrieve a list of organizations for the authenticated user. By default, only organizations permitted by the token's allowed_orgs are returned. Use include_all=true to return all organizations regardless of token restrictions. Each organization is annotated with its authentication requirements (require_sso, require_2fa) when configured.",
	},
	'qrCodes.create': {
		riskLevel: 'write',
		description: 'Create a new QR Code and return its metadata.',
	},
	'qrCodes.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a QR Code that has not been redirected and is not for a custom link. Also deletes the associated link (if applicable).',
	},
	'qrCodes.get': {
		riskLevel: 'read',
		description: 'Gets the QR code with a matching id.',
	},
	'qrCodes.getImage': {
		riskLevel: 'read',
		description:
			'Get the image of a given QR Code. The Accept header controls how this is returned (options are "application/json", "image/svg+xml", and "image/png"). If the Accept header is "application/json" the format query parameter will determine the image format inside of the json (which will be base64 encoded and prefixed with its mime type as would be suitable for a HTML image src tag).',
	},
	'qrCodes.getScans': {
		riskLevel: 'read',
		description:
			'Returns an array of scan counts for the specified QR code. The array is comprised of scan counts for each time window, where the window is based on the provided unit. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'qrCodes.getScansByBrowser': {
		riskLevel: 'read',
		description:
			'Returns the browsers generating scan traffic to the specified QR Code. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'qrCodes.getScansByCity': {
		riskLevel: 'read',
		description:
			'Returns the city origins of scan traffic for the specified QR Code. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'qrCodes.getScansByCountry': {
		riskLevel: 'read',
		description:
			'Returns the country origins of scan traffic for the specified QR Code. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'qrCodes.getScansByDeviceOs': {
		riskLevel: 'read',
		description:
			'Returns the device os generating scan traffic for the specified QR Code. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'qrCodes.getScansSummary': {
		riskLevel: 'read',
		description:
			'Returns the scan counts for a QR Code rolled up into a single field for a specified time window, where the window is based on the provided unit. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'qrCodes.list': {
		riskLevel: 'read',
		description:
			'Retrieves a list of QR codes matching the filter settings. Values are in reverse chronological order. The pagination occurs by calling the next link in the pagination response object.',
	},
	'qrCodes.redirect': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Changes the destination URL that a stand alone QR Code redirects to. This only works for stand alone QR Codes; a QR Code already associated with a bitlink must be updated via the Bitlinks API.',
	},
	'qrCodes.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a QR code's title, tags, look (`render_customizations`), `expiration_at`, `archived` flag or `dynamic_routing` rules, and returns it. Archiving it, setting an expiry or changing its routing rules changes what people get when they scan a code that may already be printed.",
	},
	'qrCodes.updateMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Bulk update can add or remove tags, or archive/un-archive, up to 100 QR codes at a time. Pages QR codes cannot be updated with this endpoint. The response includes a list of QR code ids that were updated.',
	},
	'qrCodes.upgradeToBitlink': {
		riskLevel: 'write',
		description:
			"Upgrades a stand alone (decoupled) QR Code to a coupled QR Code by associating it with its underlying Bitly short link. This operation consumes one encode from the organization's monthly Link limit. If the QR Code is already coupled, no encode is consumed.",
	},
	'siteMetrics.getButtonClicksByCity': {
		riskLevel: 'read',
		description:
			'Returns the city origins of button click traffic for the requested Sites. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'siteMetrics.getButtonClicksByCountry': {
		riskLevel: 'read',
		description:
			'Returns the country origins of button click traffic for the requested Sites. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'siteMetrics.getButtonClicksByDevice': {
		riskLevel: 'read',
		description:
			'Returns the device types generating button click traffic for the requested Sites. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'siteMetrics.getButtonClicksOverTime': {
		riskLevel: 'read',
		description:
			'Returns button click counts over time for the requested Sites, grouped by the provided time unit.',
	},
	'siteMetrics.getCardDownloadsOverTime': {
		riskLevel: 'read',
		description:
			'Returns digital business card download counts over time for the requested Sites, grouped by the provided time unit.',
	},
	'siteMetrics.getOverview': {
		riskLevel: 'read',
		description:
			'Returns total button clicks and page views for the requested Sites.',
	},
	'siteMetrics.getTopButtons': {
		riskLevel: 'read',
		description:
			'Returns the top performing buttons by click count for the requested Sites.',
	},
	'siteMetrics.getViewsByCity': {
		riskLevel: 'read',
		description:
			'Returns the city origins of view traffic for the requested Sites. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'siteMetrics.getViewsByCountry': {
		riskLevel: 'read',
		description:
			'Returns the country origins of view traffic for the requested Sites. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'siteMetrics.getViewsByDevice': {
		riskLevel: 'read',
		description:
			'Returns the device types generating view traffic for the requested Sites. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'siteMetrics.getViewsByReferrer': {
		riskLevel: 'read',
		description:
			'Returns referrer view counts for the requested Sites. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'siteMetrics.getViewsOverTime': {
		riskLevel: 'read',
		description:
			'Returns view counts over time for the requested Sites, grouped by the provided time unit.',
	},
	'sites.addImage': {
		riskLevel: 'write',
		description: 'Takes a previously uploaded image and attaches it to a site.',
	},
	'sites.applyTemplate': {
		riskLevel: 'write',
		description:
			"Applies a template's appearance and optionally sample content to a Bitly Site.",
	},
	'sites.clone': {
		riskLevel: 'write',
		description:
			'Creates a new Bitly site by cloning content and appearance from an existing site.',
	},
	'sites.create': {
		riskLevel: 'write',
		description:
			'Creates an empty Bitly Site for a group using default appearance settings.',
	},
	'sites.createBlock': {
		riskLevel: 'write',
		description:
			'Creates a block of the given type on the provided Site ID (excluding grid and carousel; see Creates a container to create those).',
	},
	'sites.createContainer': {
		riskLevel: 'write',
		description: 'Creates a container which contains a set of other content.',
	},
	'sites.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a Bitly Site, a Link-in-bio page, by its `site_id`.',
	},
	'sites.deleteBlock': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a block of any type from a given site - does not deactivate. Does not delete the link tied to the block. Deleting a container block (grid or carousel) also deletes the blocks it contains.',
	},
	'sites.deleteRedirect': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Deletes a redirect from a Bitly Site's previous URI, by the custom `domain` and `keyword` (back-half). Changing a site's URI with `sites.update` creates such a redirect.",
	},
	'sites.discardDraft': {
		riskLevel: 'destructive',
		irreversible: true,
		description: "Discards a given site's in-progress draft.",
	},
	'sites.get': {
		riskLevel: 'read',
		description:
			"Returns a Bitly Site (Link-in-bio page): its status, URL, content, appearance, button count, attached QR code, redirects and last publish time. Set `include_blocks` to add its draft content blocks; check each block's `is_active` (hidden or scheduled) and `is_sample` (a template placeholder that never renders).",
	},
	'sites.getLinkPerformance': {
		riskLevel: 'read',
		description:
			'Returns the click counts for all active and inactive links that were associated with a site.',
	},
	'sites.getMetricsByCity': {
		riskLevel: 'read',
		description:
			'Returns the city origins of view traffic for the specified Site. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'sites.getMetricsByCountry': {
		riskLevel: 'read',
		description:
			'Returns the country origins of view traffic for the specified Site.',
	},
	'sites.getMetricsByDevice': {
		riskLevel: 'read',
		description:
			'Returns the device types generating view traffic to the specified site. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'sites.getMetricsByReferrer': {
		riskLevel: 'read',
		description:
			'Returns referrer view counts for the specified site. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'sites.getViews': {
		riskLevel: 'read',
		description:
			'Returns the view counts for the specified link in an array based on a date.',
	},
	'sites.getViewsSummary': {
		riskLevel: 'read',
		description:
			'Returns the view counts for the specified site rolled up into a single field.',
	},
	'sites.list': {
		riskLevel: 'read',
		description:
			'Gets all active Bitly Sites owned by the provided Group GUID.',
	},
	'sites.listTemplates': {
		riskLevel: 'read',
		description:
			"Retrieves all templates optionally sorted by a Site's onboarding category.",
	},
	'sites.prevalidateYoutubeVideo': {
		riskLevel: 'read',
		description:
			'constructs the content blob required to create a YouTube video button.',
	},
	'sites.publish': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Replaces a production Site with its draft Site if changes are made.',
	},
	'sites.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a Bitly Site's URI, display name, description and attached QR code. Changing the URI also creates a redirect from the previous URI.",
	},
	'sites.updateAppearance': {
		riskLevel: 'write',
		description:
			'Replaces the appearance of a Bitly Site (Link-in-bio page): theme, layout, font, colors, background and avatar images, button and social icon styles, and whether the Bitly logo shows.',
	},
	'sites.updateBlock': {
		riskLevel: 'write',
		description:
			'Updates a block on the provided Site ID. The block type is derived from the stored block and cannot be changed.',
	},
	'user.get': {
		riskLevel: 'read',
		description: 'Returns information for the current authenticated user.',
	},
	'user.getPlatformLimits': {
		riskLevel: 'read',
		description:
			'Fetch all platform limits and counts available for an organization.',
	},
	'user.update': {
		riskLevel: 'write',
		description:
			"Updates the signed-in user's display `name` or `default_group_guid`, the group new links go to when no `group_guid` is given.",
	},
	'webhooks.create': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Creates a webhook for an organization, optionally limited to one group. Bitly POSTs a JSON event to `url` for each engagement (link clicks, QR code scans and Link-in-bio button clicks). To authenticate deliveries, put a key or basic auth in `url`, or set `oauth_url`, `client_id` and `client_secret` for Bitly to get a client-credentials token from your server. `fetch_tags` adds the link's tags to each event. Organization admins only.",
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a webhook by its `webhook_guid`; Bitly stops sending its events.',
	},
	'webhooks.get': {
		riskLevel: 'destructive',
		description:
			'Returns one webhook: its URL, event, organization and group, whether it is active or in alert status, and the `oauth_url`, `client_id` and `client_secret` Bitly uses for deliveries. Bitly sets a webhook to alert after two failed deliveries of one event and deactivates it if deliveries still fail 24 hours later.',
	},
	'webhooks.list': {
		riskLevel: 'destructive',
		description:
			'Fetch all webhooks available for an Organization. Needs a paid Bitly plan: on the Free plan Bitly answers 402 `UPGRADE_REQUIRED`.',
	},
	'webhooks.update': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Updates a webhook's name, URL, event, group, OAuth settings or `fetch_tags`. Set `is_active` to true to turn a webhook back on after Bitly deactivated it for failed deliveries.",
	},
	'webhooks.verify': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Sends ping event to test webhook configuration.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof bitlyEndpointsNested>;
