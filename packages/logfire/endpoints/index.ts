import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { LogfireContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	logfireEndpointInputSchemas as inputs,
	logfireEndpointOutputSchemas as outputs,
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

const queried = z.looseObject({ data: z.array(z.json()) });
const queryLimit = z.looseObject({
	body: z.looseObject({ limit: z.number().optional() }),
});

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LogfireContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Pydantic Logfire ' +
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
		// Logfire cuts at the limit without a word. Its schema leaves data a list.
		const rows = id === 'query.run' && queried.safeParse(raw).data?.data.length;
		const { limit = 100 } = queryLimit.safeParse(input.data).data?.body ?? {};
		if (rows && rows >= limit)
			Object.assign(raw as object, { may_have_more: true });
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
					? 'Invalid or empty Pydantic Logfire ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Pydantic Logfire accepted ' +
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

const query = { run: operation('query.run') };
const organization = { get: operation('organization.get') };
const projects = {
	list: operation('projects.list'),
	get: operation('projects.get'),
	create: operation('projects.create'),
	update: operation('projects.update'),
	delete: operation('projects.delete'),
};
const dashboards = {
	list: operation('dashboards.list'),
	get: operation('dashboards.get'),
	create: operation('dashboards.create'),
	update: operation('dashboards.update'),
	delete: operation('dashboards.delete'),
	listVersions: operation('dashboards.listVersions'),
	getVersion: operation('dashboards.getVersion'),
	restoreVersion: operation('dashboards.restoreVersion'),
};
const alerts = {
	list: operation('alerts.list'),
	get: operation('alerts.get'),
	create: operation('alerts.create'),
	update: operation('alerts.update'),
	delete: operation('alerts.delete'),
};
const slos = {
	list: operation('slos.list'),
	get: operation('slos.get'),
	create: operation('slos.create'),
	update: operation('slos.update'),
	delete: operation('slos.delete'),
};
const channels = {
	list: operation('channels.list'),
	get: operation('channels.get'),
	create: operation('channels.create'),
	update: operation('channels.update'),
	delete: operation('channels.delete'),
};
const notificationWindows = {
	get: operation('notificationWindows.get'),
	create: operation('notificationWindows.create'),
	update: operation('notificationWindows.update'),
	delete: operation('notificationWindows.delete'),
};
const variables = {
	list: operation('variables.list'),
	get: operation('variables.get'),
	create: operation('variables.create'),
	setRollout: operation('variables.setRollout'),
	delete: operation('variables.delete'),
};
const writeTokens = {
	list: operation('writeTokens.list'),
	create: operation('writeTokens.create'),
	revoke: operation('writeTokens.revoke'),
};
const readTokens = {
	list: operation('readTokens.list'),
	create: operation('readTokens.create'),
	revoke: operation('readTokens.revoke'),
};
const members = {
	list: operation('members.list'),
	setRole: operation('members.setRole'),
	remove: operation('members.remove'),
};
const invitations = {
	list: operation('invitations.list'),
	create: operation('invitations.create'),
};

export const endpoints = {
	query,
	organization,
	projects,
	dashboards,
	alerts,
	slos,
	channels,
	notificationWindows,
	variables,
	writeTokens,
	readTokens,
	members,
	invitations,
};
