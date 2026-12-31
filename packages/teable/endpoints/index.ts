import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { TeableContext } from '../index';
import { fileMeta, fileSchemas, uploadAttachment } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	teableEndpointInputSchemas as inputs,
	teableEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TeableContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Teable ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Teable ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Teable accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	account: { get: operation('account.get') },
	bases: {
		list: operation('bases.list'),
		listInSpace: operation('bases.listInSpace'),
		get: operation('bases.get'),
		create: operation('bases.create'),
		update: operation('bases.update'),
		duplicate: operation('bases.duplicate'),
		delete: operation('bases.delete'),
		listCollaborators: operation('bases.listCollaborators'),
		listUsers: operation('bases.listUsers'),
		getPermissions: operation('bases.getPermissions'),
	},
	nodes: {
		list: operation('nodes.list'),
		get: operation('nodes.get'),
		move: operation('nodes.move'),
	},
	folders: {
		create: operation('folders.create'),
		rename: operation('folders.rename'),
		delete: operation('folders.delete'),
	},
	tables: {
		list: operation('tables.list'),
		get: operation('tables.get'),
		create: operation('tables.create'),
		rename: operation('tables.rename'),
		setDescription: operation('tables.setDescription'),
		setIcon: operation('tables.setIcon'),
		duplicate: operation('tables.duplicate'),
		listDependents: operation('tables.listDependents'),
		delete: operation('tables.delete'),
		getPermissions: operation('tables.getPermissions'),
	},
	fields: {
		list: operation('fields.list'),
		get: operation('fields.get'),
		create: operation('fields.create'),
		update: operation('fields.update'),
		convert: operation('fields.convert'),
		duplicate: operation('fields.duplicate'),
		listDependents: operation('fields.listDependents'),
		delete: operation('fields.delete'),
		fillWithAi: operation('fields.fillWithAi'),
		stopFill: operation('fields.stopFill'),
	},
	views: {
		list: operation('views.list'),
		get: operation('views.get'),
		create: operation('views.create'),
		rename: operation('views.rename'),
		setDescription: operation('views.setDescription'),
		setFilter: operation('views.setFilter'),
		setSort: operation('views.setSort'),
		setGrouping: operation('views.setGrouping'),
		setColumns: operation('views.setColumns'),
		setLocked: operation('views.setLocked'),
		duplicate: operation('views.duplicate'),
		share: operation('views.share'),
		updateShare: operation('views.updateShare'),
		refreshShare: operation('views.refreshShare'),
		unshare: operation('views.unshare'),
		delete: operation('views.delete'),
	},
	records: {
		list: operation('records.list'),
		get: operation('records.get'),
		create: operation('records.create'),
		update: operation('records.update'),
		updateMany: operation('records.updateMany'),
		upsert: operation('records.upsert'),
		duplicate: operation('records.duplicate'),
		submitForm: operation('records.submitForm'),
		clickButton: operation('records.clickButton'),
		resetButton: operation('records.resetButton'),
		fillWithAi: operation('records.fillWithAi'),
		getHistory: operation('records.getHistory'),
		listHistory: operation('records.listHistory'),
		listFieldUsers: operation('records.listFieldUsers'),
		delete: operation('records.delete'),
		deleteMany: operation('records.deleteMany'),
		uploadAttachment: uploadAttachment,
	},
	totals: {
		get: operation('totals.get'),
		countRecords: operation('totals.countRecords'),
		countByGroup: operation('totals.countByGroup'),
	},
	comments: {
		list: operation('comments.list'),
		count: operation('comments.count'),
		create: operation('comments.create'),
		update: operation('comments.update'),
		delete: operation('comments.delete'),
		addReaction: operation('comments.addReaction'),
		removeReaction: operation('comments.removeReaction'),
		follow: operation('comments.follow'),
		unfollow: operation('comments.unfollow'),
	},
	trash: {
		listItems: operation('trash.listItems'),
		listRecords: operation('trash.listRecords'),
		restore: operation('trash.restore'),
	},
	dashboards: {
		list: operation('dashboards.list'),
		get: operation('dashboards.get'),
		create: operation('dashboards.create'),
		rename: operation('dashboards.rename'),
		delete: operation('dashboards.delete'),
	},
	automations: {
		list: operation('automations.list'),
		get: operation('automations.get'),
		setActive: operation('automations.setActive'),
		listRuns: operation('automations.listRuns'),
		getRun: operation('automations.getRun'),
		rerun: operation('automations.rerun'),
		delete: operation('automations.delete'),
	},
	routines: {
		list: operation('routines.list'),
		get: operation('routines.get'),
		listRuns: operation('routines.listRuns'),
		getRun: operation('routines.getRun'),
		activate: operation('routines.activate'),
		pause: operation('routines.pause'),
		runNow: operation('routines.runNow'),
	},
	spaces: {
		list: operation('spaces.list'),
		search: operation('spaces.search'),
		listCollaborators: operation('spaces.listCollaborators'),
		create: operation('spaces.create'),
		rename: operation('spaces.rename'),
		invite: operation('spaces.invite'),
		setRole: operation('spaces.setRole'),
		removeCollaborator: operation('spaces.removeCollaborator'),
		delete: operation('spaces.delete'),
	},
	notifications: { send: operation('notifications.send') },
};
