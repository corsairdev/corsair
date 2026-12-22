import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VonageContext } from '../index';
import { routes } from './routes';
import {
	vonageEndpointInputSchemas as inputs,
	vonageEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VonageContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Vonage ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Vonage ' +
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
	account: {
		balance: operation('account.balance'),
		update: operation('account.update'),
	},
	numbers: {
		list: operation('numbers.list'),
		search: operation('numbers.search'),
		buy: operation('numbers.buy'),
		cancel: operation('numbers.cancel'),
		update: operation('numbers.update'),
	},
	sms: { send: operation('sms.send') },
	applications: {
		list: operation('applications.list'),
		create: operation('applications.create'),
		get: operation('applications.get'),
		update: operation('applications.update'),
		delete: operation('applications.delete'),
		getUsers: operation('applications.getUsers'),
		createUser: operation('applications.createUser'),
		getUser: operation('applications.getUser'),
		updateUser: operation('applications.updateUser'),
		deleteUser: operation('applications.deleteUser'),
	},
	messages: {
		send: operation('messages.send'),
		update: operation('messages.update'),
	},
	voice: {
		listCalls: operation('voice.listCalls'),
		createCall: operation('voice.createCall'),
		getCall: operation('voice.getCall'),
		updateCall: operation('voice.updateCall'),
		startTalk: operation('voice.startTalk'),
		stopTalk: operation('voice.stopTalk'),
		startStream: operation('voice.startStream'),
		stopStream: operation('voice.stopStream'),
		sendDtmf: operation('voice.sendDtmf'),
		subscribeDtmf: operation('voice.subscribeDtmf'),
		unsubscribeDtmf: operation('voice.unsubscribeDtmf'),
		listDomainsForSip: operation('voice.listDomainsForSip'),
		createDomainForSip: operation('voice.createDomainForSip'),
		getDomainForSip: operation('voice.getDomainForSip'),
		updateDomainForSip: operation('voice.updateDomainForSip'),
		deleteDomainForSip: operation('voice.deleteDomainForSip'),
		listDomainUsersForSip: operation('voice.listDomainUsersForSip'),
		createDomainUserForSip: operation('voice.createDomainUserForSip'),
		getDomainUserForSip: operation('voice.getDomainUserForSip'),
		updateDomainUserForSip: operation('voice.updateDomainUserForSip'),
		deleteDomainUserForSip: operation('voice.deleteDomainUserForSip'),
		listDomainEndpointsForSip: operation('voice.listDomainEndpointsForSip'),
		createDomainEndpointForSip: operation('voice.createDomainEndpointForSip'),
		getDomainEndpointForSip: operation('voice.getDomainEndpointForSip'),
		updateDomainEndpointForSip: operation('voice.updateDomainEndpointForSip'),
		deleteDomainEndpointForSip: operation('voice.deleteDomainEndpointForSip'),
		createNumberAssociation: operation('voice.createNumberAssociation'),
		deleteNumberAssociation: operation('voice.deleteNumberAssociation'),
		listProviders: operation('voice.listProviders'),
		downloadRecording: operation('voice.downloadRecording'),
	},
	conversations: {
		pushNcco: operation('conversations.pushNcco'),
		record: operation('conversations.record'),
		startTalk: operation('conversations.startTalk'),
		stopTalk: operation('conversations.stopTalk'),
		startStream: operation('conversations.startStream'),
		stopStream: operation('conversations.stopStream'),
		lists: operation('conversations.lists'),
		create: operation('conversations.create'),
		retrieve: operation('conversations.retrieve'),
		replace: operation('conversations.replace'),
		delete: operation('conversations.delete'),
		getMembers: operation('conversations.getMembers'),
		createMember: operation('conversations.createMember'),
		getMe: operation('conversations.getMe'),
		getMember: operation('conversations.getMember'),
		updateMember: operation('conversations.updateMember'),
		createEvent: operation('conversations.createEvent'),
		getEvents: operation('conversations.getEvents'),
		getEvent: operation('conversations.getEvent'),
		deleteEvent: operation('conversations.deleteEvent'),
		getUsers: operation('conversations.getUsers'),
	},
	media: {
		listAndSearchMediaItems: operation('media.listAndSearchMediaItems'),
		retrieve: operation('media.retrieve'),
		update: operation('media.update'),
		delete: operation('media.delete'),
		download: operation('media.download'),
	},
	verify: {
		newRequest: operation('verify.newRequest'),
		cancelRequest: operation('verify.cancelRequest'),
		nextWorkflow: operation('verify.nextWorkflow'),
		silentAuthCheck: operation('verify.silentAuthCheck'),
		listTemplates: operation('verify.listTemplates'),
		createTemplate: operation('verify.createTemplate'),
		getTemplate: operation('verify.getTemplate'),
		deleteTemplate: operation('verify.deleteTemplate'),
		updateTemplate: operation('verify.updateTemplate'),
		listTemplateFragments: operation('verify.listTemplateFragments'),
		addTemplateFragmentToTemplate: operation(
			'verify.addTemplateFragmentToTemplate',
		),
		getTemplateFragment: operation('verify.getTemplateFragment'),
		updateTemplateFragment: operation('verify.updateTemplateFragment'),
		deleteTemplateFragment: operation('verify.deleteTemplateFragment'),
	},
	insight: {
		getBasic: operation('insight.getBasic'),
		getStandard: operation('insight.getStandard'),
		getAsync: operation('insight.getAsync'),
		getAdvanced: operation('insight.getAdvanced'),
	},
	reports: {
		createSyncReport: operation('reports.createSyncReport'),
		createJob: operation('reports.createJob'),
		getJob: operation('reports.getJob'),
		abortJob: operation('reports.abortJob'),
		downloadReport: operation('reports.downloadReport'),
	},
	subaccounts: {
		retrieveSubaccountsList: operation('subaccounts.retrieveSubaccountsList'),
		createSubAccount: operation('subaccounts.createSubAccount'),
		retrieveSubaccount: operation('subaccounts.retrieveSubaccount'),
		modifySubaccount: operation('subaccounts.modifySubaccount'),
		retrieveSubaccountVoiceCpsLimit: operation(
			'subaccounts.retrieveSubaccountVoiceCpsLimit',
		),
		modifySubaccountVoiceCpsLimit: operation(
			'subaccounts.modifySubaccountVoiceCpsLimit',
		),
		retrieveCreditTransfers: operation('subaccounts.retrieveCreditTransfers'),
		transferCredit: operation('subaccounts.transferCredit'),
		retrieveBalanceTransfers: operation('subaccounts.retrieveBalanceTransfers'),
		transferBalance: operation('subaccounts.transferBalance'),
		transferNumber: operation('subaccounts.transferNumber'),
	},
	video: {
		sendSignal: operation('video.sendSignal'),
		sendConnectionSignal: operation('video.sendConnectionSignal'),
		disconnect: operation('video.disconnect'),
		getStream: operation('video.getStream'),
		listStreams: operation('video.listStreams'),
		updateStreams: operation('video.updateStreams'),
		muteStream: operation('video.muteStream'),
		muteParticipants: operation('video.muteParticipants'),
		listConnections: operation('video.listConnections'),
		migrateSession: operation('video.migrateSession'),
		listArchives: operation('video.listArchives'),
		startArchive: operation('video.startArchive'),
		getArchive: operation('video.getArchive'),
		deleteArchive: operation('video.deleteArchive'),
		updateArchiveStreams: operation('video.updateArchiveStreams'),
		stopArchive: operation('video.stopArchive'),
		updateArchiveLayout: operation('video.updateArchiveLayout'),
		dial: operation('video.dial'),
		playDtmf: operation('video.playDtmf'),
		playConnectionDtmf: operation('video.playConnectionDtmf'),
		listBroadcasts: operation('video.listBroadcasts'),
		startBroadcast: operation('video.startBroadcast'),
		getBroadcast: operation('video.getBroadcast'),
		stopBroadcast: operation('video.stopBroadcast'),
		updateBroadcastLayout: operation('video.updateBroadcastLayout'),
		updateBroadcastStreams: operation('video.updateBroadcastStreams'),
		startCaptions: operation('video.startCaptions'),
		stopCaptions: operation('video.stopCaptions'),
		connect: operation('video.connect'),
		startRender: operation('video.startRender'),
		listRenders: operation('video.listRenders'),
		getRender: operation('video.getRender'),
		deleteRender: operation('video.deleteRender'),
	},
};
