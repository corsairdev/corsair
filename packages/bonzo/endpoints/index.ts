import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BonzoContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	bonzoEndpointInputSchemas as inputs,
	bonzoEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BonzoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Bonzo ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Bonzo ${id} answered in a shape this operation does not know, at ${where}.`
					: `Bonzo accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	compliance: {
		list: operation('compliance.list'),
		approve: operation('compliance.approve'),
		reject: operation('compliance.reject'),
	},
	messages: {
		get: operation('messages.get'),
		sendEmail: operation('messages.sendEmail'),
		sendSms: operation('messages.sendSms'),
		uploadSmsAttachment: operation('messages.uploadSmsAttachment'),
		sendVoicemail: operation('messages.sendVoicemail'),
		log: operation('messages.log'),
		call: operation('messages.call'),
		createProspectAndSend: operation('messages.createProspectAndSend'),
	},
	prospects: {
		listMessages: operation('prospects.listMessages'),
		listFields: operation('prospects.listFields'),
		getFieldGroup: operation('prospects.getFieldGroup'),
		moveToPipelineStage: operation('prospects.moveToPipelineStage'),
		removeFromPipelineStage: operation('prospects.removeFromPipelineStage'),
		enrich: operation('prospects.enrich'),
		getCommunication: operation('prospects.getCommunication'),
		list: operation('prospects.list'),
		create: operation('prospects.create'),
		get: operation('prospects.get'),
		update: operation('prospects.update'),
		delete: operation('prospects.delete'),
		setDoNotCall: operation('prospects.setDoNotCall'),
		setStatus: operation('prospects.setStatus'),
		moveToCampaign: operation('prospects.moveToCampaign'),
		createInCampaign: operation('prospects.createInCampaign'),
		createInPipelineStage: operation('prospects.createInPipelineStage'),
		count: operation('prospects.count'),
		linkIntegration: operation('prospects.linkIntegration'),
		listSharedUsers: operation('prospects.listSharedUsers'),
		listTags: operation('prospects.listTags'),
	},
	account: {
		getUsageTypes: operation('account.getUsageTypes'),
		listTimezones: operation('account.listTimezones'),
		getNotificationPreferences: operation('account.getNotificationPreferences'),
		setNotificationPreferences: operation('account.setNotificationPreferences'),
		getSettings: operation('account.getSettings'),
		updateSettings: operation('account.updateSettings'),
		setTimezone: operation('account.setTimezone'),
		get: operation('account.get'),
		deleteAvatar: operation('account.deleteAvatar'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		get: operation('campaigns.get'),
		getNextEvent: operation('campaigns.getNextEvent'),
		cancelNextEvent: operation('campaigns.cancelNextEvent'),
		listSequenceDays: operation('campaigns.listSequenceDays'),
	},
	chat: {
		sendGif: operation('chat.sendGif'),
		listPhotos: operation('chat.listPhotos'),
		listDocuments: operation('chat.listDocuments'),
		listUsers: operation('chat.listUsers'),
		addMembers: operation('chat.addMembers'),
		removeMember: operation('chat.removeMember'),
		listMessages: operation('chat.listMessages'),
		send: operation('chat.send'),
		updateRoom: operation('chat.updateRoom'),
		search: operation('chat.search'),
		markRead: operation('chat.markRead'),
		deleteMessage: operation('chat.deleteMessage'),
		listRooms: operation('chat.listRooms'),
		createRoom: operation('chat.createRoom'),
		leaveRoom: operation('chat.leaveRoom'),
		deleteRoom: operation('chat.deleteRoom'),
		openDirect: operation('chat.openDirect'),
	},
	conversations: {
		list: operation('conversations.list'),
		markRead: operation('conversations.markRead'),
		count: operation('conversations.count'),
		listGroups: operation('conversations.listGroups'),
		createGroup: operation('conversations.createGroup'),
		renameGroup: operation('conversations.renameGroup'),
		getGroupHistory: operation('conversations.getGroupHistory'),
		sendToGroup: operation('conversations.sendToGroup'),
	},
	signatures: {
		list: operation('signatures.list'),
		create: operation('signatures.create'),
		get: operation('signatures.get'),
		update: operation('signatures.update'),
		delete: operation('signatures.delete'),
	},
	lists: {
		list: operation('lists.list'),
		delete: operation('lists.delete'),
		setPinned: operation('lists.setPinned'),
	},
	favorites: {
		add: operation('favorites.add'),
		remove: operation('favorites.remove'),
	},
	fields: {
		listGroups: operation('fields.listGroups'),
		createGroup: operation('fields.createGroup'),
		getGroup: operation('fields.getGroup'),
		updateGroup: operation('fields.updateGroup'),
		deleteGroup: operation('fields.deleteGroup'),
		duplicateGroup: operation('fields.duplicateGroup'),
		moveGroup: operation('fields.moveGroup'),
		useGroupTemplate: operation('fields.useGroupTemplate'),
		listDatasets: operation('fields.listDatasets'),
		listAll: operation('fields.listAll'),
		listForBusiness: operation('fields.listForBusiness'),
		listRules: operation('fields.listRules'),
		createRule: operation('fields.createRule'),
		deleteRule: operation('fields.deleteRule'),
	},
	imports: {
		list: operation('imports.list'),
		listFields: operation('imports.listFields'),
		getProgress: operation('imports.getProgress'),
		retry: operation('imports.retry'),
	},
	templates: {
		listMergeTags: operation('templates.listMergeTags'),
		listFolders: operation('templates.listFolders'),
		createFolder: operation('templates.createFolder'),
		renameFolder: operation('templates.renameFolder'),
		deleteFolder: operation('templates.deleteFolder'),
		list: operation('templates.list'),
		create: operation('templates.create'),
		update: operation('templates.update'),
		delete: operation('templates.delete'),
		addSmsAttachment: operation('templates.addSmsAttachment'),
		removeSmsAttachment: operation('templates.removeSmsAttachment'),
		listVoicemails: operation('templates.listVoicemails'),
		copyVoicemail: operation('templates.copyVoicemail'),
		removeVoicemailRecording: operation('templates.removeVoicemailRecording'),
	},
	voicemails: {
		updateBroadcast: operation('voicemails.updateBroadcast'),
		deleteBroadcast: operation('voicemails.deleteBroadcast'),
		list: operation('voicemails.list'),
		update: operation('voicemails.update'),
		delete: operation('voicemails.delete'),
	},
	notifications: {
		list: operation('notifications.list'),
		count: operation('notifications.count'),
		delete: operation('notifications.delete'),
		markRead: operation('notifications.markRead'),
		markAllRead: operation('notifications.markAllRead'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		get: operation('pipelines.get'),
		listStageProspects: operation('pipelines.listStageProspects'),
		listStageEvents: operation('pipelines.listStageEvents'),
		updateStageEvent: operation('pipelines.updateStageEvent'),
		deleteStageEvent: operation('pipelines.deleteStageEvent'),
		moveStageEvent: operation('pipelines.moveStageEvent'),
	},
	consent: {
		listOptOutPreferences: operation('consent.listOptOutPreferences'),
		listTcpa: operation('consent.listTcpa'),
		setTcpa: operation('consent.setTcpa'),
	},
	prospectNotes: {
		list: operation('prospectNotes.list'),
		create: operation('prospectNotes.create'),
		createAndSend: operation('prospectNotes.createAndSend'),
		update: operation('prospectNotes.update'),
		delete: operation('prospectNotes.delete'),
	},
	prospectStatuses: {
		list: operation('prospectStatuses.list'),
		create: operation('prospectStatuses.create'),
		update: operation('prospectStatuses.update'),
		delete: operation('prospectStatuses.delete'),
		createSubStatus: operation('prospectStatuses.createSubStatus'),
		updateSubStatus: operation('prospectStatuses.updateSubStatus'),
		deleteSubStatus: operation('prospectStatuses.deleteSubStatus'),
	},
	phoneNumbers: {
		listAvailable: operation('phoneNumbers.listAvailable'),
		transfer: operation('phoneNumbers.transfer'),
		list: operation('phoneNumbers.list'),
		buy: operation('phoneNumbers.buy'),
	},
	team: {
		deleteLogo: operation('team.deleteLogo'),
		getSettings: operation('team.getSettings'),
		updateSettings: operation('team.updateSettings'),
		listMembers: operation('team.listMembers'),
		createMember: operation('team.createMember'),
		updateMember: operation('team.updateMember'),
		deleteMember: operation('team.deleteMember'),
	},
	designs: { list: operation('designs.list'), get: operation('designs.get') },
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
		update: operation('companies.update'),
		delete: operation('companies.delete'),
		create: operation('companies.create'),
		createUser: operation('companies.createUser'),
		listNames: operation('companies.listNames'),
	},
	tasks: {
		setCompleted: operation('tasks.setCompleted'),
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		count: operation('tasks.count'),
		addDisposition: operation('tasks.addDisposition'),
		removeDisposition: operation('tasks.removeDisposition'),
		listDispositions: operation('tasks.listDispositions'),
	},
	taskTemplates: {
		list: operation('taskTemplates.list'),
		create: operation('taskTemplates.create'),
		update: operation('taskTemplates.update'),
		delete: operation('taskTemplates.delete'),
	},
	verification: {
		listSubmissions: operation('verification.listSubmissions'),
		submit: operation('verification.submit'),
		buyVetting: operation('verification.buyVetting'),
	},
	videos: {
		update: operation('videos.update'),
		delete: operation('videos.delete'),
		list: operation('videos.list'),
		listFolders: operation('videos.listFolders'),
		createFolder: operation('videos.createFolder'),
		renameFolder: operation('videos.renameFolder'),
		deleteFolder: operation('videos.deleteFolder'),
	},
	leadWebhooks: {
		list: operation('leadWebhooks.list'),
		create: operation('leadWebhooks.create'),
		get: operation('leadWebhooks.get'),
		update: operation('leadWebhooks.update'),
		delete: operation('leadWebhooks.delete'),
		getOrCreate: operation('leadWebhooks.getOrCreate'),
	},
};
