import { routes } from './endpoints/routes';
import type { Problem, Raw, Route } from './transport';
import { run } from './transport';

type Id = keyof typeof routes;

const MEANS: Record<number, string> = {
	401: 'the API key was not accepted. It can be wrong or deleted',
	403: 'the API key may not do this. A read-only key can change nothing, and some parts belong to another Skilljar package',
};
const IN_USE = 'the request was not accepted. A lesson can still use it';

/** Skilljar puts texts under the name of each field it refuses, and fields can hold fields. */
function* refused(body: Raw, path = ''): Generator<string> {
	if (!body || typeof body !== 'object' || Array.isArray(body)) return;
	for (const [name, value] of Object.entries(body)) {
		if (name === 'non_field_errors') continue;
		if (Array.isArray(value)) yield path + name;
		else yield* refused(value, `${path}${name}.`);
	}
}

// The texts of a refusal can name people, so only the names of the fields are repeated.
export const problem = (status: number, body: Raw, id: string): Problem => ({
	text:
		status === 400 && (id === 'assets.delete' || id === 'webPackages.delete')
			? IN_USE
			: MEANS[status],
	fields: status === 400 ? [...refused(body)] : undefined,
});

export function target(resolved: string) {
	const { key } = JSON.parse(resolved);
	const basic = Buffer.from(`${key}:`).toString('base64');
	return {
		base: 'https://api.skilljar.com/v1',
		headers: { Authorization: `Basic ${basic}` },
		secrets: [key, basic],
	};
}

/** What signs a student in, and what a payment service said, stays out of every reply. */
function without(reply: Raw, names: readonly string[]): Raw {
	if (!reply || typeof reply !== 'object' || Array.isArray(reply)) return reply;
	const { results } = Object(reply);
	return Object.fromEntries(
		Object.entries({
			...reply,
			...(Array.isArray(results) && {
				results: results.map((one: Raw) => without(one, names)),
			}),
		}).filter(([name]) => !names.includes(name)),
	);
}
const PRIVATE: { [K in Id]?: readonly string[] } = {
	'members.add': ['login_token'],
	'members.update': ['login_token'],
	'members.listInvites': ['token', 'invite_url'],
	'members.getInvite': ['token', 'invite_url'],
	// The link is what an invitation without an email is for.
	'members.invite': ['token'],
	'purchases.get': ['payment_processor_response_data'],
};

export async function send(
	resolved: string,
	id: Id,
	args: Record<string, Raw>,
) {
	const route: Route = routes[id];
	const reply = await run(
		id,
		route,
		target(resolved),
		// Without a page Skilljar answers this one list in another form.
		id === 'students.list' ? { ...args, page: args.page ?? 1 } : args,
		problem,
	);
	// Skilljar answers this before it has added anyone, and does not say with what. It proves nothing.
	if (id === 'members.addMany') return null;
	return PRIVATE[id] ? without(reply, PRIVATE[id]) : reply;
}
