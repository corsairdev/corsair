import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { DirectusContext } from '../index';
import type { Raw, Route } from '../transport';
import { routes } from './routes';
import {
	directusEndpointInputSchemas as inputs,
	directusEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: Raw) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DirectusContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Directus ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, Raw>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Directus ${id} answered in a shape this operation does not know, at ${place}.`
					: `Directus accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	items: {
		list: operation('items.list'),
		aggregate: operation('items.aggregate'),
		create: operation('items.create'),
		createMany: operation('items.createMany'),
		createLive: operation('items.createLive'),
		updateMany: operation('items.updateMany'),
		deleteMany: operation('items.deleteMany'),
		get: operation('items.get'),
		update: operation('items.update'),
		updateLive: operation('items.updateLive'),
		delete: operation('items.delete'),
	},
	singletons: {
		get: operation('singletons.get'),
		update: operation('singletons.update'),
	},
	versions: {
		list: operation('versions.list'),
		create: operation('versions.create'),
		compare: operation('versions.compare'),
		save: operation('versions.save'),
		promote: operation('versions.promote'),
		delete: operation('versions.delete'),
	},
	revisions: {
		list: operation('revisions.list'),
		get: operation('revisions.get'),
		restore: operation('revisions.restore'),
	},
	files: {
		list: operation('files.list'),
		upload: operation('files.upload'),
		get: operation('files.get'),
		update: operation('files.update'),
		replace: operation('files.replace'),
		delete: operation('files.delete'),
		download: operation('files.download'),
		importFromUrl: operation('files.importFromUrl'),
	},
	folders: {
		list: operation('folders.list'),
		create: operation('folders.create'),
		update: operation('folders.update'),
		delete: operation('folders.delete'),
	},
	collections: {
		list: operation('collections.list'),
		create: operation('collections.create'),
		get: operation('collections.get'),
		delete: operation('collections.delete'),
	},
	fields: {
		create: operation('fields.create'),
		createLink: operation('fields.createLink'),
		update: operation('fields.update'),
		delete: operation('fields.delete'),
	},
	users: {
		list: operation('users.list'),
		create: operation('users.create'),
		get: operation('users.get'),
		update: operation('users.update'),
		delete: operation('users.delete'),
		invite: operation('users.invite'),
	},
	roles: { list: operation('roles.list') },
	comments: {
		list: operation('comments.list'),
		create: operation('comments.create'),
	},
	notifications: { send: operation('notifications.send') },
	activity: { list: operation('activity.list') },
	flows: { list: operation('flows.list'), run: operation('flows.run') },
};
