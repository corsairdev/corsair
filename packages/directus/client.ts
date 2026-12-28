import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { hides, uses } from './filter';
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
		url.origin + url.pathname.replace(/\/admin(\/.*)?$/, '').replace(/\/+$/, '')
	);
}

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;
type Query = Record<string, string>;

/** The types of field a search of Directus looks into. */
const SEARCHED = /^(string|text|integer|bigInteger|float|decimal|uuid)$/;
/** What Directus shows in place of a hidden value. */
const STARS = '**********';

const CODES: Record<string, string> = {
	FORBIDDEN:
		'there is no such collection, field or record, or the token may not do this. Directus does not tell which',
	INVALID_CREDENTIALS:
		'the credentials were not accepted. Check the token of the user',
	TOKEN_EXPIRED:
		'the credentials were not accepted: this token has expired. Use the static token of a user',
	INVALID_QUERY:
		'the filter, sort or grouping was not understood: a test may not fit the type of the field, or the field is a hidden one',
	RECORD_NOT_UNIQUE: 'another record has this value already',
	INVALID_FOREIGN_KEY:
		'it points to a record that does not exist, or other records still need this one',
	FAILED_VALIDATION: 'a value is missing or was not accepted',
	NOT_NULL_VIOLATION: 'a value is missing',
	CONTAINS_NULL_VALUES: 'some items have no value in this field',
	VALUE_TOO_LONG: 'a value is too long for its field',
	VALUE_OUT_OF_RANGE: 'a number is too large for its field',
	RESOURCE_RESTRICTED:
		'the plan or licence of this Directus does not cover this',
	LIMIT_EXCEEDED: 'a limit of the plan or licence of this Directus is reached',
	VERSION_HASH_MISMATCH:
		'the item changed since versions.compare, so nothing was changed. Compare again first',
	REQUESTS_EXCEEDED: 'too many requests, wait before the next one',
	CONTENT_TOO_LARGE: 'the file is too large for this server',
	UNSUPPORTED_MEDIA_TYPE: 'this file type is not accepted',
};

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/Main item has changed/,
		'the item changed since versions.compare, so nothing was changed. Compare again first',
	],
	[/Versioning is not enabled/, 'this collection has no content versioning'],
	[
		/^Version .* already exists/,
		'the item has a version with this key already. See versions.list',
	],
	[/already exists/, 'there is one with this name already'],
	[/No changes to promote/, 'this version holds no changes'],
	[/admin/i, 'at least one active administrator has to stay'],
	[/invalid content type/i, 'this file type is not accepted'],
	[/password/i, 'the password does not follow the rules of this server'],
];

// The body of a failed reply can be anything. `fields` are checked in Call.main before one is repeated.
function problem(_: number, body: Raw): Problem {
	const { errors } = Object(body);
	const all = Array.isArray(errors) ? errors.map(Object) : [];
	const { message, extensions } = Object(all[0]);
	const { code, reason } = Object(extensions);
	const said = [reason, message].filter((text) => typeof text === 'string');
	return {
		code,
		text: [
			'INVALID_PAYLOAD',
			'UNPROCESSABLE_CONTENT',
			'SERVICE_UNAVAILABLE',
		].includes(String(code))
			? SAYS.find(([says]) => said.some((text) => says.test(text)))?.[1]
			: CODES[String(code)],
		fields: [
			...all.map((one) => Object(one.extensions).field),
			// Names the server puts in quotes, such as an unknown field.
			...said.flatMap((text) => {
				const names = /field(?:s|\(s\))? ((?:"[\w-]+"(?:, )?)+)/.exec(
					text,
				)?.[1];
				return names ? names.replaceAll('"', '').split(', ') : [];
			}),
		].filter((name, i, list) => list.indexOf(name) === i),
	};
}

type Field = {
	name: string;
	type?: string;
	special: readonly string[];
	primary: boolean;
	alias: boolean;
	// The default can be any value of the field.
	initial: Raw;
	/** The values people choose from. */
	choices: readonly string[];
};
type Relation = {
	from: string;
	field: string;
	to?: string;
	/** The field on the other side that lists these records. */
	list?: string;
	/** Set where the records only tie two others together. */
	junction: boolean;
	any?: readonly string[];
};
/** How a collection is built. Parts the token may not read are left out. */
type Setup = {
	// What the server keeps about a collection, looked up by name.
	meta?: Loose;
	fields?: readonly Field[];
	relations?: readonly Relation[];
};

class Call {
	private readonly target: Target;
	/** A request that changes something was accepted. */
	changed = false;
	/** Set where hidden values would be kept as plain text. */
	open = false;
	/** The collection of the item, where the arguments don't say it. */
	from?: string;
	private links?: Promise<Relation[] | undefined>;
	private whole?: Promise<boolean>;
	private readonly built = new Map<string, Promise<Field[] | undefined>>();

	constructor(
		resolved: string,
		private readonly id: Id,
	) {
		const { baseUrl, key } = JSON.parse(resolved);
		this.target = {
			base: server(baseUrl),
			headers: { Authorization: `Bearer ${key}` },
			secrets: [key],
			changed: () => {
				this.changed = true;
			},
		};
	}

	/** Stops before anything has changed. */
	refuse(why: string, status = 400): never {
		throw refusal(this.id, status, `Directus ${this.id}: ${why}.`);
	}

	/** The request that does what the operation is for. A finished change can have an empty answer. */
	async main(args: Loose, query: Query = {}, more: Partial<Route> = {}) {
		const route: Route = { ...routes[this.id], ...more };
		let named: Raw;
		const raw = await run(
			this.id,
			route,
			{ ...this.target, query },
			args,
			(status, body) => {
				const { fields, ...rest } = problem(status, body);
				named = fields;
				return rest;
			},
		).catch(async (error) => {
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
		});
		const reply = Object(raw);
		// Every other answer of Directus has its records in data.
		if (
			route.empty &&
			!route.reply &&
			!('data' in reply) &&
			(Object(raw) !== raw ? raw !== null : Object.keys(reply).length)
		)
			throw new Error(
				`Directus accepted ${this.id}, but its reply has a shape that is not known. Check the outcome before retrying.`,
			);
		return {
			data: reply.data as Raw,
			total: Object(reply.meta).filter_count as Raw,
			reply: raw,
		};
	}

	/** The names in a refusal come from outside. Only those of fields the collection has are repeated. */
	private async known({ collection }: Loose, named: Raw) {
		const names = Array.isArray(named)
			? named.filter((name) => name !== undefined)
			: [];
		if (!names.length) return [];
		const own = {
			users: 'directus_users',
			files: 'directus_files',
			folders: 'directus_folders',
		}[this.id.split('.')[0]!];
		const fields = await this.fields(collection ?? own ?? this.from);
		return names
			.filter((name) => fields?.some((field) => field.name === name))
			.slice(0, 5);
	}

	/** A look at the server before it. */
	async look(
		path: string,
		args: Loose,
		query: Query = {},
		visitor = false,
	): Promise<Raw> {
		const route: Route = {
			method: 'GET',
			path,
			riskLevel: 'read',
			description: '',
		};
		const target = { ...this.target, query, ...(visitor && { headers: {} }) };
		return Object(await run(this.id, route, target, args, problem)).data;
	}

	/** Nothing where the token may not look. */
	async may<T>(asked: Promise<T>): Promise<T | undefined> {
		try {
			return await asked;
		} catch (error) {
			if (error instanceof ApiError && error.status === 403) return undefined;
			throw error;
		}
	}
	glance(path: string, args: Loose, query: Query = {}, visitor = false) {
		return this.may(this.look(path, args, query, visitor));
	}

	/**
	 * A whole list. A server can have a highest number of records for each answer (QUERY_LIMIT_MAX),
	 * which also holds for a limit of -1.
	 */
	async all(path: string, query: Record<string, Raw>): Promise<Loose[]> {
		const route: Route = {
			method: 'GET',
			path,
			riskLevel: 'read',
			description: '',
		};
		const found: Loose[] = [];
		for (;;) {
			const more = plain({
				sort: 'id',
				...query,
				limit: -1,
				offset: found.length || undefined,
				meta: 'filter_count',
			});
			const { data, meta } = Object(
				await run(this.id, route, { ...this.target, query: more }, {}, problem),
			);
			const next = list(data).map(Object);
			found.push(...next);
			if (!(Number(Object(meta).filter_count) > found.length)) return found;
			if (!next.length)
				this.refuse(
					'Directus gave only a part of a list that is needed whole, so nothing was changed. Try again',
					502,
				);
		}
	}

	/** Stops where the token may not see enough to tell. */
	blind(what: string): never {
		return this.refuse(
			`the token may not see how this collection is built, so ${what}. Give its policy app access`,
		);
	}

	/** Whether somebody who is not signed in may read the collection. */
	async public(collection: Raw) {
		const seen = await this.glance(
			'/items/{collection}',
			{ collection },
			{ limit: '0' },
			true,
		);
		return seen !== undefined;
	}

	/** Whether the token sees every rule there is. Directus leaves out the ones it may not see, without a word. */
	async sees(
		parts: Record<string, readonly string[]> = {
			directus_access: ['role', 'user', 'policy'],
			directus_policies: ['admin_access', 'permissions'],
			directus_permissions: ['collection', 'action', 'permissions'],
		},
	) {
		const mine = Object(await this.glance('/permissions/me', {}));
		return Object.entries(parts).every(([name, needed]) => {
			const { access, fields } = Object(Object(mine[name]).read);
			return (
				access === 'full' &&
				Array.isArray(fields) &&
				(fields.includes('*') || needed.every((one) => fields.includes(one)))
			);
		});
	}

	/**
	 * Whether visitors are kept away from drafts. The word for a draft in the status field says
	 * what is meant, but only the rules for visitors do it. Drafts that visitors do not get prove
	 * nothing about another one: a rule can look at any field.
	 */
	async kept(collection: Raw, status: string, draft: Raw) {
		if (!(await this.sees())) return undefined;
		const rules = await this.glance(
			'/access',
			{},
			plain({
				filter: { role: { _null: true }, user: { _null: true } },
				fields:
					'policy.admin_access,policy.permissions.collection,policy.permissions.action,policy.permissions.permissions',
				// A list inside a record stops at 100 otherwise.
				deep: {
					policy: {
						permissions: {
							_filter: {
								collection: { _eq: collection },
								action: { _eq: 'read' },
							},
							_limit: -1,
						},
					},
				},
				limit: -1,
			}),
		);
		const policies = list(rules).map((one) => Object(Object(one).policy));
		if (policies.some((one) => one.admin_access === true)) return false;
		const all = policies
			.flatMap((one) => list(one.permissions))
			.map(Object)
			.filter((one) => one.collection === collection && one.action === 'read');
		// Visitors may read the collection, so there is a rule. Without one, not all of them came.
		return all.length
			? all.every((one) => hides(one.permissions, status, draft))
			: undefined;
	}

	/** Whether the policies in these entries make an administrator. Undefined where that cannot be told. */
	async admits(entries: Raw) {
		const given = Array.isArray(entries)
			? entries.map((one) => Object(Object(one).policy).admin_access)
			: [undefined];
		if (given.includes(true)) return true;
		this.whole ??= this.sees({
			directus_access: ['role', 'user', 'policy'],
			directus_policies: ['admin_access'],
		});
		return given.every((one) => one === false) && (await this.whole)
			? false
			: undefined;
	}

	/**
	 * Refuses names of hidden values. Directus shows stars for them, but not everywhere: their order
	 * tells what they are next to a record of one's own, and older servers work out the smallest one.
	 */
	async shown(
		path: string,
		args: Loose,
		names: readonly string[],
		what: string,
	) {
		if (!names.length) return;
		// A comparison with nothing fits every type, and Directus refuses it for a hidden value.
		const tests = [...new Set(names)].map((name) =>
			name
				.split('.')
				.reduceRight<Raw>((inner, part) => ({ [part]: inner }), { _eq: null }),
		);
		await this.look(path, args, {
			filter: JSON.stringify({ _and: tests }),
			limit: '0',
		}).catch((error) => {
			if (!(error instanceof ApiError) || error.status !== 400) throw error;
			this.refuse(
				`${what} takes no hidden values and no lists or objects, and one of these fields holds that`,
			);
		});
	}

	/** Older servers search in hidden values and in fields the token may not read, and the number of matches gives them away. */
	async searchable(collection: Raw) {
		const { version } = Object(await this.glance('/server/info', {}));
		const [major = 0, minor = 0] = String(version ?? '')
			.split('.')
			.map(Number);
		if (major > 11 || (major === 11 && minor >= 17)) return;
		const [fields, mine] = await Promise.all([
			this.fields(collection),
			this.glance('/permissions/me', {}),
		]);
		const { fields: read } = Object(
			Object(Object(mine)[String(collection)]).read,
		);
		if (
			!fields ||
			fields.some(
				(field) => hidden(field) && SEARCHED.test(String(field.type)),
			) ||
			!list(read).includes('*')
		)
			this.refuse(
				'before Directus 11.17 a search can look into hidden values, and this collection may have some. Use where with _icontains, or update Directus',
			);
	}

	/** Refuses to take fields away that a rule for reading or saving needs. Directus then answers every request the rule is for with an error. */
	async ruled(gone: readonly (readonly [collection: Raw, field: Raw])[]) {
		if (!gone.length) return;
		const [found, links] = await Promise.all([
			this.look(
				'/permissions',
				{},
				{ fields: 'collection,permissions,validation', limit: '-1' },
			),
			this.relations(),
		]);
		/** Where a field leads. */
		const leads = (from: string, name: string) =>
			links?.find((link) => link.from === from && link.field === name)?.to ??
			links?.find((link) => link.to === from && link.list === name)?.from;
		if (
			list(found)
				.map(Object)
				.some((rule) =>
					gone.some(([collection, field]) =>
						[rule.permissions, rule.validation].some((part) =>
							uses(
								part,
								[String(collection), String(field)],
								leads,
								rule.collection,
							),
						),
					),
				)
		)
			this.refuse(
				'a rule of a policy uses this field or a link to it, and without it Directus refuses what the rule is for, also to visitors. Change the rule in Directus first',
			);
	}

	/** Takes the token out of a text that comes from outside. */
	cover(text: string) {
		return this.target.secrets.reduce(
			(rest, secret) =>
				[secret, JSON.stringify(secret).slice(1, -1)].reduce(
					(part, one) => part.replaceAll(one, STARS),
					rest,
				),
			text,
		);
	}

	fields(collection: Raw): Promise<Field[] | undefined> {
		const known = this.built.get(String(collection));
		if (known) return known;
		const asked = this.glance('/fields/{collection}', { collection }).then(
			(found) => (Array.isArray(found) ? found.map(described) : undefined),
		);
		this.built.set(String(collection), asked);
		return asked;
	}

	relations(): Promise<Relation[] | undefined> {
		this.links ??= this.glance('/relations', {}).then((found) =>
			Array.isArray(found) ? found.map(related) : undefined,
		);
		return this.links;
	}

	/**
	 * Stars in place of every hidden value, also in linked records. Directus hides them in an item,
	 * but a version and a saved state keep them, on some servers as they were typed.
	 */
	// Records have passed no schema yet.
	async veil(
		from: readonly string[],
		record: Raw,
		model: Raw = {},
	): Promise<Raw> {
		if (!record || typeof record !== 'object') return record;
		if (Array.isArray(record))
			return Promise.all(record.map((one) => this.veil(from, one)));
		const each = await Promise.all(
			from.map((collection) => this.fields(collection)),
		);
		if (!each.length || each.includes(undefined)) return STARS;
		const known = each.flatMap((fields) => fields ?? []);
		const cover = async (name: string, value: Raw): Promise<Raw> => {
			if (value === null) return value;
			const fields = known.filter((one) => one.name === name);
			// A field that is gone, or that the token may not see, could be a hidden one.
			if (
				!fields.length ||
				fields.some(hidden) ||
				Object(model)[name] === STARS
			)
				return STARS;
			if (typeof value !== 'object') return value;
			const links = (await this.relations()) ?? [];
			const one = links.find(
				(link) => from.includes(link.from) && link.field === name,
			);
			if (one) return this.veil(one.to ? [one.to] : (one.any ?? []), value);
			const many = links.find(
				(link) => from.includes(String(link.to)) && link.list === name,
			);
			if (!many) return fields.some((field) => field.alias) ? STARS : value;
			if (Array.isArray(value)) return this.veil([many.from], value);
			// A change to a list has its records in create, update and delete.
			return Object.fromEntries(
				await Promise.all(
					Object.entries(value).map(async ([part, records]) => [
						part,
						await this.veil([many.from], records),
					]),
				),
			);
		};
		return Object.fromEntries(
			await Promise.all(
				Object.entries(record).map(async ([name, value]) => [
					name,
					await cover(name, value),
				]),
			),
		);
	}

	/** What a write gives back, as a read shows it. Where the token may not see the fields, Directus alone hides them, as in items.get. */
	async told(collection: Raw, record: Raw = null) {
		return guarded(
			(await this.fields(collection))
				? await this.veil([String(collection)], record)
				: record,
		);
	}

	/** The same for a whole version or saved state. */
	async covered(
		collection: string,
		...records: readonly [record: Raw, model?: Raw][]
	) {
		if (!(await this.fields(collection)))
			this.blind('hidden values cannot be told from the others');
		return Promise.all(
			records.map(([record, model]) => this.veil([collection], record, model)),
		);
	}

	async setup(collection: Raw): Promise<Setup> {
		const [about, fields, relations] = await Promise.all([
			this.glance('/collections/{collection}', { collection }),
			this.fields(collection),
			this.relations(),
		]);
		return {
			meta: about === undefined ? undefined : Object(Object(about).meta),
			fields,
			relations,
		};
	}

	/** An item as it is now. Directus answers "done" for a change to an item that is not there. */
	async item(collection: Raw, id: Raw, query: Query = {}) {
		const found = await this.look(
			'/items/{collection}/{id}',
			{ collection, id },
			query,
		);
		return found && typeof found === 'object'
			? Object(found)
			: this.refuse('there is no such item, or the token may not see it', 404);
	}

	/** Makes sure that all of them are there. */
	async items(collection: Raw, ids: readonly Raw[]) {
		const texts = ids.map(String);
		if (new Set(texts).size < texts.length) this.refuse('an id is given twice');
		const key = (await this.key(collection)) ?? 'id';
		const found = await this.look(
			'/items/{collection}',
			{ collection },
			{
				filter: JSON.stringify({ [key]: { _in: ids } }),
				fields: key,
				limit: String(ids.length),
			},
		);
		if (!Array.isArray(found))
			this.refuse(
				'this collection holds a single item, so use singletons.get and singletons.update',
			);
		const have = new Set(
			(found as Raw[]).map((one) => String(Object(one)[key])),
		);
		const missing = texts.filter((id) => !have.has(id));
		if (missing.length)
			this.refuse(
				`nothing changed, because these items are not there or the token may not see them: ${missing.slice(0, 10).join(', ')}`,
				404,
			);
	}

	async key(collection: Raw) {
		return (await this.fields(collection))?.find((field) => field.primary)
			?.name;
	}

	/** Everything that has to hold before an item is saved. Gives what to send. */
	async check(
		collection: Raw,
		setup: Setup,
		data: Raw,
		changes: boolean,
		live?: string,
	) {
		if (setup.meta?.singleton)
			this.refuse(
				'this collection holds a single item, so use singletons.get and singletons.update',
			);
		return this.values(collection, setup, data, changes, live);
	}

	/**
	 * Directus drops names it does not know, saves stars over a hidden value, and lets nested
	 * records create users, change other records or delete the ones that are left out. None of
	 * that is meant by a plain save.
	 */
	async values(
		collection: Raw,
		setup: Setup,
		data: Raw,
		changes: boolean,
		live?: string,
	): Promise<Loose> {
		const sent: Loose = { ...Object(data) };
		const { fields, relations } = setup;
		const blind = () => this.blind('lists and objects are refused');
		if (this.open && !fields) this.blind('a hidden value cannot be told');
		for (const [name, value] of Object.entries(Object(data))) {
			const field = fields?.find((one) => one.name === name);
			if (fields && !field)
				this.refuse(
					`${collection} has no field for one of the names given. See collections.get`,
				);
			if (field?.primary && changes)
				this.refuse('the id of an item cannot change');
			if (value === STARS && (!field || hidden(field)))
				this.refuse(
					`${name} holds the stars Directus shows for a hidden value. Leave it out to keep the value`,
				);
			// Everyone who sees the version could read it.
			if (this.open && field && hidden(field))
				this.refuse(
					`${name} is a hidden value, and a version would show it. Change it with items.updateLive`,
				);
			const complex = value !== null && typeof value === 'object';
			const one = relations?.find(
				(link) => link.from === collection && link.field === name,
			);
			const many = relations?.find(
				(link) => link.to === collection && link.list === name,
			);
			if (one) {
				if (complex)
					this.refuse(
						`${name} links to a record, so give its id. A new one is made with items.create first`,
					);
				continue;
			}
			if (!many) {
				if (!complex) {
					if (field?.alias) this.refuse(`${name} holds no value of its own`);
					continue;
				}
				if (!fields || !relations) blind();
				if (!/^(json|csv|geometry.*)$/.test(String(field?.type)))
					this.refuse(`${name} does not take a list or an object`);
				continue;
			}
			if (!fields) blind();
			const added = changes ? Object(value).create : value;
			if (
				!Array.isArray(added) ||
				!added.every(
					(record) => Object(record) === record && !Array.isArray(record),
				) ||
				(changes && Object.keys(Object(value)).length > 1)
			)
				this.refuse(
					changes
						? `${name} takes additions only, as {"create":[{…}]}. A plain list would replace what is there. Change or delete the others in ${many.from}`
						: `${name} takes new records as objects. A number there is the id of a record of ${many.from}, which would be taken away from where it is`,
				);
			if (/^directus_/i.test(many.from))
				this.refuse(`${name} belongs to Directus itself`);
			const inner = { ...(await this.setup(many.from)), relations };
			const key = inner.fields?.find((one) => one.primary)?.name;
			if (!key) blind();
			const records: Loose[] = [];
			for (const record of added as Raw[]) {
				if (key! in Object(record))
					this.refuse(
						`a record in ${name} has an id, so it would change one that is there. Leave out ${key}`,
					);
				if (many.field in Object(record))
					this.refuse(`${many.field} in ${name} is filled in by itself`);
				records.push(await this.values(many.from, inner, record, false, live));
			}
			const draft =
				live && !many.junction
					? await this.quiet(many.from, inner, records, live)
					: {};
			const whole = records.map((record) => ({ ...draft, ...record }));
			sent[name] = changes ? { create: whole } : whole;
		}
		return sent;
	}

	/**
	 * Refuses a save that a site could show. Many sites read Directus with a token of their own, so
	 * the status field decides, also where visitors may not read the collection. Gives the status to
	 * send along: a policy can have presets, and Directus puts those into whatever is left out.
	 */
	async quiet(
		collection: Raw,
		setup: Setup,
		items: readonly Raw[],
		live: string,
		saved = false,
	): Promise<Loose> {
		if (!setup.meta)
			this.refuse(
				`there is no such collection, or the token may not see how it is built and whether a site shows this. Use ${live}, or give its policy app access`,
			);
		const { archive_field: status, unarchive_value: draft } = setup.meta;
		// A field for the status that Directus was never told about counts as well.
		const name = String(
			status ??
				setup.fields?.find(
					(field) =>
						field.name === 'status' &&
						field.choices.some((choice) => /publi|live/i.test(choice)),
				)?.name ??
				'',
		);
		// A switch such as archived: false is no word for a draft.
		const drafts =
			status &&
			draft !== null &&
			draft !== undefined &&
			!/publi|active|live|true|false|1|^0$/i.test(String(draft));
		const initial = saved
			? undefined
			: setup.fields?.find((field) => field.name === name)?.initial;
		const states = items.map((item) =>
			String(name in Object(item) ? Object(item)[name] : initial),
		);
		if (drafts && states.some((state) => state !== String(draft)))
			this.refuse(
				`${collection} has drafts, so only items with ${name} ${draft} are saved here. Use ${live} for the others`,
			);
		if (!drafts && name)
			this.refuse(
				`${name} can decide what a site shows, and Directus knows no value in it for drafts of ${collection}. Use ${live}`,
			);
		const stays = drafts
			? await this.stays(
					collection,
					saved ? 'update' : 'create',
					name,
					draft,
					live,
				)
			: {};
		if (!(await this.public(collection))) return stays;
		if (!drafts)
			this.refuse(
				`visitors may read ${collection}, and it has no status field with a value for drafts, so this would show at once. Use ${live}`,
			);
		const kept = await this.kept(collection, name, draft);
		if (!kept)
			this.refuse(
				kept === false
					? `visitors may read ${collection} with its drafts, so this would show at once. Use ${live}`
					: `the token may not see the rules for visitors of ${collection}. Use ${live}, or give it full read access to directus_access, directus_policies and directus_permissions`,
			);
		return stays;
	}

	/** The status of a draft, as it goes along with a save. A token that may not set it only gets by where no preset does. */
	private async stays(
		collection: Raw,
		action: string,
		name: string,
		draft: Raw,
		live: string,
	): Promise<Loose> {
		const mine = Object(await this.glance('/permissions/me', {}));
		const { fields, presets } = Object(
			Object(mine[String(collection)])[action],
		);
		if (!Array.isArray(fields) || fields.includes('*') || fields.includes(name))
			return { [name]: draft };
		const preset = Object(presets)[name];
		if (preset !== undefined && preset !== draft)
			this.refuse(
				`the token may not set ${name} in ${collection}, and its policy fills in another value than ${draft}, so this could show at once. Use ${live}`,
			);
		return {};
	}
}

// Replies of the server have passed no schema yet.
const described = (raw: Raw): Field => {
	const { field, type, meta, schema } = Object(raw);
	const { special, options } = Object(meta);
	return {
		name: String(field),
		type,
		special: Array.isArray(special) ? special : [],
		primary: Object(schema).is_primary_key === true,
		alias: type === 'alias',
		initial: Object(schema).default_value,
		choices: list(Object(options).choices).map((one) =>
			String(Object(one).value ?? one),
		),
	};
};
const related = (raw: Raw): Relation => {
	const { collection, field, related_collection, meta } = Object(raw);
	return {
		from: String(collection),
		field: String(field),
		to: related_collection ?? undefined,
		list: Object(meta).one_field ?? undefined,
		junction: Boolean(Object(meta).junction_field),
		any: Object(meta).one_allowed_collections ?? undefined,
	};
};
const hidden = (field: Field) =>
	field.type === 'hash' ||
	field.special.some((kind) => ['conceal', 'hash', 'encrypt'].includes(kind));

/** Adds the empty parts of a change to a list. Older servers cannot read a version without them. */
// Checked by `values` before.
function whole(collection: Raw, { relations }: Setup, data: Raw) {
	const lists = new Set(
		relations
			?.filter((link) => link.to === collection)
			.map((link) => link.list),
	);
	return Object.fromEntries(
		Object.entries(Object(data)).map(([name, value]) => [
			name,
			lists.has(name) ? { update: [], delete: [], ...Object(value) } : value,
		]),
	);
}

/**
 * Names that did not come back. Directus drops one it does not know without a word, which shows
 * beforehand only where the token may see how the collection is built.
 */
function dropped(setup: Setup, sent: readonly Raw[], saved: Raw) {
	const back = Object(Array.isArray(saved) ? saved[0] : saved);
	if (setup.fields || !Object.keys(back).length) return {};
	const names = [
		...new Set(sent.flatMap((one) => Object.keys(Object(one)))),
	].filter((name) => !(name in back));
	return names.length ? { notInReply: names } : {};
}

/** The keys a user signs in with at another service. Directus shows them to administrators in linked users. */
// Records can hold linked records at any depth.
function guarded(record: Raw, nested = false): Raw {
	if (Array.isArray(record)) return record.map((one) => guarded(one, nested));
	if (!record || typeof record !== 'object') return record;
	return Object.fromEntries(
		Object.entries(record).map(([name, value]) => [
			name,
			nested && name === 'auth_data' && value !== null
				? STARS
				: guarded(value, true),
		]),
	);
}

const plain = (query: Record<string, Raw>): Query =>
	Object.fromEntries(
		Object.entries(query)
			.filter(([, value]) => value !== undefined)
			.map(([name, value]) => [
				name,
				typeof value === 'object' ? JSON.stringify(value) : String(value),
			]),
	);
const list = (value: Raw) => (Array.isArray(value) ? value : []);
/** Whether nothing changed. A number comes back as text from some databases, with zeros behind it, and can be longer than a number here. */
export function same(a: Raw, b: Raw, type?: string) {
	if (
		!/^(decimal|float|integer|bigInteger)$/.test(String(type)) ||
		a === null ||
		b === null
	)
		return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
	const texts = [String(a), String(b)];
	if (!texts.every((text) => /^-?\d+(\.\d+)?$/.test(text)))
		return Number(a) === Number(b);
	const parts = texts.map((text) => text.split('.'));
	const places = Math.max(...parts.map(([, behind = '']) => behind.length));
	const [one, other] = parts.map(([whole, behind = '']) =>
		BigInt(whole + behind.padEnd(places, '0')),
	);
	return one === other;
}

const PERSON = ['id', 'first_name', 'last_name', 'email'];
const USER = [
	...PERSON,
	'status',
	'title',
	'location',
	'description',
	'language',
	'tags',
	'avatar',
	'last_access',
];
const FILE = [
	'id',
	'title',
	'description',
	'filename_download',
	'type',
	'filesize',
	'width',
	'height',
	'duration',
	'folder',
	'tags',
	'uploaded_by',
	'uploaded_on',
	'modified_by',
	'modified_on',
];
/** All fields the token may read. One that it may not read would fail the call when asked for by name. */
const ALL = { fields: '*' };
const WITH_ROLE = '*,role.*';
const FOLDER = 'id,name,parent';
const VERSION =
	'id,key,name,collection,item,date_created,date_updated,user_created,user_updated';
const REVISION = 'id,collection,item,version,activity.*,activity.user.*';

/** The named parts of a record, where they are there. */
// The record has passed no schema yet.
function part(record: Raw, names: readonly string[]): Loose | null {
	if (!record || typeof record !== 'object') return null;
	const all = Object(record);
	return Object.fromEntries(
		names.filter((name) => name in all).map((name) => [name, all[name]]),
	);
}
/** A linked record, or only its id where the token may not read it. */
const linked = (record: Raw, names: readonly string[]) =>
	record && typeof record !== 'object' ? { id: record } : part(record, names);
const user = (raw: Raw) => {
	const about = part(raw, USER);
	return about && { ...about, role: linked(Object(raw).role, ['id', 'name']) };
};
const file = (raw: Raw) => part(raw, FILE);
const deed = (raw: Raw) => {
	const about = part(raw, ['action', 'timestamp']);
	return about && { ...about, user: linked(Object(raw).user, PERSON) };
};

export async function send(
	resolved: string,
	id: Id,
	args: Loose,
): Promise<Raw> {
	const call = new Call(resolved, id);
	const group = id.slice(0, id.indexOf('.'));
	const handlers: Record<
		string,
		(call: Call, id: Id, args: Loose) => Promise<Raw>
	> = {
		items,
		singletons: items,
		versions,
		revisions,
		files,
		folders,
		collections: model,
		fields: model,
		users: people,
	};
	try {
		return await (handlers[group] ?? others)(call, id, args);
	} catch (error) {
		throw call.changed ? partly(error) : error;
	}
}

/** What a list is asked for. */
function page(
	args: Loose,
	fields: string,
	more: Record<string, Raw> = {},
): Query {
	const { where, search, sort, limit = 50, page } = args;
	return plain({
		fields,
		filter: where,
		search,
		sort,
		limit,
		page,
		meta: 'filter_count',
		...more,
	});
}

/** All the conditions that are there. */
const all = (...parts: readonly Raw[]) => {
	const given = parts.filter((part) => part !== undefined);
	return given.length > 1 ? { _and: given } : given[0];
};
/** Every word in one of these fields. A search of Directus itself can look into hidden ones. */
const within = (search: Raw, names: readonly string[]) => {
	const words = String(search ?? '')
		.split(/\s+/)
		.filter(Boolean);
	return words.length
		? {
				_and: words.map((word) => ({
					_or: names.map((name) => ({ [name]: { _icontains: word } })),
				})),
			}
		: undefined;
};
const sorted = (sort: Raw) =>
	sort === undefined
		? []
		: String(sort)
				.split(',')
				.map((name) => name.replace(/^-/, ''));

async function items(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { collection, id: item, data, where, version } = args;
	const fields = list(args.fields).join() || '*';
	const own = { collection, id: item };
	const single = () =>
		call.refuse(
			'this collection holds a single item, so use singletons.get and singletons.update',
		);
	switch (id) {
		case 'items.list': {
			if (args.search !== undefined) await call.searchable(collection);
			await call.shown(
				'/items/{collection}',
				{ collection },
				sorted(args.sort),
				'sort',
			);
			const { data: found, total } = await call.main(
				{ collection },
				page(args, fields),
			);
			if (found && !Array.isArray(found)) single();
			return { items: guarded(found), total };
		}
		case 'items.get': {
			if (version === undefined)
				return { item: guarded((await call.main(own, { fields })).data) };
			// Older servers give the item itself for a version that is not there.
			const [first] = list(
				await call.look(
					'/versions',
					{},
					plain({
						filter: {
							collection: { _eq: collection },
							item: { _eq: String(item) },
							key: { _eq: version },
						},
						fields: 'id',
						limit: 1,
					}),
				),
			);
			if (!first)
				call.refuse(
					'the item has no version with this key, or the token may not see it. See versions.list',
					404,
				);
			const { data: read } = await call.main(own, {
				fields,
				version: String(version),
			});
			return {
				item: guarded((await call.covered(String(collection), [read]))[0]),
			};
		}
		case 'items.aggregate': {
			const { aggregate, groupBy, search, limit = 100 } = args;
			if (search !== undefined) await call.searchable(collection);
			const named = [
				...Object.values(Object(aggregate)).flatMap(list),
				...list(groupBy).map((name) =>
					String(name).replace(/^\w+\((.*)\)$/, '$1'),
				),
			];
			await call.shown(
				'/items/{collection}',
				{ collection },
				named.map(String).filter((name) => name !== '*'),
				'this',
			);
			const { data: groups } = await call.main(
				{ collection },
				plain({
					aggregate,
					filter: where,
					search,
					limit,
					groupBy: Array.isArray(groupBy) ? groupBy.join() : undefined,
				}),
			);
			if (groups && !Array.isArray(groups)) single();
			return { groups };
		}
		case 'items.create':
		case 'items.createMany':
		case 'items.createLive': {
			const added = id === 'items.create' ? [data] : list(args.items);
			const setup = await call.setup(collection);
			const live = id === 'items.createLive' ? undefined : 'items.createLive';
			const checked: Loose[] = [];
			for (const one of added)
				checked.push(await call.check(collection, setup, one, false, live));
			const draft = live
				? await call.quiet(collection, setup, added, live)
				: {};
			const whole = checked.map((one) => ({ ...draft, ...one }));
			const { data: saved } = await call.main(
				{ collection, body: id === 'items.create' ? whole[0] : whole },
				{ fields: '*' },
			);
			return {
				[id === 'items.create' ? 'item' : 'items']: await call.told(
					collection,
					saved,
				),
				...dropped(setup, added, saved),
			};
		}
		case 'items.update':
		case 'items.updateLive': {
			const setup = await call.setup(collection);
			const live = id === 'items.updateLive' ? undefined : 'items.updateLive';
			const checked = await call.check(collection, setup, data, true, live);
			const now = await call.item(collection, item);
			const draft = live
				? await call.quiet(
						collection,
						setup,
						[now, { ...now, ...Object(data) }],
						live,
						true,
					)
				: {};
			const { data: saved } = await call.main(
				{ ...own, body: whole(collection, setup, { ...draft, ...checked }) },
				{ fields: '*' },
			);
			return {
				item: await call.told(collection, saved),
				...dropped(setup, [data], saved),
			};
		}
		case 'items.updateMany': {
			const ids = list(args.ids);
			const setup = await call.setup(collection);
			await call.check(collection, setup, data, true);
			await call.items(collection, ids);
			const { data: saved } = await call.main(
				{
					collection,
					body: { keys: ids, data: whole(collection, setup, data) },
				},
				{ fields: '*', limit: String(ids.length) },
			);
			return {
				items: await call.told(collection, saved),
				...dropped(setup, [data], saved),
			};
		}
		case 'items.delete':
			await call.item(collection, item);
			await call.main(own);
			return { deleted: [item] };
		case 'items.deleteMany': {
			const ids = list(args.ids);
			await call.items(collection, ids);
			await call.main({ collection, body: { keys: ids } });
			return { deleted: ids };
		}
		default: {
			const found = await call.look(
				'/items/{collection}',
				{ collection },
				{ fields, limit: '1' },
			);
			if (Array.isArray(found))
				call.refuse(
					'this collection holds many items, so use items.list and items.update',
				);
			if (id === 'singletons.get') return { item: guarded(found) };
			const setup = await call.setup(collection);
			await call.values(collection, setup, data, true);
			const { data: saved } = await call.main(
				{ collection, body: whole(collection, setup, data) },
				{ fields: '*' },
			);
			return {
				item: await call.told(collection, saved),
				...dropped(setup, [data], saved),
			};
		}
	}
}

async function versions(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { collection, id: given, key, name, data, mainHash } = args;
	if (id === 'versions.list') {
		await call.item(collection, given, { fields: '*' });
		const filter = {
			collection: { _eq: collection },
			item: { _eq: String(given) },
		};
		const { data: found, total } = await call.main(
			{},
			page({ ...args, where: filter, sort: 'date_created,id' }, VERSION),
		);
		return { versions: found, total };
	}
	if (id === 'versions.create') {
		await call.item(collection, given);
		const { data: made = null } = await call.main(
			{ body: { collection, item: String(given), key, name } },
			{ fields: VERSION },
		);
		return { version: made };
	}
	const about = Object(
		await call.look('/versions/{id}', { id: given }, { fields: VERSION }),
	);
	if (typeof about.collection !== 'string')
		call.refuse('there is no such version', 404);
	const from = about.collection;
	call.from = from;
	switch (id) {
		case 'versions.compare': {
			const [known, { data: reply }] = await Promise.all([
				call.fields(from),
				call.main({ id: given }),
			]);
			const {
				outdated,
				mainHash: hash = null,
				current,
				main = null,
			} = Object(reply);
			const {
				[known?.find((field) => field.primary)?.name ?? 'id']: _,
				...changes
			} = Object(current);
			const [changed, item] = await call.covered(from, [changes, main], [main]);
			return { outdated, mainHash: hash, changes: changed, main: item };
		}
		case 'versions.save': {
			const setup = await call.setup(from);
			call.open = true;
			await call.values(from, setup, data, true);
			await call.main({ id: given, body: whole(from, setup, data) });
			return { version: about };
		}
		case 'versions.promote': {
			const { data: item } = await call.main({ id: given, body: { mainHash } });
			return { collection: from, id: item ?? about.item };
		}
		default:
			await call.main({ id: given });
			return { deleted: true };
	}
}

async function revisions(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { collection, id: given } = args;
	if (id === 'revisions.list') {
		const filter = {
			collection: { _eq: collection },
			item: { _eq: String(given) },
		};
		const { data, total } = await call.main(
			{},
			page({ ...args, where: filter, sort: '-id' }, REVISION),
		);
		return {
			revisions: list(data).map((one) => ({
				...Object(one),
				activity: deed(Object(one).activity),
			})),
			total,
		};
	}
	const saved = Object(
		await call.look(
			'/revisions/{id}',
			{ id: given },
			{ fields: `${REVISION},data,delta` },
		),
	);
	const { collection: from, item, data, delta, activity } = saved;
	// The history of Directus itself holds settings and keys of other services.
	if (typeof from !== 'string' || /^directus_/i.test(from))
		call.refuse('this is no saved state of an item', 404);
	if (id === 'revisions.get') {
		const [state, change] = await call.covered(from, [data], [delta]);
		return { ...saved, activity: deed(activity), data: state, delta: change };
	}
	if (saved.version)
		call.refuse(
			'this is a saved state of a version. Change the version with versions.save',
		);
	call.from = from;
	const known =
		(await call.fields(from)) ?? call.blind('nothing can be put back');
	const now = await call.item(from, item);
	const restored = Object.entries(Object(data)).filter(([name, value]) => {
		const field = known.find((one) => one.name === name);
		return (
			field &&
			!field.primary &&
			!field.alias &&
			!hidden(field) &&
			!field.special.some((kind) =>
				/^(date|user|role)-(created|updated)$/.test(kind),
			) &&
			!same(value, now[name], field.type)
		);
	});
	if (!restored.length)
		return { item: await call.told(from, now), restored: [] };
	const { data: back } = await call.main(
		{ collection: from, id: item, body: Object.fromEntries(restored) },
		{ fields: '*' },
		{ method: 'PATCH', path: '/items/{collection}/{id}' },
	);
	return {
		item: await call.told(from, back),
		restored: restored.map(([name]) => name),
	};
}

async function files(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { id: which, folder, where, tags, file: content, ...about } = args;
	const saved = async (change: Promise<{ data: Raw }>) => ({
		file: file((await change).data),
	});
	switch (id) {
		case 'files.list': {
			const filter = all(
				folder && { folder: { _eq: folder } },
				within(args.search, ['title', 'description', 'filename_download']),
				where,
			);
			await call.shown('/files', {}, sorted(args.sort), 'sort');
			const { data, total } = await call.main(
				{},
				page({ ...args, search: undefined, where: filter }, '*'),
			);
			return { files: list(data).map(file), total };
		}
		case 'files.get':
			return { file: file((await call.main({ id: which }, ALL)).data) };
		case 'files.download':
			return (await call.main({ id: which })).reply;
		case 'files.upload':
			// Directus reads what comes before the file, so the file is last.
			return saved(
				call.main(
					{
						...about,
						folder,
						tags: tags && JSON.stringify(tags),
						file: content,
					},
					ALL,
				),
			);
		default: {
			const now = Object(
				await call.look('/files/{id}', { id: which }, { fields: 'id' }),
			);
			if (!now.id) call.refuse('there is no such file', 404);
			if (id === 'files.update')
				return saved(
					call.main({ id: which, body: { ...about, folder, tags } }, ALL),
				);
			if (id === 'files.replace')
				return saved(call.main({ id: which, file: content }, ALL));
			await call.main({ id: which });
			return { deleted: true };
		}
	}
}

async function folders(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { id: folder, name, parent, search } = args;
	if (id === 'folders.list') {
		const { data, total } = await call.main(
			{},
			page(
				{
					...args,
					search: undefined,
					where: within(search, ['name']),
					sort: 'name,id',
				},
				FOLDER,
			),
		);
		return { folders: data, total };
	}
	if (id === 'folders.create') {
		const { data = null } = await call.main(
			{ body: { name, parent } },
			{ fields: FOLDER },
		);
		return { folder: data };
	}
	const now = Object(
		await call.look('/folders/{id}', { id: folder }, { fields: FOLDER }),
	);
	if (!now.id) call.refuse('there is no such folder', 404);
	if (id === 'folders.update') {
		if (parent) {
			const above = new Map(
				(await call.all('/folders', { fields: FOLDER })).map((one) => [
					one.id,
					one.parent,
				]),
			);
			const seen = new Set<Raw>();
			for (
				let next: Raw = parent;
				next && !seen.has(next);
				next = above.get(next)
			) {
				if (next === folder)
					call.refuse(
						'a folder cannot go into itself or into a folder below it',
					);
				seen.add(next);
			}
		}
		const { data = null } = await call.main(
			{ id: folder, body: { name, parent } },
			{ fields: FOLDER },
		);
		return { folder: data };
	}
	const inside = await Promise.all(
		[
			['/files', 'folder'],
			['/folders', 'parent'],
		].map(([path, field]) =>
			call.look(
				path!,
				{},
				plain({
					filter: { [field!]: { _eq: folder } },
					fields: 'id',
					limit: 1,
				}),
			),
		),
	);
	if (inside.some((found) => list(found).length))
		call.refuse(
			'the folder is not empty. Move or delete the files and folders in it first',
		);
	await call.main({ id: folder });
	return { deleted: true };
}

const INTERFACES: Record<string, string> = {
	text: 'input-multiline',
	boolean: 'boolean',
	date: 'datetime',
	dateTime: 'datetime',
	time: 'datetime',
	timestamp: 'datetime',
	json: 'input-code',
	csv: 'tags',
	hash: 'input-hash',
};
const SPECIALS: Record<string, readonly string[]> = {
	boolean: ['cast-boolean'],
	json: ['cast-json'],
	csv: ['cast-csv'],
	hash: ['hash', 'conceal'],
};
const pick = (type: Raw) =>
	type === 'csv' || type === 'json'
		? 'select-multiple-dropdown'
		: 'select-dropdown';

/** A field as Directus wants it, with the input people get for its type. */
function column({
	field,
	type,
	note,
	required,
	choices,
	default: initial,
}: Loose) {
	const options = choices
		? { choices: list(choices).map((value) => ({ text: value, value })) }
		: type === 'hash'
			? { masked: true }
			: undefined;
	return {
		field,
		type,
		meta: {
			interface: choices ? pick(type) : (INTERFACES[String(type)] ?? 'input'),
			special: SPECIALS[String(type)],
			note,
			required,
			options,
		},
		schema: { default_value: initial },
	};
}

/** What tells about a collection, without how the app shows it. */
// The entry has passed no schema yet.
function about(raw: Raw) {
	const { collection, schema, meta } = Object(raw);
	const {
		note,
		singleton,
		hidden,
		versioning,
		archive_field,
		archive_value,
		unarchive_value,
		sort_field,
	} = Object(meta);
	return {
		collection,
		note,
		folder: schema === null,
		singleton,
		hidden,
		versioning,
		archive_field,
		archive_value,
		unarchive_value,
		sort_field,
	};
}

async function model(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { collection, field, note, required } = args;
	switch (id) {
		case 'collections.list': {
			const { data } = await call.main({});
			return {
				collections: list(data)
					.map(about)
					.filter((one) => !/^directus_/i.test(one.collection)),
			};
		}
		case 'collections.get': {
			const [{ data }, fields, relations, shown] = await Promise.all([
				call.main({ collection }),
				call.look('/fields/{collection}', { collection }),
				call.glance('/relations', {}),
				call.public(collection),
			]);
			const links = list(relations).map(related);
			return {
				...about(data),
				public: shown,
				fields: list(fields).flatMap((raw) => {
					const { name, type, primary, alias } = described(raw);
					const { meta, schema } = Object(raw);
					const one = links.find(
						(link) => link.from === collection && link.field === name,
					);
					const many = links.find(
						(link) => link.to === collection && link.list === name,
					);
					// Lines and groups of the app hold nothing.
					if (alias && !many) return [];
					const { choices } = Object(Object(meta).options);
					return [
						{
							field: name,
							type: many ? 'list' : type,
							note: Object(meta).note,
							primary,
							required:
								Object(meta).required === true ||
								(!primary &&
									Object(schema).is_nullable === false &&
									Object(schema).default_value === null),
							unique: Object(schema).is_unique,
							readonly: Object(meta).readonly,
							default: Object(schema).default_value,
							choices: Array.isArray(choices)
								? choices.map((choice) => Object(choice).value ?? choice)
								: undefined,
							link: one
								? one.to
									? { kind: 'one', collection: one.to }
									: { kind: 'any', collections: one.any }
								: many && {
										kind: 'many',
										collection: many.from,
										field: many.field,
									},
						},
					];
				}),
			};
		}
		case 'collections.create': {
			const { singleton, uuid, status, versioning } = args;
			const added = list(args.fields).map(Object);
			const names = [
				'id',
				...(status ? ['status'] : []),
				...added.map((one) => String(one.field)),
			];
			const twice = names.find(
				(name, i) =>
					names.findIndex(
						(other) => other.toLowerCase() === name.toLowerCase(),
					) < i,
			);
			if (twice)
				call.refuse(
					`the field ${twice} is there twice. id${status ? ' and status are' : ' is'} made by itself`,
				);
			const { data } = await call.main({
				body: {
					collection,
					schema: {},
					meta: {
						note,
						singleton,
						versioning,
						...(status
							? {
									archive_field: 'status',
									archive_value: 'archived',
									unarchive_value: 'draft',
								}
							: {}),
					},
					fields: [
						uuid
							? {
									field: 'id',
									type: 'uuid',
									meta: {
										hidden: true,
										readonly: true,
										interface: 'input',
										special: ['uuid'],
									},
									schema: { is_primary_key: true, length: 36 },
								}
							: {
									field: 'id',
									type: 'integer',
									meta: { hidden: true, readonly: true, interface: 'input' },
									schema: { is_primary_key: true, has_auto_increment: true },
								},
						...(status
							? [
									column({
										field: 'status',
										type: 'string',
										choices: ['draft', 'published', 'archived'],
										default: 'draft',
									}),
								]
							: []),
						...added.map(column),
					],
				},
			});
			return data ? about(data) : { collection };
		}
		case 'collections.delete':
			await call.look('/collections/{collection}', { collection });
			// Links to it from other collections go with it, and so do the lists of its items there.
			await call.ruled(
				((await call.relations()) ?? []).flatMap((link) => [
					...(link.to === collection && link.from !== collection
						? [[link.from, link.field] as const]
						: []),
					...(link.from === collection &&
					link.to &&
					link.to !== collection &&
					link.list
						? [[link.to, link.list] as const]
						: []),
				]),
			);
			await call.main({ collection });
			return { deleted: true };
		case 'fields.create': {
			const { data } = await call.main({ collection, body: column(args) });
			return { field: part(data, ['collection', 'field', 'type']) };
		}
		case 'fields.createLink': {
			const to = args.to;
			const known =
				list(await call.look('/fields/{collection}', { collection: to }))
					.map(described)
					.find((one) => one.primary) ??
				call.refuse(`${to} has no id to point to`);
			const special = to === 'directus_files' ? 'file' : 'm2o';
			// A field of an earlier call that did not get as far as the link is finished.
			const [there, link] = await Promise.all([
				call.glance('/fields/{collection}/{field}', { collection, field }),
				call.glance('/relations/{collection}/{field}', { collection, field }),
			]);
			if (there) {
				const { type, special: marks } = described(there);
				// SQLite and MySQL keep a uuid as 36 letters, and without the link it reads as text.
				const same =
					type === known.type ||
					(known.type === 'uuid' &&
						type === 'string' &&
						Object(Object(there).schema).max_length === 36);
				if (link || !same || !marks.includes(special))
					call.refuse(`${collection} has a field ${field} already`);
				// One of another origin would have something in it.
				const used = await call.look(
					'/items/{collection}',
					{ collection },
					plain({
						filter: { [String(field)]: { _nnull: true } },
						fields: field,
						limit: 1,
					}),
				);
				if (
					[used]
						.flat()
						.some((one) => (Object(one)[String(field)] ?? null) !== null)
				)
					call.refuse(
						`${collection} has a field ${field} already, and it holds values`,
					);
			}
			// The field of the earlier call may have other settings. They are saved first, because the link finishes it.
			if (there && (note !== undefined || required !== undefined))
				await call.main(
					{ collection, field, body: { meta: { note, required } } },
					{},
					{ method: 'PATCH', path: '/fields/{collection}/{field}' },
				);
			const data =
				there ??
				(
					await call.main(
						{
							collection,
							body: {
								field,
								type: known.type,
								schema: {},
								meta: {
									interface:
										special === 'file' ? 'file' : 'select-dropdown-m2o',
									special: [special],
									note,
									required,
								},
							},
						},
						{},
						{ path: '/fields/{collection}' },
					)
				).data;
			try {
				await call.main({
					body: {
						collection,
						field,
						related_collection: to,
						schema: { on_delete: 'SET NULL' },
						meta: { one_deselect_action: 'nullify' },
					},
				});
			} catch (error) {
				if (there) throw error;
				throw new Error(
					`Directus ${id}: the field ${field} is there, but maybe not its link to ${to}. See collections.get: without the link, the same call again adds it. ${error instanceof Error ? error.message : ''}`,
				);
			}
			return { field: part(data, ['collection', 'field', 'type']) };
		}
		default: {
			const raw = Object(
				await call.look('/fields/{collection}/{field}', { collection, field }),
			);
			const now = described(raw);
			if (id === 'fields.delete') {
				if (now.primary)
					call.refuse('this field is the id of the items, so it stays');
				const { archive_field: status } = Object(
					Object(await call.look('/collections/{collection}', { collection }))
						.meta,
				);
				if (status === field)
					call.refuse(
						'this is the status field, which keeps drafts and archived items apart from the others. Choose another one in Directus first',
					);
				// A list of these items in the linked collection goes with it.
				const link = (await call.relations())?.find(
					(one) => one.from === collection && one.field === field,
				);
				await call.ruled([
					[collection, field],
					...(link?.to && link.list ? [[link.to, link.list] as const] : []),
				]);
				await call.main({ collection, field });
				return { deleted: true };
			}
			const { hidden, readonly, choices } = args;
			const { interface: input, options } = Object(raw.meta);
			if (choices && now.alias)
				call.refuse(`${field} holds no value of its own`);
			const before = list(Object(options).choices).map(Object);
			const { data } = await call.main({
				collection,
				field,
				body: {
					meta: {
						note,
						required,
						hidden,
						readonly,
						...(choices !== undefined && {
							interface: /^(select-|tags$)/.test(String(input))
								? input
								: pick(now.type),
							// A value that stays keeps the words, icon and colour it is shown with.
							options: {
								...Object(options),
								choices: list(choices).map(
									(value) =>
										before.find((one) => one.value === value) ?? {
											text: value,
											value,
										},
								),
							},
						}),
					},
				},
			});
			return { field: part(data, ['collection', 'field', 'type']) };
		}
	}
}

async function people(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { id: which, administrator, ...about } = args;
	/** The person who approves sees only an id, so one with full rights has to be named as such. */
	const named = (admin: Raw, who: string) => {
		if (admin !== false)
			call.refuse(
				`${admin ? `${who} an administrator, who may see and change everything` : `the token may not see whether ${who} an administrator`}. Give administrator: true when that is meant`,
			);
	};
	const rights = async (role: Raw) => {
		if (!role || administrator === true) return;
		const found = (await roles(call)).find((one) => one.id === role);
		if (!found)
			call.refuse(
				'there is no such role, or the token may not see it. See roles.list',
				404,
			);
		named(found.admin_access, 'this role makes');
	};
	switch (id) {
		case 'users.list': {
			const filter = all(
				within(args.search, ['first_name', 'last_name', 'email']),
				args.where,
			);
			await call.shown('/users', {}, sorted(args.sort), 'sort');
			const { data, total } = await call.main(
				{},
				page({ ...args, search: undefined, where: filter }, WITH_ROLE),
			);
			return { users: list(data).map(user), total };
		}
		case 'users.get':
			return {
				user: user(
					(await call.main({ id: which }, { fields: WITH_ROLE })).data,
				),
			};
		case 'users.create': {
			await rights(about.role);
			const { data } = await call.main({ body: about }, { fields: WITH_ROLE });
			return { user: user(data) };
		}
		case 'users.invite': {
			const email = String(args.email).toLowerCase();
			const known = async () =>
				list(
					await call.look(
						'/users',
						{},
						plain({
							filter: { email: { _icontains: email } },
							fields: 'id,email,status,role',
							limit: -1,
						}),
					),
				)
					.map(Object)
					.find((one) => String(one.email).toLowerCase() === email);
			// Directus answers "done" as well where it did nothing, so the user is looked up before and after.
			const has = await known();
			if (has && has.status !== 'invited')
				call.refuse(
					`this person has an account already, with status ${has.status}. See users.update`,
				);
			await rights(args.role);
			await call.main({ body: { email: args.email, role: args.role } });
			const now = await known();
			if (!now)
				throw new Error(
					`Directus ${id}: Directus took the invitation, but no user with this email can be seen. The token may not add or see users. Check the outcome before retrying.`,
				);
			if (now.role !== args.role)
				throw new Error(
					`Directus ${id}: Directus took the invitation, but the person does not have this role. Check the outcome before retrying.`,
				);
			return { invited: true };
		}
		default: {
			const [me, now] = await Promise.all([
				call.look('/users/me', {}, { fields: 'id' }),
				call.look('/users/{id}', { id: which }, { fields: 'id,role' }),
			]);
			if (!Object(now).id) call.refuse('there is no such user', 404);
			if (Object(me).id === Object(now).id)
				call.refuse(
					'this is the user of this connection, and the change could end it. Do it in Directus',
				);
			if (id === 'users.update') {
				await rights(about.role);
				// With a new password or address somebody else can sign in as this person, who can have policies of their own beside the role.
				if (
					(about.password !== undefined || about.email !== undefined) &&
					administrator !== true
				) {
					const own = await call.glance(
						'/users/{id}',
						{ id: which },
						{
							fields: 'policies.policy.admin_access',
							deep: JSON.stringify({ policies: { _limit: -1 } }),
						},
					);
					named(await call.admits(Object(own).policies), 'this user is');
					await rights(Object(now).role);
				}
				const { data } = await call.main(
					{ id: which, body: about },
					{ fields: WITH_ROLE },
				);
				return { user: user(data) };
			}
			await call.main({ id: which });
			return { deleted: true };
		}
	}
}

/** The roles, and which of them make an administrator where the token may see that. */
async function roles(call: Call): Promise<Loose[]> {
	const basic = 'id,name,description,parent';
	const rights = ['id', 'name', 'admin_access']
		.map((name) => `policies.policy.${name}`)
		.join();
	const more = { sort: 'name,id', deep: { policies: { _limit: -1 } } };
	const found =
		(await call.may(
			call.all('/roles', { fields: `${basic},${rights}`, ...more }),
		)) ?? (await call.all('/roles', { fields: basic, ...more }));
	// A role has the rights of the roles above it as well.
	const admin = async (
		role: Loose,
		seen: readonly Loose[] = [],
	): Promise<boolean | undefined> => {
		const own = await call.admits(role.policies);
		const parent = found.find((one) => one.id === role.parent);
		if (own || !role.parent || (parent && seen.includes(parent))) return own;
		// The token may not see a role above it.
		const above = parent && (await admin(parent, [...seen, role]));
		return above || (own === false ? above : undefined);
	};
	return Promise.all(
		found.map(async (role) => ({
			id: role.id,
			name: role.name,
			description: role.description,
			parent: role.parent,
			...(role.policies
				? {
						admin_access: await admin(role),
						policies: list(role.policies).map(
							(one) => Object(Object(one).policy).name,
						),
					}
				: {}),
		})),
	);
}

async function others(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { id: given, collection } = args;
	switch (id) {
		case 'account.getMe': {
			const { data } = await call.main({}, { fields: WITH_ROLE });
			const { admin_access, app_access } = Object(
				await call.glance('/policies/me/globals', {}),
			);
			return { user: user(data), admin_access, app_access };
		}
		case 'roles.list': {
			// The roles above one can be on another page, so all of them are read.
			const { limit = 50, page = 1 } = args;
			const found = await roles(call);
			return {
				roles: found.slice(
					(Number(page) - 1) * Number(limit),
					Number(page) * Number(limit),
				),
				total: found.length,
			};
		}
		case 'comments.list': {
			const filter = {
				collection: { _eq: collection },
				item: { _eq: String(given) },
			};
			const { data, total } = await call.main(
				{},
				page(
					{ ...args, where: filter, sort: '-date_created' },
					'*,user_created.*',
				),
			);
			return {
				comments: list(data).map((one) => ({
					...part(one, ['id', 'comment', 'date_created', 'date_updated']),
					user_created: linked(Object(one).user_created, PERSON),
				})),
				total,
			};
		}
		case 'comments.create': {
			await call.item(collection, given);
			const { data = null } = await call.main(
				{ body: { collection, item: String(given), comment: args.comment } },
				{ fields: 'id,comment,collection,item,date_created' },
			);
			return { comment: data };
		}
		case 'notifications.send': {
			const { recipient, subject, message, item } = args;
			const person = await call.glance(
				'/users/{id}',
				{ id: recipient },
				{ fields: 'id' },
			);
			if (!Object(person).id)
				call.refuse(
					'there is no such user, or the token may not see users',
					404,
				);
			if (collection !== undefined) await call.item(collection, item);
			await call.main({
				body: {
					recipient,
					subject,
					message,
					collection,
					item: item === undefined ? undefined : String(item),
				},
			});
			return { sent: true };
		}
		case 'activity.list': {
			const { data, total } = await call.main(
				{},
				page({ ...args, sort: '-id' }, '*,user.*'),
			);
			return {
				activity: list(data).map((one) => ({
					...part(one, ['id', 'action', 'timestamp', 'collection', 'item']),
					user: linked(Object(one).user, PERSON),
				})),
				total,
			};
		}
		case 'flows.list': {
			const { data, total } = await call.main(
				{},
				page(
					{ ...args, sort: 'name,id' },
					'id,name,description,status,trigger,options',
				),
			);
			return {
				total,
				flows: list(data).map((raw) => {
					// The other options can hold keys, so only these are shown.
					const { options, ...flow } = Object(raw);
					const { collections, method, cron, scope } = Object(options);
					return { ...flow, collections, scope, method, schedule: cron };
				}),
			};
		}
		default:
			return start(call, args);
	}
}

/** Starts an automation the way its trigger wants it. */
async function start(call: Call, args: Loose): Promise<Raw> {
	const { id, collection, ids, data } = args;
	const flow = Object(
		await call.look(
			'/flows/{id}',
			{ id },
			{ fields: 'id,status,trigger,options' },
		),
	);
	const {
		collections,
		method = 'GET',
		requireSelection,
	} = Object(flow.options);
	if (!flow.id) call.refuse('there is no such automation', 404);
	if (flow.status !== 'active') call.refuse('this automation is switched off');
	if (!['webhook', 'manual'].includes(flow.trigger))
		call.refuse(
			'this automation starts by itself, so it cannot be started from outside',
		);
	let sent: [Loose, Query, Partial<Route>];
	if (flow.trigger === 'manual') {
		if (!list(collections).includes(collection))
			call.refuse(
				`this automation is started in one of these collections: ${list(collections).join(', ')}`,
			);
		if (!ids && requireSelection !== false)
			call.refuse('this automation is started for items, so give ids');
		if (ids) await call.items(collection, list(ids));
		sent = [{ body: { ...Object(data), collection, keys: ids } }, {}, {}];
	} else {
		if (collection !== undefined || ids)
			call.refuse('this automation takes data, not collection and ids');
		if (Object(data).access_token !== undefined)
			call.refuse('access_token is a name Directus uses for itself');
		sent =
			method === 'GET'
				? [{}, plain(Object(data)), { method: 'GET', body: undefined }]
				: [{ body: data ?? {} }, {}, {}];
	}
	const [body, query, route] = sent;
	// The automation decides what it answers, so it can be any text.
	const { reply } = await call.main({ id, ...body }, query, route);
	const cover = (text: string) => call.cover(text);
	return { started: true, result: bare(said(String(reply), cover), cover) };
}

/**
 * The answer of an automation without the request it got and the settings of the server, which it can give
 * back as they are. The token is looked for after JSON is read, because JSON can spell it in other signs.
 */
function bare(value: Raw, cover: (text: string) => string): Raw {
	if (Array.isArray(value)) return value.map((one) => bare(one, cover));
	if (typeof value === 'string') return cover(value);
	if (typeof value === 'number')
		return cover(String(value)) === String(value) ? value : STARS;
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([name]) => !['headers', '$env', '$accountability'].includes(name),
			)
			.map(([name, part]) => [cover(name), bare(part, cover)]),
	);
}

/** JSON where it is, and the text otherwise. */
function said(text: string, cover: (text: string) => string): Raw {
	if (!text.trim()) return undefined;
	try {
		return JSON.parse(text);
	} catch {
		return cover(text).slice(0, 10000);
	}
}
