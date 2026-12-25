import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PlunkContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	plunkEndpointInputSchemas as inputs,
	plunkEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// The reply has not passed its output schema yet, so it can be anything: an empty one, null, {} or [].
const blank = (raw: unknown) =>
	raw === null || (typeof raw === 'object' && !Object.keys(raw).length);

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PlunkContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Plunk ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so a blank answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && blank(raw))
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Plunk ${id} answered in a shape this operation does not know, at ${place}.`
					: `Plunk accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		setSubscribed: operation('contacts.setSubscribed'),
		delete: operation('contacts.delete'),
		lookup: operation('contacts.lookup'),
		listFields: operation('contacts.listFields'),
		getFieldValues: operation('contacts.getFieldValues'),
		getFieldUsage: operation('contacts.getFieldUsage'),
		deleteField: operation('contacts.deleteField'),
		import: operation('contacts.import'),
		getImport: operation('contacts.getImport'),
		subscribeMany: operation('contacts.subscribeMany'),
		unsubscribeMany: operation('contacts.unsubscribeMany'),
		deleteMany: operation('contacts.deleteMany'),
		getBulkJob: operation('contacts.getBulkJob'),
	},
	templates: {
		list: operation('templates.list'),
		create: operation('templates.create'),
		get: operation('templates.get'),
		update: operation('templates.update'),
		updateUsed: operation('templates.updateUsed'),
		delete: operation('templates.delete'),
		getUsage: operation('templates.getUsage'),
		duplicate: operation('templates.duplicate'),
		deleteMany: operation('templates.deleteMany'),
	},
	segments: {
		list: operation('segments.list'),
		create: operation('segments.create'),
		get: operation('segments.get'),
		update: operation('segments.update'),
		configure: operation('segments.configure'),
		delete: operation('segments.delete'),
		listContacts: operation('segments.listContacts'),
		addContacts: operation('segments.addContacts'),
		removeContacts: operation('segments.removeContacts'),
		refresh: operation('segments.refresh'),
		compute: operation('segments.compute'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		delete: operation('campaigns.delete'),
		getStats: operation('campaigns.getStats'),
		listRecipients: operation('campaigns.listRecipients'),
		duplicate: operation('campaigns.duplicate'),
		archive: operation('campaigns.archive'),
		unarchive: operation('campaigns.unarchive'),
		setArchivedMany: operation('campaigns.setArchivedMany'),
		deleteMany: operation('campaigns.deleteMany'),
		send: operation('campaigns.send'),
		cancel: operation('campaigns.cancel'),
		sendTest: operation('campaigns.sendTest'),
	},
	emails: {
		send: operation('emails.send'),
		get: operation('emails.get'),
		reschedule: operation('emails.reschedule'),
		cancel: operation('emails.cancel'),
		verify: operation('emails.verify'),
		getBody: operation('emails.getBody'),
	},
	images: { upload: operation('images.upload') },
	workflows: {
		list: operation('workflows.list'),
		create: operation('workflows.create'),
		get: operation('workflows.get'),
		update: operation('workflows.update'),
		configure: operation('workflows.configure'),
		delete: operation('workflows.delete'),
		listFields: operation('workflows.listFields'),
		duplicate: operation('workflows.duplicate'),
		deleteMany: operation('workflows.deleteMany'),
		addStep: operation('workflows.addStep'),
		insertStep: operation('workflows.insertStep'),
		updateStep: operation('workflows.updateStep'),
		deleteStep: operation('workflows.deleteStep'),
		connectSteps: operation('workflows.connectSteps'),
		disconnectSteps: operation('workflows.disconnectSteps'),
		listExecutions: operation('workflows.listExecutions'),
		start: operation('workflows.start'),
		getExecution: operation('workflows.getExecution'),
		cancelExecution: operation('workflows.cancelExecution'),
		cancelAllExecutions: operation('workflows.cancelAllExecutions'),
	},
	events: {
		track: operation('events.track'),
		list: operation('events.list'),
		listByContact: operation('events.listByContact'),
		getStats: operation('events.getStats'),
		listNames: operation('events.listNames'),
		getUsage: operation('events.getUsage'),
		delete: operation('events.delete'),
	},
	activity: {
		list: operation('activity.list'),
		getStats: operation('activity.getStats'),
		countRecent: operation('activity.countRecent'),
		listUpcoming: operation('activity.listUpcoming'),
	},
	analytics: {
		getOverview: operation('analytics.getOverview'),
		getTimeseries: operation('analytics.getTimeseries'),
		getDeliverability: operation('analytics.getDeliverability'),
		getLeaderboard: operation('analytics.getLeaderboard'),
		getLinks: operation('analytics.getLinks'),
		getHeatmap: operation('analytics.getHeatmap'),
		getAudience: operation('analytics.getAudience'),
		getTopEvents: operation('analytics.getTopEvents'),
	},
	domains: {
		list: operation('domains.list'),
		getAuthentication: operation('domains.getAuthentication'),
		add: operation('domains.add'),
		verify: operation('domains.verify'),
		delete: operation('domains.delete'),
	},
	project: {
		getSetup: operation('project.getSetup'),
		getHealth: operation('project.getHealth'),
		getDeliverability: operation('project.getDeliverability'),
		unsubscribeBouncing: operation('project.unsubscribeBouncing'),
	},
};
