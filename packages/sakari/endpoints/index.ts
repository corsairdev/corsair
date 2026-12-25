import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SakariContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	sakariEndpointInputSchemas as inputs,
	sakariEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SakariContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Sakari ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Sakari ${id} answered in a shape this operation does not know, at ${place}.`
					: `Sakari accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	accounts: {
		list: operation('accounts.list'),
		get: operation('accounts.get'),
		getBalance: operation('accounts.getBalance'),
		getPlan: operation('accounts.getPlan'),
		changePlan: operation('accounts.changePlan'),
		listPlans: operation('accounts.listPlans'),
		createCheckout: operation('accounts.createCheckout'),
		requestEnterprisePlan: operation('accounts.requestEnterprisePlan'),
		setAutoTopup: operation('accounts.setAutoTopup'),
		disableAutoTopup: operation('accounts.disableAutoTopup'),
		updateBilling: operation('accounts.updateBilling'),
	},
	attributes: {
		listAll: operation('attributes.listAll'),
		list: operation('attributes.list'),
		create: operation('attributes.create'),
		get: operation('attributes.get'),
		update: operation('attributes.update'),
		delete: operation('attributes.delete'),
	},
	autoresponders: {
		list: operation('autoresponders.list'),
		create: operation('autoresponders.create'),
		get: operation('autoresponders.get'),
		update: operation('autoresponders.update'),
		delete: operation('autoresponders.delete'),
	},
	phoneNumbers: { listAvailable: operation('phoneNumbers.listAvailable') },
	calls: {
		list: operation('calls.list'),
		get: operation('calls.get'),
		getRecording: operation('calls.getRecording'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		createInLists: operation('contacts.createInLists'),
		import: operation('contacts.import'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		setMobileNumber: operation('contacts.setMobileNumber'),
		delete: operation('contacts.delete'),
	},
	conversations: {
		list: operation('conversations.list'),
		get: operation('conversations.get'),
		close: operation('conversations.close'),
	},
	messages: {
		list: operation('messages.list'),
		send: operation('messages.send'),
		sendToTags: operation('messages.sendToTags'),
		get: operation('messages.get'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		createManual: operation('campaigns.createManual'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		delete: operation('campaigns.delete'),
		createAndSend: operation('campaigns.createAndSend'),
	},
	templates: {
		list: operation('templates.list'),
		create: operation('templates.create'),
		get: operation('templates.get'),
		update: operation('templates.update'),
		delete: operation('templates.delete'),
	},
	dripCampaigns: {
		list: operation('dripCampaigns.list'),
		create: operation('dripCampaigns.create'),
		get: operation('dripCampaigns.get'),
		update: operation('dripCampaigns.update'),
		delete: operation('dripCampaigns.delete'),
		activate: operation('dripCampaigns.activate'),
		deactivate: operation('dripCampaigns.deactivate'),
		duplicate: operation('dripCampaigns.duplicate'),
		migrateToWorkflow: operation('dripCampaigns.migrateToWorkflow'),
		listExecutions: operation('dripCampaigns.listExecutions'),
	},
	forms: {
		list: operation('forms.list'),
		create: operation('forms.create'),
		listTemplates: operation('forms.listTemplates'),
		get: operation('forms.get'),
		rename: operation('forms.rename'),
		delete: operation('forms.delete'),
		activate: operation('forms.activate'),
		deactivate: operation('forms.deactivate'),
		getAnalytics: operation('forms.getAnalytics'),
		listConversions: operation('forms.listConversions'),
	},
	links: {
		list: operation('links.list'),
		get: operation('links.get'),
		delete: operation('links.delete'),
		listSources: operation('links.listSources'),
		getSource: operation('links.getSource'),
		getSourceStats: operation('links.getSourceStats'),
	},
	meetings: {
		list: operation('meetings.list'),
		get: operation('meetings.get'),
		update: operation('meetings.update'),
		cancel: operation('meetings.cancel'),
	},
	meetingEvents: {
		list: operation('meetingEvents.list'),
		create: operation('meetingEvents.create'),
		get: operation('meetingEvents.get'),
		update: operation('meetingEvents.update'),
		delete: operation('meetingEvents.delete'),
		enable: operation('meetingEvents.enable'),
		disable: operation('meetingEvents.disable'),
		duplicate: operation('meetingEvents.duplicate'),
	},
	workflows: {
		list: operation('workflows.list'),
		create: operation('workflows.create'),
		get: operation('workflows.get'),
		rename: operation('workflows.rename'),
		delete: operation('workflows.delete'),
		duplicate: operation('workflows.duplicate'),
		publish: operation('workflows.publish'),
		deactivate: operation('workflows.deactivate'),
		listVersions: operation('workflows.listVersions'),
		getVersion: operation('workflows.getVersion'),
		updateVersion: operation('workflows.updateVersion'),
		deleteVersion: operation('workflows.deleteVersion'),
		listProperties: operation('workflows.listProperties'),
		createProperty: operation('workflows.createProperty'),
		getMetrics: operation('workflows.getMetrics'),
		addNode: operation('workflows.addNode'),
		updateNode: operation('workflows.updateNode'),
		removeNode: operation('workflows.removeNode'),
		removeEdge: operation('workflows.removeEdge'),
		listExecutions: operation('workflows.listExecutions'),
		getExecution: operation('workflows.getExecution'),
	},
	workflowTemplates: {
		list: operation('workflowTemplates.list'),
		get: operation('workflowTemplates.get'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		subscribe: operation('webhooks.subscribe'),
		unsubscribe: operation('webhooks.unsubscribe'),
	},
	files: { share: operation('files.share') },
	prices: { get: operation('prices.get') },
};
