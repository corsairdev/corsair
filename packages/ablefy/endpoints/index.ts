import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { AblefyContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	ablefyEndpointInputSchemas as inputs,
	ablefyEndpointOutputSchemas as outputs,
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

// Corsair renews a refused sign-in for reads. A refused change did nothing, so it is sent once more here.
async function authorized(
	ctx: AblefyContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError && error.status === 401) ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<AblefyContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid ablefy ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. An argument given as undefined counts as left out.
		const given = Object.fromEntries(
			Object.entries(input.data as Record<string, unknown>).filter(
				([, value]) => value !== undefined,
			),
		);
		const raw = await authorized(ctx, id, given);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, so any readable answer that reports no error means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `ablefy ${id} answered in a shape this operation does not know, at ${where}.`
					: `ablefy accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		cancel: operation('orders.cancel'),
		refund: operation('orders.refund'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
	},
	orderItems: {
		list: operation('orderItems.list'),
		get: operation('orderItems.get'),
		getDelivered: operation('orderItems.getDelivered'),
		renewDownloadLinks: operation('orderItems.renewDownloadLinks'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
	},
	access: { list: operation('access.list') },
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
	},
	deals: {
		list: operation('deals.list'),
		get: operation('deals.get'),
		startCreation: operation('deals.startCreation'),
		startChange: operation('deals.startChange'),
	},
	salesTeam: {
		listMembers: operation('salesTeam.listMembers'),
		getMember: operation('salesTeam.getMember'),
		listInvites: operation('salesTeam.listInvites'),
		listCommissions: operation('salesTeam.listCommissions'),
	},
	seller: {
		getPlan: operation('seller.getPlan'),
		getMemberUsage: operation('seller.getMemberUsage'),
		get: operation('seller.get'),
	},
	account: { get: operation('account.get') },
	webhookEndpoints: {
		list: operation('webhookEndpoints.list'),
		create: operation('webhookEndpoints.create'),
		get: operation('webhookEndpoints.get'),
		update: operation('webhookEndpoints.update'),
		delete: operation('webhookEndpoints.delete'),
		pause: operation('webhookEndpoints.pause'),
		resume: operation('webhookEndpoints.resume'),
	},
	checkout: { start: operation('checkout.start') },
	classic: {
		getTransfer: operation('classic.getTransfer'),
		getPayment: operation('classic.getPayment'),
		refundPayment: operation('classic.refundPayment'),
		listPricingPlans: operation('classic.listPricingPlans'),
		getPricingPlan: operation('classic.getPricingPlan'),
		deletePricingPlan: operation('classic.deletePricingPlan'),
		cancelOrder: operation('classic.cancelOrder'),
		getOrder: operation('classic.getOrder'),
		createFreeOrder: operation('classic.createFreeOrder'),
		listInvoices: operation('classic.listInvoices'),
		getProduct: operation('classic.getProduct'),
		updateProduct: operation('classic.updateProduct'),
		listProducts: operation('classic.listProducts'),
		createProduct: operation('classic.createProduct'),
		listPublishers: operation('classic.listPublishers'),
		enrollPublisher: operation('classic.enrollPublisher'),
		unenrollPublisher: operation('classic.unenrollPublisher'),
		listAffiliateRedirections: operation('classic.listAffiliateRedirections'),
		getWebhookEndpoint: operation('classic.getWebhookEndpoint'),
		updateWebhookEndpoint: operation('classic.updateWebhookEndpoint'),
		deleteWebhookEndpoint: operation('classic.deleteWebhookEndpoint'),
		listWebhookEndpoints: operation('classic.listWebhookEndpoints'),
		createWebhookEndpoint: operation('classic.createWebhookEndpoint'),
		getFunnel: operation('classic.getFunnel'),
		updateFunnel: operation('classic.updateFunnel'),
		deleteFunnel: operation('classic.deleteFunnel'),
		listFunnels: operation('classic.listFunnels'),
		createFunnel: operation('classic.createFunnel'),
		getFunnelNode: operation('classic.getFunnelNode'),
		updateFunnelNode: operation('classic.updateFunnelNode'),
		deleteFunnelNode: operation('classic.deleteFunnelNode'),
		listFunnelNodes: operation('classic.listFunnelNodes'),
		createFunnelNode: operation('classic.createFunnelNode'),
		getProductFunnel: operation('classic.getProductFunnel'),
		updateProductFunnel: operation('classic.updateProductFunnel'),
		deleteProductFunnel: operation('classic.deleteProductFunnel'),
		listProductFunnels: operation('classic.listProductFunnels'),
		createProductFunnel: operation('classic.createProductFunnel'),
		listTickets: operation('classic.listTickets'),
	},
};
