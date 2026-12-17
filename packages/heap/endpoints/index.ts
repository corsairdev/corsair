import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { HeapContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		HeapContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Heap input (' + parsed.error.issues[0]?.code + ')',
			);
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Heap response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const identity = z.string().min(1).max(255);
const properties = z.record(
	z.string().min(1).max(1023),
	z.union([z.string().max(1023), z.number()]),
);
const event = z
	.strictObject({
		identity: identity.optional(),
		user_id: z
			.string()
			.regex(/^\d+$/)
			.refine((id) => Number.isSafeInteger(Number(id)))
			.optional(),
		event: z.string().min(1).max(1024),
		session_id: z.string().optional(),
		properties: z
			.record(
				z.string().min(1).max(1023),
				z.union([
					z.string().max(1023),
					z.number(),
					z.array(z.union([z.string(), z.number()])),
				]),
			)
			.optional(),
		timestamp: z.iso.datetime({ offset: true }).optional(),
		idempotency_key: z.string().min(1).optional(),
	})
	.refine((a) => Boolean(a.identity) !== Boolean(a.user_id));
const user = z.strictObject({ identity, properties });
const account = z.strictObject({ account_id: z.string().min(1), properties });
const status = z.looseObject({
	deletion_request_id: z.string().regex(/^[A-Za-z0-9_-]+$/),
	status: z.enum(['pending', 'complete']),
});

const acknowledgment = z.looseObject({
	error: z.never().optional(),
	err: z.never().optional(),
});
export const operations = {
	'privacy.status': operation(
		'Check a deletion request',
		'read',
		z.strictObject({ id: z.string().regex(/^[A-Za-z0-9_-]+$/) }),
		status,
		(a) => ({ method: 'GET', path: '/api/public/v0/deletion_status/' + a.id }),
	),
	'events.track': operation(
		'Track an event',
		'destructive',
		event,
		acknowledgment,
		(a) => ({ method: 'POST', path: '/api/track', body: a }),
	),
	'events.trackBulk': operation(
		'Track a batch of events',
		'destructive',
		z.strictObject({ events: z.array(event).min(1).max(1000) }),
		acknowledgment,
		(a) => ({ method: 'POST', path: '/api/track', body: a }),
	),
	'users.setProperties': operation(
		'Set user properties',
		'write',
		user,
		acknowledgment,
		(a) => ({ method: 'POST', path: '/api/add_user_properties', body: a }),
	),
	'users.setPropertiesBulk': operation(
		'Set properties for multiple users',
		'write',
		z.strictObject({ users: z.array(user).min(1).max(1000) }),
		acknowledgment,
		(a) => ({ method: 'POST', path: '/api/add_user_properties', body: a }),
	),
	'accounts.setProperties': operation(
		'Set account properties',
		'write',
		account,
		z.union([acknowledgment, z.literal(['OK', 'OK%'])]),
		(a) => ({ method: 'POST', path: '/api/add_account_properties', body: a }),
	),
	'accounts.setPropertiesBulk': operation(
		'Set properties for multiple accounts',
		'write',
		z.strictObject({ accounts: z.array(account).min(1).max(1000) }),
		z.union([acknowledgment, z.literal(['OK', 'OK%'])]),
		(a) => ({ method: 'POST', path: '/api/add_account_properties', body: a }),
	),
	'privacy.deleteUsers': operation(
		'Delete users across all environments',
		'destructive',
		z.strictObject({
			users: z
				.array(
					z.union([
						z.strictObject({ identity }),
						z.strictObject({ user_id: z.int().nonnegative() }),
					]),
				)
				.min(1)
				.max(10000),
		}),
		status.extend({ deletion_request_location: z.url() }),
		(a) => ({ method: 'POST', path: '/api/public/v0/user_deletion', body: a }),
	),
};
export const heapEndpoints = {
	privacy: {
		status: operations['privacy.status'].endpoint,
		deleteUsers: operations['privacy.deleteUsers'].endpoint,
	},
	events: {
		track: operations['events.track'].endpoint,
		trackBulk: operations['events.trackBulk'].endpoint,
	},
	users: {
		setProperties: operations['users.setProperties'].endpoint,
		setPropertiesBulk: operations['users.setPropertiesBulk'].endpoint,
	},
	accounts: {
		setProperties: operations['accounts.setProperties'].endpoint,
		setPropertiesBulk: operations['accounts.setPropertiesBulk'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const heapEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const heapEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const heapEndpointInputSchemas = selectOperations(({ input }) => input);
export const heapEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
