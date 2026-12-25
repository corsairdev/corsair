import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { HyrosContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	hyrosEndpointInputSchemas as inputs,
	hyrosEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<HyrosContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid HYROS ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `HYROS ${id} answered in a shape this operation does not know, at ${where}.`
					: `HYROS accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	leads: {
		list: operation('leads.list'),
		create: operation('leads.create'),
		update: operation('leads.update'),
		setIdentity: operation('leads.setIdentity'),
		setAdConsent: operation('leads.setAdConsent'),
		delete: operation('leads.delete'),
		addTags: operation('leads.addTags'),
		addSaleTags: operation('leads.addSaleTags'),
		getJourneys: operation('leads.getJourneys'),
		countBy: operation('leads.countBy'),
		listClicks: operation('leads.listClicks'),
	},
	sales: {
		list: operation('sales.list'),
		update: operation('sales.update'),
		countBySource: operation('sales.countBySource'),
		delete: operation('sales.delete'),
	},
	orders: {
		create: operation('orders.create'),
		update: operation('orders.update'),
		refund: operation('orders.refund'),
	},
	calls: {
		list: operation('calls.list'),
		create: operation('calls.create'),
		update: operation('calls.update'),
		countBySource: operation('calls.countBySource'),
		delete: operation('calls.delete'),
	},
	attribution: {
		getConversionPaths: operation('attribution.getConversionPaths'),
		getAdReport: operation('attribution.getAdReport'),
		getRoas: operation('attribution.getRoas'),
		getMarginalCac: operation('attribution.getMarginalCac'),
		getAdAccountReport: operation('attribution.getAdAccountReport'),
	},
	adAccounts: { list: operation('adAccounts.list') },
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		update: operation('products.update'),
		setCostForAllSales: operation('products.setCostForAllSales'),
		delete: operation('products.delete'),
	},
	tags: { count: operation('tags.count') },
	sources: {
		list: operation('sources.list'),
		create: operation('sources.create'),
		update: operation('sources.update'),
		delete: operation('sources.delete'),
	},
	ads: {
		list: operation('ads.list'),
		getOnPlatform: operation('ads.getOnPlatform'),
		updateOnPlatform: operation('ads.updateOnPlatform'),
	},
	urlRules: {
		list: operation('urlRules.list'),
		create: operation('urlRules.create'),
		get: operation('urlRules.get'),
		update: operation('urlRules.update'),
		delete: operation('urlRules.delete'),
	},
	customCosts: {
		list: operation('customCosts.list'),
		create: operation('customCosts.create'),
		replace: operation('customCosts.replace'),
		delete: operation('customCosts.delete'),
	},
	clicks: { create: operation('clicks.create') },
	carts: {
		list: operation('carts.list'),
		create: operation('carts.create'),
		update: operation('carts.update'),
	},
	account: {
		get: operation('account.get'),
		getTrackingScript: operation('account.getTrackingScript'),
		listDomains: operation('account.listDomains'),
	},
	keywords: { list: operation('keywords.list') },
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		update: operation('subscriptions.update'),
	},
	stages: { list: operation('stages.list') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
	},
	reports: {
		generate: operation('reports.generate'),
		get: operation('reports.get'),
	},
	requests: { get: operation('requests.get') },
};
