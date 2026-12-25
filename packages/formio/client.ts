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

	/** The open source server refuses an API key here, but exports the same actions. */
	const actions = async (): Promise<Loose[]> => {
		try {
			return list(await look('/form/{formId}/action', { formId }));
		} catch (error) {
			if (!(error instanceof ApiError) || error.status !== 401) throw error;
		}
		const [form, template] = await Promise.all([
			look('/form/{formId}', { formId }),
			look('/export'),
		]);
		const { machineName } = Object(form);
		const all = Object(template).actions;
		if (typeof machineName !== 'string' || !all || typeof all !== 'object')
			throw new Error(
				`Form.io ${id}: the actions of the form could not be read.`,
			);
		return list(Object.values(all)).filter((one) => one.form === machineName);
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
		const { keys, password } = fields(components);
		if (password)
			refuse(`this form holds passwords. Use ${other} for accounts.`);
		const busy = running.filter(
			({ name, method, settings }) =>
				(!Array.isArray(method) || method.includes(event)) &&
				(name !== 'save' || Boolean(Object(settings).resource)),
		);
		if (busy.length)
			refuse(
				`the form also runs ${busy.map(({ name }) => (name === 'save' ? 'a copy into another resource' : name)).join(', ')}. Use ${other}.`,
			);
		for (const row of rows)
			for (const key of Object.keys(Object(row.data)))
				if (!keys.has(key))
					refuse(
						`the form has no field ${JSON.stringify(key)}. Its fields are ${[...keys].join(', ')}.`,
					);
	};

	if (PUBLIC.has(id)) await checkKey();
	const { filter, ...rest } = args;
	if (PAGED.has(id) || id === 'submissions.export') {
		const query = filters(id, Object(filter));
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
		case 'submissions.replaceMany':
			if (id === 'submissions.createMany')
				await guard('create', args.entries as Loose[]);
			return call(
				{ formId, body: args.entries },
				{ ...routes[id], whole: true },
			);
		case 'submissions.update': {
			await guard('update', [args]);
			const body = Object.entries(Object(args.data)).map(([key, value]) => ({
				op: 'add',
				path: `/data/${key.replace(/~/g, '~0').replace(/\//g, '~1')}`,
				value,
			}));
			return call({ ...args, body }, { ...routes[id], whole: true });
		}
		case 'actions.list':
			return (await actions()).map(hide);
		case 'actions.create':
			// An unknown name is stored without a word and never runs.
			await look('/form/{formId}/actions/{name}', args);
			return hide(await call(args));
		case 'actions.update':
			return hide(await call(args));
		case 'project.export': {
			const template = Object(await call(args));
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

/** Only the webhook action keeps a password; in the login action it names a field. */
function hide(action: unknown) {
	const one = Object(action) as Loose;
	if (one.name !== 'webhook' || !one.settings) return one;
	const { password: _, ...settings } = Object(one.settings);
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
function fields(components: unknown[]) {
	const keys = new Set<string>();
	let password = false;
	const walk = (some: unknown, inside: boolean) => {
		for (const { key, type, components: own, columns, rows } of list(some)) {
			if (type === 'password') password = true;
			if (!inside && typeof key === 'string' && key)
				keys.add(key.split('.')[0] ?? key);
			const held = inside || HOLDERS.has(String(type));
			walk(own, held);
			for (const column of list(columns)) walk(column.components, held);
			for (const row of Array.isArray(rows) ? rows : [])
				for (const cell of list(row)) walk(cell.components, held);
		}
	};
	walk(components, false);
	return { keys, password };
}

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
