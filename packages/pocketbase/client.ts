import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without the dashboard or /api. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(/\/_(\/.*)?$/, '')
			.replace(/\/+$/, '')
			.replace(/\/api$/, '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

/** One record always comes back with its id, also when `fields` leaves it out. */
function withId(id: string, args: Loose): Loose {
	const { fields } = args;
	if (
		typeof fields !== 'string' ||
		!fields.trim() ||
		!/^((records|collections|logs)\.get|records\.(create|update|updateFiles)|accounts\.(create|update))$/.test(
			id,
		) ||
		fields.split(',').some((one) => ['id', '*'].includes(one.trim()))
	)
		return args;
	return { ...args, fields: `${fields},id` };
}

/** Field errors are nested: { requests: { 0: { response: { data: { name: { code } } } } } }. */
// The body of a failed reply can be anything.
function fieldErrors(data: unknown, path: string[] = []): string[] {
	return Object.entries(Object(data)).flatMap(([name, value]) => {
		const { code, response } = Object(value);
		const place = [...path, name];
		if (response) return fieldErrors(response.data, place);
		return typeof code === 'string'
			? [`${place.join('.')}:${code}`]
			: typeof value === 'object'
				? fieldErrors(value, place)
				: [];
	});
}

const MISSING =
	/no such (table|column|function): ([\w.]{1,64})|near "([\w.]{1,32})": syntax error/;

// https://github.com/pocketbase/pocketbase/blob/v0.40.6/tools/router/error.go
// The body of a failed reply can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const { data, message } = Object(body);
	const [, kind, name, near] = MISSING.exec(String(message)) ?? [];
	const said = String(message);
	return {
		text: near
			? `the statement has a syntax error near ${near}`
			: kind
				? `there is no ${kind} ${name}`
				: status === 401
					? 'the superuser token was not accepted, it may have run out'
					: said === 'Batch requests are not allowed.'
						? 'batch requests are off, turn them on under batch in the settings'
						: said.includes('not configured to allow OTP')
							? 'one-time codes are off for this collection'
							: status === 403
								? 'this needs the token of a superuser, used from an allowed address'
								: said.includes('S3 storage filesystem is not enabled')
									? 'S3 storage is off in the settings'
									: said.includes('another backup/restore')
										? 'a backup or restore is running, try again later'
										: said.includes('existing reference')
											? 'other collections still point to it'
											: status === 400 &&
													/^(records|logs)\.(list|count)$/.test(id)
												? 'the filter, sort or expand names something that is not there'
												: undefined,
		fields: fieldErrors(data),
	};
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	given: Loose,
) {
	const args = withId(id, given);
	const { baseUrl, key } = JSON.parse(resolved);
	const target: Target = {
		base: `${server(baseUrl)}/api`,
		headers: { Authorization: key },
		secrets: [key],
	};
	const call = (values: Loose, route: Route = routes[id]) =>
		run(id, route, target, values, problem);
	if (id === 'files.download') return download(target, args);
	if (
		/^(records\.(create|update|updateFiles)|accounts\.(create|update))$/.test(
			id,
		)
	)
		return save(id, target, args);
	if (id === 'collections.update') {
		const { options, ...rest } = args;
		return call({ ...Object(options), ...rest });
	}
	if (id === 'collections.createView') return call({ ...args, type: 'view' });
	if (id === 'records.batch') {
		// The server reads these paths from its own root.
		const requests = args.requests as Loose[];
		const names = new Set(
			requests.map(({ url }) => String(url).split('/')[3] ?? ''),
		);
		// The id of _superusers is the same on every server, so a name alone tells nothing.
		for (const { name, system } of await Promise.all(
			[...names].map(async (one) => Object(await checkToken(id, target, one))),
		))
			if (typeof name !== 'string' || system || name.startsWith('_'))
				throw new Error(
					`PocketBase ${id}: a collection of the server itself can't be changed here, see accounts.create and accounts.update. Nothing was changed.`,
				);
		return call({ requests: requests.map((one) => ({ body: {}, ...one })) });
	}
	if (id === 'records.list' || id === 'records.get')
		return read(id, target, args);
	const reply = await call(args);
	// The logos are drawings of many kilobytes.
	if (id === 'collections.listProviders' && Array.isArray(reply))
		return reply.map((one) => {
			const { logo: _, ...provider } = Object(one);
			return provider;
		});
	return reply;
}

/** Reads a route only superusers may read, so a token that has ended is found out. */
const checkToken = (id: string, target: Target, collection: string | number) =>
	run(
		id,
		{ ...routes['collections.get'], description: '' },
		target,
		{ collection },
		problem,
	);

/**
 * PocketBase serves a token that has ended as a visitor without one. Such a visitor
 * gets what the rules leave open, which looks like a whole answer. So the token is
 * checked beside every read of records.
 */
async function read(
	id: 'records.list' | 'records.get',
	target: Target,
	args: Loose,
) {
	const [known, reply] = await Promise.allSettled([
		checkToken(id, target, args.collection as string),
		run(id, routes[id], target, args, problem),
	]);
	if (known.status === 'rejected') throw known.reason;
	if (reply.status === 'rejected') throw reply.reason;
	return reply.value;
}

const ACCESS = [
	'email',
	'emailVisibility',
	'verified',
	'password',
	'passwordConfirm',
	'oldPassword',
	'tokenKey',
];
// What each type takes besides its name, here x. The server skips any other key.
// https://github.com/pocketbase/pocketbase/tree/v0.40.6/core, FindSetter in field_*.go
const MODIFIERS: Record<string, string[]> = {
	number: ['x+', 'x-'],
	select: ['+x', 'x+', 'x-'],
	relation: ['+x', 'x+', 'x-'],
	file: ['+x', 'x+', 'x-'],
	text: ['x:autogenerate'],
};
/** The field behind a key such as tags+, +tags, tags- or slug:autogenerate. */
const plain = (name: string) => name.replace(/^\+|[+-]$|:autogenerate$/g, '');

async function save(id: keyof typeof routes, target: Target, args: Loose) {
	const { collection, data, files, add, remove, ...rest } = args;
	const { type, system, name, fields } = Object(
		await checkToken(id, target, collection as string),
	);
	const refuse = (text: string): never => {
		throw new Error(`PocketBase ${id}: ${text} Nothing was changed.`);
	};
	if (!Array.isArray(fields) || typeof type !== 'string')
		return refuse('the fields of the collection could not be read.');
	const accounts = id.startsWith('accounts.');
	if (accounts && type !== 'auth')
		refuse('this collection has no accounts. Use an auth collection.');
	if (!accounts && (id === 'records.create' ? type === 'auth' : false))
		refuse('this collection holds accounts. Use accounts.create.');
	if (!accounts && system && type !== 'auth')
		refuse('this collection is kept by the server itself.');
	const known = new Map<string, string>(
		fields.map((field) => [Object(field).name, Object(field).type]),
	);
	const values = Object(data) as Loose;
	for (const key of Object.keys({
		...values,
		...Object(files),
		...Object(add),
		...Object(remove),
	}))
		if (!known.has(plain(key)))
			refuse(
				`${name} has no field ${JSON.stringify(key)}. Its fields are ${[...known.keys()].join(', ')}.`,
			);
	for (const key of Object.keys(values)) {
		const ends = MODIFIERS[known.get(plain(key)) ?? ''] ?? [];
		if (key !== plain(key) && !ends.includes(key.replace(plain(key), 'x')))
			refuse(
				`${key} does not fit the type of ${plain(key)}, and the server would skip it.`,
			);
		if (type === 'auth' && ACCESS.includes(plain(key)))
			refuse(
				`${key} decides who can sign in. Use ${accounts ? 'the field of that name beside data' : 'accounts.update'}.`,
			);
		if (id === 'records.update' && known.get(plain(key)) === 'file')
			refuse(`${key} is a file field. Use records.updateFiles.`);
	}
	const uploads: Loose = {};
	for (const [key, file] of Object.entries({
		...Object(files),
		...Object(add),
	})) {
		if (known.get(plain(key)) !== 'file') refuse(`${key} is not a file field.`);
		// These names carry the place of the record and what to return.
		if (['collection', 'id', 'fields', 'expand'].includes(plain(key)))
			refuse(`a file field named ${key} can't be set here.`);
		// With a plus the files that are there stay, where the field holds more than one.
		uploads[id === 'records.updateFiles' ? `${plain(key)}+` : key] = file;
	}
	const body: Loose = { ...values };
	for (const [key, names] of Object.entries(Object(remove))) {
		if (known.get(key) !== 'file') refuse(`${key} is not a file field.`);
		body[`${key}-`] = names;
	}
	for (const key of ACCESS)
		if (accounts && rest[key] !== undefined) {
			body[key] = rest[key];
			delete rest[key];
		}
	if (body.password !== undefined && accounts)
		body.passwordConfirm = body.password;
	const route: Route = routes[id];
	const { password } = body;
	const guarded = {
		...target,
		secrets: [...target.secrets, typeof password === 'string' ? password : ''],
	};
	if (!Object.keys(uploads).length)
		return run(id, route, guarded, { ...rest, collection, body }, problem);
	// Beside files, the other values travel as one JSON text.
	// https://github.com/pocketbase/pocketbase/blob/v0.40.6/core/event_request.go
	return run(
		id,
		{
			...route,
			whole: false,
			body: 'multipart',
			files: Object.keys(uploads),
		},
		guarded,
		{
			...rest,
			collection,
			'@jsonPayload': JSON.stringify(body),
			...uploads,
		},
		problem,
	);
}

async function download(target: Target, args: Loose) {
	// A protected field needs a token of two minutes, which only this request makes.
	const { token } = Object(
		await run(
			'files.download',
			{
				method: 'POST',
				path: '/files/token',
				riskLevel: 'read',
				description: '',
			},
			target,
			{},
			problem,
		),
	);
	if (typeof token !== 'string' || !token)
		throw new Error('PocketBase files.download: no file token came back.');
	return run(
		'files.download',
		routes['files.download'],
		{ ...target, query: { token }, secrets: [...target.secrets, token] },
		args,
		problem,
	);
}
