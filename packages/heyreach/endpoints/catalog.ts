// Generated with endpoints/operation-types.ts from HeyReach's OpenAPI spec:
// one entry per operation in heyreach-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { heyreachSchemaEntry } from './openapi-schema';
import { createHeyReachOperation as op } from './operations';

export const heyreachEndpointsNested = {
	account: {
		checkKey: op('account.checkKey'),
	},
	analytics: {
		getByCampaign: op('analytics.getByCampaign'),
		getOverall: op('analytics.getOverall'),
	},
	blockedCompanies: {
		addMany: op('blockedCompanies.addMany'),
		list: op('blockedCompanies.list'),
		removeMany: op('blockedCompanies.removeMany'),
	},
	blockedLeads: {
		addMany: op('blockedLeads.addMany'),
		list: op('blockedLeads.list'),
		removeMany: op('blockedLeads.removeMany'),
	},
	campaignLeads: {
		addMany: op('campaignLeads.addMany'),
		addProfiles: op('campaignLeads.addProfiles'),
		list: op('campaignLeads.list'),
		stop: op('campaignLeads.stop'),
		updateCustomFields: op('campaignLeads.updateCustomFields'),
	},
	campaigns: {
		addSenders: op('campaigns.addSenders'),
		create: op('campaigns.create'),
		createFromTemplate: op('campaigns.createFromTemplate'),
		get: op('campaigns.get'),
		getSequence: op('campaigns.getSequence'),
		list: op('campaigns.list'),
		listForLead: op('campaigns.listForLead'),
		pause: op('campaigns.pause'),
		removeSenders: op('campaigns.removeSenders'),
		resume: op('campaigns.resume'),
		start: op('campaigns.start'),
		updateAccounts: op('campaigns.updateAccounts'),
		updateSchedule: op('campaigns.updateSchedule'),
		updateSequence: op('campaigns.updateSequence'),
		updateSettings: op('campaigns.updateSettings'),
	},
	connections: {
		check: op('connections.check'),
		listForSender: op('connections.listForSender'),
	},
	conversations: {
		get: op('conversations.get'),
		list: op('conversations.list'),
		setSeen: op('conversations.setSeen'),
	},
	elevenLabsVoices: {
		list: op('elevenLabsVoices.list'),
		refresh: op('elevenLabsVoices.refresh'),
	},
	enrichment: {
		getEmailJob: op('enrichment.getEmailJob'),
		startEmailJob: op('enrichment.startEmailJob'),
	},
	leadTags: {
		createMany: op('leadTags.createMany'),
		listForLead: op('leadTags.listForLead'),
	},
	leads: {
		addTags: op('leads.addTags'),
		get: op('leads.get'),
		replaceTags: op('leads.replaceTags'),
	},
	listCompanies: {
		list: op('listCompanies.list'),
	},
	listLeadProfiles: {
		deleteMany: op('listLeadProfiles.deleteMany'),
	},
	listLeads: {
		addMany: op('listLeads.addMany'),
		addProfiles: op('listLeads.addProfiles'),
		deleteMany: op('listLeads.deleteMany'),
		list: op('listLeads.list'),
		updateCustomFields: op('listLeads.updateCustomFields'),
	},
	lists: {
		create: op('lists.create'),
		get: op('lists.get'),
		list: op('lists.list'),
		listForLead: op('lists.listForLead'),
	},
	messages: {
		send: op('messages.send'),
	},
	organizationSenders: {
		delete: op('organizationSenders.delete'),
		list: op('organizationSenders.list'),
		moveToWorkspace: op('organizationSenders.moveToWorkspace'),
	},
	organizationUsers: {
		get: op('organizationUsers.get'),
		inviteAdmins: op('organizationUsers.inviteAdmins'),
		inviteManagers: op('organizationUsers.inviteManagers'),
		inviteMembers: op('organizationUsers.inviteMembers'),
		list: op('organizationUsers.list'),
	},
	senderVoices: {
		get: op('senderVoices.get'),
		remove: op('senderVoices.remove'),
		set: op('senderVoices.set'),
	},
	senders: {
		connect: op('senders.connect'),
		delete: op('senders.delete'),
		get: op('senders.get'),
		getProxy: op('senders.getProxy'),
		getProxyCountries: op('senders.getProxyCountries'),
		getStatus: op('senders.getStatus'),
		list: op('senders.list'),
		reconnect: op('senders.reconnect'),
		reloginRecruiter: op('senders.reloginRecruiter'),
		reloginSalesNavigator: op('senders.reloginSalesNavigator'),
		resync: op('senders.resync'),
		submitPin: op('senders.submitPin'),
		updateInboxConfiguration: op('senders.updateInboxConfiguration'),
		updateProxy: op('senders.updateProxy'),
	},
	voice: {
		bulkCommit: op('voice.bulkCommit'),
		getElevenLabsConnection: op('voice.getElevenLabsConnection'),
	},
	voiceClips: {
		get: op('voiceClips.get'),
		list: op('voiceClips.list'),
		upload: op('voiceClips.upload'),
	},
	voiceMessages: {
		download: op('voiceMessages.download'),
	},
	voices: {
		create: op('voices.create'),
		delete: op('voices.delete'),
		getUsage: op('voices.getUsage'),
		list: op('voices.list'),
	},
	webhooks: {
		create: op('webhooks.create'),
		delete: op('webhooks.delete'),
		get: op('webhooks.get'),
		list: op('webhooks.list'),
		update: op('webhooks.update'),
	},
	workspaceKeys: {
		createMany: op('workspaceKeys.createMany'),
		list: op('workspaceKeys.list'),
	},
	workspaceUsers: {
		list: op('workspaceUsers.list'),
	},
	workspaces: {
		create: op('workspaces.create'),
		list: op('workspaces.list'),
		update: op('workspaces.update'),
	},
} as const;

export const heyreachEndpointSchemas = {
	'account.checkKey': heyreachSchemaEntry('account.checkKey'),
	'analytics.getByCampaign': heyreachSchemaEntry('analytics.getByCampaign'),
	'analytics.getOverall': heyreachSchemaEntry('analytics.getOverall'),
	'blockedCompanies.addMany': heyreachSchemaEntry('blockedCompanies.addMany'),
	'blockedCompanies.list': heyreachSchemaEntry('blockedCompanies.list'),
	'blockedCompanies.removeMany': heyreachSchemaEntry(
		'blockedCompanies.removeMany',
	),
	'blockedLeads.addMany': heyreachSchemaEntry('blockedLeads.addMany'),
	'blockedLeads.list': heyreachSchemaEntry('blockedLeads.list'),
	'blockedLeads.removeMany': heyreachSchemaEntry('blockedLeads.removeMany'),
	'campaignLeads.addMany': heyreachSchemaEntry('campaignLeads.addMany'),
	'campaignLeads.addProfiles': heyreachSchemaEntry('campaignLeads.addProfiles'),
	'campaignLeads.list': heyreachSchemaEntry('campaignLeads.list'),
	'campaignLeads.stop': heyreachSchemaEntry('campaignLeads.stop'),
	'campaignLeads.updateCustomFields': heyreachSchemaEntry(
		'campaignLeads.updateCustomFields',
	),
	'campaigns.addSenders': heyreachSchemaEntry('campaigns.addSenders'),
	'campaigns.create': heyreachSchemaEntry('campaigns.create'),
	'campaigns.createFromTemplate': heyreachSchemaEntry(
		'campaigns.createFromTemplate',
	),
	'campaigns.get': heyreachSchemaEntry('campaigns.get'),
	'campaigns.getSequence': heyreachSchemaEntry('campaigns.getSequence'),
	'campaigns.list': heyreachSchemaEntry('campaigns.list'),
	'campaigns.listForLead': heyreachSchemaEntry('campaigns.listForLead'),
	'campaigns.pause': heyreachSchemaEntry('campaigns.pause'),
	'campaigns.removeSenders': heyreachSchemaEntry('campaigns.removeSenders'),
	'campaigns.resume': heyreachSchemaEntry('campaigns.resume'),
	'campaigns.start': heyreachSchemaEntry('campaigns.start'),
	'campaigns.updateAccounts': heyreachSchemaEntry('campaigns.updateAccounts'),
	'campaigns.updateSchedule': heyreachSchemaEntry('campaigns.updateSchedule'),
	'campaigns.updateSequence': heyreachSchemaEntry('campaigns.updateSequence'),
	'campaigns.updateSettings': heyreachSchemaEntry('campaigns.updateSettings'),
	'connections.check': heyreachSchemaEntry('connections.check'),
	'connections.listForSender': heyreachSchemaEntry('connections.listForSender'),
	'conversations.get': heyreachSchemaEntry('conversations.get'),
	'conversations.list': heyreachSchemaEntry('conversations.list'),
	'conversations.setSeen': heyreachSchemaEntry('conversations.setSeen'),
	'elevenLabsVoices.list': heyreachSchemaEntry('elevenLabsVoices.list'),
	'elevenLabsVoices.refresh': heyreachSchemaEntry('elevenLabsVoices.refresh'),
	'enrichment.getEmailJob': heyreachSchemaEntry('enrichment.getEmailJob'),
	'enrichment.startEmailJob': heyreachSchemaEntry('enrichment.startEmailJob'),
	'leadTags.createMany': heyreachSchemaEntry('leadTags.createMany'),
	'leadTags.listForLead': heyreachSchemaEntry('leadTags.listForLead'),
	'leads.addTags': heyreachSchemaEntry('leads.addTags'),
	'leads.get': heyreachSchemaEntry('leads.get'),
	'leads.replaceTags': heyreachSchemaEntry('leads.replaceTags'),
	'listCompanies.list': heyreachSchemaEntry('listCompanies.list'),
	'listLeadProfiles.deleteMany': heyreachSchemaEntry(
		'listLeadProfiles.deleteMany',
	),
	'listLeads.addMany': heyreachSchemaEntry('listLeads.addMany'),
	'listLeads.addProfiles': heyreachSchemaEntry('listLeads.addProfiles'),
	'listLeads.deleteMany': heyreachSchemaEntry('listLeads.deleteMany'),
	'listLeads.list': heyreachSchemaEntry('listLeads.list'),
	'listLeads.updateCustomFields': heyreachSchemaEntry(
		'listLeads.updateCustomFields',
	),
	'lists.create': heyreachSchemaEntry('lists.create'),
	'lists.get': heyreachSchemaEntry('lists.get'),
	'lists.list': heyreachSchemaEntry('lists.list'),
	'lists.listForLead': heyreachSchemaEntry('lists.listForLead'),
	'messages.send': heyreachSchemaEntry('messages.send'),
	'organizationSenders.delete': heyreachSchemaEntry(
		'organizationSenders.delete',
	),
	'organizationSenders.list': heyreachSchemaEntry('organizationSenders.list'),
	'organizationSenders.moveToWorkspace': heyreachSchemaEntry(
		'organizationSenders.moveToWorkspace',
	),
	'organizationUsers.get': heyreachSchemaEntry('organizationUsers.get'),
	'organizationUsers.inviteAdmins': heyreachSchemaEntry(
		'organizationUsers.inviteAdmins',
	),
	'organizationUsers.inviteManagers': heyreachSchemaEntry(
		'organizationUsers.inviteManagers',
	),
	'organizationUsers.inviteMembers': heyreachSchemaEntry(
		'organizationUsers.inviteMembers',
	),
	'organizationUsers.list': heyreachSchemaEntry('organizationUsers.list'),
	'senderVoices.get': heyreachSchemaEntry('senderVoices.get'),
	'senderVoices.remove': heyreachSchemaEntry('senderVoices.remove'),
	'senderVoices.set': heyreachSchemaEntry('senderVoices.set'),
	'senders.connect': heyreachSchemaEntry('senders.connect'),
	'senders.delete': heyreachSchemaEntry('senders.delete'),
	'senders.get': heyreachSchemaEntry('senders.get'),
	'senders.getProxy': heyreachSchemaEntry('senders.getProxy'),
	'senders.getProxyCountries': heyreachSchemaEntry('senders.getProxyCountries'),
	'senders.getStatus': heyreachSchemaEntry('senders.getStatus'),
	'senders.list': heyreachSchemaEntry('senders.list'),
	'senders.reconnect': heyreachSchemaEntry('senders.reconnect'),
	'senders.reloginRecruiter': heyreachSchemaEntry('senders.reloginRecruiter'),
	'senders.reloginSalesNavigator': heyreachSchemaEntry(
		'senders.reloginSalesNavigator',
	),
	'senders.resync': heyreachSchemaEntry('senders.resync'),
	'senders.submitPin': heyreachSchemaEntry('senders.submitPin'),
	'senders.updateInboxConfiguration': heyreachSchemaEntry(
		'senders.updateInboxConfiguration',
	),
	'senders.updateProxy': heyreachSchemaEntry('senders.updateProxy'),
	'voice.bulkCommit': heyreachSchemaEntry('voice.bulkCommit'),
	'voice.getElevenLabsConnection': heyreachSchemaEntry(
		'voice.getElevenLabsConnection',
	),
	'voiceClips.get': heyreachSchemaEntry('voiceClips.get'),
	'voiceClips.list': heyreachSchemaEntry('voiceClips.list'),
	'voiceClips.upload': heyreachSchemaEntry('voiceClips.upload'),
	'voiceMessages.download': heyreachSchemaEntry('voiceMessages.download'),
	'voices.create': heyreachSchemaEntry('voices.create'),
	'voices.delete': heyreachSchemaEntry('voices.delete'),
	'voices.getUsage': heyreachSchemaEntry('voices.getUsage'),
	'voices.list': heyreachSchemaEntry('voices.list'),
	'webhooks.create': heyreachSchemaEntry('webhooks.create'),
	'webhooks.delete': heyreachSchemaEntry('webhooks.delete'),
	'webhooks.get': heyreachSchemaEntry('webhooks.get'),
	'webhooks.list': heyreachSchemaEntry('webhooks.list'),
	'webhooks.update': heyreachSchemaEntry('webhooks.update'),
	'workspaceKeys.createMany': heyreachSchemaEntry('workspaceKeys.createMany'),
	'workspaceKeys.list': heyreachSchemaEntry('workspaceKeys.list'),
	'workspaceUsers.list': heyreachSchemaEntry('workspaceUsers.list'),
	'workspaces.create': heyreachSchemaEntry('workspaces.create'),
	'workspaces.list': heyreachSchemaEntry('workspaces.list'),
	'workspaces.update': heyreachSchemaEntry('workspaces.update'),
} satisfies RequiredPluginEndpointSchemas<typeof heyreachEndpointsNested>;

export const heyreachEndpointMeta = {
	'account.checkKey': {
		riskLevel: 'read',
		description: 'Check If your API key is working.',
	},
	'analytics.getByCampaign': {
		riskLevel: 'read',
		description:
			'Gets the overall stats broken down per campaign for the specified filters.',
	},
	'analytics.getOverall': {
		riskLevel: 'read',
		description: 'Gets the overall stats for the specified filters.',
	},
	'blockedCompanies.addMany': {
		riskLevel: 'write',
		description:
			"Add up to **100** companies to your workspace's blacklist in one call. Leads working at a blacklisted company are excluded from your campaigns.",
	},
	'blockedCompanies.list': {
		riskLevel: 'read',
		description:
			"Get a paginated collection of the blacklisted companies in your workspace, newest first. The blacklist is workspace-scoped - each workspace keeps its own, and an API key only ever sees its own workspace's entries.",
	},
	'blockedCompanies.removeMany': {
		riskLevel: 'destructive',
		description:
			"Remove up to **100** companies from your workspace's blacklist.",
	},
	'blockedLeads.addMany': {
		riskLevel: 'write',
		description:
			"Add up to **100** leads to your workspace's blacklist in one call. A blacklisted lead is excluded from your campaigns.",
	},
	'blockedLeads.list': {
		riskLevel: 'read',
		description:
			"Get a paginated collection of the blacklisted leads in your workspace, newest first. The blacklist is workspace-scoped - each workspace keeps its own, and an API key only ever sees its own workspace's entries.",
	},
	'blockedLeads.removeMany': {
		riskLevel: 'destructive',
		description: "Remove up to **100** leads from your workspace's blacklist.",
	},
	'campaignLeads.addMany': {
		riskLevel: 'destructive',
		description:
			'Add leads to a campaign. Add up to 100 leads per request. If a LinkedIn account Idis specified in the AccountLeadPairs, that lead will be mapped to the accountin the campaign. Same as the **AddLeadsToCampaign** request, however this request returns counts for how many of the leads were added, how many were update and how many failed to be added.',
	},
	'campaignLeads.addProfiles': {
		riskLevel: 'destructive',
		description:
			'Add leads to a campaign. Add up to 100 leads per request. If a LinkedIn account Idis specified in the AccountLeadPairs, that lead will be mapped to the accountin the campaign.',
	},
	'campaignLeads.list': {
		riskLevel: 'read',
		description: 'Gets the leads that are in a campaign.',
	},
	'campaignLeads.stop': {
		riskLevel: 'destructive',
		description: '_Stops a lead in a campaign_.',
	},
	'campaignLeads.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update (upsert) custom fields on a lead in a campaign. Keys are field names, values are field values.',
	},
	'campaigns.addSenders': {
		riskLevel: 'destructive',
		description:
			'Add LinkedIn accounts as senders to an existing campaign. Previously added senders remain unchanged.',
	},
	'campaigns.create': {
		riskLevel: 'write',
		description:
			'Creates a campaign in DRAFT status, with an optional sequence that may include voice notes.',
	},
	'campaigns.createFromTemplate': {
		riskLevel: 'write',
		description:
			'Creates a new campaign by cloning the sequence and schedule of an existing campaign (the template).',
	},
	'campaigns.get': {
		riskLevel: 'read',
		description: 'Get a Campaign by id.',
	},
	'campaigns.getSequence': {
		riskLevel: 'read',
		description:
			'Retrieves the current sequence (workflow) of a campaign with every message version in full - text and voice alike.',
	},
	'campaigns.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of all campaigns. Get up to 100 campaigns per request.',
	},
	'campaigns.listForLead': {
		riskLevel: 'read',
		description: 'Gets Campaigns for a Lead.',
	},
	'campaigns.pause': {
		riskLevel: 'write',
		description: 'Pauses the specified campaign.',
	},
	'campaigns.removeSenders': {
		riskLevel: 'write',
		description: 'Remove LinkedIn accounts from a campaign.',
	},
	'campaigns.resume': {
		riskLevel: 'destructive',
		description: 'Resumes the specified campaign.',
	},
	'campaigns.start': {
		riskLevel: 'destructive',
		description: 'Activates a campaign that was created via **Create**.',
	},
	'campaigns.updateAccounts': {
		riskLevel: 'destructive',
		description:
			'Replaces the entire list of LinkedIn sender accounts assigned to a campaign.',
	},
	'campaigns.updateSchedule': {
		riskLevel: 'destructive',
		description: 'Replaces the schedule of a campaign.',
	},
	'campaigns.updateSequence': {
		riskLevel: 'destructive',
		description:
			'Creates or fully replaces the sequence (workflow) of a campaign, voice steps included.',
	},
	'campaigns.updateSettings': {
		riskLevel: 'write',
		description:
			'Updates the general settings of a campaign: name, lead list, and exclusion options.',
	},
	'connections.check': {
		riskLevel: 'read',
		description: 'Get my network data using HeyReach.',
	},
	'connections.listForSender': {
		riskLevel: 'read',
		description: 'GetMyNetworkForSender.',
	},
	'conversations.get': {
		riskLevel: 'read',
		description: 'Get a LinkedIn conversation with its messages by Id.',
	},
	'conversations.list': {
		riskLevel: 'read',
		description:
			'Get a cursor-paginated collection of LinkedIn conversations. Up to 100 items per request.',
	},
	'conversations.setSeen': {
		riskLevel: 'write',
		description:
			'Mark a given conversation as seen or unseen based on the seen parameter.',
	},
	'elevenLabsVoices.list': {
		riskLevel: 'read',
		description:
			"The workspace's imported ElevenLabs library, ordered by name. Reads what the last import, the daily library sync or **RefreshElevenLabsLibrary** stored; ElevenLabs is not called. The daily sync runs while a sender in the workspace uses an ElevenLabs voice. Assign a voice with **SetSenderVoice** by its `voiceId` (as `customVoiceId`) or its `elevenLabsVoiceId`.",
	},
	'elevenLabsVoices.refresh': {
		riskLevel: 'write',
		description:
			"Re-sync the imported library with the workspace's ElevenLabs account: voices new in ElevenLabs are added, changed ones updated (including a new `availableUntil` date), removed ones dropped (an assigned one is kept and marked unavailable) and returned ones restored. No body. Answers the connection, in the shape **GetElevenLabsConnection** returns, and what the sync did.",
	},
	'enrichment.getEmailJob': {
		riskLevel: 'read',
		description:
			'Polls the status of an email-enrichment job created via `enrich-email`.',
	},
	'enrichment.startEmailJob': {
		riskLevel: 'destructive',
		description: 'Creates an email-enrichment job for a single lead.',
	},
	'leadTags.createMany': {
		riskLevel: 'write',
		description:
			'Create one or multiple tags for your workspace. You can assign these tags to leads. Available colors: Blue, Green, Purple, Pink, Red, Cyan, Yellow, Orange.',
	},
	'leadTags.listForLead': {
		riskLevel: 'read',
		description: 'Get leads data using HeyReach.',
	},
	'leads.addTags': {
		riskLevel: 'write',
		description: 'Update leads data using HeyReach.',
	},
	'leads.get': {
		riskLevel: 'read',
		description: 'Get leads data using HeyReach.',
	},
	'leads.replaceTags': {
		riskLevel: 'write',
		description: 'Replaces Tags to Lead.',
	},
	'listCompanies.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of companies from a company list. Get up to 1000 companies per request.',
	},
	'listLeadProfiles.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes the specified leads from a lead list by LinkedIn profile url.',
	},
	'listLeads.addMany': {
		riskLevel: 'write',
		description:
			'Add leads to a lead list. Add up to 100 leads per request. Same as the **AddLeadsToList** request, however this request returns counts for how many of the leads were added, how many were update and how many failed to be added.',
	},
	'listLeads.addProfiles': {
		riskLevel: 'write',
		description: 'Add leads to a lead list. Add up to 100 leads per request.',
	},
	'listLeads.deleteMany': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the specified leads from a lead list.',
	},
	'listLeads.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of leads from a lead list. Get up to 1000 leads per request.',
	},
	'listLeads.updateCustomFields': {
		riskLevel: 'write',
		description:
			'Update (upsert) custom fields on a lead in a list. Keys are field names, values are field values.',
	},
	'lists.create': {
		riskLevel: 'write',
		description:
			'Create an empty lead or company list. You pass the list name and the list type (**USER_LIST** or **COMPANY_LIST**). If the type value is left empty, a Lead list will be created by default.',
	},
	'lists.get': {
		riskLevel: 'read',
		description: 'Get a lead or company list by Id.',
	},
	'lists.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of all company and lead lists. Get up to 100 lists per request.',
	},
	'lists.listForLead': {
		riskLevel: 'read',
		description: 'Gets Lists for a Lead.',
	},
	'messages.send': {
		riskLevel: 'destructive',
		description: 'Send a message to a LinkedIn conversation.',
	},
	'organizationSenders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a LinkedIn account by its ID. This soft-deletes the LinkedIn account.',
	},
	'organizationSenders.list': {
		riskLevel: 'read',
		description:
			'Retrieve LinkedIn accounts across your organization. Supports pagination, optional `keyword` search and filtering by `workspaceIds` (empty/omitted returns all workspaces). Requires the Master (Organization) API Key.',
	},
	'organizationSenders.moveToWorkspace': {
		riskLevel: 'write',
		description:
			'Move a LinkedIn account from its current workspace to another workspace. Requires the Master (Organization) API Key.',
	},
	'organizationUsers.get': {
		riskLevel: 'read',
		description: 'Get information about a given user.',
	},
	'organizationUsers.inviteAdmins': {
		riskLevel: 'destructive',
		description:
			'Invite one or multiple users as admins in your organization. The invitation emails will not be sent, only an invitation URL is generated. You can send this URL to the relevant user in order to register them to HeyReach.',
	},
	'organizationUsers.inviteManagers': {
		riskLevel: 'destructive',
		description:
			"Invite one or multiple users as managers in your organization. Manager users are special kind of users that exist outside your organization and are invited to specific workspaces. These users will not be part of you organization and only have access to the specified workspaces. These users are automatically added to your workspace and don't need to register.",
	},
	'organizationUsers.inviteMembers': {
		riskLevel: 'destructive',
		description:
			'Invite one or multiple users in your organization. Specify the relevant permissions for each invited user. The invitation emails will not be sent, only an invitation URL is generated. You can send this URL to the relevant user in order to register them to HeyReach.',
	},
	'organizationUsers.list': {
		riskLevel: 'read',
		description:
			'Get all existing and invited users in your organization. Filter by role and invitation status.',
	},
	'senderVoices.get': {
		riskLevel: 'read',
		description: 'Get the voice assigned to a sender (LinkedIn account).',
	},
	'senderVoices.remove': {
		riskLevel: 'write',
		description:
			"Unassign the sender's voice. Succeeds when the sender has no voice.",
	},
	'senderVoices.set': {
		riskLevel: 'write',
		description:
			"Assign a voice to a sender (LinkedIn account). Provide exactly one of `predefinedVoiceId`, `customVoiceId` or `elevenLabsVoiceId`. An ElevenLabs voice is assigned by its `voiceId` from **GetElevenLabsVoices** as `customVoiceId`, or by its ElevenLabs id as `elevenLabsVoiceId`, which is looked up in the workspace's imported library; ElevenLabs itself is not called. A voice with an `availableUntil` date can still be assigned until that date.",
	},
	'senders.connect': {
		riskLevel: 'write',
		description:
			'Connect a LinkedIn account using username and password. Returns immediately; poll GetAccountStatus to track progress. Provide either proxyCountryCode or customProxy, not both. Requires the Account Login API feature.',
	},
	'senders.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Remove a LinkedIn account. With force=true the account is first removed from all active campaigns before deletion.',
	},
	'senders.get': {
		riskLevel: 'read',
		description: 'Get a LinkedIn account by id.',
	},
	'senders.getProxy': {
		riskLevel: 'read',
		description:
			'Get the proxy assigned to a LinkedIn account. Returns only the country code for platform-managed proxies, or full connection details for custom proxies.',
	},
	'senders.getProxyCountries': {
		riskLevel: 'read',
		description:
			'Get all supported proxy country codes usable when connecting an account.',
	},
	'senders.getStatus': {
		riskLevel: 'read',
		description:
			'Get the current connection status of a LinkedIn account. Cached for 10 seconds. Poll after Connect, ConnectWithCookies, Reconnect, or Resync.',
	},
	'senders.list': {
		riskLevel: 'read',
		description:
			'Get a paginated collection of all LinkedIn accounts. Get up to 100 accounts per request.',
	},
	'senders.reconnect': {
		riskLevel: 'write',
		description:
			'Reconnect an existing LinkedIn account using its stored credentials. Returns immediately; poll GetAccountStatus.',
	},
	'senders.reloginRecruiter': {
		riskLevel: 'write',
		description:
			'Re-authenticate the Recruiter session. Account must be connected and have an active LinkedIn Recruiter subscription.',
	},
	'senders.reloginSalesNavigator': {
		riskLevel: 'write',
		description:
			'Re-authenticate the Sales Navigator session. Account must be connected and have an active Sales Navigator subscription.',
	},
	'senders.resync': {
		riskLevel: 'write',
		description:
			'Resync the profile of a LinkedIn account. Returns immediately; poll GetAccountStatus.',
	},
	'senders.submitPin': {
		riskLevel: 'write',
		description:
			'Submit a PIN for an account awaiting PIN verification. 409 if the account is not awaiting a PIN.',
	},
	'senders.updateInboxConfiguration': {
		riskLevel: 'write',
		description:
			'Update the inbox scrape configuration. Controls how far back inbox messages are synced when the account connects. inboxScrapeMode: 0 = AllTime, 1 = HeyReachOnly.',
	},
	'senders.updateProxy': {
		riskLevel: 'write',
		description:
			'Update the proxy assigned to a LinkedIn account. Provide either proxyCountryCode (platform-managed) or customProxy (your own). Providing both or neither returns 400.',
	},
	'voice.bulkCommit': {
		riskLevel: 'destructive',
		description:
			'Assign voices to many senders in one call. All or nothing: one invalid entry rejects the whole batch. Each entry takes exactly one of `predefinedVoiceId`, `customVoiceId` or `elevenLabsVoiceId`, under the same rules as **SetSenderVoice**.',
	},
	'voice.getElevenLabsConnection': {
		riskLevel: 'read',
		description:
			"The workspace's ElevenLabs connection: its status, the last four characters of the key, when the library was last synced and how many imported voices it offers. Read-only: a key is connected in the app, and the key itself is never returned. Answers `200` with `isConnected` false when no key is connected, and also works while ElevenLabs voices are not enabled for the workspace.",
	},
	'voiceClips.get': {
		riskLevel: 'read',
		description:
			'Read back a static voice clip by the `clipId` **UploadStaticClip** returned: its duration, its transcript and why a transcript is absent. Metadata only; the audio is not available through the API.',
	},
	'voiceClips.list': {
		riskLevel: 'read',
		description:
			"List the workspace's uploaded static voice clips, newest first, so you can pick a `clipId` for a `STATIC` voice step without uploading one. Each item has the shape **GetStaticClip** returns; metadata only, never audio.",
	},
	'voiceClips.upload': {
		riskLevel: 'write',
		description:
			"Upload a static voice clip (your own recording, sent as is) for a `STATIC` voice step, as a multipart `file` part whose own `Content-Type` is the audio's MIME type. The clip may be at most **50 seconds** long and 25 MiB large. Returns the `clipId` to use in the sequence step, the measured duration and a best-effort transcript. Never clones a voice. The optional `name` part is not stored yet; identify a clip by its `clipId`.",
	},
	'voiceMessages.download': {
		riskLevel: 'read',
		description:
			"Download the audio of a voice message. Take the ids from **GetChatroom**: the conversation's `linkedInAccountId` as `accountId`, its `id` as `conversationId`, and the `messageId` of a message whose `type` is `voice_note`.",
	},
	'voices.create': {
		riskLevel: 'destructive',
		description:
			"Clone a custom voice from a recorded or uploaded audio sample of **15–30 seconds**, sent as a multipart `file` part whose own `Content-Type` is the audio's MIME type (`audio/mpeg`, `audio/mp3`, `audio/wav`, `audio/x-wav`, `audio/mp4`, `audio/m4a`, `audio/x-m4a`, `audio/ogg`, `audio/webm`, `audio/aac` or `audio/flac`). The file may be at most 25 MiB; a request body over 26 MiB is refused with a bare `413`.",
	},
	'voices.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description:
			"Delete one of the workspace's cloned voices and unassign it from every sender using it.",
	},
	'voices.getUsage': {
		riskLevel: 'read',
		description:
			'Where a voice is in use: the LinkedIn accounts it is assigned to and whether any of them is in a running campaign.',
	},
	'voices.list': {
		riskLevel: 'read',
		description:
			"Get the workspace's voice library: every active predefined voice plus the workspace's own cloned voices, each with the LinkedIn accounts it is assigned to. An ElevenLabs voice is listed here only while a sender uses it; the whole imported ElevenLabs library is **GetElevenLabsVoices**.",
	},
	'webhooks.create': {
		riskLevel: 'write',
		description: 'Update webhooks data using HeyReach.',
	},
	'webhooks.delete': {
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Update webhooks data using HeyReach.',
	},
	'webhooks.get': {
		riskLevel: 'read',
		description: 'Get webhooks data using HeyReach.',
	},
	'webhooks.list': {
		riskLevel: 'read',
		description: 'Get webhooks data using HeyReach.',
	},
	'webhooks.update': {
		riskLevel: 'write',
		description: 'Update webhooks data using HeyReach.',
	},
	'workspaceKeys.createMany': {
		riskLevel: 'destructive',
		description:
			'Generate new API/Integration (Make, Zapier, N8N etc...) keys in a given workspace. Available API key types: **PUBLIC, N8N, MAKE, ZAPIER, MCP**.',
	},
	'workspaceKeys.list': {
		riskLevel: 'read',
		description:
			'Get Public API, Make, Zapier, N8N and other relevant integration keys for a given workspace.',
	},
	'workspaceUsers.list': {
		riskLevel: 'read',
		description:
			'Get all users in a given workspace along with their role and permissions.',
	},
	'workspaces.create': {
		riskLevel: 'write',
		description: 'Create new workspace in your organization.',
	},
	'workspaces.list': {
		riskLevel: 'read',
		description: 'List all workspaces in your organization.',
	},
	'workspaces.update': {
		riskLevel: 'write',
		description: 'Update a given workspace in your organization.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof heyreachEndpointsNested>;
