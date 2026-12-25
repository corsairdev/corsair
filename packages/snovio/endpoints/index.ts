import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SnovioContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	snovioEndpointInputSchemas as inputs,
	snovioEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<SnovioContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Snov.io ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Snov.io ${id} answered in a shape this operation does not know, at ${where}.`
					: `Snov.io accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	domains: {
		startCompany: operation('domains.startCompany'),
		getCompany: operation('domains.getCompany'),
		startProspects: operation('domains.startProspects'),
		getProspects: operation('domains.getProspects'),
		startProspectEmail: operation('domains.startProspectEmail'),
		getProspectEmail: operation('domains.getProspectEmail'),
		startEmails: operation('domains.startEmails'),
		getEmails: operation('domains.getEmails'),
		startGenericContacts: operation('domains.startGenericContacts'),
		getGenericContacts: operation('domains.getGenericContacts'),
		countEmails: operation('domains.countEmails'),
	},
	database: {
		startProspects: operation('database.startProspects'),
		getProspects: operation('database.getProspects'),
		startCompanies: operation('database.startCompanies'),
		getCompanies: operation('database.getCompanies'),
		startProspectEmail: operation('database.startProspectEmail'),
		getProspectEmail: operation('database.getProspectEmail'),
	},
	emails: {
		startFind: operation('emails.startFind'),
		getFound: operation('emails.getFound'),
		startVerify: operation('emails.startVerify'),
		getVerified: operation('emails.getVerified'),
	},
	companies: {
		startDomains: operation('companies.startDomains'),
		getDomains: operation('companies.getDomains'),
	},
	people: {
		startLinkedIn: operation('people.startLinkedIn'),
		getLinkedIn: operation('people.getLinkedIn'),
		findByEmail: operation('people.findByEmail'),
	},
	senders: {
		list: operation('senders.list'),
		create: operation('senders.create'),
		update: operation('senders.update'),
		delete: operation('senders.delete'),
		checkConnection: operation('senders.checkConnection'),
	},
	warmups: {
		list: operation('warmups.list'),
		create: operation('warmups.create'),
		get: operation('warmups.get'),
		update: operation('warmups.update'),
		delete: operation('warmups.delete'),
		getStatistics: operation('warmups.getStatistics'),
		getFilterTag: operation('warmups.getFilterTag'),
		setFilterTag: operation('warmups.setFilterTag'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		createScheduled: operation('campaigns.createScheduled'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		delete: operation('campaigns.delete'),
		changeState: operation('campaigns.changeState'),
		listSchedules: operation('campaigns.listSchedules'),
		getAnalytics: operation('campaigns.getAnalytics'),
		getProgress: operation('campaigns.getProgress'),
		listSent: operation('campaigns.listSent'),
		listOpens: operation('campaigns.listOpens'),
		listClicks: operation('campaigns.listClicks'),
		listEmailReplies: operation('campaigns.listEmailReplies'),
		listReplies: operation('campaigns.listReplies'),
	},
	steps: {
		writeContent: operation('steps.writeContent'),
		getContent: operation('steps.getContent'),
		updateContent: operation('steps.updateContent'),
		deleteContent: operation('steps.deleteContent'),
	},
	recipients: {
		check: operation('recipients.check'),
		setStatus: operation('recipients.setStatus'),
		moveToStep: operation('recipients.moveToStep'),
		listFinished: operation('recipients.listFinished'),
		listActivity: operation('recipients.listActivity'),
	},
	blocklists: {
		list: operation('blocklists.list'),
		create: operation('blocklists.create'),
		delete: operation('blocklists.delete'),
		listItems: operation('blocklists.listItems'),
		addItems: operation('blocklists.addItems'),
		deleteItems: operation('blocklists.deleteItems'),
	},
	prospects: {
		add: operation('prospects.add'),
		get: operation('prospects.get'),
		findByEmail: operation('prospects.findByEmail'),
		addTags: operation('prospects.addTags'),
		removeTags: operation('prospects.removeTags'),
		listCustomFields: operation('prospects.listCustomFields'),
	},
	lists: {
		list: operation('lists.list'),
		listProspects: operation('lists.listProspects'),
		create: operation('lists.create'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		listStages: operation('pipelines.listStages'),
	},
	account: { getBalance: operation('account.getBalance') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		setStatus: operation('webhooks.setStatus'),
		delete: operation('webhooks.delete'),
	},
};
