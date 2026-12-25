import { hidden, refuseHidden } from './address';
import { withoutColumns } from './csv';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The message of a refusal can hold what was sent, so only its short code goes on.
function problem(status: number, body: unknown): Problem {
	const { errorCode } = Object(body);
	return {
		code: errorCode,
		text:
			status === 403
				? 'the user of this key may not do this, or the plan does not include it'
				: undefined,
	};
}

/** Fields that work as a key, by the group of the operation. */
const KEYS: Record<string, readonly string[]> = {
	apiKeys: ['key'],
	users: ['password', 'messagingTokens'],
	sessions: ['messagingTokens', 'liveActivityToken', 'publicId'],
	visits: ['messagingTokens', 'liveActivityToken', 'publicId'],
	webhooks: ['secret', 'customHeaders', 'oAuth'],
};

/** Leaves those out. What the customer keeps in metadata is never touched. */
// Replies have passed no schema yet, so anything can come in.
function masked(value: unknown, names: readonly string[]): unknown {
	if (Array.isArray(value)) return value.map((item) => masked(item, names));
	if (typeof value !== 'object' || value === null) return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !names.includes(name))
			.map(([name, item]) => [
				name,
				name === 'metadata' ? item : masked(item, names),
			]),
	);
}

/** An export is text, and the reference does not name its columns. */
function exported(text: string, names: readonly string[]) {
	if (/^\s*[[{]/.test(text))
		return JSON.stringify(masked(JSON.parse(text), names));
	return withoutColumns(text, names);
}

/** Sends one operation with an API key, and returns the reply as it came. */
export async function request(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://api.waitwhile.com/v2',
		headers: { apikey: key },
		// This operation promises that the guest hears nothing.
		...(id === 'visits.annotate' && { query: { suppressMessages: 'true' } }),
		secrets: [key],
	};
	return run(id, routes[id], target, args, problem);
}

export async function send(resolved: string, id: Id, args: Loose) {
	const group = id.split('.')[0]!;
	const hooks = group === 'webhooks';
	if (hooks) refuseHidden(args.url);
	const reply = await request(resolved, id, args);
	const names = (KEYS[group] ?? []).filter(
		(name) =>
			!(id === 'visits.getPublicId' && name === 'publicId') &&
			// A new key is shown once, by the call that makes it.
			!(id === 'apiKeys.create' && name === 'key'),
	);
	if (id === 'visits.export') return exported(String(reply), names);
	const shown = names.length ? masked(reply, names) : reply;
	return hooks
		? JSON.parse(JSON.stringify(shown), (name, value) =>
				name === 'url' ? hidden(value) : value,
			)
		: shown;
}
