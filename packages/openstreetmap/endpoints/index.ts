import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { OpenstreetmapContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	openstreetmapEndpointInputSchemas as inputs,
	openstreetmapEndpointOutputSchemas as outputs,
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

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OpenstreetmapContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid OpenStreetMap ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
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
					? 'Invalid or empty OpenStreetMap ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'OpenStreetMap accepted ' +
						id +
						', but its reply was unexpected at ') +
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
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

const map = { getArea: operation('map.getArea') };
const elements = {
	get: operation('elements.get'),
	getFull: operation('elements.getFull'),
	getNodes: operation('elements.getNodes'),
	getWays: operation('elements.getWays'),
	getRelations: operation('elements.getRelations'),
	getVersion: operation('elements.getVersion'),
	getHistory: operation('elements.getHistory'),
	listRelations: operation('elements.listRelations'),
	listWays: operation('elements.listWays'),
	create: operation('elements.create'),
	update: operation('elements.update'),
	delete: operation('elements.delete'),
};
const changesets = {
	list: operation('changesets.list'),
	get: operation('changesets.get'),
	getChanges: operation('changesets.getChanges'),
	listComments: operation('changesets.listComments'),
	open: operation('changesets.open'),
	close: operation('changesets.close'),
	upload: operation('changesets.upload'),
	comment: operation('changesets.comment'),
	subscribe: operation('changesets.subscribe'),
	unsubscribe: operation('changesets.unsubscribe'),
};
const notes = {
	list: operation('notes.list'),
	get: operation('notes.get'),
	search: operation('notes.search'),
	create: operation('notes.create'),
	comment: operation('notes.comment'),
	close: operation('notes.close'),
	reopen: operation('notes.reopen'),
	subscribe: operation('notes.subscribe'),
	unsubscribe: operation('notes.unsubscribe'),
};
const traces = {
	listPoints: operation('traces.listPoints'),
	get: operation('traces.get'),
	download: operation('traces.download'),
	listMine: operation('traces.listMine'),
	upload: operation('traces.upload'),
	delete: operation('traces.delete'),
};
const users = {
	get: operation('users.get'),
	list: operation('users.list'),
	getMe: operation('users.getMe'),
	listMyBlocks: operation('users.listMyBlocks'),
};
const server = {
	getPermissions: operation('server.getPermissions'),
	getCapabilities: operation('server.getCapabilities'),
};

export const endpoints = {
	map,
	elements,
	changesets,
	notes,
	traces,
	users,
	server,
};
