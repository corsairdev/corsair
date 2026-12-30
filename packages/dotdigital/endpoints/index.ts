import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args } from '../client';
import { send } from '../client';
import type { DotdigitalContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	dotdigitalEndpointInputSchemas as inputs,
	dotdigitalEndpointOutputSchemas as outputs,
} from './types';

export type OperationId = keyof typeof routes;
type Input<K extends OperationId> = z.input<(typeof inputs)[K]>;
type Output<K extends OperationId> = z.output<(typeof outputs)[K]>;

/** The parts of a schema that lead to a field. */
type Node = {
	shape?: Record<string, Node>;
	element?: Node;
	unwrap?: () => Node;
};

/** Names a field as far as the schema declares it. The keys of a free-form record can be personal. */
function nameOf(schema: object, path: PropertyKey[] = []) {
	const names: PropertyKey[] = [];
	let node: Node | undefined = schema;
	for (const part of path) {
		while (node?.unwrap && !node.element) node = node.unwrap();
		node =
			typeof part === 'number' ? node?.element : node?.shape?.[String(part)];
		if (!node) break;
		names.push(part);
	}
	return names.join('.');
}

function operation<K extends OperationId>(
	id: K,
): CorsairEndpoint<DotdigitalContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const where =
				nameOf(inputs[id], input.error.issues[0]?.path) || 'request';
			throw new Error(`Invalid Dotdigital ${id} input at ${where}`);
		}
		// Every input schema is an object, which TypeScript can't see through the indexed union.
		const reply = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(reply);
		if (!output.success) {
			// The change is made, and this call has nothing to tell.
			const route: Route = routes[id];
			if (route.empty) return null as Output<K>;
			const field =
				nameOf(outputs[id], output.error.issues[0]?.path) || 'the top level';
			throw new Error(
				route.riskLevel === 'read'
					? `Dotdigital ${id} sent a reply this plugin does not recognise at ${field}.`
					: `Dotdigital ${id}: the service made the change, but its reply was unexpected at ${field}. Check the outcome before retrying.`,
			);
		}
		// This ID picked the schema that just validated the value.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as OperationId[];

export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as {
	[K in OperationId]: Pick<(typeof routes)[K], 'description' | 'riskLevel'>;
};

export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as {
	[K in OperationId]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
	};
};

export const endpoints = {
	account: {
		get: operation('account.get'),
		getServerTime: operation('account.getServerTime'),
		emptyRecycleBin: operation('account.emptyRecycleBin'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		createWithSubscriptions: operation('contacts.createWithSubscriptions'),
		update: operation('contacts.update'),
		updateSubscriptions: operation('contacts.updateSubscriptions'),
		replace: operation('contacts.replace'),
		delete: operation('contacts.delete'),
		deleteMany: operation('contacts.deleteMany'),
		getDeletion: operation('contacts.getDeletion'),
		import: operation('contacts.import'),
		getImport: operation('contacts.getImport'),
		getImportFaults: operation('contacts.getImportFaults'),
		unsubscribe: operation('contacts.unsubscribe'),
		suppress: operation('contacts.suppress'),
		resubscribe: operation('contacts.resubscribe'),
		resubscribeWithoutConfirmation: operation(
			'contacts.resubscribeWithoutConfirmation',
		),
		listSuppressed: operation('contacts.listSuppressed'),
		listUnsubscribed: operation('contacts.listUnsubscribed'),
		getSubscriptions: operation('contacts.getSubscriptions'),
		listPreferences: operation('contacts.listPreferences'),
		setPreferences: operation('contacts.setPreferences'),
		listByPreference: operation('contacts.listByPreference'),
		listPreferenceChanges: operation('contacts.listPreferenceChanges'),
		listScores: operation('contacts.listScores'),
		listScoreChanges: operation('contacts.listScoreChanges'),
		getScore: operation('contacts.getScore'),
	},
	customIdentifiers: {
		list: operation('customIdentifiers.list'),
		create: operation('customIdentifiers.create'),
		delete: operation('customIdentifiers.delete'),
	},
	dataFields: {
		list: operation('dataFields.list'),
		create: operation('dataFields.create'),
		createPublic: operation('dataFields.createPublic'),
		delete: operation('dataFields.delete'),
	},
	lists: {
		list: operation('lists.list'),
		listPublic: operation('lists.listPublic'),
		listPrivate: operation('lists.listPrivate'),
		get: operation('lists.get'),
		create: operation('lists.create'),
		update: operation('lists.update'),
		setVisibility: operation('lists.setVisibility'),
		delete: operation('lists.delete'),
		listCampaigns: operation('lists.listCampaigns'),
		listUnsubscribed: operation('lists.listUnsubscribed'),
		unsubscribeContact: operation('lists.unsubscribeContact'),
		resubscribeContact: operation('lists.resubscribeContact'),
		resubscribeContactWithoutConfirmation: operation(
			'lists.resubscribeContactWithoutConfirmation',
		),
		removeContact: operation('lists.removeContact'),
		removeContacts: operation('lists.removeContacts'),
		removeAllContacts: operation('lists.removeAllContacts'),
		listContactsByPreference: operation('lists.listContactsByPreference'),
		listPreferenceChanges: operation('lists.listPreferenceChanges'),
		listScores: operation('lists.listScores'),
	},
	segments: {
		list: operation('segments.list'),
		refresh: operation('segments.refresh'),
		getRefresh: operation('segments.getRefresh'),
	},
	preferences: {
		list: operation('preferences.list'),
		listChanges: operation('preferences.listChanges'),
		create: operation('preferences.create'),
		update: operation('preferences.update'),
		createCategory: operation('preferences.createCategory'),
		setVisibility: operation('preferences.setVisibility'),
		delete: operation('preferences.delete'),
	},
	insightData: {
		listCollections: operation('insightData.listCollections'),
		listAccountCollections: operation('insightData.listAccountCollections'),
		listContactCollections: operation('insightData.listContactCollections'),
		getSchema: operation('insightData.getSchema'),
		createCollection: operation('insightData.createCollection'),
		deleteCollection: operation('insightData.deleteCollection'),
		emptyCollection: operation('insightData.emptyCollection'),
		import: operation('insightData.import'),
		getImport: operation('insightData.getImport'),
		getJob: operation('insightData.getJob'),
		listAccountRecords: operation('insightData.listAccountRecords'),
		getAccountRecord: operation('insightData.getAccountRecord'),
		saveAccountRecord: operation('insightData.saveAccountRecord'),
		deleteAccountRecord: operation('insightData.deleteAccountRecord'),
		deleteAccountRecords: operation('insightData.deleteAccountRecords'),
		listAllContactRecords: operation('insightData.listAllContactRecords'),
		listContactRecords: operation('insightData.listContactRecords'),
		getContactRecord: operation('insightData.getContactRecord'),
		saveContactRecord: operation('insightData.saveContactRecord'),
		deleteContactRecord: operation('insightData.deleteContactRecord'),
		deleteContactRecords: operation('insightData.deleteContactRecords'),
		emptyContactRecords: operation('insightData.emptyContactRecords'),
	},
	events: {
		import: operation('events.import'),
		export: operation('events.export'),
		exportNext: operation('events.exportNext'),
		getLargeObject: operation('events.getLargeObject'),
	},
	eventSubscriptions: {
		list: operation('eventSubscriptions.list'),
		get: operation('eventSubscriptions.get'),
		create: operation('eventSubscriptions.create'),
		update: operation('eventSubscriptions.update'),
		delete: operation('eventSubscriptions.delete'),
	},
	dataFirehose: {
		get: operation('dataFirehose.get'),
		create: operation('dataFirehose.create'),
		update: operation('dataFirehose.update'),
		setStatus: operation('dataFirehose.setStatus'),
		delete: operation('dataFirehose.delete'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		get: operation('campaigns.get'),
		create: operation('campaigns.create'),
		createSplitTest: operation('campaigns.createSplitTest'),
		copy: operation('campaigns.copy'),
		update: operation('campaigns.update'),
		delete: operation('campaigns.delete'),
		send: operation('campaigns.send'),
		sendTimeOptimised: operation('campaigns.sendTimeOptimised'),
		getSend: operation('campaigns.getSend'),
		listAttachments: operation('campaigns.listAttachments'),
		addAttachment: operation('campaigns.addAttachment'),
		removeAttachment: operation('campaigns.removeAttachment'),
		listLists: operation('campaigns.listLists'),
		listActive: operation('campaigns.listActive'),
		listMetrics: operation('campaigns.listMetrics'),
		getSummary: operation('campaigns.getSummary'),
		getSplitTest: operation('campaigns.getSplitTest'),
		listActivity: operation('campaigns.listActivity'),
		listActivitySince: operation('campaigns.listActivitySince'),
		getContactActivity: operation('campaigns.getContactActivity'),
		listOpens: operation('campaigns.listOpens'),
		listOpensSince: operation('campaigns.listOpensSince'),
		listContactOpens: operation('campaigns.listContactOpens'),
		listClicks: operation('campaigns.listClicks'),
		listClicksWithGroups: operation('campaigns.listClicksWithGroups'),
		listClicksSince: operation('campaigns.listClicksSince'),
		listClicksWithGroupsSince: operation('campaigns.listClicksWithGroupsSince'),
		listContactClicks: operation('campaigns.listContactClicks'),
		listContactClicksWithGroups: operation(
			'campaigns.listContactClicksWithGroups',
		),
		listPageViewsSince: operation('campaigns.listPageViewsSince'),
		listContactPageViews: operation('campaigns.listContactPageViews'),
		listContactReplies: operation('campaigns.listContactReplies'),
		listRoiSince: operation('campaigns.listRoiSince'),
		listContactRoi: operation('campaigns.listContactRoi'),
		listSocialViews: operation('campaigns.listSocialViews'),
		listContactSocialViews: operation('campaigns.listContactSocialViews'),
		listHardBounces: operation('campaigns.listHardBounces'),
		getRevenueSince: operation('campaigns.getRevenueSince'),
		getContactRevenue: operation('campaigns.getContactRevenue'),
		listFromAddresses: operation('campaigns.listFromAddresses'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
		create: operation('templates.create'),
		update: operation('templates.update'),
	},
	documents: {
		listFolders: operation('documents.listFolders'),
		createFolder: operation('documents.createFolder'),
		list: operation('documents.list'),
		upload: operation('documents.upload'),
	},
	images: {
		listFolders: operation('images.listFolders'),
		getFolder: operation('images.getFolder'),
		createFolder: operation('images.createFolder'),
		upload: operation('images.upload'),
	},
	forms: {
		list: operation('forms.list'),
		listActive: operation('forms.listActive'),
		get: operation('forms.get'),
		listFields: operation('forms.listFields'),
		listResponses: operation('forms.listResponses'),
		listResponsesSince: operation('forms.listResponsesSince'),
	},
	programs: {
		list: operation('programs.list'),
		get: operation('programs.get'),
		enrol: operation('programs.enrol'),
		getEnrolment: operation('programs.getEnrolment'),
		listEnrolments: operation('programs.listEnrolments'),
		getEnrolmentFaults: operation('programs.getEnrolmentFaults'),
	},
	productRecommendations: { list: operation('productRecommendations.list') },
	smsCampaigns: {
		list: operation('smsCampaigns.list'),
		get: operation('smsCampaigns.get'),
		create: operation('smsCampaigns.create'),
		copy: operation('smsCampaigns.copy'),
		update: operation('smsCampaigns.update'),
		delete: operation('smsCampaigns.delete'),
		listMetrics: operation('smsCampaigns.listMetrics'),
	},
	sms: {
		send: operation('sms.send'),
		listNumbers: operation('sms.listNumbers'),
		listShortcodes: operation('sms.listShortcodes'),
		listKeywords: operation('sms.listKeywords'),
	},
	transactionalEmail: {
		send: operation('transactionalEmail.send'),
		sendBatch: operation('transactionalEmail.sendBatch'),
		sendCampaign: operation('transactionalEmail.sendCampaign'),
		sendCampaignBatch: operation('transactionalEmail.sendCampaignBatch'),
		getStats: operation('transactionalEmail.getStats'),
	},
	marketingEmail: {
		send: operation('marketingEmail.send'),
		sendBatch: operation('marketingEmail.sendBatch'),
	},
	messages: {
		get: operation('messages.get'),
		send: operation('messages.send'),
		sendBatch: operation('messages.sendBatch'),
		redact: operation('messages.redact'),
		delete: operation('messages.delete'),
	},
	messageTemplates: {
		list: operation('messageTemplates.list'),
		get: operation('messageTemplates.get'),
		create: operation('messageTemplates.create'),
		update: operation('messageTemplates.update'),
		delete: operation('messageTemplates.delete'),
	},
	profiles: {
		list: operation('profiles.list'),
		get: operation('profiles.get'),
		listMessages: operation('profiles.listMessages'),
		export: operation('profiles.export'),
		create: operation('profiles.create'),
		update: operation('profiles.update'),
		updateMany: operation('profiles.updateMany'),
		updateAndRemove: operation('profiles.updateAndRemove'),
		restore: operation('profiles.restore'),
		replace: operation('profiles.replace'),
		delete: operation('profiles.delete'),
		deleteMany: operation('profiles.deleteMany'),
		optIn: operation('profiles.optIn'),
		optOut: operation('profiles.optOut'),
		getDefaultOptIns: operation('profiles.getDefaultOptIns'),
		setPrimary: operation('profiles.setPrimary'),
		removePrimary: operation('profiles.removePrimary'),
		link: operation('profiles.link'),
		unlink: operation('profiles.unlink'),
		removeDevice: operation('profiles.removeDevice'),
		checkPush: operation('profiles.checkPush'),
	},
	sessions: { get: operation('sessions.get'), end: operation('sessions.end') },
	chats: {
		list: operation('chats.list'),
		get: operation('chats.get'),
		listParticipants: operation('chats.listParticipants'),
		listMessages: operation('chats.listMessages'),
		listEvents: operation('chats.listEvents'),
		create: operation('chats.create'),
		update: operation('chats.update'),
		assign: operation('chats.assign'),
		setChannel: operation('chats.setChannel'),
		sendMessage: operation('chats.sendMessage'),
		sendForm: operation('chats.sendForm'),
		markMessages: operation('chats.markMessages'),
		close: operation('chats.close'),
		closeWithMessage: operation('chats.closeWithMessage'),
		delete: operation('chats.delete'),
	},
	chatSettings: {
		get: operation('chatSettings.get'),
		getTeam: operation('chatSettings.getTeam'),
		updateAppMessaging: operation('chatSettings.updateAppMessaging'),
		updateTeam: operation('chatSettings.updateTeam'),
		deleteAppMessaging: operation('chatSettings.deleteAppMessaging'),
		deleteTeamSettings: operation('chatSettings.deleteTeamSettings'),
		deleteTeam: operation('chatSettings.deleteTeam'),
	},
	presence: {
		listAgents: operation('presence.listAgents'),
		listUsers: operation('presence.listUsers'),
	},
	conversations: {
		list: operation('conversations.list'),
		get: operation('conversations.get'),
		listParticipants: operation('conversations.listParticipants'),
		listMessages: operation('conversations.listMessages'),
		listEvents: operation('conversations.listEvents'),
		create: operation('conversations.create'),
		update: operation('conversations.update'),
		delete: operation('conversations.delete'),
		addParticipants: operation('conversations.addParticipants'),
		removeParticipants: operation('conversations.removeParticipants'),
		sendMessage: operation('conversations.sendMessage'),
		markMessages: operation('conversations.markMessages'),
	},
	inboundRules: {
		list: operation('inboundRules.list'),
		get: operation('inboundRules.get'),
		create: operation('inboundRules.create'),
		update: operation('inboundRules.update'),
		delete: operation('inboundRules.delete'),
	},
	content: {
		upload: operation('content.upload'),
		get: operation('content.get'),
		delete: operation('content.delete'),
	},
	whatsapp: {
		listNumbers: operation('whatsapp.listNumbers'),
		getNumber: operation('whatsapp.getNumber'),
		addNumber: operation('whatsapp.addNumber'),
		registerNumber: operation('whatsapp.registerNumber'),
		removeNumber: operation('whatsapp.removeNumber'),
		listTemplates: operation('whatsapp.listTemplates'),
		getTemplate: operation('whatsapp.getTemplate'),
	},
	phoneValidation: {
		check: operation('phoneValidation.check'),
		list: operation('phoneValidation.list'),
		start: operation('phoneValidation.start'),
		get: operation('phoneValidation.get'),
		getResult: operation('phoneValidation.getResult'),
	},
	analytics: {
		getChats: operation('analytics.getChats'),
		getLiveChats: operation('analytics.getLiveChats'),
		getConversationMessages: operation('analytics.getConversationMessages'),
		getMessages: operation('analytics.getMessages'),
		getDeliveryTimes: operation('analytics.getDeliveryTimes'),
		getSessions: operation('analytics.getSessions'),
		getInboundSms: operation('analytics.getInboundSms'),
		getOutboundSms: operation('analytics.getOutboundSms'),
		getSmsClicks: operation('analytics.getSmsClicks'),
		getSmsVerifications: operation('analytics.getSmsVerifications'),
		getWhatsappConversations: operation('analytics.getWhatsappConversations'),
		getWhatsappUsage: operation('analytics.getWhatsappUsage'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		listEvents: operation('webhooks.listEvents'),
		listEventGroups: operation('webhooks.listEventGroups'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};
