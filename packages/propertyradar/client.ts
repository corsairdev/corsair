import { hidden } from './address';
import { routes } from './endpoints/routes';
import { plainFields, withoutListings } from './listings';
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
				? 'the balance of the account does not cover this'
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
	// The free answer of properties.get has fixed fields, whatever is asked for.
	const free = id === 'properties.previewSearch' || args.Purchase === 0;
	const property = id === 'properties.get' || id === 'properties.search';
	// What automations.get gives goes back as it is: the name can't be set, and null stands for nothing set.
	if (id === 'automations.replace')
		args = Object.fromEntries(
			Object.entries(args)
				.filter(([name, value]) => name !== 'Name' && value !== null)
				.map(([name, value]) => [
					name,
					name === 'isEnabled' ? Number(value) : value,
				]),
		);
	const reply = await request(resolved, id, {
		...args,
		...(property &&
			!free && {
				// The input schema for Fields is a list of names.
				Fields: plainFields(args.Fields as string[] | undefined),
			}),
	});
	if (id.startsWith('webhooks.')) return masked(reply);
	// A fieldset such as Overview brings estimates along. Only the ones named in Fields stay, whatever is read.
	// The input schema for Fields is a list of names.
	const named = free ? undefined : (args.Fields as string[] | undefined);
	return withoutListings(reply, named ?? []);
}
