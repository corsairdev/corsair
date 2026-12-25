import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

const REASONS: Record<number, string> = {
	403: 'the API key does not allow this, or the plan does not include it',
	409: 'Crelate found a duplicate of this record',
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { Errors, retry_after_seconds: seconds } = Object(body);
	const first = Object(Array.isArray(Errors) ? Errors[0] : undefined);
	const wait = Number(seconds ?? undefined);
	return {
		code: first.Type,
		text: REASONS[status >= 400 ? status : Number(first.Code)],
		...(Number.isFinite(wait) && { wait: Math.max(0, wait) * 1000 }),
	};
}

/** Crelate does not sign its events, so the path of an address can be the secret that protects it. */
// Replies have passed no schema yet, so anything can come in.
function origin(raw: unknown) {
	const address = hidden(raw);
	return typeof address === 'string'
		? address.replace(/^([a-z]+:\/\/[^/?]*)[/?].+$/i, '$1/[set]')
		: address;
}

/** Sends one operation with the API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const hooks = id.startsWith('webhooks.');
	if (hooks) refuseHidden(args.url);
	const { applicationId } = args;
	const decision = /^applications\.(approve|reject|block)$/.test(id);
	const reply = await run(
		id,
		routes[id],
		{
			base: 'https://app.crelate.com/api3',
			headers: { 'X-Api-Key': key },
			// Without this Crelate skips a field or filter it does not know and answers as if it had used it.
			query: { validation: 'strict' },
			secrets: [key],
		},
		decision
			? // Crelate wants the id in the body as well.
				{ IgnorePossibleMatches: false, ...args, ApplicationId: applicationId }
			: args,
		problem,
	);
	if (!hooks) return reply;
	const { Data, ...rest } = Object(reply);
	// A reply without its data stays that way, so the schema refuses it.
	if (Data === undefined) return reply;
	return {
		...rest,
		Data: JSON.parse(JSON.stringify(Data), (name, value) =>
			name === 'Url' ? origin(value) : value,
		),
	};
}
