import { ApiError } from 'corsair/http';
import { hidden, refuseHidden } from './address';
import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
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
			.replace(/\/+$/, '')
			.replace(
				/\/(api(\/v[12](\/docs)?)?|login|register|(projects|tasks|labels|teams|filters|user|notifications)(\/.*)?)$/,
				'',
			)
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;

// What the server says in words, and what it means here.
// https://vikunja.io/docs/errors/
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/^missing, malformed, expired or otherwise invalid token/,
		'the API token was not accepted, or it was made without the permission for this',
	],
	[
		/^This project is archived/,
		'the project is archived, so it can only be read',
	],
	[/^(This|The parent) project is in the trash/, 'the project is in the trash'],
	[/^This task is in the trash/, 'the task is in the trash'],
	[/^This task is not in the trash/, 'the task is not in the trash'],
	[/default project of a user/, 'it is the default project of a user'],
	[
		/cyclic|would create a cycle|child of itself/,
		'it would end up under itself',
	],
	[/identifier already exists/, 'another project has this identifier'],
	[/already (has access|a member|assigned)/, 'they are there already'],
	[/already exists( on the task)?\.$/, 'it is there already'],
	[/last member of a team/, 'a team keeps at least one member'],
	[/last bucket/, 'a view keeps at least one bucket'],
	[/exceeded the limit of tasks/, 'the bucket is full'],
	[
		/need write access|not allowed to do this/i,
		'this user may not do that here',
	],
	[
		/^Uploads are limited|exceeds the (configured|maximum)/,
		'the file is too large for this server',
	],
	[/^Need at least one tasks/, 'the filter finds no task'],
	[/^The task at index/, 'one of the tasks is not valid, so none was made'],
	[/no preview/, 'this file has no preview'],
	[/^The user does not exist/, 'there is no such user'],
	[
		/filter (value|comparator|concatinator|expression)|^The task field/,
		'the filter was not understood',
	],
	[
		/access loss|would lose access/i,
		'people would lose webhooks or public links with this',
	],
];

const NAMES = /^(?:body|query)\.([a-z][a-z0-9_.]{0,60})/;
// The body of a failed reply can be anything.
function problem(_status: number, body: unknown): Problem {
	const { detail, message, code, errors } = Object(body);
	const list = Array.isArray(errors) ? errors.map(Object) : [];
	const texts = [detail, message, ...list.map((error) => error.message)].filter(
		(value) => typeof value === 'string',
	);
	return {
		code,
		text: SAYS.find(([says]) => texts.some((value) => says.test(value)))?.[1],
		fields: list
			.map(({ location }) => NAMES.exec(String(location))?.[1])
			.filter(Boolean),
	};
}

export async function send(
	resolved: string,
	id: keyof typeof routes,
	args: Loose,
) {
	const { baseUrl, key } = JSON.parse(resolved);
	const route: Route = routes[id];
	const target = {
		base: `${server(baseUrl)}/api/v2`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const sent = prepare(id, args);
	if (id === 'webhooks.setEvents')
		sent.target_url = await address(target, args);
	try {
		return finish(await run(id, route, target, sent, problem), LINKS.has(id));
	} catch (error) {
		// "Not modified": the record has these values already, so it is read as it is.
		if (!(error instanceof ApiError && error.status === 304)) throw error;
		const { body: _, contentType: __, ...read } = route;
		return finish(
			await run(id, { ...read, method: 'GET' }, target, args, problem),
		);
	}
}

/** The server wants the address of a webhook with every change, and offers it only in the list. */
async function address(target: Target, { project, webhook }: Loose) {
	for (let page = 1; ; page++) {
		const { items, total_pages: pages } = Object(
			await run(
				'webhooks.list',
				routes['webhooks.list'],
				target,
				{ project, page },
				problem,
			),
		);
		for (const item of Array.isArray(items) ? items : [])
			if (String(item?.id) === String(webhook) && item.target_url)
				return item.target_url;
		if (!(page < pages)) break;
	}
	throw new Error('There is no such webhook in this project.');
}

const PATHS = new Set(
	Object.values(routes).flatMap(({ path }) =>
		[...path.matchAll(/\{(\w+)\}/g)].map(([, name]) => name),
	),
);
const IDS = /_ids?$|^(assignees|labels|add_labels|remove_labels)$/;

/** Ids pass as text too, and the server wants numbers. The input schema lets only whole numbers through. */
// Goes through a whole reply of any shape, which has passed no schema yet.
function numbers(value: unknown, name = ''): unknown {
	if (Array.isArray(value)) return value.map((item) => numbers(item, name));
	if (value && typeof value === 'object')
		return Object.fromEntries(
			Object.entries(value).map(([key, item]) => [key, numbers(item, key)]),
		);
	return typeof value === 'string' && IDS.test(name) ? Number(value) : value;
}

// Lists of ids that the input schema has checked, or nothing.
const people = (list: unknown) =>
	Array.isArray(list) ? list.map((id) => ({ id })) : list;
const only = (args: Loose, names: readonly string[]) =>
	Object.fromEntries(
		names
			.filter((name) => args[name] !== undefined)
			.map((name) => [name, args[name]]),
	);

const SELECTOR = [
	'project_id',
	'project_view_id',
	'filter',
	's',
	'filter_include_nulls',
	'include_subprojects',
	'filter_timezone',
];

/** The server writes the fields that are named, and empties a named one without a value. */
function changes(args: Loose, names: string[]) {
	const { add_labels: add, remove_labels: remove } = args;
	const fields = names.filter((name) => args[name] !== undefined);
	return {
		...(fields.length && {
			fields,
			values: Object.fromEntries(
				fields
					.filter((name) => args[name] !== null)
					.map((name) => [name, args[name]]),
			),
		}),
		...(add || remove ? { label_changes: { add, remove } } : {}),
	};
}

/** Descriptions are rewritten when a change says Markdown, so it says so only with a new one. */
function format(args: Loose) {
	return args.format === 'markdown' && args.description === undefined
		? { ...args, format: undefined }
		: args;
}

function prepare(id: string, raw: Loose): Loose {
	const args = Object.fromEntries(
		Object.entries(raw).map(([name, value]) => [
			name,
			PATHS.has(name) ? value : numbers(value, name),
		]),
	);
	switch (id) {
		case 'projects.duplicate':
			return { ...args, duplicate_shares: false };
		case 'projects.duplicateWithAccess':
			return { ...args, duplicate_shares: true };
		case 'projects.update':
		case 'labels.update':
		case 'filters.update':
		case 'teams.update':
		case 'tasks.update':
			return format(args);
		case 'tasks.create':
			return { ...args, assignees: people(args.assignees) };
		case 'tasks.createMany':
			return {
				...args,
				// The input schema holds a list of tasks here.
				tasks: (args.tasks as Loose[]).map((task) => ({
					...task,
					assignees: people(task.assignees),
				})),
			};
		case 'tasks.removeLabels': {
			const { task_ids, format } = args;
			return { task_ids, format, ...changes(args, []) };
		}
		case 'tasks.updateMany': {
			const { task_ids, format, ...rest } = args;
			return {
				task_ids,
				format,
				...changes(
					rest,
					Object.keys(rest).filter((name) => !name.endsWith('_labels')),
				),
			};
		}
		case 'tasks.updateMatching':
			return {
				format: args.format,
				selector: only(args, SELECTOR),
				...changes(
					args,
					Object.keys(args).filter(
						(name) =>
							!SELECTOR.includes(name) &&
							!name.endsWith('_labels') &&
							name !== 'format',
					),
				),
			};
		case 'tasks.moveMany': {
			const { task_ids, format, ...place } = args;
			return { task_ids, format, ...changes(place, Object.keys(place)) };
		}
		case 'assignees.replace':
			return { ...args, assignees: people(args.assignees) };
		case 'taskLabels.replace':
			return { ...args, labels: people(args.labels) };
		case 'webhooks.create':
			refuseHidden(args.target_url);
			return args;
		case 'attachments.upload': {
			const { file, ...rest } = args;
			return { ...rest, files: file };
		}
	}
	return args;
}

const LINKS = new Set(['shares.list', 'shares.get']);

/** Leaves out the links to schemas, logins in the address of a webhook, and what opens a public link. */
// A reply is checked by the schema of its operation, after this.
function finish(value: unknown, link = false): unknown {
	if (Array.isArray(value)) return value.map((item) => finish(item, link));
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			// People can react with any text, so a name with a list is a reaction.
			.filter(([name, item]) => name !== '$schema' || Array.isArray(item))
			.map(([name, item]) => [
				name,
				name === 'target_url' && !Array.isArray(item)
					? hidden(item)
					: link && name === 'hash' && item
						? '[set]'
						: finish(item, link),
			]),
	);
}
