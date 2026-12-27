import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PayloadcmsContext } from '../index';
import type { Raw, Route } from '../transport';
import { routes } from './routes';
import {
	payloadcmsEndpointInputSchemas as inputs,
	payloadcmsEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<PayloadcmsContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Payload ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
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
					? `Payload ${id} answered in a shape this operation does not know, at ${place}.`
					: `Payload accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	account: { getMe: operation('account.getMe') },
	site: {
		listCollections: operation('site.listCollections'),
		getCollection: operation('site.getCollection'),
	},
	documents: {
		count: operation('documents.count'),
		find: operation('documents.find'),
		createDraft: operation('documents.createDraft'),
		create: operation('documents.create'),
		updateMany: operation('documents.updateMany'),
		deleteMany: operation('documents.deleteMany'),
		get: operation('documents.get'),
		updateDraft: operation('documents.updateDraft'),
		update: operation('documents.update'),
		publish: operation('documents.publish'),
		unpublish: operation('documents.unpublish'),
		moveToTrash: operation('documents.moveToTrash'),
		restoreFromTrash: operation('documents.restoreFromTrash'),
		delete: operation('documents.delete'),
		duplicate: operation('documents.duplicate'),
	},
	files: {
		upload: operation('files.upload'),
		download: operation('files.download'),
		replace: operation('files.replace'),
	},
	users: {
		create: operation('users.create'),
		update: operation('users.update'),
		delete: operation('users.delete'),
		unlock: operation('users.unlock'),
		sendPasswordReset: operation('users.sendPasswordReset'),
	},
	versions: {
		list: operation('versions.list'),
		get: operation('versions.get'),
		restoreAsDraft: operation('versions.restoreAsDraft'),
		restore: operation('versions.restore'),
	},
	globals: {
		get: operation('globals.get'),
		updateDraft: operation('globals.updateDraft'),
		update: operation('globals.update'),
		publish: operation('globals.publish'),
		listVersions: operation('globals.listVersions'),
		getVersion: operation('globals.getVersion'),
		restoreVersion: operation('globals.restoreVersion'),
	},
};
