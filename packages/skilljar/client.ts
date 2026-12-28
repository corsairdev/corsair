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

/**
 * What signs a student in, what a payment service said, and the code that opens a private domain
 * stay out of every reply.
 */
function without(reply: Raw, names: readonly string[]): Raw {
	if (!reply || typeof reply !== 'object' || Array.isArray(reply)) return reply;
	const { results, access_code } = Object(reply);
	const { code: _, ...access } = Object(access_code);
	return Object.fromEntries(
		Object.entries({
			...reply,
			...(Array.isArray(results) && {
				results: results.map((one: Raw) => without(one, names)),
			}),
			...(access_code && {
				access_code: typeof access_code === 'object' ? access : undefined,
			}),
		}).filter(([name]) => !names.includes(name)),
	);
}
const PRIVATE: { [K in Id]?: readonly string[] } = {
	'members.list': [],
	'members.get': [],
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
	// Skilljar answers this before it has added anyone, with nothing or with a record. It proves nothing.
	if (id === 'members.addMany') {
		const plain = reply && typeof reply === 'object' && !Array.isArray(reply);
		const { user } = Object(reply);
		if (
			reply === null ||
			(plain &&
				(!Object.keys(reply).length || (user && typeof user === 'object')))
		)
			return null;
		throw new Error(
			'Skilljar accepted members.addMany, but its reply has a shape this operation does not know. Look with members.list before you add them again.',
		);
	}
	// The reference shows pages in its text and a plain list in its schema.
	if (id === 'students.list' && Array.isArray(reply)) return { results: reply };
	return PRIVATE[id] ? without(reply, PRIVATE[id]) : reply;
}
