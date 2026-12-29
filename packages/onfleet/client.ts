import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

/** What the error numbers of Onfleet mean. */
const reasons: Partial<Record<number, string>> = {
	1000: 'a value was not accepted',
	1002: 'a driver must keep a team, and this record may be protected',
	1004: 'there is already one with this name, phone number or email address',
	1005: 'a value has the wrong type',
	1008: 'the webhook address did not send back the check text',
	1009: 'completeAfter and completeBefore do not fit together',
	1010: 'the phone number is not valid',
	1011: 'the address was not found',
	1018: 'this email address cannot be used',
	1101: 'the API key is switched off',
	1102: 'the API key is not valid',
	1103: 'the record belongs to another organization or API key',
	1108: 'the task was completed and cannot change',
	1200: 'the Onfleet plan does not include this',
	1300: 'the scope of the API key does not allow this',
	1302: 'a rule of the organization forbids this',
	1402: 'there is no such record',
	1403: 'nothing was found',
	1900: 'a required value is missing or has the wrong format',
	1901: 'there is already one with this name or email address',
	1902: 'the list of dependencies is not valid',
	1903: 'the dependencies would form a circle',
	2200: 'the record is in a state that does not allow this, such as an active task',
	2201: 'the Onfleet account is blocked or its trial has ended',
	2203: 'a limit of the account was reached',
	2205: 'this is the only manager of a team',
	2206: 'route optimization is not switched on for this',
	2216: 'route optimization is not available right now',
	2303: 'a route optimization is already running',
};

// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { message } = Object(body);
	const { error, cause } = Object(message);
	return {
		text: reasons[error],
		code: typeof error === 'number' ? String(error) : undefined,
		fields: [Object(cause).key],
	};
}

/**
 * Fills in what an operation stands for, and the place in a list, which Onfleet takes as its first entry.
 * The arguments differ per operation, so their values are unknown here; the schema of the operation checked them.
 */
function prepare(id: keyof typeof routes, args: Record<string, unknown>) {
	if (id === 'recipients.allowMessages')
		return { ...args, skipSMSNotifications: false };
	if (id !== 'containers.insertTasks') return args;
	const { index, taskIds, ...rest } = args;
	return {
		...rest,
		tasks: [index, ...(Array.isArray(taskIds) ? taskIds : [])],
	};
}

/**
 * Webhook addresses often carry a token of their owner.
 * The reply is unknown because it is one webhook, a list or nothing, and its schema checks it after this.
 */
function shown(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(shown);
	const hook = Object(value);
	return hook.url === undefined ? value : { ...hook, url: hidden(hook.url) };
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	// The arguments passed the schema of this operation.
	args: Record<string, unknown>,
) {
	const { key } = JSON.parse(resolved);
	const hooks = id.startsWith('webhooks.');
	if (hooks) refuseHidden(args.url);
	const reply = await run(
		id,
		routes[id],
		{
			base: 'https://onfleet.com/api/v2',
			headers: {
				Authorization: `Basic ${Buffer.from(`${key}:`).toString('base64')}`,
			},
			secrets: [key],
		},
		prepare(id, args),
		problem,
	);
	return hooks ? shown(reply) : reply;
}
