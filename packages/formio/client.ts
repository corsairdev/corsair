import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it. On Enterprise its path names the project. */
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
	return url.origin + url.pathname.replace(/\/+$/, '');
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// Lists come from replies and settings that have passed no schema.
const list = (value: unknown) =>
	(Array.isArray(value) ? value : []).map((one) => Object(one) as Loose);

// https://github.com/formio/formio/blob/master/src/resources/Validator.js
// The body of a failed reply can be anything.
function problem(status: number, body: unknown, id: string): Problem {
	const { details, errors, failures, message } = Object(body);
	const said = String(message);
	return {
		text:
			status === 401
				? 'the API key was not accepted, or it may not do this on this server'
				: ENTERPRISE.test(id) && [400, 404].includes(status)
					? 'there is no such record, or this server is not the Enterprise edition that has this'
					: status === 405
						? 'the server does not allow this for this record'
						: said.includes('must be unique')
							? 'the name, path or title is taken'
							: said.includes('Cast to ObjectId')
								? 'an id has 24 characters, 0 to 9 and a to f'
								: said.includes('Could not find the action')
									? 'the form has no such action'
									: Array.isArray(details) || Array.isArray(failures)
										? 'the values do not fit the rules of the form'
										: undefined,
		fields: Array.isArray(details)
			? list(details).map(
					({ path, context }) =>
						`${Array.isArray(path) ? path.join('.') : path}:${Object(context).validator}`,
				)
			: Array.isArray(errors)
				? []
				: Object.keys(Object(errors)),
	};
}

/** What a visitor may do as well. There Form.io answers a wrong key as if it were one. */
const PUBLIC = new Set<Id>([
	'forms.list',
	'forms.get',
	'forms.getFields',
	'forms.getDraft',
	'forms.listVersions',
	'forms.getVersion',
	'submissions.list',
	'submissions.get',
	'submissions.export',
	'submissions.check',
	'submissions.submit',
	'submissions.replace',
	'submissions.replaceMany',
	'submissions.delete',
	'submissions.deleteAll',
	'submissions.listVersions',
	'actions.listTypes',
	'actions.getType',
	'access.get',
	'tokens.create',
]);
const ENTERPRISE =
	/^(forms\.(getDraft|saveDraft|listVersions|getVersion)|submissions\.listVersions|reports\.run)$/;
const PAGED = new Set<Id>(['forms.list', 'submissions.list', 'roles.list']);

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target: Target = {
		base: server(baseUrl),
		headers: { 'x-token': key },
		secrets: [key],
	};
	const call = (values: Loose, route: Route = routes[id], to = target) =>
		run(id, route, to, values, problem);
	/** Reads something on the way. Its refusal is reported as one of this operation. */
	const look = (path: string, values: Loose = {}) =>
		run(
			id,
			{ method: 'GET', path, riskLevel: 'read', own: true, description: '' },
			target,
			values,
			problem,
		);
	const checkKey = () => look('/role');
	const { formId } = args;
	const refuse = (text: string): never => {
		throw new Error(`Form.io ${id}: ${text} Nothing was changed.`);
	};

	const unread = () =>
		new Error(`Form.io ${id}: the actions could not be read.`);
	// An odd reply must not look like a form without actions.
	const records = (value: unknown): Loose[] => {
		if (
			!Array.isArray(value) ||
			!value.every((one) => one && typeof one === 'object')
		)
			throw unread();
		return value;
	};
	// The actions of an export, by name.
	const inventory = (value: unknown) => {
		if (!value || typeof value !== 'object' || Array.isArray(value))
			throw unread();
		return Object.values(value);
	};

	/** The open source server refuses an API key here, but exports the same actions. */
	const actions = async (): Promise<Loose[]> => {
		try {
			return records(await look('/form/{formId}/action', { formId }));
		} catch (error) {
			if (!(error instanceof ApiError) || error.status !== 401) throw error;
		}
		const [form, template] = await Promise.all([
			look('/form/{formId}', { formId }),
			look('/export'),
		]);
		const { machineName } = Object(form);
		const all = Object(template).actions;
		if (typeof machineName !== 'string') throw unread();
		const found = records(inventory(all));
		// An action without its form could belong to this one.
		if (found.some((one) => typeof one.form !== 'string')) throw unread();
		return found.filter((one) => one.form === machineName);
	};

	/** Entries an ordinary write may touch: known fields of a form that only stores them. */
	const guard = async (event: 'create' | 'update', rows: Loose[]) => {
		const other =
			event === 'create' ? 'submissions.submit' : 'submissions.replace';
		const [form, running] = await Promise.all([
			look('/form/{formId}', { formId }),
			actions(),
		]);
		const { components } = Object(form);
		if (!Array.isArray(components))
			return refuse('the fields of the form could not be read.');
		const { keys, password, child } = fields(components);
		if (password)
			refuse(`this form holds passwords. Use ${other} for accounts.`);
		// The server saves it as an entry of that form, also when no value is given for it.
		if (child)
			refuse(
				`this form holds another form, which gets an entry of its own and runs its own actions. Use ${other}.`,
			);
		const busy = running.filter(
			({ name, method, settings }) =>
				(!Array.isArray(method) || method.includes(event)) &&
				(name !== 'save' || Boolean(Object(settings).resource)),
		);
		if (busy.length)
			refuse(
				`the form also runs ${busy.map(({ name }) => (name === 'save' ? 'a copy into another resource' : name)).join(', ')}. Use ${other}.`,
			);
		// The value of a field can be anything until the server has checked it.
		const check = (values: unknown, known: Fields, inside: string) => {
			for (const [key, value] of Object.entries(Object(values))) {
				if (!known.has(key))
					refuse(
						`${inside || 'the form'} has no field ${/^[\w.-]{1,64}$/.test(key) ? JSON.stringify(key) : 'of a name that was given'}. Its fields are ${[...known.keys()].join(', ')}.`,
					);
				const own = known.get(key);
				if (!own || own === PLAIN) continue;
				for (const one of Array.isArray(value) ? value : [value])
					if (typeof one === 'object' || !TEXT.has(own)) check(one, own, key);
			}
		};
		for (const row of rows) check(row.data, keys, '');
		return keys;
	};

	/** A field the form does not have finds nothing, and with __ne it finds everything. */
	const searchable = async (names: string[]) => {
		const wanted = names.flatMap(
			(name) => /^data\.(.+?)(?:__\w+)?$/.exec(name)?.[1] ?? [],
		);
		if (!wanted.length) return;
		const { components } = Object(await look('/form/{formId}', { formId }));
		if (!Array.isArray(components))
			throw new Error(
				`Form.io ${id}: the fields of the form could not be read.`,
			);
		const { keys } = fields(components);
		for (const name of wanted) {
			let inside: Fields | undefined = keys;
			for (const part of name.split('.')) {
				if (!inside) break;
				// Only the rows of a grid have numbers.
				if (/^\d+$/.test(part) && ROWS.has(inside)) continue;
				if (!inside.has(part))
					throw new Error(
						`Form.io ${id}: the form has no field ${name}. Its fields are ${[...keys.keys()].join(', ')}.`,
					);
				inside = inside.get(part);
			}
		}
	};

	// Settings are open: each kind of action has its own.
	const unmasked = (settings: unknown) => {
		const { url, password, headers } = Object(settings);
		if (
			password === HIDDEN ||
			[url, JSON.stringify(headers)].some((one) => MARKED.test(String(one)))
		)
			refuse(
				`give the real address, headers and password of the webhook in place of ${HIDDEN}.`,
			);
	};

	if (PUBLIC.has(id)) await checkKey();
	const { filter, ...rest } = args;
	if (PAGED.has(id) || id === 'submissions.export') {
		const query = filters(id, Object(filter));
		if (id !== 'forms.list') await searchable(Object.keys(query));
		try {
			return await call(rest, routes[id], { ...target, query });
		} catch (error) {
			// Past the last page.
			if (error instanceof ApiError && error.status === 416) return [];
			throw error;
		}
	}
	switch (id) {
		case 'forms.delete':
			// The server says OK for a form it does not have.
			await look('/form/{formId}', args);
			return call(args);
		case 'submissions.delete':
			// The server deletes by the id of the entry alone, whatever its form.
			await look('/form/{formId}/submission/{submissionId}', args);
			return call(args);
		case 'submissions.deleteAll':
			await look('/form/{formId}', args);
			return call(args, routes[id], {
				...target,
				headers: { ...target.headers, 'x-delete-confirm': String(formId) },
			});
		case 'submissions.check':
			return call(args, routes[id], { ...target, query: { dryrun: '1' } });
		case 'submissions.create':
			await guard('create', [args]);
			return call(args);
		case 'submissions.createMany':
		case 'submissions.replaceMany': {
			if (id === 'submissions.createMany')
				await guard('create', args.entries as Loose[]);
			const reply = await call(
				{ formId, body: args.entries },
				{ ...routes[id], whole: true },
			);
			const { upsertedCount, modifiedCount } = Object(reply);
			// The server counts none when it could not write one of them, and saves the others.
			if (
				id === 'submissions.replaceMany' &&
				upsertedCount === 0 &&
				modifiedCount === 0
			)
				throw new Error(
					`Form.io ${id}: an entry could not be written, and the server does not say which others were saved. Sending them again would add those without _id twice. Check the outcome before retrying.`,
				);
			return reply;
		}
		case 'submissions.update': {
			const keys = await guard('update', [args]);
			// The server finds an entry by its id alone, whatever its form.
			const { data } = Object(
				await look('/form/{formId}/submission/{submissionId}', args),
			);
			if (!data || typeof data !== 'object')
				refuse('the entry could not be read.');
			const body = steps('/data', Object(args.data), data, keys);
			return call({ ...args, body }, { ...routes[id], whole: true });
		}
		case 'actions.list':
			return (await actions()).map(hide);
		case 'actions.create':
			unmasked(args.settings);
			// An unknown name is stored without a word and never runs.
			await look('/form/{formId}/actions/{name}', args);
			return hide(await call(args));
		case 'actions.update':
			unmasked(args.settings);
			return hide(await call(args));
		case 'project.export': {
			const template = Object(await call(args));
			if (template.actions === undefined || template.actions === null)
				return template;
			records(inventory(template.actions));
			return {
				...template,
				actions: Object.fromEntries(
					Object.entries(Object(template.actions)).map(([name, one]) => [
						name,
						hide(one),
					]),
				),
			};
		}
		case 'project.import': {
			const { template, withoutSaving } = args;
			const { forms, actions: all } = Object(template);
			const found = list(Object.values(Object(all)));
			for (const one of found)
				if (one.name === 'webhook') unmasked(one.settings);
			// Every form in a template loses the actions it has. Only those in the template come back.
			const bare = Object.keys(Object(forms)).filter(
				(name) =>
					!found.some(
						(one) =>
							one.name === 'save' &&
							one.form === name &&
							// With a resource it stores a copy there, and nothing in this form.
							!Object(one.settings).resource &&
							// The server reads a missing list as an empty one, and then never runs it.
							[one.method]
								.flat()
								.includes('create') &&
							[one.handler].flat().includes('before'),
					),
			);
			if (bare.length && withoutSaving !== true)
				refuse(
					`${bare.map((name) => (/^[\w./-]{1,64}$/.test(name) ? name : 'a form')).join(', ')} would no longer store entries, as actions has no Save Submission for it with create in method, before in handler and no resource in settings. Add one, or set withoutSaving to true if that is meant.`,
				);
			return call({ template });
		}
		case 'tokens.create': {
			const paths = args.allow as { method: string; path: string }[];
			return call({}, routes[id], {
				...target,
				headers: {
					...target.headers,
					// The server reads each path as a pattern that may match anywhere.
					'x-allow': paths
						.map(({ method, path }) => `${method}:${path}$`)
						.join(','),
					'x-expire': String(args.seconds ?? 3600),
				},
			});
		}
		case 'reports.run':
			if (writes(args.pipeline))
				refuse('$out and $merge write to the database.');
			return call({ body: args.pipeline }, { ...routes[id], whole: true });
		default:
			return call(args);
	}
}

const HIDDEN = '[set]';
/** The mark, also with its brackets encoded once or more. */
const MARKED = /(\[|%(25)*5B)set(\]|%(25)*5D)/i;

/**
 * The steps that change only the values that are given. Fields of a container keep
 * the others beside them. Grids and lists are replaced as a whole.
 */
function steps(
	path: string,
	values: Loose,
	stored: Loose,
	known?: Fields,
): Loose[] {
	return Object.entries(values).flatMap(([key, value]) => {
		const at = `${path}/${key.replace(/~/g, '~0').replace(/\//g, '~1')}`;
		const [now, inside] = [stored[key], known?.get(key)];
		const open = [value, now].every(
			(one) => one && typeof one === 'object' && !Array.isArray(one),
		);
		return open && inside && inside !== PLAIN
			? steps(at, Object(value), Object(now), inside)
			: [{ op: 'add', path: at, value }];
	});
}

/** Only the webhook action keeps a password; in the login action it names a field. Its address can hold a key too. */
function hide(action: unknown) {
	const one = Object(action) as Loose;
	if (one.name !== 'webhook' || !one.settings) return one;
	const settings = { ...Object(one.settings) };
	if (settings.password) settings.password = HIDDEN;
	if (settings.url) {
		const url = String(settings.url);
		const host = /^https?:\/\/[^/?#@]+(?=$|[/?#])/i.exec(url)?.[0];
		settings.url = url === host ? url : `${host ?? ''}/${HIDDEN}`;
	}
	if (settings.headers) settings.headers = HIDDEN;
	return { ...one, settings };
}

/** These hold values of their own, so what is inside is not a value of the form. */
const HOLDERS = new Set([
	'container',
	'datagrid',
	'editgrid',
	'datamap',
	'dynamicWizard',
	'form',
	'tree',
	'reviewpage',
	'tagpad',
]);
/** The names of the fields. A container or grid has the fields inside it too. */
type Fields = Map<string, Fields | undefined>;
/** The fields of a grid, which has a list of rows. */
const ROWS = new WeakSet<Fields>();
const NESTED = new Set(['container', 'datagrid', 'editgrid']);
/** These hold one text, number or yes, so there is nothing inside them. */
const SINGLE = new Set([
	'textfield',
	'textarea',
	'number',
	'currency',
	'password',
	'checkbox',
	'email',
	'url',
	'phoneNumber',
	'datetime',
	'day',
	'time',
	'signature',
]);
const PLAIN: Fields = new Map();
/** Fields inside a name that another field uses for one text. */
const TEXT = new WeakSet<Fields>();
// Components come from the server and have passed no schema, so each is read as open.
function fields(components: unknown[]) {
	const keys: Fields = new Map();
	let password = false;
	let child = false;
	// Puts a name such as address.zip in its place, and returns where the fields inside it go.
	const place = (
		to: Fields,
		[first = '', ...more]: string[],
		nested?: Fields,
	): Fields | undefined => {
		const known = to.get(first);
		if (more.length) {
			// This name can hold anything already.
			if (to.has(first) && !known) return nested;
			const inner: Fields = known && known !== PLAIN ? known : new Map();
			if (known === PLAIN) TEXT.add(inner);
			to.set(first, inner);
			return place(inner, more, nested);
		}
		if (!to.has(first)) to.set(first, nested);
		if (!known || !nested) {
			// Two fields with one name: when one can hold anything, so can the name.
			if (known) to.set(first, undefined);
			return nested;
		}
		if (known === nested) return known;
		// One text, or the fields inside. Whichever comes first, both are known.
		const inner = known === PLAIN ? nested : known;
		if (known === PLAIN || nested === PLAIN) TEXT.add(inner);
		to.set(first, inner);
		return inner;
	};
	// `to` is where the names go. Nothing is known about what other holders take.
	const walk = (some: unknown, to?: Fields) => {
		for (const one of list(some)) {
			const {
				key,
				type,
				reference,
				components: own,
				columns,
				rows,
				valueComponent,
			} = one;
			if (type === 'password') password = true;
			// Without a reference it is stored in this entry and runs nothing.
			if (type === 'form' && (reference === undefined || reference))
				child = true;
			let nested: Fields | undefined = NESTED.has(String(type))
				? new Map()
				: undefined;
			if (to && typeof key === 'string' && key) {
				// Several values, a mask with a name and JSON are more than one text.
				const plain =
					SINGLE.has(String(type)) &&
					!one.multiple &&
					!one.allowMultipleMasks &&
					one.as !== 'json';
				const inner = place(
					to,
					key.split('.'),
					nested ?? (plain ? PLAIN : undefined),
				);
				if (nested) nested = inner;
			}
			// After the lines above, as a name with a dot can have made the map of this grid before.
			if (nested && type !== 'container') ROWS.add(nested);
			const held = nested ?? (HOLDERS.has(String(type)) ? undefined : to);
			walk(own, held);
			walk(valueComponent ? [valueComponent] : [], undefined);
			for (const column of list(columns)) walk(column.components, held);
			for (const row of Array.isArray(rows) ? rows : [])
				for (const cell of list(row)) walk(cell.components, held);
		}
	};
	walk(components, keys);
	return { keys, password, child };
}

// A pipeline is open JSON of any depth.
function writes(value: unknown): boolean {
	return (
		typeof value === 'object' &&
		value !== null &&
		Object.entries(value).some(
			([key, inner]) => ['$out', '$merge'].includes(key) || writes(inner),
		)
	);
}

const ENTRY = /^((data|metadata)\.[\w.-]+?|_id|owner|roles|created|modified)$/;
const FORM = /^(_id|title|name|path|type|tags|display|owner|created|modified)$/;
const TESTS = 'ne|gt|gte|lt|lte|in|nin|exists|regex';
/** The server skips a filter it can't read and then answers with everything. */
function filters(id: Id, filter: Loose) {
	const query: Record<string, string> = {};
	for (const [name, value] of Object.entries(filter)) {
		const [field = '', test, ...more] = name.split('__');
		const wrong = (text: string): never => {
			throw new Error(
				`Form.io ${id}: the filter ${JSON.stringify(name)} ${text}.`,
			);
		};
		if (!(id === 'forms.list' ? FORM : ENTRY).test(field))
			wrong('is not a field that can be searched');
		if (more.length || (test !== undefined && !TESTS.split('|').includes(test)))
			wrong(`has an unknown ending, use ${TESTS.replace(/\|/g, ', ')}`);
		// An empty value finds empty fields. With another ending it would match nearly everything.
		if (value === '' && test !== undefined && test !== 'ne')
			wrong('needs a value');
		if (test === 'exists' && !['true', 'false'].includes(String(value)))
			wrong('takes true or false');
		if (test === 'regex') {
			const [, pattern = '', flags] =
				/\/?([^/]+)\/?([^/]+)?/.exec(String(value)) ?? [];
			try {
				if (!pattern) throw new Error();
				new RegExp(pattern, flags);
			} catch {
				wrong('is not a pattern the server can read');
			}
		}
		query[name] = String(value);
	}
	return query;
}
