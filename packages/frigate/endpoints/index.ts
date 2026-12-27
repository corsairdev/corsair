import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FrigateContext } from '../index';
import type { Raw, Route } from '../transport';
import { fault } from '../transport';
import { routes } from './routes';
import {
	frigateEndpointInputSchemas as inputs,
	frigateEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<FrigateContext, Input<K>, Output<K>> {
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
				message: `Invalid Frigate ${id} ${words}`,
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
			if (riskLevel === 'read')
				throw new Error(
					`Frigate ${id} answered in a shape this operation does not know, at ${place}.`,
				);
			throw fault(
				id,
				routes[id].method,
				409,
				`this was accepted, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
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
	account: { get: operation('account.get') },
	users: {
		list: operation('users.list'),
		delete: operation('users.delete'),
		setRole: operation('users.setRole'),
	},
	cameras: {
		delete: operation('cameras.delete'),
		list: operation('cameras.list'),
		get: operation('cameras.get'),
		getLatestImage: operation('cameras.getLatestImage'),
		updateSettings: operation('cameras.updateSettings'),
		setAreaEnabled: operation('cameras.setAreaEnabled'),
	},
	faces: {
		list: operation('faces.list'),
		addImage: operation('faces.addImage'),
		recognize: operation('faces.recognize'),
		deleteImages: operation('faces.deleteImages'),
		rename: operation('faces.rename'),
	},
	labels: {
		listAttributes: operation('labels.listAttributes'),
		list: operation('labels.list'),
		listSubLabels: operation('labels.listSubLabels'),
		listPlates: operation('labels.listPlates'),
	},
	reviews: {
		list: operation('reviews.list'),
		summary: operation('reviews.summary'),
		setReviewed: operation('reviews.setReviewed'),
		delete: operation('reviews.delete'),
		getByEvent: operation('reviews.getByEvent'),
		get: operation('reviews.get'),
		summarize: operation('reviews.summarize'),
		getClip: operation('reviews.getClip'),
	},
	server: {
		getStats: operation('server.getStats'),
		getLogs: operation('server.getLogs'),
		restart: operation('server.restart'),
	},
	profiles: {
		list: operation('profiles.list'),
		activate: operation('profiles.activate'),
	},
	events: {
		getTimeline: operation('events.getTimeline'),
		list: operation('events.list'),
		delete: operation('events.delete'),
		listLatest: operation('events.listLatest'),
		search: operation('events.search'),
		summary: operation('events.summary'),
		get: operation('events.get'),
		keep: operation('events.keep'),
		unkeep: operation('events.unkeep'),
		setSubLabel: operation('events.setSubLabel'),
		setPlate: operation('events.setPlate'),
		setAttributes: operation('events.setAttributes'),
		setDescription: operation('events.setDescription'),
		writeDescription: operation('events.writeDescription'),
		create: operation('events.create'),
		end: operation('events.end'),
		getSnapshot: operation('events.getSnapshot'),
		getClip: operation('events.getClip'),
		getThumbnail: operation('events.getThumbnail'),
	},
	exports: {
		list: operation('exports.list'),
		create: operation('exports.create'),
		get: operation('exports.get'),
		delete: operation('exports.delete'),
		move: operation('exports.move'),
		getVideo: operation('exports.getVideo'),
		rename: operation('exports.rename'),
	},
	cases: {
		list: operation('cases.list'),
		create: operation('cases.create'),
		update: operation('cases.update'),
		delete: operation('cases.delete'),
	},
	recordings: {
		getClip: operation('recordings.getClip'),
		getStorage: operation('recordings.getStorage'),
		listDays: operation('recordings.listDays'),
		listHours: operation('recordings.listHours'),
		list: operation('recordings.list'),
		listGaps: operation('recordings.listGaps'),
		getImage: operation('recordings.getImage'),
		delete: operation('recordings.delete'),
	},
	motionSearch: {
		start: operation('motionSearch.start'),
		get: operation('motionSearch.get'),
		cancel: operation('motionSearch.cancel'),
	},
};
