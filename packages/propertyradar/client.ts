import { hidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The explanation in a refusal can repeat what was asked, so only the code that support looks up goes on.
function problem(status: number, body: unknown): Problem {
	return {
		text:
			status === 402
				? 'the balance of the account does not cover this. Nothing was bought'
				: undefined,
		code: Object(body).eventid,
	};
}

/** Webhooks as they are shown: without the secret, and with only the server of the address. */
// Replies have passed no schema yet, so anything can come in.
function masked(reply: unknown) {
	const { results } = Object(reply);
	if (!Array.isArray(results)) return reply;
	return {
		...Object(reply),
		results: results.map((row) => {
			const { Secret: _, ...shown } = Object(row);
			return 'HookUrl' in shown
				? { ...shown, HookUrl: hidden(shown.HookUrl) }
				: shown;
		}),
	};
}

/** Sends one operation, with webhooks as PropertyRadar gives them. */
export async function request(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const target: Target = {
		base: 'https://api.propertyradar.com',
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	return run(id, routes[id], target, args, problem);
}

/** Sends one operation with an API key. */
export async function send(resolved: string, id: Id, args: Loose) {
	const reply = await request(resolved, id, args);
	return id.startsWith('webhooks.') ? masked(reply) : reply;
}
