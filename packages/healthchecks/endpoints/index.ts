import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { HealthchecksContext } from '../index';
import {
	badge,
	channel,
	check,
	checkId,
	createInput,
	flip,
	listInput,
	ping,
	readCheck,
	signal,
	updateInput,
	uuid,
} from './schemas';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		HealthchecksContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Healthchecks input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Healthchecks response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const nothing = z.strictObject({});
const identified = z.strictObject({ id: checkId });
const writable = z.strictObject({ uuid });
const pingReceipt = z.object({ status: z.literal('OK') });
const flips = z.strictObject({
	id: checkId,
	seconds: z.int().positive().optional(),
	start: z.int().nonnegative().optional(),
	end: z.int().nonnegative().optional(),
});
const pingArgs = signal.extend({ exitStatus: z.int().min(0).max(255) });
export const operations = {
	'checks.list': operation(
		'List checks, optionally filtering by slug or multiple tags',
		'read',
		listInput,
		z.object({ checks: z.array(readCheck) }),
		({ tag, slug }) => {
			const query = new URLSearchParams();
			if (slug !== undefined) query.set('slug', slug);
			for (const item of tag ?? []) query.append('tag', item);
			return { method: 'GET', path: 'checks/', query };
		},
	),
	'checks.get': operation(
		'Get a check by UUID or read-only unique key',
		'read',
		identified,
		readCheck,
		({ id }) => ({ method: 'GET', path: 'checks/' + id }),
	),
	'checks.create': operation(
		'Create or update a matching check and return its private ping identifier',
		'destructive',
		createInput,
		check,
		(body) => ({ method: 'POST', path: 'checks/', body }),
	),
	'checks.update': operation(
		'Change a check’s schedule, notifications or ping rules',
		'write',
		updateInput,
		check,
		({ uuid, ...body }) => ({ method: 'POST', path: 'checks/' + uuid, body }),
	),
	'checks.pause': operation(
		'Pause monitoring and alerts for a check',
		'write',
		writable,
		check,
		({ uuid }) => ({ method: 'POST', path: 'checks/' + uuid + '/pause' }),
	),
	'checks.resume': operation(
		'Restart a paused check in the new state',
		'write',
		writable,
		check,
		({ uuid }) => ({ method: 'POST', path: 'checks/' + uuid + '/resume' }),
	),
	'checks.delete': operation(
		'Permanently delete a check and its history',
		'destructive',
		writable,
		check,
		({ uuid }) => ({ method: 'DELETE', path: 'checks/' + uuid }),
	),
	'pings.list': operation(
		'List recent pings, newest first',
		'read',
		writable,
		z.object({ pings: z.array(ping) }),
		({ uuid }) => ({ method: 'GET', path: 'checks/' + uuid + '/pings/' }),
	),
	'pings.getBody': operation(
		'Read the verbatim diagnostic text recorded for a ping',
		'read',
		writable.extend({ n: z.int().positive() }),
		z.string(),
		({ uuid, n }) => ({
			method: 'GET',
			path: 'checks/' + uuid + '/pings/' + n + '/body',
			text: true,
		}),
	),
	'pings.start': operation(
		'Report the start of a job run',
		'destructive',
		signal,
		pingReceipt,
		(a) => ({ signal: { ...a, suffix: '/start' } }),
	),
	'pings.success': operation(
		'Report successful completion of a job',
		'destructive',
		signal,
		pingReceipt,
		(a) => ({ signal: { ...a, suffix: '' } }),
	),
	'pings.failure': operation(
		'Report a failed run, which can notify subscribers',
		'destructive',
		signal,
		pingReceipt,
		(a) => ({ signal: { ...a, suffix: '/fail' } }),
	),
	'pings.log': operation(
		'Append a diagnostic log entry without changing check status',
		'destructive',
		signal,
		pingReceipt,
		(a) => ({ signal: { ...a, suffix: '/log' } }),
	),
	'pings.exit': operation(
		'Report a script exit code from 0 to 255',
		'destructive',
		pingArgs,
		pingReceipt,
		({ exitStatus, ...a }) => ({ signal: { ...a, suffix: '/' + exitStatus } }),
	),
	'flips.list': operation(
		'List up and down transitions by age or Unix time range',
		'read',
		flips,
		z.object({ flips: z.array(flip) }),
		({ id, ...filters }) => {
			const query = new URLSearchParams();
			for (const [k, v] of Object.entries(filters))
				if (v !== undefined) query.set(k, String(v));
			return { method: 'GET', path: 'checks/' + id + '/flips/', query };
		},
	),
	'integrations.list': operation(
		'List notification channels that can be assigned to checks',
		'read',
		nothing,
		z.object({ channels: z.array(channel) }),
		() => ({ method: 'GET', path: 'channels/' }),
	),
	'badges.list': operation(
		'Get two-state and three-state badge URLs for each tag and the entire project',
		'read',
		nothing,
		z.object({ badges: z.record(z.string(), badge) }),
		() => ({ method: 'GET', path: 'badges/' }),
	),
	'service.status': operation(
		'Check Healthchecks.io database connectivity',
		'read',
		nothing,
		z.literal('OK'),
		() => ({ method: 'GET', path: 'status/', text: true }),
	),
};
export const healthchecksEndpoints = {
	checks: {
		list: operations['checks.list'].endpoint,
		get: operations['checks.get'].endpoint,
		create: operations['checks.create'].endpoint,
		update: operations['checks.update'].endpoint,
		pause: operations['checks.pause'].endpoint,
		resume: operations['checks.resume'].endpoint,
		delete: operations['checks.delete'].endpoint,
	},
	pings: {
		list: operations['pings.list'].endpoint,
		getBody: operations['pings.getBody'].endpoint,
		start: operations['pings.start'].endpoint,
		success: operations['pings.success'].endpoint,
		failure: operations['pings.failure'].endpoint,
		log: operations['pings.log'].endpoint,
		exit: operations['pings.exit'].endpoint,
	},
	flips: { list: operations['flips.list'].endpoint },
	integrations: { list: operations['integrations.list'].endpoint },
	badges: { list: operations['badges.list'].endpoint },
	service: { status: operations['service.status'].endpoint },
};
type Operation = typeof operations;
type Field = keyof Operation[keyof Operation];

// Object.entries erases the link between a route and its own schemas. Each
// projection below copies the named fields from that same route, so the
// result can retain the per-route types without widening them to a union.
function project<K extends Field, L extends Field>(first: K, second: L) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [
			name,
			{ [first]: op[first], [second]: op[second] },
		]),
	) as { [Id in keyof Operation]: Pick<Operation[Id], K | L> };
}
function schemas<K extends 'input' | 'output'>(field: K) {
	// Only the selected field is extracted. Object.fromEntries loses its key-specific type.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as { [Id in keyof Operation]: Operation[Id][K] };
}

export const healthchecksEndpointSchemas = project('input', 'output');
export const healthchecksEndpointMeta = project('riskLevel', 'description');
export const healthchecksEndpointInputSchemas = schemas('input');
export const healthchecksEndpointOutputSchemas = schemas('output');
