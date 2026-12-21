import type { CorsairEndpoint } from 'corsair/core';
import { decryptWithDEK } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { HealthchecksContext } from '../index';
import {
	badge,
	channel,
	check,
	checkId,
	checkRef,
	checkSummary,
	createInput,
	flip,
	listInput,
	ping,
	signal,
	targetAccountId,
	updateInput,
	uuid,
} from './schemas';

const writeTarget = z.object({ targetAccountId });
const checkList = z.object({ checks: z.array(checkSummary) });
const storedCredential = z.object({ api_key: z.string().min(1) });

async function matchesWriteTarget(ctx: HealthchecksContext, target: string) {
	if (!ctx.database) return !ctx.keys && target === 'default';
	if (!ctx.keys || !ctx.tenantId) return false;
	const accounts = ctx.database.db
		.selectFrom('corsair_accounts as a')
		.innerJoin('corsair_integrations as i', 'i.id', 'a.integration_id')
		.where('a.tenant_id', '=', ctx.tenantId)
		.where('i.name', '=', 'healthchecks');
	// The SDK can cache an unscoped row ID across reconnects. Only an implicit
	// client with one live account can use a different ID from that cache.
	if ((await ctx.$getAccountId()) !== target) {
		if (!('hasExplicitAccount' in ctx) || ctx.hasExplicitAccount !== false)
			return false;
		const other = await accounts
			.where('a.id', '!=', target)
			.select('a.id')
			.executeTakeFirst();
		if (other) return false;
	}
	// Check the credential on the exact live row. Only the key already bound by
	// the SDK is ever sent, even if the row or a hook changes the credential.
	const row = await accounts
		.where('a.id', '=', target)
		.select('a.config')
		.executeTakeFirst();
	if (!row) return false;
	try {
		const config = storedCredential.safeParse(
			typeof row.config === 'string' ? JSON.parse(row.config) : row.config,
		);
		if (!config.success) return false;
		return (
			decryptWithDEK(config.data.api_key, await ctx.keys.get_dek()).trim() ===
			ctx.key
		);
	} catch {
		return false;
	}
}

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
		if (riskLevel !== 'read') {
			const { targetAccountId } = writeTarget.parse(parsed.data);
			if (!(await matchesWriteTarget(ctx, targetAccountId)))
				throw new Error(
					'Healthchecks write target does not match the selected account.',
				);
		}
		const request = wire(parsed.data);
		// Hub reports a successful endpoint as verified. The public probe by itself never authenticates a project key.
		if (
			'hub' in ctx &&
			ctx.hub &&
			'path' in request &&
			request.path === 'status/'
		) {
			const verified = checkList.safeParse(
				await send(ctx.key, { method: 'GET', path: 'checks/' }),
			);
			if (!verified.success)
				throw new Error('Healthchecks could not verify the connected project.');
		}
		const result = output.safeParse(await send(ctx.key, request));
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
const writable = z.strictObject({ targetAccountId, checkRef });
const history = z.strictObject({ uuid });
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
		checkList,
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
		checkSummary,
		({ id }) => ({ method: 'GET', path: 'checks/' + id }),
	),
	'checks.create': operation(
		'Create or update a matching check and return its private ping identifier',
		'destructive',
		createInput,
		check,
		({ targetAccountId: _, ...body }) => ({
			method: 'POST',
			path: 'checks/',
			body,
		}),
	),
	'checks.update': operation(
		'Change a check’s schedule, notifications or ping rules',
		'write',
		updateInput,
		checkSummary,
		({ checkRef, targetAccountId: _, ...body }) => ({
			method: 'POST',
			checkRef,
			path: '',
			body,
		}),
	),
	'checks.pause': operation(
		'Pause monitoring and alerts for a check',
		'write',
		writable,
		checkSummary,
		({ checkRef }) => ({ method: 'POST', checkRef, path: '/pause' }),
	),
	'checks.resume': operation(
		'Restart a paused check in the new state',
		'write',
		writable,
		checkSummary,
		({ checkRef }) => ({ method: 'POST', checkRef, path: '/resume' }),
	),
	'checks.delete': operation(
		'Permanently delete a check and its history',
		'destructive',
		writable,
		check,
		({ checkRef }) => ({ method: 'DELETE', checkRef, path: '' }),
	),
	'pings.list': operation(
		'List recent pings, newest first',
		'read',
		history,
		z.object({ pings: z.array(ping) }),
		({ uuid }) => ({ method: 'GET', path: 'checks/' + uuid + '/pings/' }),
	),
	'pings.getBody': operation(
		'Read the verbatim diagnostic text recorded for a ping',
		'read',
		history.extend({ n: z.int().positive() }),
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
		({ checkRef, body, rid }) => ({
			signal: { checkRef, body, rid, suffix: '/start' },
		}),
	),
	'pings.success': operation(
		'Report successful completion of a job',
		'destructive',
		signal,
		pingReceipt,
		({ checkRef, body, rid }) => ({
			signal: { checkRef, body, rid, suffix: '' },
		}),
	),
	'pings.failure': operation(
		'Report a failed run, which can notify subscribers',
		'destructive',
		signal,
		pingReceipt,
		({ checkRef, body, rid }) => ({
			signal: { checkRef, body, rid, suffix: '/fail' },
		}),
	),
	'pings.log': operation(
		'Append a diagnostic log entry without changing check status',
		'destructive',
		signal,
		pingReceipt,
		({ checkRef, body, rid }) => ({
			signal: { checkRef, body, rid, suffix: '/log' },
		}),
	),
	'pings.exit': operation(
		'Report a script exit code from 0 to 255',
		'destructive',
		pingArgs,
		pingReceipt,
		({ exitStatus, checkRef, body, rid }) => ({
			signal: { checkRef, body, rid, suffix: '/' + exitStatus },
		}),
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
