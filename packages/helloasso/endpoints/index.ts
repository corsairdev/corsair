import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { HelloassoContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	helloassoEndpointInputSchemas as inputs,
	helloassoEndpointOutputSchemas as outputs,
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

/** Core renews a refused token for reads. A 401 means that nothing ran, so a change is sent once more here. */
async function authorized(
	ctx: HelloassoContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HelloassoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid HelloAsso ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `HelloAsso ${id} answered in a shape this operation does not know, at ${where}.`
					: `HelloAsso accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	files: { getAnswer: operation('files.getAnswer') },
	partner: {
		setOrganizationNotifications: operation(
			'partner.setOrganizationNotifications',
		),
		deleteOrganizationNotifications: operation(
			'partner.deleteOrganizationNotifications',
		),
		setNotifications: operation('partner.setNotifications'),
		deleteNotifications: operation('partner.deleteNotifications'),
		listOrganizations: operation('partner.listOrganizations'),
		get: operation('partner.get'),
		setDomain: operation('partner.setDomain'),
	},
	items: {
		get: operation('items.get'),
		listByForm: operation('items.listByForm'),
		listByOrganization: operation('items.listByOrganization'),
	},
	orders: {
		get: operation('orders.get'),
		getLinks: operation('orders.getLinks'),
		listByForm: operation('orders.listByForm'),
		listByOrganization: operation('orders.listByOrganization'),
		cancelFuturePayments: operation('orders.cancelFuturePayments'),
	},
	payouts: { get: operation('payouts.get') },
	checkouts: {
		get: operation('checkouts.get'),
		create: operation('checkouts.create'),
	},
	payments: {
		listByForm: operation('payments.listByForm'),
		listByOrganization: operation('payments.listByOrganization'),
		get: operation('payments.get'),
		refund: operation('payments.refund'),
	},
	forms: {
		get: operation('forms.get'),
		getStats: operation('forms.getStats'),
		list: operation('forms.list'),
		listTypes: operation('forms.listTypes'),
		listActivityTypes: operation('forms.listActivityTypes'),
		createEvent: operation('forms.createEvent'),
		setState: operation('forms.setState'),
	},
	organizations: {
		get: operation('organizations.get'),
		listMine: operation('organizations.listMine'),
		listLegalStatuses: operation('organizations.listLegalStatuses'),
		listCategories: operation('organizations.listCategories'),
	},
	tags: { get: operation('tags.get'), list: operation('tags.list') },
	directory: {
		searchForms: operation('directory.searchForms'),
		searchOrganizations: operation('directory.searchOrganizations'),
	},
};
