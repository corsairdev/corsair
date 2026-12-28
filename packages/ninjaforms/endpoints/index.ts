import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { NinjaFormsContext } from '../index';
import type { Raw, Route } from '../transport';
import { routes } from './routes';
import {
	ninjaformsEndpointInputSchemas as inputs,
	ninjaformsEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<NinjaFormsContext, Input<K>, Output<K>> {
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
				`Invalid Ninja Forms ${id} input at ${named(path) || 'request'}: ${why}`,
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
					? `Ninja Forms ${id} answered in a shape this operation does not know, at ${place}.`
					: `Ninja Forms accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	forms: {
		list: operation('forms.list'),
		get: operation('forms.get'),
		create: operation('forms.create'),
		update: operation('forms.update'),
		duplicate: operation('forms.duplicate'),
		delete: operation('forms.delete'),
		setPublicLink: operation('forms.setPublicLink'),
		export: operation('forms.export'),
		import: operation('forms.import'),
	},
	fields: {
		listTypes: operation('fields.listTypes'),
		add: operation('fields.add'),
		update: operation('fields.update'),
		reorder: operation('fields.reorder'),
		remove: operation('fields.remove'),
	},
	actions: {
		list: operation('actions.list'),
		add: operation('actions.add'),
		update: operation('actions.update'),
		delete: operation('actions.delete'),
	},
	calculations: {
		list: operation('calculations.list'),
		add: operation('calculations.add'),
		update: operation('calculations.update'),
		delete: operation('calculations.delete'),
	},
	submissions: {
		list: operation('submissions.list'),
		get: operation('submissions.get'),
		getAnswers: operation('submissions.getAnswers'),
		export: operation('submissions.export'),
		update: operation('submissions.update'),
		trash: operation('submissions.trash'),
		delete: operation('submissions.delete'),
	},
	pages: {
		find: operation('pages.find'),
		embedForm: operation('pages.embedForm'),
		create: operation('pages.create'),
	},
	settings: {
		get: operation('settings.get'),
		update: operation('settings.update'),
	},
};
