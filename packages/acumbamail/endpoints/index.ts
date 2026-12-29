import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { AcumbamailContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	acumbamailEndpointInputSchemas as inputs,
	acumbamailEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<AcumbamailContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Acumbamail ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Acumbamail ${id} answered in a shape this operation does not know, at ${where}.`
					: `Acumbamail accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	lists: {
		list: operation('lists.list'),
		create: operation('lists.create'),
		delete: operation('lists.delete'),
		clear: operation('lists.clear'),
		getStats: operation('lists.getStats'),
		getCampaignActivity: operation('lists.getCampaignActivity'),
		listSegments: operation('lists.listSegments'),
		listForms: operation('lists.listForms'),
		getStatsByDate: operation('lists.getStatsByDate'),
	},
	fields: {
		listTypes: operation('fields.listTypes'),
		list: operation('fields.list'),
		listMergeTags: operation('fields.listMergeTags'),
		create: operation('fields.create'),
	},
	subscribers: {
		add: operation('subscribers.add'),
		addWithConfirmation: operation('subscribers.addWithConfirmation'),
		update: operation('subscribers.update'),
		addMany: operation('subscribers.addMany'),
		updateMany: operation('subscribers.updateMany'),
		delete: operation('subscribers.delete'),
		deleteMany: operation('subscribers.deleteMany'),
		unsubscribe: operation('subscribers.unsubscribe'),
		list: operation('subscribers.list'),
		get: operation('subscribers.get'),
		search: operation('subscribers.search'),
		listInactive: operation('subscribers.listInactive'),
	},
	emails: {
		getCredits: operation('emails.getCredits'),
		send: operation('emails.send'),
		sendCertified: operation('emails.sendCertified'),
		sendMany: operation('emails.sendMany'),
		getStatus: operation('emails.getStatus'),
	},
	campaigns: {
		send: operation('campaigns.send'),
		sendTemplate: operation('campaigns.sendTemplate'),
		list: operation('campaigns.list'),
		get: operation('campaigns.get'),
		listClicks: operation('campaigns.listClicks'),
		getOpensByProvider: operation('campaigns.getOpensByProvider'),
		listLinks: operation('campaigns.listLinks'),
		getOpensByBrowser: operation('campaigns.getOpensByBrowser'),
		getOpensByCountry: operation('campaigns.getOpensByCountry'),
		getOpensBySystem: operation('campaigns.getOpensBySystem'),
		listSoftBounces: operation('campaigns.listSoftBounces'),
		getTotals: operation('campaigns.getTotals'),
		listOpeners: operation('campaigns.listOpeners'),
		listPublic: operation('campaigns.listPublic'),
	},
	templates: {
		list: operation('templates.list'),
		create: operation('templates.create'),
		replace: operation('templates.replace'),
		duplicate: operation('templates.duplicate'),
	},
	sms: {
		getCredits: operation('sms.getCredits'),
		listCampaigns: operation('sms.listCampaigns'),
		listQuickRecipients: operation('sms.listQuickRecipients'),
		get: operation('sms.get'),
		listCampaignRecipients: operation('sms.listCampaignRecipients'),
		send: operation('sms.send'),
	},
	webhooks: {
		setForList: operation('webhooks.setForList'),
		setForEmail: operation('webhooks.setForEmail'),
		getForList: operation('webhooks.getForList'),
		getForEmail: operation('webhooks.getForEmail'),
	},
	automations: {
		list: operation('automations.list'),
		get: operation('automations.get'),
		getPersonHistory: operation('automations.getPersonHistory'),
		activate: operation('automations.activate'),
		pause: operation('automations.pause'),
		removePerson: operation('automations.removePerson'),
	},
};
