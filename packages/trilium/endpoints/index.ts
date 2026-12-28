import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TriliumContext } from '../index';
import type { Raw, Route } from '../transport';
import { fault, TriliumAPIError } from '../transport';
import { routes } from './routes';
import {
	triliumEndpointInputSchemas as inputs,
	triliumEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<TriliumContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			const words = `input at ${named(issue?.path ?? []) || 'request'}: ${why}`;
			throw fault(id, routes[id].method, 400, words, {
				message: `Invalid Trilium Notes ${id} ${words}`,
			});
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
			throw new TriliumAPIError(
				id,
				riskLevel === 'read'
					? `the answer has a shape this operation does not know, at ${place}.`
					: `this was accepted, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	notes: {
		create: operation('notes.create'),
		createFile: operation('notes.createFile'),
		search: operation('notes.search'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
		getContent: operation('notes.getContent'),
		download: operation('notes.download'),
		setContent: operation('notes.setContent'),
		appendContent: operation('notes.appendContent'),
		replaceFile: operation('notes.replaceFile'),
		export: operation('notes.export'),
		restore: operation('notes.restore'),
		listChanges: operation('notes.listChanges'),
		move: operation('notes.move'),
	},
	sharing: {
		list: operation('sharing.list'),
		publish: operation('sharing.publish'),
		unpublish: operation('sharing.unpublish'),
	},
	revisions: {
		restore: operation('revisions.restore'),
		create: operation('revisions.create'),
		list: operation('revisions.list'),
		get: operation('revisions.get'),
		getContent: operation('revisions.getContent'),
	},
	attachments: {
		list: operation('attachments.list'),
		create: operation('attachments.create'),
		get: operation('attachments.get'),
		update: operation('attachments.update'),
		delete: operation('attachments.delete'),
		download: operation('attachments.download'),
		replaceFile: operation('attachments.replaceFile'),
	},
	branches: {
		create: operation('branches.create'),
		get: operation('branches.get'),
		update: operation('branches.update'),
		delete: operation('branches.delete'),
	},
	attributes: {
		create: operation('attributes.create'),
		get: operation('attributes.get'),
		update: operation('attributes.update'),
		delete: operation('attributes.delete'),
	},
	calendar: {
		openInbox: operation('calendar.openInbox'),
		openDay: operation('calendar.openDay'),
		openWeek: operation('calendar.openWeek'),
		openMonth: operation('calendar.openMonth'),
		openYear: operation('calendar.openYear'),
	},
	notifications: {
		list: operation('notifications.list'),
		create: operation('notifications.create'),
		markMany: operation('notifications.markMany'),
		deleteMany: operation('notifications.deleteMany'),
		get: operation('notifications.get'),
		update: operation('notifications.update'),
		delete: operation('notifications.delete'),
		getReminder: operation('notifications.getReminder'),
		snoozeReminder: operation('notifications.snoozeReminder'),
		dismissReminder: operation('notifications.dismissReminder'),
	},
	reminders: { list: operation('reminders.list') },
	server: {
		getInfo: operation('server.getInfo'),
		getMetrics: operation('server.getMetrics'),
	},
	backups: { create: operation('backups.create') },
};
