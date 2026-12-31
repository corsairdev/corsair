import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { apart, chosen, harmless, named, tests } from './filter';
import type { Problem, Raw, Route, Target } from './transport';
import { partly, refusal, run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw refusal('connection', 400, 'Invalid server URL');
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
		throw refusal('connection', 400, 'Invalid server URL');
	return (
		url.origin +
		url.pathname.replace(/\/(admin|api)(\/.*)?$/, '').replace(/\/+$/, '')
	);
}

function apiPath(raw = '/api') {
	const path = `/${raw.replace(/^\/+|\/+$/g, '')}`;
	if (!/^(\/[A-Za-z0-9_-][\w.-]*)*$/.test(path))
		throw refusal('connection', 400, 'Invalid path of the API');
	return path;
}

function usersCollection(raw = 'users') {
	if (!/^[A-Za-z0-9_][\w-]*$/.test(raw))
		throw refusal('connection', 400, 'Invalid collection of the user');
	return raw;
}

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;
type Query = Record<string, string>;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/^Route not found/,
		'there is no such collection or global, or the API has another path',
	],
	[
		/No files were uploaded/,
		'this collection holds files, so use files.upload',
	],
	[
		/not allowed as a JSON query value/,
		'a filter on a part of this field takes words without signs only',
	],
	[
		/cannot be queried/,
		'there is no such field to filter or sort by, or the key may not see it',
	],
	[
		/currently locked|is locked/i,
		'someone is editing it in the admin panel right now',
	],
	[
		/in the trash|trashed/i,
		'it is in the trash, so use documents.restoreFromTrash first',
	],
	[
		/bulk edit/i,
		'this collection does not allow changes to many documents at once',
	],
	[/must be unique/i, 'another document has this value already'],
	[/file.*(size|large)|limit.*reached/i, 'the file is too large for this site'],
	[
		/Invalid file type|mime ?type/i,
		'this collection does not take files of this type',
	],
];

const paths = (list: Raw) =>
	(Array.isArray(list) ? list : []).map((one) => Object(one).path);

// The body of a failed reply can be anything. `fields` are checked in Call.main before one is repeated.
function problem(status: number, body: Raw): Problem {
	const { errors, message } = Object(body);
	const {
		data,
		message: first,
		name,
	} = Object(Array.isArray(errors) ? errors[0] : undefined);
	const said = [first, message, ...reasons(data)].filter(
		(text) => typeof text === 'string',
	);
	return {
		text:
			SAYS.find(([says]) => said.some((text) => says.test(text)))?.[1] ??
			(status === 423
				? 'someone is editing it in the admin panel right now'
				: name === 'ValidationError'
					? 'a value is missing or was not accepted'
					: status === 403
						? 'the key may not do this, or it is wrong. account.getMe tells which'
						: undefined),
		// A name in a QueryError is one the site does not have.
		fields:
			name === 'QueryError'
				? []
				: [...paths(data), ...paths(Object(data).errors)],
	};
}

// A validation error lists what is wrong with each field.
const reasons = (data: Raw): Raw[] => {
	const { errors } = Object(data);
	return Array.isArray(errors) ? errors.map((one) => Object(one).message) : [];
};

/** Whether data has something at this place, such as seo.title. */
const given = (data: Raw, path: string) => {
	let at = data;
	return path.split('.').every((part) => {
		const found =
			Boolean(at) && typeof at === 'object' && Object.hasOwn(Object(at), part);
		at = Object(at)[part];
		return found;
	});
};

/** Leaves out API keys. Older versions of Payload send them along, and only people have an enableAPIKey. */
// Replies have passed no schema yet.
export function safe(raw: Raw): Raw {
	if (Array.isArray(raw)) return raw.map(safe);
	if (!raw || typeof raw !== 'object') return raw;
	const person = 'enableAPIKey' in raw;
	return Object.fromEntries(
		Object.entries(raw)
			.filter(([name]) => !(person && /^apiKey(Index)?$/.test(name)))
			.map(([name, value]) => [name, safe(value)]),
	);
}

/** What a sign-in is made of. No filter and no order may tell anything about it. */
const SIGN_IN =
	/^(password|apiKey|apiKeyIndex|hash|salt|sessions|loginAttempts|lockUntil|resetPassword.*|_verificationToken)$/;
/** What the server works out from a file itself. Given by hand, it would point to another file or fetch one. */
const OF_THE_FILE =
	/^(id|filename|mimeType|filesize|url|thumbnailURL|sizes|prefix)$/;
/** Fields of a person that hold a sign-in, or that have an argument of their own. */
const OWN =
	/^(password|email|username|apiKey|apiKeyIndex|enableAPIKey|hash|salt|sessions|loginAttempts|lockUntil|resetPassword.*|_verif.*)$/;

class Call {
	private readonly target: Target;
	/** A request that changes something was accepted. */
	changed = false;
	readonly users: string;
	readonly api: string;
	readonly site: string;

	constructor(
		resolved: string,
		private readonly id: Id,
	) {
		const {
			baseUrl,
			key,
			usersCollection: users,
			apiPath: path,
		} = JSON.parse(resolved);
		this.users = usersCollection(users ?? undefined);
		this.api = apiPath(path ?? undefined);
		this.site = server(baseUrl) + this.api;
		this.target = {
			base: this.site,
			headers: { Authorization: `${this.users} API-Key ${key}` },
			secrets: [key],
			changed: () => {
				this.changed = true;
			},
		};
	}

	/** Stops before anything has changed. */
	refuse(why: string, status = 400): never {
		throw refusal(this.id, status, `Payload ${this.id}: ${why}.`);
	}

	/** The request that does what the operation is for. */
	async main(
		args: Loose,
		query: Query = {},
		more: Partial<Route> = {},
		say = problem,
	) {
		const route: Route = { ...routes[this.id], ...more };
		let named: Raw;
		try {
			return safe(
				await run(
					this.id,
					route,
					{ ...this.target, query },
					args,
					(status, body) => {
						const { fields, ...rest } = say(status, body);
						named = fields;
						return rest;
					},
				),
			);
		} catch (error) {
			if (!(error instanceof ApiError)) throw error;
			const fields = await this.known(args, named).catch(() => []);
			throw fields.length
				? refusal(
						this.id,
						error.status,
						`${error.message} Check ${fields.join(', ')}.`,
						route.method,
						error.retryAfter,
					)
				: error;
		}
	}

	/** The names in a refusal come from outside. One is repeated when it was sent, or when the site has such a field. */
	private async known({ collection, global, body }: Loose, named: Raw) {
		const names = [...new Set(Array.isArray(named) ? named : [])]
			.filter((name): name is string => /^[A-Za-z_][\w.-]{0,95}$/.test(name))
			.slice(0, 5);
		if (names.every((name) => given(body, name))) return names;
		const there =
			global === undefined
				? (
						await this.look(
							'/{collection}',
							{ collection },
							{ limit: '1', depth: '0' },
						)
					).docs?.[0]
				: await this.look('/globals/{global}', { global }, { depth: '0' });
		const known = await Promise.all(
			names.map(
				(name) =>
					given(body, name) ||
					given(there, name) ||
					(global === undefined &&
						// The place in a list is no part of a field: tags.0.tag is tags.tag.
						this.has(
							'/{collection}/count',
							{ collection },
							name.replace(/\.\d+(?=\.|$)/g, ''),
						).catch(() => false)),
			),
		);
		return names.filter((_, i) => known[i]);
	}

	/** A look at the site before it. */
	async look(path: string, args: Loose, query: Query = {}, say = problem) {
		const route: Route = {
			method: 'GET',
			path,
			riskLevel: 'read',
			own: true,
			description: '',
		};
		return Object(
			safe(await run(this.id, route, { ...this.target, query }, args, say)),
		);
	}

	/** Whether the server can filter by these fields, which tells how a collection is set up. */
	async has(path: string, args: Loose, ...fields: string[]) {
		let unknown = false;
		const query = {
			...Object.fromEntries(
				fields.map((name) => [`where[${name}][exists]`, 'true']),
			),
			...(path === '/{collection}' && { limit: '1', depth: '0' }),
		};
		try {
			await this.look(path, args, query, (status, body) => {
				unknown = Object(Object(body).errors?.[0]).name === 'QueryError';
				return problem(status, body);
			});
			return true;
		} catch (error) {
			if (unknown) return false;
			throw error;
		}
	}

	drafts = (collection: Raw) =>
		this.has('/{collection}/count', { collection }, '_status');
	trash = (collection: Raw) =>
		this.has('/{collection}/count', { collection }, 'deletedAt');
	files = (collection: Raw) =>
		this.has(
			'/{collection}/count',
			{ collection },
			'filename',
			'mimeType',
			'filesize',
		);

	/** A new or changed document of a collection of files comes with a file, not with the address of one. */
	async noFile(collection: Raw, data: Raw) {
		const name = Object.keys(Object(data)).find((one) => OF_THE_FILE.test(one));
		if (name && (await this.files(collection)))
			this.refuse(
				`${name} comes from the file itself, so use files.upload or files.replace`,
			);
	}

	/** Stops a filter or an order that would tell what the key may not see. */
	async allowed(collection: Raw, where: Raw, sort: Raw) {
		const asked = tests(where);
		const order = String(sort ?? '')
			.split(',')
			.map((name) => name.trim().replace(/^-/, ''))
			.filter((name) => name && name !== 'id');
		for (const name of new Set([
			...asked.map(({ field }) => field),
			...order,
		])) {
			// Payload reads author__name as author.name.
			const path = name.replace(/__/g, '.').split('.');
			const at = path.findIndex((part) => SIGN_IN.test(part));
			if (at < 0) continue;
			const owner = path.slice(0, at).join('.');
			// A field of the site can have such a name as well.
			const person = owner
				? (await this.has(
						'/{collection}/count',
						{ collection },
						`${owner}.email`,
					)) ||
					(await this.has(
						'/{collection}/count',
						{ collection },
						`${owner}.username`,
					))
				: await this.people(collection);
			if (person)
				this.refuse(
					'this field is part of how someone signs in, so it is not for a filter or an order',
				);
		}
		// Before 3.88 Payload also sorts by a field it hides, but it never filters by one.
		// Old versions with SQLite cannot count by a field kept per language, so this asks for the list.
		if (
			order.length &&
			!(await this.has('/{collection}', { collection }, ...order))
		)
			this.refuse(
				'there is no such field to sort by, or the key may not see it',
			);
		const risky = asked.filter(
			({ field, test, value }) => /\.|__/.test(field) && !harmless(test, value),
		);
		for (const field of new Set(risky.map((one) => one.field))) {
			let fault = false;
			// A quotation mark alone breaks the SQL of a version that does not look at the value. Only a count
			// shows that the text is safe: without an answer, or with a refusal, the filter stays here.
			const { totalDocs } = await this.look(
				'/{collection}/count',
				{ collection },
				{ [`where[${field}][equals]`]: "'" },
				(status, body) => {
					fault = status === 500;
					return problem(status, body);
				},
			).catch((error) => {
				if (fault) return {};
				throw error;
			});
			if (typeof totalDocs !== 'number')
				this.refuse(
					'this version of Payload could run such a text as a part of its database query. Use words without signs, or update Payload to 3.97 or later',
				);
		}
	}

	/** Only a collection of people who sign in has this address. In others it is read as an id. */
	async people(collection: Raw) {
		const status = async (path: string) => {
			try {
				const { initialized } = await this.look(path, { collection });
				return typeof initialized === 'boolean';
			} catch (error) {
				if (error instanceof ApiError && [404, 500].includes(error.status))
					return error.status;
				throw error;
			}
		};
		const found = await status('/{collection}/init');
		// Older versions have a fault with an id that is no number, so with any other word as well.
		if (found === 500 && (await status('/{collection}/no-such-id')) !== 500)
			this.refuse(
				'the server had a fault when asked about this collection, so nothing was changed. Try again later',
			);
		return found === true;
	}

	/** People have a sign-in and rights, so they are changed with users.* only. */
	async documents(collection: Raw, drafts?: boolean) {
		const [people, keeps] = await Promise.all([
			this.people(collection),
			this.drafts(collection),
		]);
		if (people)
			this.refuse(
				'this collection holds people who sign in, so use users.create, users.update or users.delete',
			);
		if (drafts === true && !keeps)
			this.refuse(
				'this collection keeps no drafts, so a change shows on the site at once. Use documents.create, documents.update or versions.restore for that',
			);
		if (drafts === false && keeps)
			this.refuse(
				'this collection keeps drafts. Use documents.createDraft, documents.updateDraft or versions.restoreAsDraft, and then documents.publish',
			);
		return keeps;
	}

	/** One document by its id, found with a filter so that no other address of the site is called. */
	async one(collection: Raw, id: Raw, query: Query = {}) {
		const { docs } = await this.look(
			'/{collection}',
			{ collection },
			{
				'where[id][equals]': String(id),
				limit: '1',
				depth: '0',
				...query,
			},
		);
		const found = Array.isArray(docs) ? docs[0] : undefined;
		return found
			? Object(found)
			: this.refuse(
					'there is no such document, or the key may not see it',
					404,
				);
	}

	/**
	 * Payload saves a text for an unknown language as the main one and overwrites it. So
	 * something the site holds already has to show that it knows this language.
	 */
	async language(locale: Raw, read: (query: Query) => Promise<Raw>) {
		if (locale === undefined) return;
		const [all, main, one] = await Promise.all(
			['all', undefined, locale].map((code) =>
				read(
					plain({
						locale: code,
						'fallback-locale': 'none',
						draft: true,
						depth: 0,
					}),
				),
			),
		);
		const code = String(locale);
		const rows = steady(all, main, one);
		if (rows.some(({ read, dated }) => speaks(...read, code, dated))) return;
		this.refuse(
			rows.some(({ read }) => speaks(...read, code))
				? `it is not sure that the site has the language ${code}: without timestamps here, an edit in between cannot be ruled out. Save one text in ${code} in the admin panel first`
				: `nothing there shows that the site has the language ${code}. Check its code, or save the main language first`,
		);
	}

	/** Some documents to tell the languages of a collection by. */
	some =
		(collection: Raw, filter: Query = {}) =>
		async (query: Query) =>
			(
				await this.look(
					'/{collection}',
					{ collection },
					{
						...filter,
						...query,
						limit: '5',
						sort: '-updatedAt',
					},
				)
			).docs;

	saved(reply: Raw, given: Raw = {}) {
		const { doc } = Object(reply);
		const missing = Object.keys(Object(given)).filter(
			(name) => !(name in Object(doc)),
		);
		return { doc, ...(missing.length && { notInReply: missing }) };
	}
}

const isEmpty = (value: Raw) => value === null || value === undefined;
const alike = (a: Raw, b: Raw) => JSON.stringify(a) === JSON.stringify(b);

/** The same row in another reading. One without an id is told by its place. */
const twin = (row: Raw, i: number, others: Raw): Raw => {
	if (!Array.isArray(others)) return undefined;
	const { id } = Object(row);
	return isEmpty(id) ? others[i] : others.find((one) => Object(one).id === id);
};

/**
 * Three readings of the same records, without those that came, went or changed in between.
 * A collection without timestamps cannot show such a change, so its records are not `dated`.
 */
function steady(all: Raw, main: Raw, one: Raw) {
	const rows = (raw: Raw) => (Array.isArray(raw) ? raw : [raw]);
	return rows(all).flatMap((row, i) => {
		const others = [twin(row, i, rows(main)), twin(row, i, rows(one))] as const;
		const { updatedAt } = Object(row);
		return others.every(
			(other) => other && Object(other).updatedAt === updatedAt,
		)
			? [
					{
						read: [row, ...others] as const,
						dated: typeof updatedAt === 'string',
					},
				]
			: [];
	});
}

/**
 * Whether a record shows that the site knows a language. It was read in all of them, in the
 * main one and in this one. For an unknown language Payload gives the main text, even when
 * told not to, so what counts is a text of its own, or none where the main language has one.
 * That second sign is only as good as the proof that nobody edited in between (`dated`).
 */
export function speaks(
	all: Raw,
	main: Raw,
	one: Raw,
	locale: string,
	dated = true,
): boolean {
	if (Array.isArray(all))
		return all.some((item, i) => {
			const [text, here] = [twin(item, i, main), twin(item, i, one)];
			return (
				text !== undefined &&
				here !== undefined &&
				speaks(item, text, here, locale, dated)
			);
		});
	if (!all || typeof all !== 'object') return false;
	return Object.entries(all).some(([name, value]) => {
		if (!value || typeof value !== 'object') return false;
		const [text, here] = [Object(main)[name], Object(one)[name]];
		if (isEmpty(here)) return dated && !isEmpty(text);
		const own = Object(value)[locale];
		return (
			(!isEmpty(own) && alike(own, here)) ||
			speaks(value, text, here, locale, dated)
		);
	});
}

/** true, false, or some: a right can hold for certain records only. */
// The list of rights has passed no schema yet.
const right = (value: Raw) => {
	const { permission, where } = Object(value);
	return value === true || (permission === true && !where)
		? true
		: permission === true
			? 'some'
			: false;
};
const rights = (list: Raw, names: readonly string[]) =>
	Object.entries(Object(list)).map(([slug, may]) => ({
		slug,
		...Object.fromEntries(
			names.map((name) => [name, right(Object(may)[name])]),
		),
	}));

/** What a version is, without its text. */
// A version has passed no schema yet.
const outline = (version: Raw) => {
	const {
		id,
		parent,
		createdAt,
		updatedAt,
		latest,
		autosave,
		version: content,
	} = Object(version);
	return {
		id,
		parent,
		createdAt,
		updatedAt,
		latest,
		autosave,
		status: Object(content)._status,
	};
};

const same = (a: Raw, b: Raw) => String(a) === String(b);
const iso = () => new Date(Date.now()).toISOString();
const plain = (query: Record<string, Raw>): Query =>
	Object.fromEntries(
		Object.entries(query)
			.filter(([, value]) => value !== undefined)
			.map(([name, value]) => [name, String(value)]),
	);

export async function send(
	resolved: string,
	id: Id,
	args: Loose,
): Promise<Raw> {
	const call = new Call(resolved, id);
	try {
		return await act(call, id, args);
	} catch (error) {
		throw call.changed ? partly(error) : error;
	}
}

async function act(call: Call, id: Id, args: Loose): Promise<Raw> {
	if (id.startsWith('users.')) return people(call, id, args);
	if (id.startsWith('globals.')) return globals(call, id, args);
	if (id.startsWith('files.')) return files(call, id, args);
	const { collection, id: document, where, fields, data, depth, locale } = args;
	const filter =
		where === undefined ? {} : Object.fromEntries(named('where', apart(where)));
	switch (id) {
		case 'account.getMe': {
			const { user, collection: from } = Object(
				await call.main(
					{ users: call.users },
					{ depth: '0' },
					{ path: '/{users}/me' },
				),
			);
			// A wrong key is no fault to Payload: it answers as for a visitor.
			if (!user)
				call.refuse(
					'the credentials were not accepted. Check the key, and the collection of its user',
					401,
				);
			return { user, collection: from ?? call.users };
		}
		case 'site.listCollections': {
			const reply = Object(await call.main({}));
			// Without the two lists this is no answer of Payload.
			if (!reply.collections) return reply;
			return {
				collections: rights(reply.collections, [
					'create',
					'read',
					'update',
					'delete',
					'readVersions',
				]),
				globals: rights(reply.globals, ['read', 'update', 'readVersions']),
			};
		}
		case 'site.getCollection': {
			const { totalDocs } = Object(await call.main({ collection }));
			const [drafts, trash, holds, users] = await Promise.all([
				call.drafts(collection),
				call.trash(collection),
				call.files(collection),
				call.people(collection),
			]);
			return {
				collection,
				documents: totalDocs,
				drafts,
				trash,
				files: holds,
				users,
			};
		}
		case 'documents.find':
			await call.allowed(collection, where, args.sort);
			return call.main(
				{ ...args, depth: depth ?? 0 },
				{ ...filter, ...select(fields) },
			);
		case 'documents.get':
			return call.one(collection, document, {
				...plain({
					depth: depth ?? 0,
					draft: args.draft,
					trash: args.trash,
					locale,
				}),
				...select(fields),
			});
		case 'documents.count':
			await call.allowed(collection, where, undefined);
			return call.main(args, filter);
		case 'documents.createDraft':
		case 'documents.create': {
			const draft = id === 'documents.createDraft';
			await call.documents(collection, draft);
			await call.noFile(collection, data);
			await call.language(locale, call.some(collection));
			return call.saved(
				await call.main(
					{
						collection,
						locale,
						body: { ...Object(data), ...(draft && { _status: 'draft' }) },
					},
					{ depth: '0', ...(draft && { draft: 'true' }) },
				),
				data,
			);
		}
		case 'documents.updateDraft':
		case 'documents.update': {
			if ('id' in Object(data))
				call.refuse('the id of a document cannot change');
			const draft = id === 'documents.updateDraft';
			await call.documents(collection, draft);
			await call.noFile(collection, data);
			await call.language(locale, (query) =>
				call.one(collection, document, query),
			);
			return call.saved(
				await call.main(
					{ collection, id: document, locale, body: data },
					{ depth: '0', ...(draft && { draft: 'true' }) },
				),
				data,
			);
		}
		case 'documents.duplicate':
			await call.documents(collection, true);
			return call.saved(
				await call.main(
					{ collection, id: document },
					{ depth: '0', draft: 'true' },
				),
			);
		case 'documents.publish':
		case 'documents.unpublish': {
			if (!(await call.documents(collection)))
				call.refuse(
					'this collection keeps no drafts, so its documents are always on the site',
				);
			if (id === 'documents.publish') {
				const { updatedAt } = await call.one(collection, document, {
					draft: 'true',
				});
				unchanged(call, args.updatedAt, updatedAt);
			}
			return call.saved(
				await call.main(
					{
						collection,
						id: document,
						body: {
							_status: id === 'documents.publish' ? 'published' : 'draft',
						},
					},
					{ depth: '0' },
				),
			);
		}
		case 'documents.moveToTrash':
			await call.documents(collection);
			if (!(await call.trash(collection)))
				call.refuse(
					'this collection has no trash. documents.delete deletes for good',
				);
			return call.saved(
				await call.main(
					{ collection, id: document, body: { deletedAt: iso() } },
					{ depth: '0' },
				),
			);
		case 'documents.restoreFromTrash': {
			const keeps = await call.documents(collection);
			const { deletedAt } = await call.one(collection, document, {
				trash: 'true',
			});
			if (!deletedAt) call.refuse('this document is not in the trash');
			return call.saved(
				await call.main(
					{
						collection,
						id: document,
						body: { deletedAt: null, ...(keeps && { _status: 'draft' }) },
					},
					{ depth: '0', trash: 'true' },
				),
			);
		}
		case 'documents.delete':
			await call.documents(collection);
			return remove(call, collection, document);
		case 'documents.updateMany':
		case 'documents.deleteMany':
			return many(call, id, args);
		case 'versions.list':
			return versions(
				call,
				{ ...args, id: undefined },
				{ 'where[parent][equals]': String(document) },
			);
		case 'versions.restoreAsDraft':
		case 'versions.restore': {
			const draft = id === 'versions.restoreAsDraft';
			await call.documents(collection, draft);
			const { message: _, ...doc } = Object(
				await call.main(args, { depth: '0', ...(draft && { draft: 'true' }) }),
			);
			return { doc };
		}
		default:
			return call.main(args, { depth: '0' });
	}
}

// Field names have passed the input schema.
const select = (fields: Raw): Query =>
	Array.isArray(fields)
		? Object.fromEntries(
				chosen(
					// Only enableAPIKey tells that an apiKey is the key of a person.
					fields.flatMap((name: string) => [
						name,
						...(/(^|\.)apiKey(Index)?$/.test(name)
							? [name.replace(/apiKey(Index)?$/, 'enableAPIKey')]
							: []),
					]),
				),
			)
		: {};

/** Publishes only the draft that was read, and that the person who approves it could look up. */
function unchanged(call: Call, read: Raw, now: Raw) {
	if (isEmpty(now)) {
		// Before 3.97 a global that was never published has no date.
		if (read === undefined) return;
		call.refuse(
			'Payload gives no date for this draft, so it cannot be compared. Publish it in the admin panel',
		);
	}
	if (read === undefined)
		call.refuse(
			'give updatedAt of the draft you read, so that exactly this one is published',
		);
	if (Date.parse(String(read)) !== Date.parse(String(now)))
		call.refuse(
			'the draft changed since you read it, so nothing was published. Read it again first',
			409,
		);
}

async function remove(call: Call, collection: Raw, id: Raw) {
	const { deletedAt } = await call.one(collection, id, { trash: 'true' });
	return call.saved(
		await call.main(
			{ collection, id },
			{ depth: '0', ...(deletedAt && { trash: 'true' }) },
		),
	);
}

async function versions(call: Call, args: Loose, query: Query = {}) {
	const reply = Object(
		await call.main(
			args,
			{ ...query, sort: '-updatedAt', depth: '0' },
			{},
			(status, body) => ({
				...problem(status, body),
				...(status === 404 && {
					text: 'there is no such collection or global, or it keeps no versions',
				}),
				...(status === 500 && {
					text: 'the server had a fault. Older versions of Payload say this for a collection that keeps no versions',
				}),
			}),
		),
	);
	const { docs } = reply;
	return { ...reply, docs: Array.isArray(docs) ? docs.map(outline) : docs };
}

async function many(call: Call, id: Id, args: Loose) {
	const { collection, data, locale } = args;
	const ids: Raw[] = Array.isArray(args.ids) ? args.ids : [];
	if ('id' in Object(data)) call.refuse('the id of a document cannot change');
	const keeps = await call.documents(collection);
	await call.noFile(collection, data);
	// Alone, this test is read right by every version and database.
	const these = Object.fromEntries(named('where', { id: { in: ids } }));
	await call.language(locale, call.some(collection, these));
	const changes = id === 'documents.updateMany';
	const unclear = () =>
		new Error(
			`Payload ${id}: the answer does not show for sure what was done, so some documents may be ${changes ? 'changed' : 'deleted'}. Check the outcome before retrying.`,
		);
	/** When each of them was last saved, by id. */
	const dates = async (some: Raw[]) => {
		const { docs } = await call.look(
			'/{collection}',
			{ collection },
			{
				...Object.fromEntries(named('where', { id: { in: some } })),
				...plain({
					limit: 100,
					depth: 0,
					draft: (changes && keeps) || undefined,
				}),
				'select[updatedAt]': 'true',
			},
		);
		return Array.isArray(docs)
			? new Map(
					docs.map((one) => [String(Object(one).id), Object(one).updatedAt]),
				)
			: undefined;
	};
	const before = ids.length > 1 ? await dates(ids) : undefined;
	// Some can fail while the others are done. Payload then answers 400 with both lists.
	let split: Raw;
	let unread = false;
	const reply = Object(
		await call
			.main(
				{ collection, locale, ...(changes && { body: data }) },
				{
					...these,
					depth: '0',
					'select[updatedAt]': 'true',
					...(changes && keeps && { draft: 'true' }),
				},
				{},
				(status, body) => {
					const { docs, errors } = Object(body);
					if (status === 400 && Array.isArray(docs) && Array.isArray(errors))
						split = body;
					// Only a list of errors without documents says that none was changed.
					else if (status === 400)
						unread = docs !== undefined || !Array.isArray(errors);
					return problem(status, body);
				},
			)
			.catch((error) => {
				if (split) return split;
				throw unread ? unclear() : error;
			}),
	);
	// Without both lists nobody knows what was done, and an id would wrongly count as not found.
	if (!Array.isArray(reply.docs) || !Array.isArray(reply.errors))
		throw unclear();
	const said: Loose[] = reply.docs.map((one: Raw) => Object(one));
	if (said.some((one) => isEmpty(one.id))) throw unclear();
	const failed: { id: Raw; reason: string }[] = reply.errors.map(
		(one: Raw) => ({
			id: Object(one).id,
			reason: reason(Object(one).message),
		}),
	);
	let undone: Loose[] = [];
	if (failed.length && said.length) {
		// With Postgres one failure takes back all the others, and Payload still lists them as done.
		const now = await dates(said.map((one) => one.id)).catch(() => undefined);
		if (!now) throw unclear();
		undone = said.filter((one) => {
			const id = String(one.id);
			// Missing means deleted only when it was there before: a key can delete what it may not read.
			if (
				changes
					? !isEmpty(one.updatedAt) && now.get(id) === one.updatedAt
					: before?.has(id) && !now.has(id)
			)
				return false;
			// It is as it was before. Any other date can also come from someone who saved it since.
			if (
				before?.has(id) &&
				now.has(id) &&
				now.get(id) === before.get(id) &&
				!(changes && isEmpty(now.get(id)))
			)
				return true;
			throw unclear();
		});
	}
	const done = said.filter((one) => !undone.includes(one)).map((one) => one.id);
	failed.push(
		...undone.map((one) => ({
			id: one.id,
			reason: 'the site took it back because another one failed',
		})),
	);
	const refused = failed.map((one) => one.id);
	const known = new Set([...done, ...refused].map(String));
	return {
		[changes ? 'changed' : 'deleted']: done,
		failed,
		// A failure without an id could be any of them.
		...(!refused.some(isEmpty) && {
			notFound: ids.filter((one) => !known.has(String(one))),
		}),
	};
}

// The text of a failure can repeat what is in the document, so only a list of field names goes on.
const reason = (message: Raw) =>
	/^The following fields? (is|are) invalid: [\w .,>()-]{1,300}$/.test(
		String(message),
	)
		? String(message)
		: 'the site refused it';

async function globals(call: Call, id: Id, args: Loose) {
	const { global, data, locale, depth, fields } = args;
	/** Globals without versions have no list of them. */
	const keeps = async () => {
		try {
			return await call.has(
				'/globals/{global}/versions',
				{ global },
				'version._status',
			);
		} catch (error) {
			if (error instanceof ApiError && error.status === 404) return false;
			throw error;
		}
	};
	const body = (reply: Raw, given: Raw = {}) => {
		const { result } = Object(reply);
		const missing = Object.keys(Object(given)).filter(
			(name) => !(name in Object(result)),
		);
		return { global: result, ...(missing.length && { notInReply: missing }) };
	};
	const drafts = (wanted: boolean, found: boolean) => {
		if (wanted && !found)
			call.refuse(
				'this global keeps no drafts, so a change shows on the site at once. Use globals.update for that',
			);
		if (!wanted && found)
			call.refuse(
				'this global keeps drafts. Use globals.updateDraft, then globals.publish',
			);
	};
	switch (id) {
		case 'globals.get':
			return call.main({ ...args, depth: depth ?? 0 }, select(fields));
		case 'globals.listVersions':
			return versions(call, args);
		case 'globals.updateDraft':
		case 'globals.update': {
			const draft = id === 'globals.updateDraft';
			drafts(draft, await keeps());
			await call.language(locale, (query) =>
				call.look('/globals/{global}', { global }, query),
			);
			return body(
				await call.main(
					{ global, locale, body: data },
					{ depth: '0', ...(draft && { draft: 'true' }) },
				),
				data,
			);
		}
		case 'globals.publish': {
			drafts(true, await keeps());
			const { updatedAt } = await call.look(
				'/globals/{global}',
				{ global },
				{ draft: 'true', depth: '0' },
			);
			unchanged(call, args.updatedAt, updatedAt);
			return body(
				await call.main(
					{ global, body: { _status: 'published' } },
					{ depth: '0' },
				),
			);
		}
		case 'globals.restoreVersion': {
			// Asked for a draft, Payload would still write the version into the live record.
			const { version } = await call.look(routes[id].path, args, {
				depth: '0',
			});
			if (Object(version)._status === 'draft')
				call.refuse(
					'this version was a draft, and Payload would put it in place of the published one. Read it with globals.getVersion and save what you need with globals.updateDraft',
				);
			const { doc } = Object(await call.main(args, { depth: '0' }));
			return { version: doc };
		}
		default:
			return call.main(args, { depth: '0' });
	}
}

async function files(call: Call, id: Id, args: Loose) {
	const { collection, id: document, file, data, locale, size } = args;
	if (id === 'files.download') {
		const found = await call.one(collection, document);
		const picture =
			size === undefined ? found : Object(Object(found.sizes)[String(size)]);
		if (typeof picture.filename !== 'string')
			call.refuse(
				size === undefined
					? 'this document has no file'
					: 'there is no picture of this size. See sizes in documents.get',
				404,
			);
		const folder = `${call.api}/${collection}/file/`;
		let url: URL | undefined;
		try {
			url = new URL(String(picture.url), 'https://site.invalid');
		} catch {}
		const name = url?.pathname.slice(
			url.pathname.lastIndexOf(folder) + folder.length,
		);
		// The key goes to Payload only, never to where else the file may be.
		if (
			!url?.pathname.includes(folder) ||
			!name ||
			/^\.{1,2}$|\/|%2f|%5c/i.test(name)
		)
			call.refuse(
				'Payload does not hand out this file itself. Its address is url in documents.get',
			);
		const prefix = url!.searchParams.get('prefix');
		return call.main({ collection }, prefix ? { prefix } : {}, {
			path: `/{collection}/file/${name}`,
		});
	}
	const [holds, keeps] = await Promise.all([
		call.files(collection),
		call.documents(collection),
	]);
	if (!holds) call.refuse('this collection holds no files');
	if (id === 'files.replace') {
		if (keeps)
			call.refuse(
				'this collection keeps drafts, and the old file would be gone from the site at once. Use files.upload for a new document',
			);
		// Payload reads the id from the address, so this also makes sure it is there.
		await call.one(collection, document);
	}
	const more = Object(data);
	const taken = Object.keys(more).find((name) => OF_THE_FILE.test(name));
	if (taken) call.refuse(`${taken} comes from the file itself`);
	await call.language(
		locale,
		id === 'files.replace'
			? (query) => call.one(collection, document, query)
			: call.some(collection),
	);
	return call.saved(
		await call.main(
			{
				collection,
				id: document,
				locale,
				file,
				...(data !== undefined && {
					_payload: JSON.stringify({
						...more,
						...(keeps && { _status: 'draft' }),
					}),
				}),
			},
			{ depth: '0', ...(keeps && { draft: 'true' }) },
		),
		data,
	);
}

const turns = new Map<string, Promise<void>>();

/** One after the other: two at once would both see that somebody else is left. */
async function inTurn<T>(place: string, work: () => Promise<T>): Promise<T> {
	const mine = (turns.get(place) ?? Promise.resolve()).then(work);
	const ended = mine.then(
		() => undefined,
		() => undefined,
	);
	turns.set(place, ended);
	try {
		return await mine;
	} finally {
		if (turns.get(place) === ended) turns.delete(place);
	}
}

async function people(call: Call, id: Id, args: Loose) {
	const { id: person, email, username, password, data } = args;
	const { collection = call.users } = args;
	if (!(await call.people(collection)))
		call.refuse('nobody signs in with this collection, so use documents.*');
	const taken = Object.keys(Object(data)).find(
		(name) => name === 'id' || OWN.test(name),
	);
	if (taken) call.refuse(`${taken} cannot be set in data`);
	if (id === 'users.create' && email === undefined && username === undefined)
		call.refuse('give email or username');
	const body = { ...Object(data), email, username, password };
	if (id === 'users.create')
		return call.saved(
			await call.main({ collection, body }, { depth: '0' }),
			data,
		);
	const { user } = await call.look(
		'/{users}/me',
		{ users: call.users },
		{ depth: '0' },
	);
	if (!user) call.refuse('the credentials were not accepted', 401);
	if (collection === call.users && same(Object(user).id, person))
		call.refuse(
			'this is the user of the connection, so change it in Payload itself',
		);
	if (id === 'users.update')
		return call.saved(
			await call.main({ collection, id: person, body }, { depth: '0' }),
			data,
		);
	return inTurn(`${call.site}/${collection}`, async () => {
		const { docs } = await call.look(
			'/{collection}',
			{ collection },
			{ limit: '2', depth: '0', 'select[updatedAt]': 'true' },
		);
		// Nobody left means that the next visitor makes the first account, without a sign-in.
		if (
			!Array.isArray(docs) ||
			docs.every((one) => same(Object(one).id, person))
		)
			call.refuse(
				'this is the only person the key sees in this collection. Without anyone in it, Payload lets every visitor make the first account',
			);
		return remove(call, collection, person);
	});
}
