import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FormidableFormsContext } from '../index';
import type { Raw, Route } from '../transport';
import { routes } from './routes';
import {
	formidableformsEndpointInputSchemas as inputs,
	formidableformsEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FormidableFormsContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			// The last part of this path is a key that the caller made up.
			const path =
				issue?.code === 'invalid_key'
					? issue.path.slice(0, -1)
					: (issue?.path ?? []);
			throw new Error(
				`Invalid Formidable Forms ${id} input at ${named(path) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Formidable Forms ${id} answered in a shape this operation does not know, at ${place}.`
					: `Formidable Forms accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	site: { getAiAccess: operation('site.getAiAccess') },
	forms: {
		list: operation('forms.list'),
		get: operation('forms.get'),
		getHtml: operation('forms.getHtml'),
		create: operation('forms.create'),
		update: operation('forms.update'),
		trash: operation('forms.trash'),
		delete: operation('forms.delete'),
	},
	fields: {
		list: operation('fields.list'),
		create: operation('fields.create'),
		update: operation('fields.update'),
		delete: operation('fields.delete'),
	},
	entries: {
		list: operation('entries.list'),
		get: operation('entries.get'),
		markSpam: operation('entries.markSpam'),
		delete: operation('entries.delete'),
	},
	formActions: {
		list: operation('formActions.list'),
		get: operation('formActions.get'),
		create: operation('formActions.create'),
		update: operation('formActions.update'),
		delete: operation('formActions.delete'),
	},
	styles: {
		list: operation('styles.list'),
		get: operation('styles.get'),
		update: operation('styles.update'),
	},
	payments: {
		list: operation('payments.list'),
		get: operation('payments.get'),
		refund: operation('payments.refund'),
		delete: operation('payments.delete'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		cancel: operation('subscriptions.cancel'),
		delete: operation('subscriptions.delete'),
	},
	stats: { get: operation('stats.get') },
	applications: {
		list: operation('applications.list'),
		get: operation('applications.get'),
		listItems: operation('applications.listItems'),
		create: operation('applications.create'),
	},
	views: {
		list: operation('views.list'),
		get: operation('views.get'),
		create: operation('views.create'),
		update: operation('views.update'),
	},
};
