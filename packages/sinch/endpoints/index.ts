import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SinchContext } from '../index';
import { routes } from './routes';
import {
	sinchEndpointInputSchemas as inputs,
	sinchEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SinchContext, Input<K>, Output<K>> {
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
			throw new Error('Invalid Sinch ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Sinch ' +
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
	apps: {
		list: operation('apps.list'),
		get: operation('apps.get'),
		delete: operation('apps.delete'),
	},
	messages: {
		send: operation('messages.send'),
		updateMetadata: operation('messages.updateMetadata'),
		get: operation('messages.get'),
		delete: operation('messages.delete'),
		list: operation('messages.list'),
		listByChannelIdentity: operation('messages.listByChannelIdentity'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
	consents: {
		getConsents: operation('consents.getConsents'),
		getConsentsAuditRecords: operation('consents.getConsentsAuditRecords'),
	},
	capability: { query: operation('capability.query') },
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		delete: operation('contacts.delete'),
		update: operation('contacts.update'),
		merge: operation('contacts.merge'),
		getChannelProfile: operation('contacts.getChannelProfile'),
		listIdentityConflicts: operation('contacts.listIdentityConflicts'),
	},
	conversations: {
		list: operation('conversations.list'),
		create: operation('conversations.create'),
		get: operation('conversations.get'),
		delete: operation('conversations.delete'),
		update: operation('conversations.update'),
		listRecent: operation('conversations.listRecent'),
		stopActiveConversation: operation('conversations.stopActiveConversation'),
		injectMessage: operation('conversations.injectMessage'),
	},
	events: {
		injectEvent: operation('events.injectEvent'),
		send: operation('events.send'),
	},
	transcoding: { transcodeMessage: operation('transcoding.transcodeMessage') },
	projectSettings: {
		getSettings: operation('projectSettings.getSettings'),
		createSettings: operation('projectSettings.createSettings'),
		updateSettings: operation('projectSettings.updateSettings'),
		deleteSettings: operation('projectSettings.deleteSettings'),
	},
	sms: {
		retrieveGroup: operation('sms.retrieveGroup'),
		replaceGroup: operation('sms.replaceGroup'),
		updateGroup: operation('sms.updateGroup'),
		deleteGroup: operation('sms.deleteGroup'),
		getBatchMessage: operation('sms.getBatchMessage'),
		replaceBatch: operation('sms.replaceBatch'),
		updateBatchMessage: operation('sms.updateBatchMessage'),
		cancelBatchMessage: operation('sms.cancelBatchMessage'),
		listGroups: operation('sms.listGroups'),
		createGroup: operation('sms.createGroup'),
		listBatches: operation('sms.listBatches'),
		send: operation('sms.send'),
		deliveryFeedback: operation('sms.deliveryFeedback'),
		listInboundMessages: operation('sms.listInboundMessages'),
		retrieveInboundMessage: operation('sms.retrieveInboundMessage'),
		getMembers: operation('sms.getMembers'),
		getDeliveryReports: operation('sms.getDeliveryReports'),
		getDeliveryReportByBatchId: operation('sms.getDeliveryReportByBatchId'),
		getDeliveryReportByPhoneNumber: operation(
			'sms.getDeliveryReportByPhoneNumber',
		),
		previewBatch: operation('sms.previewBatch'),
	},
	numbers: {
		listActiveNumbers: operation('numbers.listActiveNumbers'),
		updateActiveNumber: operation('numbers.updateActiveNumber'),
		getActiveNumber: operation('numbers.getActiveNumber'),
		releaseNumber: operation('numbers.releaseNumber'),
		listAvailableNumbers: operation('numbers.listAvailableNumbers'),
		getAvailableNumber: operation('numbers.getAvailableNumber'),
		lookupNumberRequirements: operation('numbers.lookupNumberRequirements'),
		createNumberOrder: operation('numbers.createNumberOrder'),
		getNumberOrder: operation('numbers.getNumberOrder'),
		updateNumberOrderRegistration: operation(
			'numbers.updateNumberOrderRegistration',
		),
		getNumberOrderRegistration: operation('numbers.getNumberOrderRegistration'),
		submitNumberOrder: operation('numbers.submitNumberOrder'),
		listAvailableRegions: operation('numbers.listAvailableRegions'),
		getCallbackConfiguration: operation('numbers.getCallbackConfiguration'),
		updateCallbackConfiguration: operation(
			'numbers.updateCallbackConfiguration',
		),
		getEmergencyAddress: operation('numbers.getEmergencyAddress'),
		provisionEmergencyAddress: operation('numbers.provisionEmergencyAddress'),
		deprovisionEmergencyAddress: operation(
			'numbers.deprovisionEmergencyAddress',
		),
		validateEmergencyAddress: operation('numbers.validateEmergencyAddress'),
	},
	fax: {
		send: operation('fax.send'),
		list: operation('fax.list'),
		deleteContentById: operation('fax.deleteContentById'),
		createService: operation('fax.createService'),
		listServices: operation('fax.listServices'),
		getService: operation('fax.getService'),
		updateService: operation('fax.updateService'),
		removeService: operation('fax.removeService'),
		addCoverPage: operation('fax.addCoverPage'),
		listCoverPages: operation('fax.listCoverPages'),
		deleteCoverPage: operation('fax.deleteCoverPage'),
		getCoverPage: operation('fax.getCoverPage'),
		listNumbersForService: operation('fax.listNumbersForService'),
		suspendNumber: operation('fax.suspendNumber'),
		getEmailsForNumber: operation('fax.getEmailsForNumber'),
		getEmailsForProject: operation('fax.getEmailsForProject'),
		createEmailForProject: operation('fax.createEmailForProject'),
		updateEmail: operation('fax.updateEmail'),
		deleteEmail: operation('fax.deleteEmail'),
		getNumbersByEmail: operation('fax.getNumbersByEmail'),
		listDomains: operation('fax.listDomains'),
		createDomain: operation('fax.createDomain'),
		getDomain: operation('fax.getDomain'),
		deleteDomain: operation('fax.deleteDomain'),
		verifyDomain: operation('fax.verifyDomain'),
		listTemplates: operation('fax.listTemplates'),
		getTemplate: operation('fax.getTemplate'),
		updateTemplate: operation('fax.updateTemplate'),
		listBlockRules: operation('fax.listBlockRules'),
		createBlockRule: operation('fax.createBlockRule'),
		getBlockRule: operation('fax.getBlockRule'),
		updateBlockRule: operation('fax.updateBlockRule'),
		deleteBlockRule: operation('fax.deleteBlockRule'),
		download: operation('fax.download'),
		get: operation('fax.get'),
		patchBlockRule: operation('fax.patchBlockRule'),
	},
	voice: {
		callouts: operation('voice.callouts'),
		updateCall: operation('voice.updateCall'),
		getCallResult: operation('voice.getCallResult'),
		manageCallWithCallLeg: operation('voice.manageCallWithCallLeg'),
		getConferenceInfo: operation('voice.getConferenceInfo'),
		kickConferenceAll: operation('voice.kickConferenceAll'),
		manageConferenceParticipant: operation('voice.manageConferenceParticipant'),
		kickConferenceParticipant: operation('voice.kickConferenceParticipant'),
		getNumbers: operation('voice.getNumbers'),
		updateNumbers: operation('voice.updateNumbers'),
		unassignNumber: operation('voice.unassignNumber'),
		getCallbackUrls: operation('voice.getCallbackUrls'),
		updateCallbackUrls: operation('voice.updateCallbackUrls'),
	},
	verification: {
		startVerification: operation('verification.startVerification'),
		getStatusById: operation('verification.getStatusById'),
		getStatusByIdentity: operation('verification.getStatusByIdentity'),
		getStatusByReference: operation('verification.getStatusByReference'),
		check: operation('verification.check'),
	},
};
