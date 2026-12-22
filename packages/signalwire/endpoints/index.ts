import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SignalWireContext } from '../index';
import { routes } from './routes';
import {
	signalwireEndpointInputSchemas as inputs,
	signalwireEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SignalWireContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (
				issue?.code === 'custom' &&
				/^Use [A-Za-z0-9.]+ for /.test(issue.message)
			)
				throw new Error(issue.message);
			const path =
				issue?.path.map(String).join('.') ||
				(issue?.code === 'invalid_union'
					? issue.errors[0]?.[0]?.path.map(String).join('.')
					: undefined) ||
				'request';
			throw new Error('Invalid SignalWire ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty SignalWire ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	phoneNumbers: {
		list: operation('phoneNumbers.list'),
		purchase: operation('phoneNumbers.purchase'),
		searchAvailable: operation('phoneNumbers.searchAvailable'),
		retrieve: operation('phoneNumbers.retrieve'),
		update: operation('phoneNumbers.update'),
		release: operation('phoneNumbers.release'),
		retrieveCallerIdName: operation('phoneNumbers.retrieveCallerIdName'),
		requestCallerIdName: operation('phoneNumbers.requestCallerIdName'),
		clearCallerIdName: operation('phoneNumbers.clearCallerIdName'),
	},
	calling: { executeCommand: operation('calling.executeCommand') },
	datasphere: {
		listDocuments: operation('datasphere.listDocuments'),
		createDocument: operation('datasphere.createDocument'),
		searchDocuments: operation('datasphere.searchDocuments'),
		listDocumentChunks: operation('datasphere.listDocumentChunks'),
		getDocumentChunk: operation('datasphere.getDocumentChunk'),
		deleteDocumentChunk: operation('datasphere.deleteDocumentChunk'),
		getDocument: operation('datasphere.getDocument'),
		updateDocument: operation('datasphere.updateDocument'),
		deleteDocument: operation('datasphere.deleteDocument'),
	},
	fabric: {
		listAliasAddresses: operation('fabric.listAliasAddresses'),
		createAliasAddress: operation('fabric.createAliasAddress'),
		getAliasAddress: operation('fabric.getAliasAddress'),
		updateAliasAddress: operation('fabric.updateAliasAddress'),
		deleteAliasAddress: operation('fabric.deleteAliasAddress'),
		listPhoneNumberAddresses: operation('fabric.listPhoneNumberAddresses'),
		createPhoneNumberAddress: operation('fabric.createPhoneNumberAddress'),
		getPhoneNumberAddress: operation('fabric.getPhoneNumberAddress'),
		updatePhoneNumberAddress: operation('fabric.updatePhoneNumberAddress'),
		deletePhoneNumberAddress: operation('fabric.deletePhoneNumberAddress'),
		listResources: operation('fabric.listResources'),
		listAiAgents: operation('fabric.listAiAgents'),
		createAiAgent: operation('fabric.createAiAgent'),
		listAiAgentAddresses: operation('fabric.listAiAgentAddresses'),
		getAiAgent: operation('fabric.getAiAgent'),
		updateAiAgent: operation('fabric.updateAiAgent'),
		deleteAiAgent: operation('fabric.deleteAiAgent'),
		listCallFlows: operation('fabric.listCallFlows'),
		createCallFlow: operation('fabric.createCallFlow'),
		getCallFlow: operation('fabric.getCallFlow'),
		updateCallFlow: operation('fabric.updateCallFlow'),
		deleteCallFlow: operation('fabric.deleteCallFlow'),
		listCallFlowAddresses: operation('fabric.listCallFlowAddresses'),
		listCallFlowVersions: operation('fabric.listCallFlowVersions'),
		deployCallFlowVersion: operation('fabric.deployCallFlowVersion'),
		listConferenceRooms: operation('fabric.listConferenceRooms'),
		createConferenceRoom: operation('fabric.createConferenceRoom'),
		getConferenceRoom: operation('fabric.getConferenceRoom'),
		updateConferenceRoom: operation('fabric.updateConferenceRoom'),
		deleteConferenceRoom: operation('fabric.deleteConferenceRoom'),
		listConferenceRoomAddresses: operation(
			'fabric.listConferenceRoomAddresses',
		),
		listCxmlApplications: operation('fabric.listCxmlApplications'),
		getCxmlApplication: operation('fabric.getCxmlApplication'),
		updateCxmlApplication: operation('fabric.updateCxmlApplication'),
		deleteCxmlApplication: operation('fabric.deleteCxmlApplication'),
		listCxmlApplicationAddresses: operation(
			'fabric.listCxmlApplicationAddresses',
		),
		listCxmlWebhooks: operation('fabric.listCxmlWebhooks'),
		createCxmlWebhook: operation('fabric.createCxmlWebhook'),
		listCxmlWebhookAddresses: operation('fabric.listCxmlWebhookAddresses'),
		getCxmlWebhook: operation('fabric.getCxmlWebhook'),
		updateCxmlWebhook: operation('fabric.updateCxmlWebhook'),
		deleteCxmlWebhook: operation('fabric.deleteCxmlWebhook'),
		listDialogflowAgents: operation('fabric.listDialogflowAgents'),
		getDialogflowAgent: operation('fabric.getDialogflowAgent'),
		updateDialogflowAgent: operation('fabric.updateDialogflowAgent'),
		deleteDialogflowAgent: operation('fabric.deleteDialogflowAgent'),
		listDialogflowAgentAddresses: operation(
			'fabric.listDialogflowAgentAddresses',
		),
		listFreeswitchConnectors: operation('fabric.listFreeswitchConnectors'),
		createFreeswitchConnector: operation('fabric.createFreeswitchConnector'),
		getFreeswitchConnector: operation('fabric.getFreeswitchConnector'),
		updateFreeswitchConnector: operation('fabric.updateFreeswitchConnector'),
		deleteFreeswitchConnector: operation('fabric.deleteFreeswitchConnector'),
		listFreeswitchConnectorAddresses: operation(
			'fabric.listFreeswitchConnectorAddresses',
		),
		listRelayApplications: operation('fabric.listRelayApplications'),
		createRelayApplication: operation('fabric.createRelayApplication'),
		getRelayApplication: operation('fabric.getRelayApplication'),
		updateRelayApplication: operation('fabric.updateRelayApplication'),
		deleteRelayApplication: operation('fabric.deleteRelayApplication'),
		listRelayApplicationAddresses: operation(
			'fabric.listRelayApplicationAddresses',
		),
		listSipCredentials: operation('fabric.listSipCredentials'),
		createSipCredential: operation('fabric.createSipCredential'),
		getSipCredential: operation('fabric.getSipCredential'),
		updateSipCredential: operation('fabric.updateSipCredential'),
		deleteSipCredential: operation('fabric.deleteSipCredential'),
		listSipCredentialAddresses: operation('fabric.listSipCredentialAddresses'),
		listSipGateways: operation('fabric.listSipGateways'),
		createSipGateway: operation('fabric.createSipGateway'),
		getSipGateway: operation('fabric.getSipGateway'),
		updateSipGateway: operation('fabric.updateSipGateway'),
		deleteSipGateway: operation('fabric.deleteSipGateway'),
		listSipGatewayAddresses: operation('fabric.listSipGatewayAddresses'),
		listSwmlScripts: operation('fabric.listSwmlScripts'),
		createSwmlScript: operation('fabric.createSwmlScript'),
		getSwmlScript: operation('fabric.getSwmlScript'),
		updateSwmlScript: operation('fabric.updateSwmlScript'),
		deleteSwmlScript: operation('fabric.deleteSwmlScript'),
		listSwmlScriptAddresses: operation('fabric.listSwmlScriptAddresses'),
		listSwmlWebhooks: operation('fabric.listSwmlWebhooks'),
		createSwmlWebhook: operation('fabric.createSwmlWebhook'),
		getSwmlWebhook: operation('fabric.getSwmlWebhook'),
		updateSwmlWebhook: operation('fabric.updateSwmlWebhook'),
		deleteSwmlWebhook: operation('fabric.deleteSwmlWebhook'),
		listSwmlWebhookAddresses: operation('fabric.listSwmlWebhookAddresses'),
		getResource: operation('fabric.getResource'),
		deleteResource: operation('fabric.deleteResource'),
		listResourceAddresses: operation('fabric.listResourceAddresses'),
		assignResourceDomainApplication: operation(
			'fabric.assignResourceDomainApplication',
		),
		assignResourcePhoneRoute: operation('fabric.assignResourcePhoneRoute'),
		assignResourceToSipCredential: operation(
			'fabric.assignResourceToSipCredential',
		),
		assignResourceWhatsappNumber: operation(
			'fabric.assignResourceWhatsappNumber',
		),
		listSipAddresses: operation('fabric.listSipAddresses'),
		createSipAddress: operation('fabric.createSipAddress'),
		getSipAddress: operation('fabric.getSipAddress'),
		updateSipAddress: operation('fabric.updateSipAddress'),
		deleteSipAddress: operation('fabric.deleteSipAddress'),
		createConferenceRoomWithLiveSettings: operation(
			'fabric.createConferenceRoomWithLiveSettings',
		),
		updateConferenceRoomWithLiveSettings: operation(
			'fabric.updateConferenceRoomWithLiveSettings',
		),
	},
	fax: {
		listFaxLogs: operation('fax.listFaxLogs'),
		getFaxLog: operation('fax.getFaxLog'),
	},
	logs: { listConferences: operation('logs.listConferences') },
	messaging: {
		listMessageLogs: operation('messaging.listMessageLogs'),
		getMessageLog: operation('messaging.getMessageLog'),
		createMessage: operation('messaging.createMessage'),
		listWhatsappBusinesses: operation('messaging.listWhatsappBusinesses'),
		listWhatsappNumbers: operation('messaging.listWhatsappNumbers'),
		retrieveWhatsappNumber: operation('messaging.retrieveWhatsappNumber'),
		listWhatsappTemplates: operation('messaging.listWhatsappTemplates'),
		createWhatsappTemplate: operation('messaging.createWhatsappTemplate'),
		retrieveWhatsappTemplate: operation('messaging.retrieveWhatsappTemplate'),
		updateWhatsappTemplate: operation('messaging.updateWhatsappTemplate'),
		deleteWhatsappTemplate: operation('messaging.deleteWhatsappTemplate'),
		redact: operation('messaging.redact'),
	},
	addresses: {
		list: operation('addresses.list'),
		create: operation('addresses.create'),
		get: operation('addresses.get'),
		update: operation('addresses.update'),
		delete: operation('addresses.delete'),
		createWithLiveSettings: operation('addresses.createWithLiveSettings'),
	},
	domainApplications: {
		list: operation('domainApplications.list'),
		create: operation('domainApplications.create'),
		retrieve: operation('domainApplications.retrieve'),
		update: operation('domainApplications.update'),
		delete: operation('domainApplications.delete'),
	},
	importedPhoneNumbers: { create: operation('importedPhoneNumbers.create') },
	numbers: { lookup: operation('numbers.lookup') },
	numberGroupMemberships: {
		retrieve: operation('numberGroupMemberships.retrieve'),
		delete: operation('numberGroupMemberships.delete'),
	},
	numberGroups: {
		list: operation('numberGroups.list'),
		create: operation('numberGroups.create'),
		listMemberships: operation('numberGroups.listMemberships'),
		createMembership: operation('numberGroups.createMembership'),
		retrieve: operation('numberGroups.retrieve'),
		update: operation('numberGroups.update'),
		delete: operation('numberGroups.delete'),
	},
	queues: {
		list: operation('queues.list'),
		create: operation('queues.create'),
		get: operation('queues.get'),
		update: operation('queues.update'),
		delete: operation('queues.delete'),
		listMembers: operation('queues.listMembers'),
		retrieveMember: operation('queues.retrieveMember'),
	},
	recordings: {
		deleteCall: operation('recordings.deleteCall'),
		download: operation('recordings.download'),
		list: operation('recordings.list'),
		get: operation('recordings.get'),
	},
	shortCodes: {
		list: operation('shortCodes.list'),
		retrieve: operation('shortCodes.retrieve'),
		update: operation('shortCodes.update'),
	},
	verifiedCallerIds: {
		list: operation('verifiedCallerIds.list'),
		create: operation('verifiedCallerIds.create'),
		retrieve: operation('verifiedCallerIds.retrieve'),
		update: operation('verifiedCallerIds.update'),
		delete: operation('verifiedCallerIds.delete'),
		redialVerificationCall: operation(
			'verifiedCallerIds.redialVerificationCall',
		),
		validateVerificationCode: operation(
			'verifiedCallerIds.validateVerificationCode',
		),
	},
	video: {
		createVideoConference: operation('video.createVideoConference'),
		listVideoConferences: operation('video.listVideoConferences'),
		getVideoConference: operation('video.getVideoConference'),
		updateVideoConference: operation('video.updateVideoConference'),
		deleteVideoConference: operation('video.deleteVideoConference'),
		listLogs: operation('video.listLogs'),
		getLog: operation('video.getLog'),
		listRoomRecordings: operation('video.listRoomRecordings'),
		getRoomRecording: operation('video.getRoomRecording'),
		deleteRoomRecording: operation('video.deleteRoomRecording'),
		listRoomRecordingEvents: operation('video.listRoomRecordingEvents'),
		listRoomSessions: operation('video.listRoomSessions'),
		getRoomSession: operation('video.getRoomSession'),
		listRoomSessionEvents: operation('video.listRoomSessionEvents'),
		listRoomSessionMembers: operation('video.listRoomSessionMembers'),
		listRoomSessionRecordings: operation('video.listRoomSessionRecordings'),
		createRoom: operation('video.createRoom'),
		listRooms: operation('video.listRooms'),
		getRoom: operation('video.getRoom'),
		updateRoom: operation('video.updateRoom'),
		deleteRoom: operation('video.deleteRoom'),
		getRoomByName: operation('video.getRoomByName'),
		createVideoConferenceWithLiveSettings: operation(
			'video.createVideoConferenceWithLiveSettings',
		),
		updateVideoConferenceWithLiveSettings: operation(
			'video.updateVideoConferenceWithLiveSettings',
		),
		createRoomWithLiveSettings: operation('video.createRoomWithLiveSettings'),
		updateRoomWithLiveSettings: operation('video.updateRoomWithLiveSettings'),
		downloadRoomRecording: operation('video.downloadRoomRecording'),
	},
	voice: {
		listVoiceLogs: operation('voice.listVoiceLogs'),
		getVoiceLog: operation('voice.getVoiceLog'),
		listVoiceLogEvents: operation('voice.listVoiceLogEvents'),
	},
};
