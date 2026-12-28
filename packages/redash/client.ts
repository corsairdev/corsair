import { isDeepStrictEqual } from 'node:util';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { gridOf, position, size } from './grid';
import { filled, fits, isSame, joined, QUOTES, quotes } from './text';
import type { Problem, Raw, Route, Target } from './transport';
import { partly, refusal, run } from './transport';

/** Pages of Redash people copy the address from. */
const PAGES =
	/\/(queries|dashboards?|alerts|users|groups|destinations|data_sources|query_snippets|settings|admin|login|setup|api|public|embed)(\/.*)?$/;

/** Accepts the address as people copy it, and returns it without a trailing slash or a page of Redash. */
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
	return url.origin + url.pathname.replace(PAGES, '').replace(/\/+$/, '');
}

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;

/** What Redash says no with, in our own words. */
const SAYS: [RegExp, string][] = [
	[
		/^Missing parameter value for/,
		'a parameter has no value. Give it in parameters. In a text for sql.run, {{name}} is read as a parameter',
	],
	[
		/incompatible with their definitions/,
		'a value does not fit its parameter, or there is no such parameter. queries.get shows them',
	],
	[
		/ is paused\b/,
		'the data source is paused. dataSources.get shows why, dataSources.resume ends it',
	],
	[
		/unsafe parameters/,
		'this query takes free text, which this user may not fill in because they may only look at the data source',
	],
	[/permission to run queries/, 'this user may only look at the data source'],
	[
		/select data source|data source not available|detached from any data source/,
		'the query has no data source any more',
	],
	[
		/^No cached result/,
		'there is no saved result. queries.run gives the rows. For a query with parameters only a run with their saved values is kept, and Redash 10 keeps none of these',
	],
	[/^Page (is out of range|must be)/, 'there is no such page'],
	[
		/^Email already taken/,
		'there is a user with this email address, maybe a disabled one',
	],
	[/^Bad email address/, 'Redash does not take this email address'],
	[/built-in groups/, 'the groups admin and default cannot be changed'],
	[/your own account/, 'this is the user the key belongs to'],
	[
		/cannot delete activated users/,
		'this user has signed in before. users.disable locks them out',
	],
];
/** Answers with an odd status that mean one thing for one operation. */
const ODD: Partial<Record<Id, Record<number, string>>> = {
	'jobs.get': {
		500: 'there is no such run any more, or the server had a fault',
	},
	'jobs.cancel': {
		500: 'there is no such run any more, or the server had a fault',
	},
	'queries.archive': {
		500: 'the server had a fault. Redash has one when a query has two or more alerts. alerts.delete removes them',
	},
};

// The body of a failed reply can be anything.
function problem(status: number, body: Raw, id: string): Problem {
	const { message, job } = Object(body);
	const said =
		[message, Object(job).error].find((text) => typeof text === 'string') ?? '';
	// Redash answers a key it does not know with 404.
	if (/login and try again/.test(said))
		return {
			status: 401,
			text: 'the API key was not accepted. Copy it from your profile in Redash',
		};
	const text = SAYS.find(([says]) => says.test(said))?.[1];
	return {
		text: text ?? ODD[id as Id]?.[status],
		// Names of parameters.
		fields:
			text && /parameter value/.test(said)
				? said
						.slice(said.indexOf(': ') + 1)
						.split(',')
						.map((name: string) => name.trim())
				: [],
	};
}

const list = (value: Raw): Loose[] =>
	Array.isArray(value) ? value.map(Object) : [];
/** The parts of a record that are there. */
const part = (record: Raw, names: readonly string[]): Loose =>
	Object.fromEntries(
		names
			.filter((name) => Object(record)[name] !== undefined)
			.map((name) => [name, Object(record)[name]]),
	);
const given = (record: Loose): Loose =>
	Object.fromEntries(
		Object.entries(record).filter(([, value]) => value !== undefined),
	);
// A value in quotes, also in JSON inside a text, where backslashes stand before its quotes.
// It ends at a quote with as many of them as the first one, not at a quote inside it,
// or where the text is cut off. A backslash at its end is there more than once.
const QUOTED = String.raw`(?<b>\\*)(?<q>["'])[^]*?(?:(?<!\\)(?:(?:\k<b>){2}\\\\)*\k<b>\k<q>|(?<!\\)(?!\k<b>)(?=\\*\k<q>)|$)`;
// Letters right behind the last quote belong to a value too, as in 'pa'ss'.
const NAMED = new RegExp(
	String.raw`(\b(?:password|passwd|pwd|secret|token|api_?key)(?:\\*["'])?[ \t]?[=:][ \t]?)(?:${QUOTED}(?:\\*[^\s,;:)}\]"'\\][^\s,;)]*)?|[^\s,;)]+)`,
	'gi',
);
/** A text of a database without the addresses and passwords in it. */
const plain = (text: Raw) =>
	String(text)
		.slice(0, 20000)
		.replace(
			/\b[a-z][a-z0-9+.-]{0,30}:\/\/(?:[^\s"'\\]|\\+(?!["'\\]))+/gi,
			'[address]',
		)
		.replace(NAMED, '$1$<b>$<q>[hidden]$<b>$<q>')
		.trim()
		.slice(0, 2000);

/** How Redash says yes when it has nothing to tell. */
const blank = (raw: Raw) =>
	raw === null || (Object(raw) === raw && !Object.keys(Object(raw)).length);

type Query = Record<string, Raw>;

class Call {
	private readonly target: Target;
	/** A request that changes something was accepted. */
	changed = false;

	constructor(
		resolved: string,
		private readonly id: Id,
	) {
		const { baseUrl, key } = JSON.parse(resolved);
		this.target = {
			base: server(baseUrl),
			headers: { Authorization: `Key ${key}` },
			secrets: [key],
			changed: () => {
				this.changed = true;
			},
		};
	}

	/** Stops before anything has changed. */
	refuse(why: string, status = 400): never {
		throw refusal(this.id, status, `Redash ${this.id}: ${why}.`);
	}

	private async send(
		route: Route,
		path: Loose,
		query: Query,
		body?: Raw,
	): Promise<Raw> {
		const earlier = this.changed;
		try {
			return await run(
				this.id,
				{ ...route, query: Object.keys(query) },
				this.target,
				{ ...path, ...query, body },
				problem,
			);
		} catch (error) {
			// partly says the same about a refusal.
			if (!earlier || error instanceof ApiError) throw error;
			throw new Error(
				`${Object(error).message} An earlier step of this call went through.`,
			);
		}
	}

	/** The request that does what the operation is for. `path` has the values for its address. */
	async main(
		path: Loose = {},
		{
			query = {},
			body = {},
			at,
		}: { query?: Query; body?: Raw; at?: string } = {},
	) {
		const route: Route = routes[this.id];
		return this.send(
			at ? { ...route, path: at } : route,
			path,
			query,
			route.body && body,
		);
	}

	/** The same for a change that answers with nothing but its success. */
	async change(path: Loose, body?: Raw) {
		if (!blank(await this.main(path, { body })))
			throw new Error(
				`Redash accepted ${this.id}, but its reply has a shape that is not known. Check the outcome before retrying.`,
			);
	}

	/** A record that has to come back from a change. */
	async saved(path: Loose, body: Raw = {}): Promise<Loose> {
		const raw = Object(await this.main(path, { body }));
		if (!Number.isInteger(raw.id))
			throw new Error(
				`Redash accepted ${this.id}, but its reply has a shape that is not known. Check the outcome before retrying.`,
			);
		return raw;
	}

	/** A look at the server before or after it. */
	async look(path: string, args: Loose = {}): Promise<Raw> {
		return this.send(
			{ method: 'GET', path, riskLevel: 'read', description: '' },
			args,
			{},
		);
	}

	/** A second change that belongs to the first. */
	async then(
		method: 'POST' | 'DELETE',
		path: string,
		args: Loose,
		body?: Raw,
	): Promise<Raw> {
		const route: Route = {
			method,
			path,
			riskLevel: 'destructive',
			description: '',
		};
		return this.send(
			body === undefined
				? { ...route, empty: true }
				: { ...route, body: 'json', whole: true },
			args,
			{},
			body,
		);
	}

	/** A record that has to be there. Redash answers a change to a missing one with a fault. */
	async known(path: string, args: Loose, what: string): Promise<Loose> {
		const raw = await this.look(path, args).catch((error) => {
			if (error instanceof ApiError && error.status === 404)
				this.refuse(
					`there is no such ${what}, or this user cannot see it`,
					404,
				);
			throw error;
		});
		if (!Number.isInteger(Object(raw).id))
			this.refuse(`the ${what} could not be read, so nothing was changed`);
		return Object(raw);
	}

	/** A list that has to be one: an odd answer must not look like an empty list. */
	async all(path: string, args: Loose = {}): Promise<Loose[]> {
		const raw = await this.look(path, args);
		if (
			!Array.isArray(raw) ||
			raw.some((one) => !Number.isInteger(Object(one).id))
		)
			this.refuse('the list could not be read, so nothing was changed');
		return list(raw);
	}

	query = (args: Loose) =>
		this.known('/api/queries/{queryId}', { queryId: args.queryId }, 'query');
	dashboard = (args: Loose) =>
		this.known(
			'/api/dashboards/{dashboardId}',
			{ dashboardId: args.dashboardId },
			'dashboard',
		);
	source = (args: Loose) =>
		this.known(
			'/api/data_sources/{dataSourceId}',
			{ dataSourceId: args.dataSourceId },
			'data source',
		);
	user = (args: Loose) =>
		this.known('/api/users/{userId}', { userId: args.userId }, 'user');

	async group(args: Loose): Promise<Loose> {
		const groups = await this.all('/api/groups');
		return (
			groups.find((one) => one.id === args.groupId) ??
			this.refuse(
				'there is no such group, or this user cannot see it. See groups.list',
				404,
			)
		);
	}

	/** Who the key belongs to, and what the server says about itself. */
	async session() {
		const { user, client_config } = Object(await this.look('/api/session'));
		return {
			user: Object(user) as Loose,
			config: Object(client_config) as Loose,
		};
	}

	/** The address of a page. */
	page = (name: string, id: Raw) => `${this.target.base}/${name}/${id}`;
}

export async function send(
	resolved: string,
	id: Id,
	args: Loose,
): Promise<Raw> {
	const call = new Call(resolved, id);
	const handlers: Record<
		string,
		(call: Call, id: Id, args: Loose) => Promise<Raw>
	> = {
		queries,
		sql: runs,
		jobs: runs,
		results: runs,
		visualizations,
		dashboards,
		widgets: dashboards,
		alerts,
		dataSources,
		groups,
		users,
		snippets,
	};
	try {
		return await (handlers[id.slice(0, id.indexOf('.'))] ?? general)(
			call,
			id,
			args,
		);
	} catch (error) {
		throw call.changed ? partly(error) : error;
	}
}

const who = (raw: Raw) =>
	Object(raw).id === undefined ? undefined : part(raw, ['id', 'name', 'email']);
const page = ({ page = 1, limit = 25 }: Loose): Query => ({
	page,
	page_size: limit,
});
/** Tags with how often they are used. */
const tags = (raw: Raw) => ({ tags: Object(raw).tags });

/** One page of records. What is not one goes on as it is, and the output schema refuses it. */
const records = (raw: Raw, name: string, shape: (one: Loose) => Loose) => {
	const { results, count } = Object(raw);
	return {
		[name]: Array.isArray(results) ? list(results).map(shape) : results,
		total: count,
	};
};
const every = (raw: Raw, name: string, shape: (one: Loose) => Loose) => ({
	[name]: Array.isArray(raw) ? list(raw).map(shape) : raw,
});

async function general(call: Call, id: Id, args: Loose): Promise<Raw> {
	if (id === 'destinations.list')
		return every(await call.main(), 'destinations', (one) =>
			part(one, ['id', 'name', 'type']),
		);
	if (id === 'activity.list')
		return records(
			await call.main({}, { query: page(args) }),
			'events',
			(one) => ({
				...part(one, [
					'user_name',
					'user_id',
					'action',
					'object_type',
					'object_id',
					'created_at',
					'browser',
					'location',
				]),
				...part(one.details, ['query']),
			}),
		);
	if (id === 'server.getStatus') {
		const raw = Object(await call.main());
		const { queues, last_refresh_at: last } = Object(raw.manager);
		return {
			version: raw.version,
			queries: raw.queries_count,
			results: raw.query_results_count,
			dashboards: raw.dashboards_count,
			widgets: raw.widgets_count,
			queues: Object.entries(Object(queues)).map(([name, queue]) => ({
				name,
				waiting: Object(queue).size,
			})),
			last_schedule_check: Number(last)
				? new Date(Number(last) * 1000).toISOString()
				: undefined,
		};
	}
	const { user, client_config, org_slug } = Object(await call.main());
	// The key of a shared dashboard signs in as nobody.
	if (user && user.id === undefined)
		call.refuse(
			'this is not the API key of a user. Copy it from your profile in Redash',
			401,
		);
	return {
		user: user && part(user, ['id', 'name', 'email', 'groups', 'permissions']),
		admin:
			Array.isArray(user?.permissions) && user.permissions.includes('admin'),
		version: Object(client_config).version,
		organization: org_slug,
	};
}

/** A parameter as this plugin shows it, which is also how it takes it. */
function shown(raw: Loose): Loose {
	const { multiValuesOptions: many, enumOptions: options } = raw;
	return given({
		...part(raw, ['name', 'title', 'type', 'queryId', 'regex']),
		value: raw.value ?? undefined,
		options:
			typeof options === 'string'
				? options.split('\n').filter(Boolean)
				: (options ?? undefined),
		multiple: many ? (quotes(raw) ?? 'other') : undefined,
	});
}
/** The same as Redash keeps it. */
function kept(raw: Loose): Loose {
	const { name, title = name, type, value = null, options, multiple } = raw;
	const quote = QUOTES[String(multiple)];
	return given({
		...part(raw, ['queryId', 'regex']),
		name,
		title,
		type,
		value,
		global: false,
		locals: [],
		enumOptions: Array.isArray(options) ? options.join('\n') : undefined,
		multiValuesOptions:
			quote === undefined
				? undefined
				: { prefix: quote, suffix: quote, separator: ',' },
	});
}

const visualization = (raw: Raw) =>
	part(raw, [
		'id',
		'type',
		'name',
		'description',
		'options',
		'created_at',
		'updated_at',
	]);

/** A query. Its own API key opens its result to anybody, so it is never shown. */
function query(call: Call, raw: Loose): Loose {
	const { options, visualizations, last_modified_by: last } = raw;
	const { parameters, apply_auto_limit } = Object(options);
	return {
		...part(raw, ['id', 'name']),
		url: call.page('queries', raw.id),
		...part(raw, [
			'description',
			'query',
			'data_source_id',
			'schedule',
			'tags',
			'is_draft',
			'is_archived',
			'is_favorite',
			'can_edit',
			'version',
			'created_at',
			'updated_at',
			'retrieved_at',
			'runtime',
			'user_id',
		]),
		parameters: list(parameters).map(shown),
		autoLimit: Boolean(apply_auto_limit),
		has_result: raw.latest_query_data_id !== null,
		user: who(raw.user),
		last_modified_by: who(last),
		visualizations: Array.isArray(visualizations)
			? visualizations.map(visualization)
			: undefined,
	};
}
/** The same without the long parts, for lists. */
const brief = (call: Call) => (raw: Loose) => {
	const {
		query: _,
		parameters: __,
		autoLimit: ___,
		...rest
	} = query(call, raw);
	return rest;
};

const LISTS: Record<string, string> = {
	mine: '/my',
	favorites: '/favorites',
	archived: '/archive',
};
const search = (args: Loose): Query =>
	given({ q: args.search, tags: args.tags, order: args.sort, ...page(args) });

async function queries(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { queryId, parameters, autoLimit } = args;
	const path = { queryId };
	const one = async (body: Loose) => ({
		query: query(call, await call.saved(path, body)),
	});
	switch (id) {
		case 'queries.list':
			return records(
				await call.main(
					{},
					{
						query: search(args),
						at: `/api/queries${LISTS[String(args.show)] ?? ''}`,
					},
				),
				'queries',
				brief(call),
			);
		case 'queries.get': {
			const raw = Object(await call.main(path));
			return { query: raw.id === undefined ? raw : query(call, raw) };
		}
		case 'queries.create':
			await call.source(args);
			return {
				query: query(
					call,
					await call.saved(
						{},
						given({
							...part(args, ['name', 'query', 'description', 'tags']),
							data_source_id: args.dataSourceId,
							schedule: null,
							options: {
								parameters: list(parameters).map(kept),
								apply_auto_limit: autoLimit ?? true,
							},
						}),
					),
				),
			};
		case 'queries.update': {
			const { version, options } = await call.query(args);
			if (args.dataSourceId !== undefined) await call.source(args);
			const settings = given({
				parameters:
					parameters === undefined ? undefined : list(parameters).map(kept),
				apply_auto_limit: autoLimit,
			});
			return one(
				given({
					...part(args, ['name', 'query', 'description', 'tags']),
					data_source_id: args.dataSourceId,
					is_draft: args.published === undefined ? undefined : !args.published,
					options: Object.keys(settings).length
						? { ...Object(options), ...settings }
						: undefined,
					version,
				}),
			);
		}
		case 'queries.setSchedule': {
			const {
				everySeconds: interval,
				time = null,
				weekday = null,
				until = null,
			} = args;
			const now = await call.query(args);
			const { version, is_archived, options } = now;
			if (is_archived)
				call.refuse(
					'this query is in the archive. queries.restore takes it out',
				);
			same(call, now, args);
			const saved = list(Object(options).parameters).map(shown);
			for (const one of list(Object(options).parameters))
				if (Array.isArray(one.value)) plainly(call, one);
			const empty = saved.find((one) => one.value === undefined || later(one));
			if (empty)
				call.refuse(
					`the parameter ${empty.name} has no fixed value saved, and Redash leaves out such a run without a word`,
				);
			const named: Loose = { ...Object(parameters) };
			for (const { name, type, value } of saved) {
				const key = String(name);
				if (
					Object.hasOwn(named, key)
						? !isDeepStrictEqual(named[key], value)
						: !checked(type)
				)
					call.refuse(
						`each run has the saved value of ${key}, so the call has to name it in parameters just as queries.get shows it`,
					);
				delete named[key];
			}
			const [odd] = Object.keys(named);
			if (odd !== undefined)
				call.refuse(
					'parameters names one that this query does not have. queries.get shows them',
				);
			if (now.latest_query_data_id === null) {
				const { version: server } = (await call.session()).config;
				if (before11(server))
					call.refuse(
						`Redash ${server} never starts the schedule of a query without a saved result. Run it with queries.run first. A query with parameters or without rows keeps no result there, so it cannot have a schedule`,
					);
			}
			// Redash turns a schedule off when one of these is missing.
			return one({
				schedule: { interval, time, day_of_week: weekday, until },
				version,
			});
		}
		case 'queries.stopSchedule':
			return one({ schedule: null, version: (await call.query(args)).version });
		case 'queries.restore':
			return one({
				is_archived: false,
				version: (await call.query(args)).version,
			});
		case 'queries.fork':
			return one({});
		case 'queries.archive': {
			const { is_archived } = await call.query(args);
			if (!is_archived) {
				const alerts = (await call.all('/api/alerts')).filter(
					(alert) => Object(alert.query).id === queryId,
				);
				if (alerts.length > 1)
					call.refuse(
						`Redash cannot archive a query with ${alerts.length} alerts. Remove all but one with alerts.delete: ${alerts.map((alert) => alert.id).join(', ')}`,
					);
			}
			await call.change(path);
			return { archived: true };
		}
		case 'queries.listTags':
			return tags(await call.main());
		case 'queries.favorite':
		case 'queries.unfavorite':
			await call.change(path);
			return { done: true };
		default:
			return runs(call, id, args);
	}
}

/** Rows of a result, a part at a time. */
function rows(raw: Raw, { limit = 100, offset = 0 }: Loose) {
	const { id, data, retrieved_at, runtime, query } = Object(
		Object(raw).query_result,
	);
	const { columns, rows } = Object(data);
	if (id === undefined || !Array.isArray(rows) || !Array.isArray(columns ?? []))
		throw new Error('Redash: the result has a shape that is not known.');
	const from = Number(offset);
	const to = from + Number(limit);
	return {
		status: 'done',
		resultId: id,
		columns: list(columns).map((one) => part(one, ['name', 'type'])),
		rows: rows.slice(from, to),
		total: rows.length,
		more: rows.length > to,
		retrieved_at,
		runtime,
		// The text they are from.
		ranQuery: query,
	};
}
/** The same for whoever did not send a text to compare it with. */
const result = ({ ranQuery: _, ...rest }: Loose) => rest;

/** What Redash calls an error when a statement worked and gave no rows. */
const NO_ROWS =
	/^(Query completed but it returned no data|No data was returned)\.?$/i;
const FINISHED = 3;
const FAILED = 4;
const CANCELLED = 5;

/** The state of a run. Rows are read when it is done. */
async function state(call: Call, raw: Raw, args: Loose): Promise<Loose> {
	const {
		id: jobId,
		status,
		error,
		query_result_id,
		result,
	} = Object(Object(raw).job);
	if (!Number.isInteger(status))
		throw new Error(
			'Redash: the run has a shape that is not known. Check the outcome before retrying.',
		);
	if (typeof error === 'string' && NO_ROWS.test(error.trim()))
		return {
			status: 'done',
			jobId,
			note: 'It ran to the end and gave no rows',
			columns: [],
			rows: [],
			total: 0,
			more: false,
		};
	if (status === FAILED || status === CANCELLED || error)
		return {
			status: 'failed',
			jobId,
			error: plain(Object(error).message ?? (error || 'It was stopped')),
		};
	if (status !== FINISHED) return { status: 'running', jobId };
	const found = await call.look('/api/query_results/{resultId}.json', {
		resultId: query_result_id ?? result,
	});
	return { jobId, ...rows(found, args) };
}

const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms));
/** Looks again and again, first soon and then every two seconds, until it is no longer under way. */
async function settled<T extends Raw>(
	first: T,
	seconds: number,
	under: (raw: T) => Raw,
	again: (job: Raw) => Promise<T>,
) {
	const end = Date.now() + seconds * 1000;
	let raw = first;
	for (
		let pause = 200;
		under(raw) && Date.now() + pause <= end;
		pause = Math.min(pause * 1.5, 2000)
	) {
		await sleep(pause);
		raw = await again(under(raw));
	}
	return raw;
}
/** The id of a job that waits or runs. */
const working = (raw: Raw) => {
	const { id, status, error } = Object(Object(raw).job);
	return ![FINISHED, FAILED, CANCELLED].includes(status) && !error && id;
};

const before11 = (version: Raw) => Number.parseInt(String(version), 10) < 11;

/** Values such as d_last_7_days. The page of Redash works them out before it asks the server. */
const later = ({ type, value }: Loose) =>
	/^date/.test(String(type)) &&
	typeof value === 'string' &&
	value.startsWith('d_');

/** Whoever approves a call sees what is in it and no more, so it carries the text that will run. */
function same(call: Call, raw: Loose, args: Loose) {
	if (raw.query !== args.query)
		call.refuse(
			'the query has another text than this call, so nothing was run or changed. queries.get shows what is saved now',
		);
}
/** Redash checks these to be a number or a date. A value of another kind goes into the text as it is and can hold more of it. */
const checked = (type: Raw) => /^(number|date)/.test(String(type));

/** The values a query runs with: the given ones, and the saved ones for the rest. */
function values(call: Call, raw: Loose, args: Loose): Loose {
	const chosen = { ...Object(args.parameters) };
	for (const { name, type, value } of list(Object(raw.options).parameters)) {
		const key = String(name);
		if (
			Object.hasOwn(chosen, key) ||
			value === null ||
			value === undefined ||
			value === ''
		)
			continue;
		if (later({ type, value }))
			call.refuse(
				`give a value for ${key}. Its saved one, ${value}, is only worked out on the page of Redash`,
			);
		if (!checked(type))
			call.refuse(
				`give a value for ${key} in parameters. It goes into the text as it is, so the call has to show it. queries.get has the saved one`,
			);
		chosen[key] = value;
	}
	return chosen;
}

/** Signs of another kind around several values become part of the text, and the call does not show them. */
function plainly(call: Call, one: Loose) {
	if (!quotes(one))
		call.refuse(
			`${one.name} joins its values with signs that this call does not show, so nothing was run or changed. Choose quotes for it in Redash, or give its multiple in queries.update`,
		);
}

/** The values as they stand in the text, and whether each of them was checked here as Redash checks those of a saved query. */
async function placed(
	call: Call,
	{ id: queryId, options }: Loose,
	given: Loose,
) {
	const known = list(Object(options).parameters);
	const flat: Loose = {};
	let checked = true;
	for (const [name, value] of Object.entries(given)) {
		const one = known.find((each) => each.name === name);
		if (!one) {
			// Without any parameter in its settings Redash takes every name.
			if (known.length)
				call.refuse(
					`there is no parameter ${name} in this query. queries.get shows them`,
				);
			flat[name] = value;
			continue;
		}
		const { type, enumOptions, queryId: from } = one;
		let choices: Raw[] =
			typeof enumOptions === 'string'
				? enumOptions.split('\n')
				: Array.isArray(enumOptions)
					? enumOptions.map(String)
					: [];
		if (type === 'query') {
			const found = await call
				.look('/api/queries/{queryId}/dropdowns/{from}', { queryId, from })
				.catch(() => undefined);
			if (!Array.isArray(found)) checked = false;
			choices = list(found).map((each) => String(each.value));
		}
		const right = checked && fits(one, value, choices);
		if (right === undefined) checked = false;
		else if (checked && !right)
			call.refuse(
				`the value of ${name} does not fit its parameter, which is of the type ${type}. queries.get shows it${/^date/.test(String(type)) ? '. Write a date as 2026-01-31, with a time as 2026-01-31 10:00' : ''}`,
			);
		if (Array.isArray(value)) plainly(call, one);
		flat[name] = joined(one, value);
	}
	return { flat, checked };
}

const OTHER =
	'The result is from another text than the one in this call. It is shown in ranQuery. Somebody saved the query at the same moment, or Redash took an older result of a text that differs only in spaces or comments, or it left out an end that looks like a comment';
const MOVED =
	'Somebody saved the query at the same moment, so another text than the one in this call may have run. queries.get shows what is saved now, and jobs.get the text of a run that gave rows';

async function runs(call: Call, id: Id, args: Loose): Promise<Raw> {
	const {
		queryId,
		jobId,
		resultId,
		dataSourceId,
		waitSeconds = 15,
		maxAgeSeconds = 0,
	} = args;
	switch (id) {
		case 'queries.getResult':
			return result(rows(await call.main({ queryId }), args));
		case 'results.get':
			return result(rows(await call.main({ resultId }), args));
		case 'jobs.get':
			return state(call, await call.main({ jobId }), args);
		case 'jobs.cancel':
			await call.change({ jobId });
			return { done: true };
	}
	const max_age = maxAgeSeconds;
	let raw: Raw;
	/** What the rows have to be from. */
	let sent: string | undefined;
	let limited = args.autoLimit !== false;
	/** Redash took the text from the query, which was saved again meanwhile. */
	let moved = false;
	if (id === 'sql.run') {
		await call.source(args);
		sent = String(args.sql);
		raw = await call.main(
			{},
			{
				body: {
					data_source_id: dataSourceId,
					query: args.sql,
					max_age,
					apply_auto_limit: limited,
					parameters: {},
				},
			},
		);
	} else {
		const query = await call.query(args);
		if (query.data_source_id === null)
			call.refuse(
				'the query has no data source any more. queries.update gives it another one',
			);
		same(call, query, args);
		// Redash 10 only keeps the result with the query when the limit is the one saved in it.
		limited = Boolean(Object(query.options).apply_auto_limit);
		const given = values(call, query, args);
		const { flat, checked } = await placed(call, query, given);
		sent = filled(String(args.query), flat);
		const more = { max_age, apply_auto_limit: limited };
		// With the text in the request exactly that one runs, also when somebody saves another one now.
		const own =
			checked &&
			(await call
				.main(
					{},
					{
						at: '/api/query_results',
						body: {
							query: args.query,
							query_id: queryId,
							data_source_id: query.data_source_id,
							parameters: flat,
							...more,
						},
					},
				)
				.then(
					(answer) => ({ answer }),
					(error) => {
						// Who may only look at the data source cannot send a text.
						if (error instanceof ApiError && error.status === 403)
							return undefined;
						throw error;
					},
				));
		if (own) raw = own.answer;
		else {
			raw = await call.main(
				{ queryId },
				{ body: { parameters: given, ...more } },
			);
			moved = await call.query(args).then(
				(now) => now.version !== query.version || now.query !== args.query,
				() => true,
			);
		}
	}
	/** Says when another text ran than the one in the call. */
	const told = ({ ranQuery, ...rest }: Loose): Loose => {
		const compared = typeof ranQuery === 'string' && sent !== undefined;
		if (compared && isSame(ranQuery, String(sent), limited)) return rest;
		const note = compared ? OTHER : moved ? MOVED : undefined;
		return note
			? { ...rest, ranQuery, note: rest.note ? `${rest.note}. ${note}` : note }
			: rest;
	};
	const { query_result: ready } = Object(raw);
	if (ready) {
		try {
			return told(rows(raw, args));
		} catch {
			const { id: found } = Object(ready);
			throw new Error(
				`Redash ${id}: it ran, but its rows could not be read.${Number.isInteger(found) ? ` results.get with resultId ${found} reads them again.` : ''} Check the outcome before retrying.`,
			);
		}
	}
	const started = working(raw);
	try {
		return told(
			await state(
				call,
				await settled(raw, Number(waitSeconds), working, (job) =>
					call.look('/api/jobs/{job}', { job }),
				),
				args,
			),
		);
	} catch (error) {
		// It is under way: to run it again could do its work twice.
		if (started)
			return told({
				status: 'running',
				jobId: started,
				note: 'It was started, but its state could not be read. Look with jobs.get before you run it again',
			});
		throw error;
	}
}

async function visualizations(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { queryId, visualizationId, options } = args;
	const query = await call.query(args);
	const path = { visualizationId };
	const body = part(args, ['name', 'description']);
	if (id === 'visualizations.create')
		return {
			visualization: visualization(
				await call.saved(
					{},
					{
						...body,
						query_id: queryId,
						type: args.type,
						options: options ?? {},
					},
				),
			),
		};
	const found = list(query.visualizations).find(
		(one) => one.id === visualizationId,
	);
	if (!found)
		call.refuse('this query has no such visualization. See queries.get', 404);
	if (id === 'visualizations.delete') {
		await call.change(path);
		return { deleted: true };
	}
	return {
		visualization: visualization(
			await call.saved(
				path,
				given({
					...body,
					options: options && { ...Object(found.options), ...Object(options) },
				}),
			),
		),
	};
}

/** A widget with its place on a page 12 wide, whatever the version counts. */
function widget(raw: Loose, columns: number): Loose {
	const { visualization: view, restricted } = raw;
	const { id, type, name, query } = Object(view);
	return {
		id: raw.id,
		kind: view ? 'visualization' : restricted ? 'hidden' : 'text',
		...(view ? {} : { text: raw.text }),
		...position(raw.options, columns),
		visualization: view
			? {
					id,
					type,
					name,
					queryId: Object(query).id,
					queryName: Object(query).name,
				}
			: undefined,
	};
}
function dashboard(call: Call, raw: Loose, columns = 12): Loose {
	return {
		...part(raw, ['id', 'name']),
		url: call.page('dashboards', raw.id),
		...part(raw, [
			'tags',
			'is_draft',
			'is_archived',
			'is_favorite',
			'can_edit',
			'version',
			'created_at',
			'updated_at',
		]),
		filters: raw.dashboard_filters_enabled,
		user: who(raw.user),
		widgets: Array.isArray(raw.widgets)
			? list(raw.widgets).map((one) => widget(one, columns))
			: undefined,
	};
}

async function dashboards(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { dashboardId, widgetId, queryId, visualizationId } = args;
	const path = { dashboardId };
	const change = async (body: Loose) => {
		// How wide the page is has to be known first: after the change a failed look would hide it.
		const columns = gridOf((await call.session()).config.version);
		return {
			dashboard: dashboard(call, await call.saved(path, body), columns),
		};
	};
	switch (id) {
		case 'dashboards.list':
			return records(
				await call.main(
					{},
					{
						query: search(args),
						at: `/api/dashboards${LISTS[String(args.show)] ?? ''}`,
					},
				),
				'dashboards',
				(one) => dashboard(call, one),
			);
		case 'dashboards.listTags':
			return tags(await call.main());
		case 'dashboards.favorite':
		case 'dashboards.unfavorite':
			await call.change(path);
			return { done: true };
		case 'dashboards.create':
			return {
				dashboard: dashboard(
					call,
					await call.saved(path, part(args, ['name'])),
				),
			};
		case 'dashboards.fork': {
			const { version } = (await call.session()).config;
			if (before11(version))
				call.refuse(
					`Redash ${version} cannot copy a dashboard, newer versions can`,
				);
			// Before 26.9 the copy would open them to this user.
			if (
				list((await call.dashboard(args)).widgets).some((one) => one.restricted)
			)
				call.refuse(
					'it shows queries of a data source this user has no group for, so it cannot be copied',
					403,
				);
			return change({});
		}
		case 'dashboards.get': {
			const raw = Object(await call.main(path));
			if (raw.id === undefined) return { dashboard: raw };
			return {
				dashboard: {
					...dashboard(
						call,
						raw,
						gridOf((await call.session()).config.version),
					),
					public: Boolean(raw.public_url),
				},
			};
		}
	}
	const now = await call.dashboard(args);
	const { version, public_url: link } = now;
	switch (id) {
		case 'dashboards.update':
			return change(
				given({
					...part(args, ['name', 'tags']),
					is_draft: args.published === undefined ? undefined : !args.published,
					dashboard_filters_enabled: args.filters,
					version,
				}),
			);
		case 'dashboards.restore':
			return change({ is_archived: false, version });
		case 'dashboards.archive':
			// Redash before 26.9 lets everybody archive every dashboard, and has no page to bring one back.
			if (now.can_edit === false)
				call.refuse(
					'this dashboard belongs to somebody else, and this user may not change it',
					403,
				);
			return {
				dashboard: {
					...dashboard(call, await call.saved(path)),
					widgets: undefined,
					public: Boolean(link),
				},
			};
		case 'dashboards.share': {
			// Redash would make a second link, and ends only one of them later.
			if (link) return { url: link, created: false };
			if ((await call.session()).config.disablePublicUrls)
				call.refuse('public links are turned off in this Redash');
			const { public_url: url } = Object(await call.main(path));
			return { url, created: true };
		}
		case 'dashboards.unshare': {
			// There can be several links, and each request ends one.
			let left = link;
			for (let round = 0; left && round < 50; round++) {
				await call.change(path);
				left = (await call.dashboard(args)).public_url;
			}
			if (left)
				throw new Error(
					'Redash dashboards.unshare: 50 links were ended and there are more. Call it again.',
				);
			return { done: true };
		}
	}
	const widgets = list(now.widgets);
	if (id === 'widgets.add') {
		const { user: _, config } = await call.session();
		const columns = gridOf(config.version);
		const text = args.text ?? '';
		let type: Raw;
		if (visualizationId !== undefined) {
			const found = list((await call.query({ queryId })).visualizations).find(
				(one) => one.id === visualizationId,
			);
			if (!found)
				call.refuse(
					'this query has no such visualization. See queries.get',
					404,
				);
			type = found.type;
		}
		const place = size(
			args,
			columns,
			widgets.map((one) => one.options),
			String(type),
		);
		if (place.col + place.sizeX > columns)
			call.refuse(
				`it would stand out on the right. The page is 12 wide, and this widget ${(place.sizeX * 12) / columns}. Give width or another column`,
			);
		const raw = await call.saved(
			{},
			{
				dashboard_id: dashboardId,
				visualization_id: visualizationId ?? null,
				text,
				width: 1,
				options: { isHidden: false, position: place },
			},
		);
		return { widget: widget(raw, columns) };
	}
	const old =
		widgets.find((one) => one.id === widgetId) ??
		call.refuse('this dashboard has no such widget. See dashboards.get', 404);
	if (id === 'widgets.remove') {
		await call.change({ widgetId });
		return { deleted: true };
	}
	if (args.text !== undefined && (old.visualization || old.restricted))
		call.refuse('this widget is not a text');
	const columns = gridOf((await call.session()).config.version);
	const before = position(old.options, columns);
	const place = given({
		...before,
		...part(args, ['column', 'row', 'width', 'height']),
	});
	if (Number(place.column ?? 0) + Number(place.width ?? 1) > 12)
		call.refuse('it would stand out on the right. The page is 12 wide');
	const moved = ['column', 'row', 'width', 'height'].some(
		(name) => args[name] !== undefined,
	);
	const others = widgets.filter((one) => one !== old).map((one) => one.options);
	const { position: saved } = Object(old.options);
	// A height that follows the content goes on doing so until somebody gives one.
	const autoHeight =
		args.height === undefined && Object(saved).autoHeight === true;
	const options = moved
		? {
				...Object(old.options),
				position: {
					...Object(saved),
					...size(place, columns, others, 'moved'),
					autoHeight,
				},
			}
		: Object(old.options);
	// Redash writes both over what is there.
	const raw = await call.saved(
		{ widgetId },
		{ text: args.text ?? old.text ?? '', options },
	);
	return { widget: widget(raw, columns) };
}

/** Names of the settings of an alert, here and in Redash. */
const SETTINGS: [string, string][] = [
	['column', 'column'],
	['selector', 'selector'],
	['operator', 'op'],
	['value', 'value'],
	['subject', 'custom_subject'],
	['body', 'custom_body'],
];
/** How older versions name the comparisons. */
const OLD: Record<string, string> = {
	'greater than': '>',
	'less than': '<',
	equals: '==',
	'=': '==',
};
function alert(call: Call, raw: Loose): Loose {
	const { query, options, rearm } = raw;
	const { muted, op } = Object(options);
	return {
		...part(raw, ['id', 'name']),
		url: call.page('alerts', raw.id),
		...part(raw, ['state', 'last_triggered_at', 'created_at', 'updated_at']),
		queryId: Object(query).id,
		queryName: Object(query).name,
		query_has_schedule: Boolean(Object(query).schedule),
		...Object.fromEntries(
			SETTINGS.map(([here, there]) => [here, Object(options)[there]]),
		),
		operator: OLD[op] ?? op,
		muted: Boolean(muted),
		remindEverySeconds: rearm ?? 0,
		user: who(raw.user),
	};
}
const settings = (args: Loose) =>
	Object.fromEntries(
		SETTINGS.filter(([here]) => args[here] !== undefined).map(
			([here, there]) => [there, args[here]],
		),
	);
const subscription = (raw: Loose) => ({
	id: raw.id,
	user: who(raw.user),
	destination: raw.destination
		? part(raw.destination, ['id', 'name', 'type'])
		: undefined,
});

async function alerts(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { alertId, queryId, state, destinationId, subscriptionId } = args;
	const path = { alertId };
	const known = () => call.known('/api/alerts/{alertId}', path, 'alert');
	const rearm =
		args.remindEverySeconds === undefined
			? undefined
			: args.remindEverySeconds || null;
	switch (id) {
		case 'alerts.list':
			return every(
				((raw) =>
					Array.isArray(raw)
						? list(raw).filter(
								(one) =>
									(queryId === undefined || Object(one.query).id === queryId) &&
									(state === undefined || one.state === state),
							)
						: raw)(await call.main()),
				'alerts',
				(one) => alert(call, one),
			);
		case 'alerts.get': {
			const raw = Object(await call.main(path));
			return { alert: raw.id === undefined ? raw : alert(call, raw) };
		}
		case 'alerts.create': {
			await call.query(args);
			const { selector = 'first' } = args;
			return {
				alert: alert(
					call,
					await call.saved(
						{},
						{
							name: args.name,
							query_id: queryId,
							rearm: rearm ?? null,
							options: { ...settings({ ...args, selector }), muted: false },
						},
					),
				),
			};
		}
		case 'alerts.update': {
			const old = await known();
			const options = { ...Object(old.options), ...settings(args) };
			if (
				typeof options.value === 'string' &&
				Number.isNaN(Number(options.value)) &&
				!['==', '!='].includes(OLD[options.op] ?? options.op)
			)
				call.refuse(
					'a text only goes with == and !=, so give operator or a number as value',
				);
			return {
				alert: alert(
					call,
					await call.saved(path, given({ name: args.name, rearm, options })),
				),
			};
		}
		case 'alerts.mute':
		case 'alerts.unmute':
			await call.change(path);
			return { done: true };
		case 'alerts.delete':
			await call.change(path);
			return { deleted: true };
		case 'alerts.listSubscribers':
			await known();
			return every(await call.main(path), 'subscriptions', subscription);
	}
	await known();
	const there = await call.all('/api/alerts/{alertId}/subscriptions', path);
	if (id === 'alerts.unsubscribe') {
		// Redash only looks at the second id, which could belong to another alert.
		if (!there.some((one) => one.id === subscriptionId))
			call.refuse(
				'this alert has no such subscription. See alerts.listSubscribers',
				404,
			);
		await call.change({ alertId, subscriptionId });
		return { deleted: true };
	}
	let same: (one: Loose) => boolean;
	if (destinationId === undefined) {
		const me = (await call.session()).user.id;
		same = (one) => !one.destination && Object(one.user).id === me;
	} else {
		if (
			!(await call.all('/api/destinations')).some(
				(one) => one.id === destinationId,
			)
		)
			call.refuse('there is no such destination. See destinations.list', 404);
		same = (one) => Object(one.destination).id === destinationId;
	}
	const already = there.find(same);
	if (already) return { subscription: subscription(already), created: false };
	return {
		subscription: subscription(
			await call.saved(path, given({ destination_id: destinationId })),
		),
		created: true,
	};
}

/** Settings of a data source that hold no secret. The others are only named. */
const OPEN = [
	'host',
	'port',
	'dbname',
	'db',
	'database',
	'schema',
	'region',
	'projectId',
	'location',
	'warehouse',
	'catalog',
	'sslmode',
	'use_ssl',
];
/** A name, an address without a sign-in, a number or a switch. People can type a whole connection text into these fields. */
const bare = (value: Raw) =>
	typeof value === 'number' ||
	typeof value === 'boolean' ||
	(typeof value === 'string' &&
		!value.includes('//') &&
		/^[\p{L}\p{N} _.:,$/\\[\]-]*$/u.test(value));
function source(raw: Loose): Loose {
	const { options, groups, paused } = raw;
	const names = Object.keys(Object(options));
	const open = OPEN.filter((name) => bare(Object(options)[name]));
	return {
		...part(raw, ['id', 'name', 'type', 'syntax']),
		paused: Boolean(paused),
		...part(raw, ['pause_reason', 'supports_auto_limit', 'view_only']),
		...(options
			? {
					settings: part(options, open),
					otherSettings: names.filter((name) => !open.includes(name)),
				}
			: {}),
		groups: groups
			? Object.entries(Object(groups)).map(([id, viewOnly]) => ({
					id: Number(id),
					view_only: viewOnly,
				}))
			: undefined,
	};
}

async function dataSources(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { dataSourceId, search, refresh, limit = 50, offset = 0 } = args;
	const path = { dataSourceId };
	switch (id) {
		case 'dataSources.list':
			return every(await call.main(), 'dataSources', source);
		case 'dataSources.get': {
			const raw = Object(await call.main(path));
			return { dataSource: raw.name === undefined ? raw : source(raw) };
		}
		case 'dataSources.test': {
			const { ok, message } = Object(await call.main(path));
			return { ok, error: ok === false ? plain(message) : undefined };
		}
		case 'dataSources.pause':
			return {
				dataSource: source(await call.saved(path, part(args, ['reason']))),
			};
		case 'dataSources.resume':
			return { dataSource: source(await call.saved(path)) };
	}
	const first = await call.main(path, {
		query: given({ refresh: refresh || undefined }),
	});
	const raw = Object(
		await settled(first, 20, working, (job) =>
			call.look('/api/jobs/{job}', { job }),
		),
	);
	if (working(raw))
		call.refuse(
			'Redash is still reading the tables. Try again in a minute',
			503,
		);
	const { result, error } = Object(raw.job);
	const trouble = error || Object(raw.schema).error || Object(result).error;
	// The words of a database can name anything, so they are only given as a result.
	if (trouble)
		call.refuse(
			Object(trouble).code === 1
				? 'Redash cannot list tables for this kind of data source'
				: 'Redash could not read the tables from the database. dataSources.test gives the reason, for administrators',
			502,
		);
	const tables = raw.schema ?? result;
	if (!Array.isArray(tables)) return { tables };
	const found = list(tables).filter(
		({ name }) =>
			search === undefined ||
			String(name).toLowerCase().includes(String(search).toLowerCase()),
	);
	return {
		tables: found
			.slice(Number(offset), Number(offset) + Number(limit))
			.map(({ name, columns }) => ({
				name,
				// Older versions and some data sources only give names.
				columns: (Array.isArray(columns) ? columns : []).map((one) =>
					typeof one === 'string'
						? { name: one }
						: part(one, ['name', 'type', 'comment']),
				),
			})),
		total: found.length,
	};
}

const group = (raw: Loose) =>
	part(raw, ['id', 'name', 'type', 'permissions', 'created_at']);
/** A user. An administrator gets the API key of others from Redash, so only these parts are shown. */
const user = (raw: Loose) =>
	part(raw, [
		'id',
		'name',
		'email',
		'groups',
		'is_disabled',
		'disabled_at',
		'is_invitation_pending',
		'is_email_verified',
		'auth_type',
		'active_at',
		'created_at',
		'updated_at',
	]);

async function groups(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { groupId, userId, dataSourceId, name } = args;
	const path = { groupId };
	if (id === 'groups.list') return every(await call.main(), 'groups', group);
	if (id === 'groups.create') {
		if ((await call.all('/api/groups')).some((one) => one.name === name))
			call.refuse('there is a group with this name already');
		return { group: group(await call.saved({}, { name })) };
	}
	const now = await call.group(args);
	switch (id) {
		case 'groups.rename':
			return { group: group(await call.saved(path, { name })) };
		case 'groups.delete':
			await call.change(path);
			return { deleted: true };
		case 'groups.listMembers':
			return every(await call.main(path), 'users', user);
		case 'groups.listDataSources':
			return every(await call.main(path), 'dataSources', source);
		case 'groups.addMember': {
			const one = await call.user(args);
			// Redash would put the group on the user a second time.
			if (Array.isArray(one.groups) && one.groups.includes(groupId))
				return { user: user(one) };
			return { user: user(await call.saved(path, { user_id: userId })) };
		}
		case 'groups.removeMember': {
			const one = await call.user(args);
			if (!Array.isArray(one.groups) || !one.groups.includes(groupId))
				call.refuse('this user is not in the group', 404);
			if (
				now.name === 'admin' &&
				now.type === 'builtin' &&
				(await call.session()).user.id === userId
			)
				call.refuse(
					'this is the user the key belongs to, who would lose all rights. Another administrator can do it in Redash',
				);
			// A user can have a group more than once, and each request takes one away.
			for (const _ of one.groups.filter((each) => each === groupId))
				await call.change({ groupId, userId });
			return { done: true };
		}
	}
	const access = async () =>
		(await call.all('/api/groups/{groupId}/data_sources', path)).find(
			(one) => one.id === dataSourceId,
		);
	const attached = await access();
	if (id === 'groups.removeAccess') {
		if (!attached) call.refuse('the group does not have this data source', 404);
		await call.change({ groupId, dataSourceId });
		return { done: true };
	}
	await call.source(args);
	const only = args.access === 'view';
	const link = '/api/groups/{groupId}/data_sources/{dataSourceId}';
	const set = () =>
		call.then('POST', link, { groupId, dataSourceId }, { view_only: only });
	if (attached)
		return {
			dataSource: source(
				attached.view_only === only ? attached : Object(await set()),
			),
		};
	/** The request that gives access may have gone through without an answer. */
	let unclear: Raw;
	try {
		const added = await call.saved(path, { data_source_id: dataSourceId });
		if (!only) return { dataSource: source(added) };
	} catch (error) {
		// Only a clear no means that nothing was given.
		if (
			error instanceof ApiError &&
			Number(error.status) < 500 &&
			error.status !== 408
		)
			throw error;
		unclear = error;
	}
	// What counts from here on is what the group really has.
	const held = () => access().catch(() => null);
	if (!only) {
		const has = await held();
		if (has) return { dataSource: source(has) };
		throw unclear;
	}
	// Redash always adds it with full access, which the group must not keep.
	const limited = Object(await set().catch(() => undefined));
	if (limited.view_only === true) return { dataSource: source(limited) };
	let has = await held();
	if (has?.view_only === true) return { dataSource: source(has) };
	if (has !== undefined) {
		const back = await call
			.then('DELETE', link, { groupId, dataSourceId })
			.catch(() => false);
		has = blank(back) ? undefined : await held();
	}
	if (has !== undefined)
		throw new Error(
			'Redash groups.setAccess: the group may have full access now. It could not be limited to view, and Redash did not confirm that it was taken back. Look with groups.listDataSources, and take the data source away with groups.removeAccess.',
		);
	if (unclear)
		throw new Error(
			'Redash groups.setAccess: Redash gave no clear answer, and the group does not have the data source now. Look once more with groups.listDataSources before retrying.',
		);
	call.changed = false;
	throw new Error(
		'Redash groups.setAccess: the access could not be limited to view, so the group did not get the data source.',
	);
}

async function users(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { userId, search, sort, show } = args;
	const path = { userId };
	/** Without a mail server Redash gives the link to the caller. It lets anybody in as this user, so it is not passed on. */
	const invited = (raw: Loose) => ({
		user: user(raw),
		emailed: raw.invite_link === undefined,
	});
	switch (id) {
		case 'users.list':
			return records(
				await call.main(
					{},
					{
						query: given({
							q: search,
							order: sort,
							disabled: show === 'disabled' ? 'true' : undefined,
							pending:
								show === 'pending'
									? 'true'
									: show === 'active'
										? 'false'
										: undefined,
							...page(args),
						}),
					},
				),
				'users',
				user,
			);
		case 'users.get': {
			const raw = Object(await call.main(path));
			return { user: user(raw) };
		}
		case 'users.invite':
			return invited(
				await call.saved({}, { name: args.name, email: args.email }),
			);
	}
	const now = await call.user(args);
	switch (id) {
		case 'users.resendInvite':
			if (!now.is_invitation_pending)
				call.refuse(
					'this user has accepted the invitation. users.sendPasswordReset helps when they cannot sign in',
				);
			if (now.is_disabled)
				call.refuse('this user is disabled. users.enable lets them in again');
			return invited(await call.saved(path));
		case 'users.sendPasswordReset': {
			if (now.is_disabled)
				call.refuse('this user is disabled. users.enable lets them in again');
			if ((await call.session()).config.mailSettingsMissing)
				call.refuse(
					'this Redash has no mail server set up, so it cannot send the link',
				);
			// The answer holds the link itself, which is not passed on.
			if (typeof Object(await call.main(path)).reset_link !== 'string')
				throw new Error(
					'Redash accepted users.sendPasswordReset, but its reply has a shape that is not known. Check the outcome before retrying.',
				);
			return { done: true };
		}
		case 'users.deletePending':
			await call.saved(path);
			return { deleted: true };
		default:
			return { user: user(await call.saved(path)) };
	}
}

const snippet = (raw: Loose) => ({
	...part(raw, [
		'id',
		'trigger',
		'description',
		'snippet',
		'created_at',
		'updated_at',
	]),
	user: who(raw.user),
});

async function snippets(call: Call, id: Id, args: Loose): Promise<Raw> {
	const { snippetId, trigger } = args;
	const path = { snippetId };
	if (id === 'snippets.list')
		return every(await call.main(), 'snippets', snippet);
	if (id === 'snippets.delete') {
		await call.change(path);
		return { deleted: true };
	}
	if (
		trigger !== undefined &&
		(await call.all('/api/query_snippets')).some(
			(one) => one.trigger === trigger && one.id !== snippetId,
		)
	)
		call.refuse('there is a snippet with this trigger already');
	const body = part(args, ['trigger', 'snippet', 'description']);
	return {
		snippet: snippet(
			await call.saved(
				path,
				id === 'snippets.create' ? { description: '', ...body } : body,
			),
		),
	};
}
