import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SmallestaiContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	smallestaiEndpointInputSchemas as inputs,
	smallestaiEndpointOutputSchemas as outputs,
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SmallestaiContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Smallest AI ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Smallest AI ${id} answered in a shape this operation does not know, at ${where}.`
					: `Smallest AI accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	agents: {
		list: operation('agents.list'),
		create: operation('agents.create'),
		duplicate: operation('agents.duplicate'),
		get: operation('agents.get'),
		update: operation('agents.update'),
		archive: operation('agents.archive'),
		restore: operation('agents.restore'),
		listTemplates: operation('agents.listTemplates'),
		createFromTemplate: operation('agents.createFromTemplate'),
		listMetricTemplates: operation('agents.listMetricTemplates'),
	},
	branches: {
		list: operation('branches.list'),
		create: operation('branches.create'),
		get: operation('branches.get'),
		rename: operation('branches.rename'),
		archive: operation('branches.archive'),
		makeLive: operation('branches.makeLive'),
		listRevisions: operation('branches.listRevisions'),
		getRevision: operation('branches.getRevision'),
		restoreRevision: operation('branches.restoreRevision'),
		compare: operation('branches.compare'),
	},
	drafts: {
		get: operation('drafts.get'),
		save: operation('drafts.save'),
		discard: operation('drafts.discard'),
		publish: operation('drafts.publish'),
		cancelPublish: operation('drafts.cancelPublish'),
	},
	calls: {
		startTest: operation('calls.startTest'),
		list: operation('calls.list'),
		getMany: operation('calls.getMany'),
		get: operation('calls.get'),
		start: operation('calls.start'),
		getRecording: operation('calls.getRecording'),
		listRetries: operation('calls.listRetries'),
		stop: operation('calls.stop'),
		listDoNotCall: operation('calls.listDoNotCall'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		createScheduled: operation('campaigns.createScheduled'),
		get: operation('campaigns.get'),
		delete: operation('campaigns.delete'),
		start: operation('campaigns.start'),
		pause: operation('campaigns.pause'),
		exportPeople: operation('campaigns.exportPeople'),
		exportCalls: operation('campaigns.exportCalls'),
	},
	audiences: {
		list: operation('audiences.list'),
		create: operation('audiences.create'),
		get: operation('audiences.get'),
		delete: operation('audiences.delete'),
		listMembers: operation('audiences.listMembers'),
		addMembers: operation('audiences.addMembers'),
		deleteMembers: operation('audiences.deleteMembers'),
		searchMembers: operation('audiences.searchMembers'),
	},
	numbers: {
		list: operation('numbers.list'),
		searchAvailable: operation('numbers.searchAvailable'),
		getRentPrice: operation('numbers.getRentPrice'),
		rent: operation('numbers.rent'),
		release: operation('numbers.release'),
		listInboundTrunks: operation('numbers.listInboundTrunks'),
		listOutboundTrunks: operation('numbers.listOutboundTrunks'),
		listOfAgent: operation('numbers.listOfAgent'),
		attach: operation('numbers.attach'),
		detach: operation('numbers.detach'),
		setTransfer: operation('numbers.setTransfer'),
	},
	knowledge: {
		list: operation('knowledge.list'),
		create: operation('knowledge.create'),
		get: operation('knowledge.get'),
		update: operation('knowledge.update'),
		delete: operation('knowledge.delete'),
		listFiles: operation('knowledge.listFiles'),
		deleteFile: operation('knowledge.deleteFile'),
		uploadFile: operation('knowledge.uploadFile'),
		listSitemap: operation('knowledge.listSitemap'),
		addPages: operation('knowledge.addPages'),
		listPages: operation('knowledge.listPages'),
		deletePage: operation('knowledge.deletePage'),
	},
	tools: {
		list: operation('tools.list'),
		create: operation('tools.create'),
		update: operation('tools.update'),
		delete: operation('tools.delete'),
		duplicate: operation('tools.duplicate'),
		listSecrets: operation('tools.listSecrets'),
	},
	analytics: {
		getCredits: operation('analytics.getCredits'),
		getSummary: operation('analytics.getSummary'),
		getVolume: operation('analytics.getVolume'),
		getNumbers: operation('analytics.getNumbers'),
		getHours: operation('analytics.getHours'),
		getOutcomes: operation('analytics.getOutcomes'),
		getDurations: operation('analytics.getDurations'),
		getWeeks: operation('analytics.getWeeks'),
		getAgents: operation('analytics.getAgents'),
		getBusyMinutes: operation('analytics.getBusyMinutes'),
		getDay: operation('analytics.getDay'),
		getAttempts: operation('analytics.getAttempts'),
	},
	webhooks: { list: operation('webhooks.list') },
	account: {
		getConcurrency: operation('account.getConcurrency'),
		setConcurrency: operation('account.setConcurrency'),
		getBalance: operation('account.getBalance'),
		listCredits: operation('account.listCredits'),
		getSpend: operation('account.getSpend'),
		listInvoices: operation('account.listInvoices'),
		getInvoicePdf: operation('account.getInvoicePdf'),
		get: operation('account.get'),
		getPlan: operation('account.getPlan'),
		getModelUsage: operation('account.getModelUsage'),
	},
	speech: {
		create: operation('speech.create'),
		transcribe: operation('speech.transcribe'),
	},
	voices: {
		list: operation('voices.list'),
		listClones: operation('voices.listClones'),
		clone: operation('voices.clone'),
	},
	pronunciations: {
		list: operation('pronunciations.list'),
		create: operation('pronunciations.create'),
		update: operation('pronunciations.update'),
		delete: operation('pronunciations.delete'),
	},
};
