import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FormioContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	formioEndpointInputSchemas as inputs,
	formioEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// The reply has not passed its output schema yet, so it can be anything: an empty one, null, {} or [].
const blank = (raw: unknown) =>
	raw === null || (typeof raw === 'object' && !Object.keys(raw).length);

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FormioContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Form.io ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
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
					? `Form.io ${id} answered in a shape this operation does not know, at ${place}.`
					: `Form.io accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
		create: operation('forms.create'),
		get: operation('forms.get'),
		update: operation('forms.update'),
		configure: operation('forms.configure'),
		delete: operation('forms.delete'),
		getFields: operation('forms.getFields'),
		getDraft: operation('forms.getDraft'),
		saveDraft: operation('forms.saveDraft'),
		listVersions: operation('forms.listVersions'),
		getVersion: operation('forms.getVersion'),
	},
	submissions: {
		list: operation('submissions.list'),
		check: operation('submissions.check'),
		create: operation('submissions.create'),
		submit: operation('submissions.submit'),
		deleteAll: operation('submissions.deleteAll'),
		get: operation('submissions.get'),
		replace: operation('submissions.replace'),
		update: operation('submissions.update'),
		delete: operation('submissions.delete'),
		export: operation('submissions.export'),
		createMany: operation('submissions.createMany'),
		replaceMany: operation('submissions.replaceMany'),
		listVersions: operation('submissions.listVersions'),
	},
	actions: {
		listTypes: operation('actions.listTypes'),
		getType: operation('actions.getType'),
		list: operation('actions.list'),
		create: operation('actions.create'),
		update: operation('actions.update'),
		delete: operation('actions.delete'),
	},
	roles: {
		list: operation('roles.list'),
		create: operation('roles.create'),
		get: operation('roles.get'),
		update: operation('roles.update'),
		delete: operation('roles.delete'),
	},
	access: { get: operation('access.get') },
	project: {
		export: operation('project.export'),
		import: operation('project.import'),
	},
	tokens: { create: operation('tokens.create') },
	reports: { run: operation('reports.run') },
};
