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
		if (!input.success) throw new Error('Invalid SignalWire ' + id + ' input');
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
		listPhoneNumbers: operation('phoneNumbers.listPhoneNumbers'),
		purchasePhoneNumber: operation('phoneNumbers.purchasePhoneNumber'),
		searchAvailablePhoneNumbers: operation(
			'phoneNumbers.searchAvailablePhoneNumbers',
		),
		retrievePhoneNumber: operation('phoneNumbers.retrievePhoneNumber'),
		updatePhoneNumber: operation('phoneNumbers.updatePhoneNumber'),
		releasePhoneNumber: operation('phoneNumbers.releasePhoneNumber'),
		retrieveCallerIdName: operation('phoneNumbers.retrieveCallerIdName'),
		requestCallerIdName: operation('phoneNumbers.requestCallerIdName'),
		clearCallerIdName: operation('phoneNumbers.clearCallerIdName'),
	},
	calling: { callCommands: operation('calling.callCommands') },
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
		updateMessage: operation('messaging.updateMessage'),
		listWhatsappBusinesses: operation('messaging.listWhatsappBusinesses'),
		listWhatsappNumbers: operation('messaging.listWhatsappNumbers'),
		retrieveWhatsappNumber: operation('messaging.retrieveWhatsappNumber'),
		listWhatsappTemplates: operation('messaging.listWhatsappTemplates'),
		createWhatsappTemplate: operation('messaging.createWhatsappTemplate'),
		retrieveWhatsappTemplate: operation('messaging.retrieveWhatsappTemplate'),
		updateWhatsappTemplate: operation('messaging.updateWhatsappTemplate'),
		deleteWhatsappTemplate: operation('messaging.deleteWhatsappTemplate'),
	},
	addresses: {
		listAddresses: operation('addresses.listAddresses'),
		createAddress: operation('addresses.createAddress'),
		getAddress: operation('addresses.getAddress'),
		updateAddress: operation('addresses.updateAddress'),
		deleteAddress: operation('addresses.deleteAddress'),
	},
	domainApplications: {
		listDomainApplications: operation(
			'domainApplications.listDomainApplications',
		),
		createDomainApplication: operation(
			'domainApplications.createDomainApplication',
		),
		retrieveDomainApplication: operation(
			'domainApplications.retrieveDomainApplication',
		),
		updateDomainApplication: operation(
			'domainApplications.updateDomainApplication',
		),
		deleteDomainApplication: operation(
			'domainApplications.deleteDomainApplication',
		),
	},
	importedPhoneNumbers: {
		createImportedPhoneNumber: operation(
			'importedPhoneNumbers.createImportedPhoneNumber',
		),
	},
	lookup: { lookupPhoneNumber: operation('lookup.lookupPhoneNumber') },
	numberGroupMemberships: {
		retrieveNumberGroupMembership: operation(
			'numberGroupMemberships.retrieveNumberGroupMembership',
		),
		deleteNumberGroupMembership: operation(
			'numberGroupMemberships.deleteNumberGroupMembership',
		),
	},
	numberGroups: {
		listNumberGroups: operation('numberGroups.listNumberGroups'),
		createNumberGroup: operation('numberGroups.createNumberGroup'),
		listNumberGroupMemberships: operation(
			'numberGroups.listNumberGroupMemberships',
		),
		createNumberGroupMembership: operation(
			'numberGroups.createNumberGroupMembership',
		),
		retrieveNumberGroup: operation('numberGroups.retrieveNumberGroup'),
		updateNumberGroup: operation('numberGroups.updateNumberGroup'),
		deleteNumberGroup: operation('numberGroups.deleteNumberGroup'),
	},
	queues: {
		listQueues: operation('queues.listQueues'),
		createQueue: operation('queues.createQueue'),
		getQueue: operation('queues.getQueue'),
		updateQueue: operation('queues.updateQueue'),
		deleteQueue: operation('queues.deleteQueue'),
		listQueueMembers: operation('queues.listQueueMembers'),
		retrieveQueueMember: operation('queues.retrieveQueueMember'),
	},
	recordings: {
		listCallRecordings: operation('recordings.listCallRecordings'),
		getCallRecording: operation('recordings.getCallRecording'),
		deleteCallRecording: operation('recordings.deleteCallRecording'),
	},
	shortCodes: {
		listShortCodes: operation('shortCodes.listShortCodes'),
		retrieveShortCode: operation('shortCodes.retrieveShortCode'),
		updateShortCode: operation('shortCodes.updateShortCode'),
	},
	verifiedCallerIds: {
		listVerifiedCallerIds: operation('verifiedCallerIds.listVerifiedCallerIds'),
		createVerifiedCallerId: operation(
			'verifiedCallerIds.createVerifiedCallerId',
		),
		retrieveVerifiedCallerId: operation(
			'verifiedCallerIds.retrieveVerifiedCallerId',
		),
		updateVerifiedCallerId: operation(
			'verifiedCallerIds.updateVerifiedCallerId',
		),
		deleteVerifiedCallerId: operation(
			'verifiedCallerIds.deleteVerifiedCallerId',
		),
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
	},
	voice: {
		listVoiceLogs: operation('voice.listVoiceLogs'),
		getVoiceLog: operation('voice.getVoiceLog'),
		listVoiceLogEvents: operation('voice.listVoiceLogEvents'),
	},
};
