import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import type { Raw } from './hide';
import {
	HIDDEN,
	hide,
	REFERENCE,
	refuseMarks,
	secretName,
	servers,
} from './hide';
import type { Problem, Route } from './transport';
import { run } from './transport';

/** Accepts the address as people copy it, and returns it without the page they were on. */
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
	return url.origin;
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;
type Id = keyof typeof routes;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[/not waiting to be resumed/i, 'this run is not waiting for an approval'],
	[/^Not found: workspace/i, 'there is no such workspace on this server'],
	[
		/^Not found|no rows returned|does not exist/i,
		'there is no such record, or this token cannot see it',
	],
	[
		/fork-conflict/i,
		'this workspace is a fork, and the one it came from has the same item. Switch it on in Windmill, where you confirm that both may run',
	],
	[/enterprise|\bEE\b/i, 'this needs Windmill Enterprise'],
	[
		/path conflict|already exists/i,
		'there is something at this path or with this name already',
	],
	[
		/already exists in workspace|already a member/i,
		'this person is in the workspace already',
	],
	[
		/CUSTOM_TAGS|worker tag|^Bad request: Tag /i,
		'this worker tag is not allowed in this workspace',
	],
	[
		/cron/i,
		'the schedule is not right, write six fields that start with seconds',
	],
	[/invalid path/i, 'write the path as u/<user>/<name> or f/<folder>/<name>'],
	[/not an owner|not the owner|owner of/i, 'only an owner of it can do this'],
	[
		/`devops` role/i,
		'this needs a superadmin of the server, with a token that has superadmin rights',
	],
	[
		/admin/i,
		'this needs an admin of the workspace, with a token that has admin rights',
	],
	[/missing field `(\w+)`/i, 'a required value is missing'],
];

// Windmill answers a failure in plain words, not in JSON.
function problem(_status: number, body: Raw): Problem {
	// A path in it can hold any word.
	const words = String(body ?? '')
		.slice(0, 2000)
		.replace(/\b[ufg]\/[^\s'"`,;:]+/g, '…');
	return { text: SAYS.find(([says]) => says.test(words))?.[1] };
}

/** Hides all of a value but what only points to a secret. */
// A value of any form can come in, and none of its names is taken as harmless.
function sealed(value: Raw): Raw {
	if (
		value === null ||
		value === undefined ||
		value === '' ||
		typeof value === 'boolean'
	)
		return value;
	if (typeof value === 'string' && REFERENCE.test(value)) return value;
	if (Array.isArray(value)) return value.map(sealed);
	if (typeof value !== 'object') return HIDDEN;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [name, sealed(item)]),
	);
}

/** Hides the fields that the type of a resource marks as a password. */
// A type and a value have passed no schema yet.
function byType(schema: Raw, value: Raw, shown: Raw): Raw {
	const { password, format, properties, items, oneOf, anyOf, allOf } =
		Object(schema);
	if (password === true || format === 'password') return sealed(value);
	let now = shown;
	if (Array.isArray(value) && Array.isArray(now) && items)
		now = now.map((item, n) =>
			byType(Array.isArray(items) ? items[n] : items, value[n], item),
		);
	if (
		properties &&
		value &&
		typeof value === 'object' &&
		!Array.isArray(value) &&
		now &&
		typeof now === 'object'
	)
		now = Object.fromEntries(
			Object.entries(Object(now)).map(([name, item]) => [
				name,
				byType(Object(properties)[name], Object(value)[name], item),
			]),
		);
	for (const one of [oneOf, anyOf, allOf].flatMap((list) =>
		Array.isArray(list) ? list : [],
	))
		now = byType(one, value, now);
	return now;
}

/** A variable is called by the end of its path. */
// The reply has passed no schema yet.
function variable(row: Raw): Raw {
	const { path, value } = Object(row);
	if (
		typeof path !== 'string' ||
		!secretName(path.slice(path.lastIndexOf('/') + 1))
	)
		return row;
	return { ...Object(row), value: value ? sealed(value) : value };
}

const same = (one: Raw, other: Raw) =>
	JSON.stringify(one ?? null) === JSON.stringify(other ?? null);

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: Raw, fields: readonly string[]): Loose {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(
			([name, item]) => fields.includes(name) && item !== null,
		),
	);
}

// The reply has passed no schema yet.
function show(id: Id, reply: Raw): Raw {
	switch (id) {
		case 'jobs.runScript':
		case 'jobs.runScriptVersion':
		case 'jobs.runFlow':
		case 'jobs.runCode':
		case 'jobs.runFlowSteps':
			return { jobId: String(reply).trim() };
		case 'jobs.cancel':
		case 'jobs.forceCancel':
			return /already completed$/.test(String(reply).trim())
				? { message: 'It had finished before.', changed: false }
				: { message: String(reply).trim(), changed: true };
		case 'jobs.deleteContent':
			if (Object(reply).deleted !== true)
				throw new Error(
					'Windmill jobs.deleteContent: the reply does not show it deleted. Check the outcome before retrying.',
				);
			return reply;
		case 'jobs.resolve':
		case 'jobs.unresolve':
			return { changed: reply };
		case 'jobs.countCompleted':
			return { count: reply };
		case 'jobs.getLogs':
		case 'jobs.getFlowLogs':
			return { log: String(reply) };
		case 'jobs.getResult':
			return { result: reply };
		case 'jobs.getArguments':
		case 'inputs.getArguments':
			return { args: reply };
		case 'scripts.create':
		case 'scripts.update':
			return { hash: String(reply).trim() };
		case 'scripts.archiveVersion': {
			// The answer is the whole version, with its code.
			const version = pick(JSON.parse(String(reply)), [
				'hash',
				'path',
				'archived',
			]);
			if (version.archived !== true)
				throw new Error(
					'Windmill scripts.archiveVersion: the reply does not show it archived. Check the outcome before retrying.',
				);
			return version;
		}
		case 'scripts.delete':
			return { message: JSON.parse(String(reply)) };
		case 'inputs.create':
			return { id: String(reply).trim().replace(/^"|"$/g, '') };
		case 'variables.getSecret':
		case 'resources.getWithSecrets':
			return { value: reply };
		case 'httpRoutes.checkAddress':
			return { taken: reply };
		case 'variables.get':
			return variable(reply);
		case 'variables.list':
			return Array.isArray(reply) ? reply.map(variable) : reply;
	}
	if (id.endsWith('.exists')) return { exists: reply };
	if (
		table[id].riskLevel !== 'read' &&
		(typeof reply === 'string' || (DONE[id] && !reply))
	)
		return { message: String(reply ?? '').trim() || 'Done' };
	return reply;
}

const ROLES: Record<string, Loose> = {
	admin: { is_admin: true },
	developer: { is_admin: false, operator: false },
	operator: { is_admin: false, operator: true },
};

// The settings each update route would clear when they are left out.
const SCRIPT = [
	'path',
	'summary',
	'description',
	'content',
	'schema',
	'is_template',
	'lock',
	'language',
	'kind',
	'tag',
	'envs',
	'concurrent_limit',
	'concurrency_time_window_s',
	'on_concurrency_limit',
	'cache_ttl',
	'cache_ignore_s3_path',
	'dedicated_worker',
	'ws_error_handler_muted',
	'priority',
	'restart_unless_cancelled',
	'timeout',
	'delete_after_secs',
	'concurrency_key',
	'debounce_key',
	'debounce_delay_s',
	'debounce_args_to_accumulate',
	'max_total_debouncing_time',
	'max_total_debounces_amount',
	'visible_to_runner_only',
	'auto_kind',
	'has_preprocessor',
	'on_behalf_of_email',
	'on_behalf_of',
	'assets',
	'modules',
	'labels',
];
// These are worked out from the code, so new code gets new ones.
const FROM_CODE = ['lock', 'schema', 'assets', 'auto_kind', 'has_preprocessor'];
const FLOW = [
	'path',
	'summary',
	'description',
	'value',
	'schema',
	'tag',
	'ws_error_handler_muted',
	'priority',
	'dedicated_worker',
	'timeout',
	'visible_to_runner_only',
	'on_behalf_of_email',
	'on_behalf_of',
	'labels',
];
const SCHEDULE = [
	'schedule',
	'timezone',
	'args',
	'summary',
	'description',
	'on_failure',
	'on_failure_times',
	'on_failure_exact',
	'on_failure_extra_args',
	'on_recovery',
	'on_recovery_times',
	'on_recovery_extra_args',
	'on_success',
	'on_success_extra_args',
	'ws_error_handler_muted',
	'retry',
	'no_flow_overlap',
	'tag',
	'paused_until',
	'cron_version',
	'dynamic_skip',
	'permissioned_as',
	'labels',
];
const ROUTE = [
	'path',
	'script_path',
	'route_path',
	'workspaced_route',
	'summary',
	'description',
	'static_asset_config',
	'is_flow',
	'http_method',
	'authentication_resource_path',
	'request_type',
	'authentication_method',
	'is_static_website',
	'wrap_body',
	'raw_string',
	'allowed_origins',
	'error_handler_path',
	'error_handler_args',
	'retry',
	'permissioned_as',
	'labels',
];

const UUID = /^"?[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}"?$/;
const HASH = /^[0-9a-f]{16}$/;
const PATH = /^"?[ufg]\/[^\s"]+"?$/;
const BLANK = /^$/;
const STOPPED =
	/^(?:[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}|queued job id \S+ is already completed)$/;
// What the server answers when a change is done. It sends every status with a text.
const DONE: Partial<Record<Id, RegExp>> = {
	'trash.restore': / restored$/,
	'trash.delete': /^permanently deleted$/,
	'trash.empty': /^\d+ items permanently deleted$/,
	'users.update': /^user .* updated$/,
	'users.remove': /^username .* deleted$/,
	'users.invite': /^user .* invited$/,
	'users.add': /^user .* added$/,
	'users.revokeInvite': /^invite .* deleted$/,
	'tokens.delete': /^deleted [1-9]\d* tokens/,
	'variables.create': /^variable .* created$/,
	'variables.delete': /^variable .* deleted$/,
	'variables.update': /^variable .* updated( \(npath: .*\))?$/,
	'resources.create': /^resource .* created$/,
	'resources.delete': /^resource .* deleted$/,
	'resources.update': /^resource .* updated( \(npath: .*\))?$/,
	'resources.restoreVersion': /^resource .* restored to version \d+$/,
	'resources.createType': /^resource_type .* created$/,
	'resources.deleteType': /^resource_type .* deleted$/,
	'resources.updateType': /^resource_type .* updated$/,
	'scripts.create': HASH,
	'scripts.update': HASH,
	'scripts.archive': BLANK,
	'scripts.archiveVersion': /^\{.*\}$/s,
	'scripts.delete': /^"[ufg]\/[^\s"]+"$/,
	'scripts.setVersionNote': BLANK,
	'flows.setVersionNote': BLANK,
	'flows.create': PATH,
	'flows.update': PATH,
	'flows.setArchived': /^Flow .* (un)?archived$/,
	'flows.delete': /^Flow .* deleted$/,
	'apps.delete': /^app .* deleted$/,
	'jobs.runScript': UUID,
	'jobs.runScriptVersion': UUID,
	'jobs.runFlow': UUID,
	'jobs.runCode': UUID,
	'jobs.runFlowSteps': UUID,
	'jobs.startNow': UUID,
	'jobs.cancel': STOPPED,
	'jobs.forceCancel': STOPPED,
	'approvals.answer': BLANK,
	'schedules.create': PATH,
	'schedules.update': PATH,
	'schedules.setEnabled': / to status (true|false)$/,
	'schedules.delete': /^schedule .* deleted$/,
	'httpRoutes.create': PATH,
	'httpRoutes.update': /^Trigger .* updated$/,
	'httpRoutes.delete': /^Trigger .* deleted$/,
	'httpRoutes.setMode': /^Trigger .* (enabled|disabled|suspended)$/,
	'groups.create': /^Created group /,
	'groups.update': /^Edited group /,
	'groups.delete': /^delete group /,
	'groups.addUser': /^Added .* to group /,
	'groups.removeUser': /^Removed .* to group /,
	'folders.create': /^Created folder /,
	'folders.update': /^Updated folder /,
	'folders.delete': /^delete folder /,
	'folders.addOwner': /^Added .* to folder /,
	'folders.removeOwner': /^Removed .* to folder /,
	'sharing.add': /^Successfully /,
	'sharing.remove': /^Successfully /,
	'inputs.create': UUID,
	'inputs.update': UUID,
	'inputs.delete': UUID,
};
/** Takes a change for done only when the server says it in its own words. */
// The reply has passed no schema yet.
function confirm(id: Id, reply: Raw) {
	const words = DONE[id];
	const text = reply === null || reply === undefined ? '' : reply;
	if (words && (typeof text !== 'string' || !words.test(text.trim())))
		throw new Error(
			`Windmill ${id}: the server did not say that it is done. Check the outcome before retrying.`,
		);
	return reply;
}

/** The read that shows whether a change is there. The server also says yes to some that it did not make. */
const AFTER: Partial<
	Record<
		Id,
		(args: Loose) => [name: Id, at: Loose, holds: (now: Raw) => boolean]
	>
> = {
	'sharing.add': ({ kind, path, owner, write }) => [
		'sharing.get',
		{ kind, path },
		(now) => Object(now)[String(owner)] === write,
	],
	'sharing.remove': ({ kind, path, owner }) => [
		'sharing.get',
		{ kind, path },
		(now) =>
			typeof now === 'object' &&
			now !== null &&
			!Object.hasOwn(now, String(owner)),
	],
	'folders.addOwner': ({ name, owner }) => [
		'folders.get',
		{ name },
		(now) => listed(now, 'owners', owner),
	],
	'folders.removeOwner': ({ name, owner }) => [
		'folders.get',
		{ name },
		(now) => listed(now, 'owners', owner) === false,
	],
	'groups.addUser': ({ name, username }) => [
		'groups.get',
		{ name },
		(now) => listed(now, 'members', username),
	],
	'groups.removeUser': ({ name, username }) => [
		'groups.get',
		{ name },
		(now) => listed(now, 'members', username) === false,
	],
	'users.update': ({ username, role, disabled }) => [
		'users.get',
		{ username },
		(now) =>
			fits(now, {
				username,
				...ROLES[String(role)],
				...(disabled !== undefined && { disabled }),
			}),
	],
	'users.add': ({ email, role }) => [
		'users.list',
		{},
		(now) => fits(byMail(now, email), ROLES[String(role)]),
	],
	'users.invite': ({ email, role }) => [
		'users.listInvites',
		{},
		(now) => fits(byMail(now, email), ROLES[String(role)]),
	],
	'schedules.setEnabled': ({ path, enabled }) => [
		'schedules.get',
		{ path },
		(now) => fits(now, { path, enabled }),
	],
	'flows.setArchived': ({ path, archived }) => [
		'flows.get',
		{ path },
		(now) => fits(now, { path, archived }),
	],
	'scripts.archive': ({ path }) => [
		'scripts.get',
		{ path },
		(now) => fits(now, { path, archived: true }),
	],
};
// These read replies that have passed no schema yet.
function listed(now: Raw, field: string, name: Raw) {
	const all = Object(now)[field];
	if (!Array.isArray(all)) throw new Error('not a list');
	return all.includes(name);
}
const byMail = (all: Raw, email: Raw) =>
	(Array.isArray(all) ? all : []).find(
		(one) =>
			String(Object(one).email).toLowerCase() === String(email).toLowerCase(),
	);
const fits = (now: Raw, wanted: Loose = {}) =>
	Boolean(now) &&
	Object.entries(wanted).every(([name, value]) =>
		same(Object(now)[name], value),
	);

/** One earlier value of a resource. Its secrets are in it, so it is only looked at. */
const VERSION: Route = {
	method: 'GET',
	path: '/w/{workspace}/resources/history/v/{id}',
	riskLevel: 'read',
	description: 'Gives one version of a resource.',
};

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, workspace, key } = JSON.parse(resolved);
	refuseMarks(args);
	if (!/^[\w-]+$/.test(workspace))
		throw new Error('The workspace is its id: letters, digits, _ and -.');
	const target = {
		base: `${server(baseUrl)}/api`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key, args.value].filter((value) => typeof value === 'string'),
	};
	const call = (name: Id | Route, sent: Loose) => {
		const route: Route = typeof name === 'string' ? table[name] : name;
		const fixed = typeof name === 'string' ? FIXED[name] : undefined;
		return run(
			id,
			{
				...route,
				path: route.path.replace('{workspace}', workspace),
				...(fixed && {
					query: [...(route.query ?? []), ...Object.keys(fixed)],
				}),
			},
			target,
			{
				...(route.query?.includes('per_page') &&
					name !== 'runnables.search' && { per_page: 100 }),
				...sent,
				...fixed,
			},
			problem,
		);
	};
	/** Reads the item that is about to change, and makes sure that it is the right one. */
	const current = async (name: Id): Promise<Loose> => {
		const record = Object(await call(name, { path: args.path })) as Loose;
		if (record.path !== args.path)
			throw new Error('The item could not be read, so nothing was changed.');
		return record;
	};
	const finish = async (sent: Loose) => {
		const reply = await call(id, sent);
		// The server says this in the same way as a token it did delete.
		if (id === 'tokens.delete' && /^deleted 0 /.test(String(reply)))
			throw new Error(
				'You have no token that starts like this. Nothing was deleted.',
			);
		const shown = show(id, confirm(id, reply));
		return id === 'variables.getSecret' || id === 'resources.getWithSecrets'
			? shown
			: hide(shown);
	};
	/** Reads again what was changed. */
	const again = async (name: Id, at: Loose) =>
		call(name, at).catch(() => {
			throw new Error(
				`Windmill ${id}: the server took the change, but it could not be read again. Check the outcome before retrying.`,
			);
		});
	/** Makes sure that the item is now as it was asked for. */
	const settled = async (name: Id, at: Loose, wanted: Loose, why = '') => {
		const now = Object(await again(name, at)) as Loose;
		for (const [field, value] of Object.entries(wanted))
			if (!same(now[field], value))
				throw new Error(
					`Windmill ${id}: the server took the change, but ${field} is ${hide(JSON.stringify(now[field] ?? null))} now and not ${hide(JSON.stringify(value ?? null))}.${why} Look at it before you go on.`,
				);
		return now;
	};
	/** Who saves an item becomes the one it runs as. Only an admin or a deployer can keep someone else. */
	const keep = async (runsAs: Raw) => {
		const me = Object(await call('users.whoami', {})) as Loose;
		if (typeof me.username !== 'string')
			throw new Error(
				'The user of this connection could not be read, so nothing was changed.',
			);
		const own = me.username.includes('@') ? me.username : `u/${me.username}`;
		const other = Boolean(runsAs) && runsAs !== own && runsAs !== me.email;
		const may =
			me.is_admin === true ||
			(Array.isArray(me.groups) && me.groups.includes('wm_deployers'));
		if (other && !may)
			throw new Error(
				`This runs as ${runsAs}, and saved by this connection it would run as ${own}, so nothing was changed. An admin or a member of the group wm_deployers can change it.`,
			);
		return { own, other };
	};
	/** Gives a resource without its secrets, also those that only its type names. */
	const resource = async (record: Loose): Promise<Loose> => {
		const shown = {
			...Object(hide(record)),
			value: hide(record.value, 'value', true),
		} as Loose;
		if (typeof record.value !== 'object' || record.value === null) return shown;
		const type = await call('resources.getType', {
			name: record.resource_type,
		}).catch((error) => {
			// Without its type, nobody can tell which fields are secret.
			if ([403, 404].includes(Object(error).status)) return undefined;
			throw error;
		});
		const { name, schema } = Object(type) as Loose;
		return {
			...shown,
			value:
				name === undefined
					? sealed(record.value)
					: byType(schema, record.value, shown.value),
		};
	};
	/** An AI agent can run as one person for everyone. Windmill puts in the writer, unless told to keep the other. */
	const agent = async (type: Raw, value: Raw) => {
		const { run_on_behalf_of, on_behalf_of } = Object(value) as Loose;
		if (type !== 'ai_agent' || run_on_behalf_of !== true) return undefined;
		const { own } = await keep(on_behalf_of);
		return { preserve_on_behalf_of: true, runsAs: on_behalf_of ?? own };
	};
	const saveResource = async (
		sent: Loose,
		runs: Awaited<ReturnType<typeof agent>>,
	) => {
		const { runsAs, ...flag } = runs ?? {};
		const reply = await finish({ ...sent, ...flag });
		if (runs) {
			const { value } = Object(
				await again('resources.get', { path: args.path }),
			) as Loose;
			if (Object(value).on_behalf_of !== runsAs)
				throw new Error(
					`Windmill ${id}: the agent was saved, but it runs as ${Object(value).on_behalf_of} now and not as ${runsAs}. Look at it before you go on.`,
				);
		}
		return reply;
	};
	const job = async (at: Raw) => {
		const run = Object(await call('jobs.get', { id: at })) as Loose;
		if (
			String(run.id).toLowerCase() !== String(at).toLowerCase() ||
			typeof run.type !== 'string'
		)
			throw new Error('The run could not be read, so nothing was changed.');
		return run;
	};
	/** Windmill gives rights to any name, also of nobody, so the name is looked up first. */
	const known = async (owner: string) => {
		const name = owner.slice(2);
		const missing = (what: string) =>
			new Error(`There is no ${what} ${name} in this workspace.`);
		if (!owner.startsWith('u/')) {
			const group = await call('groups.get', { name }).catch((error) => {
				throw Object(error).status === 404 ? missing('group') : error;
			});
			if (Object(group).name !== name)
				throw new Error('The group could not be read, so nothing was changed.');
			return;
		}
		const all = await call('users.list', {});
		if (!Array.isArray(all))
			throw new Error('The names could not be read, so nothing was changed.');
		if (!all.some((item) => Object(item).username === name))
			throw missing('member');
	};
	switch (id) {
		case 'jobs.waitForResult': {
			const until = Date.now() + Number(args.wait_seconds ?? 10) * 1000;
			for (let wait = 250; ; wait = Math.min(wait * 2, 2000)) {
				const answer = Object(await call(id, { id: args.id })) as Loose;
				if (typeof answer.completed !== 'boolean')
					throw new Error('The state of the run could not be read.');
				if (answer.completed || Date.now() + wait > until) return hide(answer);
				await pause(wait);
			}
		}
		case 'scripts.update': {
			const now = await current('scripts.get');
			if (
				typeof now.hash !== 'string' ||
				typeof now.content !== 'string' ||
				typeof now.archived !== 'boolean'
			)
				throw new Error(
					'The script could not be read, so nothing was changed.',
				);
			if (now.archived)
				throw new Error(
					'This script is archived, and a change would bring it back, so nothing was changed. To bring it back, use scripts.create at the same path.',
				);
			if (now.codebase)
				throw new Error(
					'This script was built from a code base with the Windmill CLI, so nothing was changed. Deploy it from there.',
				);
			const renewed = args.content !== undefined || args.language !== undefined;
			const runsAs = now.on_behalf_of ?? now.on_behalf_of_email;
			if (runsAs) await keep(runsAs);
			const saved = await finish({
				...pick(
					now,
					SCRIPT.filter((name) => !renewed || !FROM_CODE.includes(name)),
				),
				...filled(args),
				// When someone deploys in between, the server refuses this one.
				parent_hash: now.hash,
				...(Boolean(runsAs) && { preserve_on_behalf_of: true }),
			});
			const { hash } = Object(saved) as Loose;
			await settled(
				'scripts.getVersion',
				{ hash },
				{ path: args.path, on_behalf_of: now.on_behalf_of },
			);
			return saved;
		}
		case 'flows.update': {
			const now = await current('flows.get');
			if (
				!Array.isArray(Object(now.value).modules) ||
				typeof now.archived !== 'boolean'
			)
				throw new Error('The flow could not be read, so nothing was changed.');
			if (now.archived)
				throw new Error(
					'This flow is archived, so nothing was changed. Bring it back first with flows.setArchived.',
				);
			const runsAs = now.on_behalf_of ?? now.on_behalf_of_email;
			if (runsAs) await keep(runsAs);
			const saved = await finish({
				...pick(now, FLOW),
				...filled(args),
				value: { ...Object(now.value), ...Object(args.value) },
				...(Boolean(runsAs) && { preserve_on_behalf_of: true }),
			});
			await settled(
				'flows.get',
				{ path: args.path },
				{ on_behalf_of: now.on_behalf_of, archived: false },
			);
			return saved;
		}
		case 'schedules.create': {
			const { message } = Object(await finish(prepare(id, args))) as Loose;
			const now = await settled(
				'schedules.get',
				{ path: args.path },
				{ enabled: args.enabled },
				FORK,
			);
			return {
				message,
				permissioned_as: now.permissioned_as,
				enabled: now.enabled,
			};
		}
		case 'schedules.update': {
			const now = await current('schedules.get');
			if (
				typeof now.permissioned_as !== 'string' ||
				typeof now.enabled !== 'boolean'
			)
				throw new Error(
					'The schedule could not be read, so nothing was changed.',
				);
			await keep(now.permissioned_as);
			const saved = await finish({
				...pick(now, SCHEDULE),
				...filled(args),
				path: args.path,
				preserve_permissioned_as: true,
			});
			await settled(
				'schedules.get',
				{ path: args.path },
				{
					...pick(now, ['permissioned_as', 'enabled']),
					...pick(filled(args), ['schedule', 'timezone']),
				},
			);
			return saved;
		}
		case 'httpRoutes.create': {
			const { message } = Object(await finish(prepare(id, args))) as Loose;
			const now = await settled(
				'httpRoutes.get',
				{ path: args.path },
				pick(args, ['mode', ...CALLED]),
				FORK,
			);
			return { message, permissioned_as: now.permissioned_as, mode: now.mode };
		}
		case 'httpRoutes.setMode': {
			const now = await current('httpRoutes.get');
			if (typeof now.permissioned_as !== 'string')
				throw new Error('The route could not be read, so nothing was changed.');
			const { other } = await keep(now.permissioned_as);
			// The switch of the server always puts in the caller. An update can keep who it runs as.
			if (other)
				confirm(
					'httpRoutes.update',
					await call('httpRoutes.update', {
						...pick(now, ROUTE),
						mode: args.mode,
						preserve_permissioned_as: true,
					}),
				);
			else await finish(args);
			await settled(
				'httpRoutes.get',
				{ path: args.path },
				{ mode: args.mode, permissioned_as: now.permissioned_as },
				FORK,
			);
			return { message: `The route is ${args.mode}` };
		}
		case 'httpRoutes.update': {
			const now = await current('httpRoutes.get');
			if (
				typeof now.permissioned_as !== 'string' ||
				typeof now.mode !== 'string'
			)
				throw new Error('The route could not be read, so nothing was changed.');
			const sent = {
				...pick(now, ROUTE),
				...filled(args),
				preserve_permissioned_as: true,
			} as Loose;
			if (
				!['none', 'windmill'].includes(String(sent.authentication_method)) &&
				!sent.authentication_resource_path
			)
				throw new Error(
					'This authentication_method needs authentication_resource_path, so nothing was changed.',
				);
			if (
				sent.authentication_method === 'custom_script' &&
				sent.raw_string !== true
			)
				throw new Error(
					'custom_script needs raw_string: true, so nothing was changed.',
				);
			await keep(now.permissioned_as);
			const saved = await finish(sent);
			await settled(
				'httpRoutes.get',
				{ path: args.path },
				{
					...pick(now, ['permissioned_as', 'mode']),
					...pick(filled(args), CALLED),
				},
				' Only an admin can change the address of a route without the workspace in it.',
			);
			return saved;
		}
		case 'resources.update': {
			const { set, remove, ...rest } = args;
			if (set === undefined && remove === undefined) return finish(rest);
			const now = await current('resources.get');
			const { value } = now;
			if (typeof value !== 'object' || value === null || Array.isArray(value))
				throw new Error(
					'This resource does not consist of fields, so nothing was changed.',
				);
			// The input schema has checked both.
			const gone = (remove ?? []) as string[];
			const missing = gone.find((name) => !Object.hasOwn(value, name));
			if (missing !== undefined)
				throw new Error(
					`The resource has no field ${missing}, so nothing was changed.`,
				);
			const next = Object.fromEntries(
				Object.entries({ ...value, ...Object(set) }).filter(
					([name]) => !gone.includes(name),
				),
			);
			const { value: shown } = await resource(now);
			const staying = Object.keys(next).filter(
				(name) =>
					!Object.hasOwn(Object(set), name) &&
					!same(Object(shown)[name], Object(value)[name]),
			);
			if (staying.length && !same(servers(value), servers(next)))
				throw new Error(
					`The address would change while ${staying.join(', ')} stays, which this plugin does not show, so nothing was changed. Give ${staying.length > 1 ? 'them' : 'it'} again in set.`,
				);
			return saveResource(
				{ ...rest, value: next },
				await agent(now.resource_type, next),
			);
		}
		case 'resources.create':
			return saveResource(args, await agent(args.resource_type, args.value));
		case 'resources.get':
			return resource(await current(id));
		case 'trash.get': {
			const item = Object(await call(id, args)) as Loose;
			const { item_kind, item_data } = item;
			const data = { ...Object(item_data) } as Loose;
			// A resource goes there with the variables that belonged to it.
			if (Array.isArray(data.linked_variables))
				data.linked_variables = data.linked_variables.map(variable);
			if (item_kind === 'variable') data.row = variable(data.row);
			const safe = { ...Object(hide({ ...item, item_data: data })) } as Loose;
			if (item_kind === 'resource' && data.row)
				safe.item_data = {
					...Object(safe.item_data),
					row: await resource(Object(data.row)),
				};
			return safe;
		}
		case 'resources.restoreVersion': {
			const { value } = Object(await call(VERSION, args)) as Loose;
			const { run_on_behalf_of, on_behalf_of } = Object(value) as Loose;
			if (value === undefined)
				throw new Error(
					'The version could not be read, so nothing was changed.',
				);
			if (
				run_on_behalf_of === true &&
				on_behalf_of &&
				(await keep(undefined)).own !== on_behalf_of
			)
				throw new Error(
					`In this version the agent runs as ${on_behalf_of}. Windmill would make it run as you, so nothing was changed. Restore it in Windmill, or change it with resources.update.`,
				);
			break;
		}
		case 'jobs.rerun': {
			const left_out: { id: string; reason: string }[] = [];
			const ready: string[] = [];
			const paths = new Set<string>();
			const look = async (at: string) => {
				const run = await job(at).catch((error) => {
					if (Object(error).status === 404) return undefined;
					throw error;
				});
				const reason = !run
					? 'There is no such run that you can see.'
					: run.type !== 'CompletedJob'
						? 'It has not finished yet.'
						: !/^(script|flow|singlestepflow)$/.test(String(run.job_kind)) ||
								typeof run.script_path !== 'string'
							? 'It is no run of a saved script or flow.'
							: undefined;
				if (reason) left_out.push({ id: at, reason });
				else {
					ready.push(at);
					paths.add(String(run?.script_path));
				}
			};
			// The input schema has checked the ids.
			const ids = [
				...new Set((args.job_ids as string[]).map((one) => one.toLowerCase())),
			];
			for (let n = 0; n < ids.length; n += 5)
				await Promise.all(ids.slice(n, n + 5).map(look));
			if (!ready.length)
				throw new Error(
					`Nothing was started. ${left_out.map(({ id: one, reason }) => `${one}: ${reason}`).join(' ')}`,
				);
			const reply = await call(id, {
				job_ids: ready,
				// Without this, a script runs again as it was then. A flow always runs as it is now.
				script_options_by_path: Object.fromEntries(
					[...paths].map((path) => [path, { use_latest_version: true }]),
				),
				flow_options_by_path: {},
			});
			const lines = String(reply)
				.split('\n')
				.map((line) => line.trim())
				.filter(Boolean);
			const jobIds = lines.filter((line) => UUID.test(line));
			if (jobIds.length !== ready.length || jobIds.length < lines.length)
				throw new Error(
					`Windmill jobs.rerun: not every run was started. Started: ${jobIds.join(', ') || 'none that the server named'}. Check the outcome before retrying.`,
				);
			return { jobIds, left_out };
		}
		case 'jobs.cancelMany': {
			const cancelled = await call(id, prepare(id, args));
			if (
				!Array.isArray(cancelled) ||
				!cancelled.every((one) => UUID.test(String(one)))
			)
				throw new Error(
					'Windmill jobs.cancelMany: the server did not say which runs it stopped. Check the outcome before retrying.',
				);
			// The input schema has checked the ids.
			const asked = [...new Set(args.job_ids as string[])];
			return {
				cancelled,
				left_out: asked.filter((one) => !cancelled.includes(one.toLowerCase())),
			};
		}
		case 'jobs.forceCancel': {
			let top = await job(args.id);
			for (let n = 0; top.parent_job && n < 50; n += 1) {
				const above = await job(top.parent_job);
				if (above.type === 'CompletedJob') break;
				top = above;
			}
			if (top.id !== String(args.id).toLowerCase())
				throw new Error(
					`This run is a step of the run ${top.id}, and Windmill would end all of that, so nothing was changed. To end the whole run, give its id. To stop only the step, use jobs.cancel.`,
				);
			break;
		}
		case 'groups.addUser':
			await known(`u/${args.username}`);
			break;
		case 'folders.addOwner':
		case 'sharing.add':
			await known(String(args.owner));
			break;
		case 'groups.removeUser': {
			const { name, members } = Object(
				await call('groups.get', { name: args.name }),
			) as Loose;
			if (name !== args.name || !Array.isArray(members))
				throw new Error('The group could not be read, so nothing was changed.');
			if (!members.includes(args.username))
				throw new Error(`${args.username} is not in this group.`);
			break;
		}
		case 'inputs.update':
		case 'inputs.delete': {
			// The server says yes, too, when the input is of someone else or is not there.
			const there = () =>
				call('inputs.getArguments', { id: args.id }).then(
					() => true,
					(error) => {
						if (Object(error).status === 404) return false;
						throw error;
					},
				);
			if (!(await there()))
				throw new Error('There is no such saved input that you can see.');
			confirm(id, await call(id, args));
			if (id === 'inputs.update')
				return {
					message:
						'Sent. It changes only if the saved input is yours: see inputs.list.',
				};
			if (await there())
				throw new Error(
					'This saved input is of someone else, so it was not deleted.',
				);
			return { message: 'Deleted' };
		}
		case 'resources.updateType': {
			// The server also says yes for a type that is not there.
			const { name } = Object(
				await call('resources.getType', { name: args.name }),
			) as Loose;
			if (name !== args.name)
				throw new Error(
					'The resource type could not be read, so nothing was changed.',
				);
			break;
		}
		// These would cut the connection off, or take away what everyone can use.
		case 'users.update':
		case 'users.remove': {
			const { username } = Object(await call('users.whoami', {})) as Loose;
			if (typeof username !== 'string')
				throw new Error(
					'The user of this connection could not be read, so nothing was changed.',
				);
			const harmless =
				id === 'users.update' &&
				args.disabled !== true &&
				(args.role ?? 'admin') === 'admin';
			if (username === args.username && !harmless)
				throw new Error(
					'This is the user of this connection, so nothing was changed. Another admin can do it in Windmill.',
				);
			break;
		}
		case 'tokens.delete':
			if (key.startsWith(args.token_prefix))
				throw new Error(
					'This is the token of this connection, so it was not deleted. Delete it in Windmill when the connection is no longer used.',
				);
			break;
		case 'groups.delete':
			if (args.name === 'all')
				throw new Error(
					'Everyone in the workspace is in the group all, so it was not deleted.',
				);
			break;
		case 'users.revokeInvite': {
			const all = await call('users.listInvites', {});
			if (!Array.isArray(all))
				throw new Error(
					'The invitations could not be read, so nothing was changed.',
				);
			const wanted = String(args.email).toLowerCase();
			const open = all.find(
				(item) => String(Object(item).email).toLowerCase() === wanted,
			);
			if (!open)
				throw new Error('There is no open invitation for this address.');
			// The server only withdraws it when the role is given as well.
			return finish(pick(open, ['email', 'is_admin', 'operator']));
		}
	}
	const reply = await finish(prepare(id, args));
	const look = AFTER[id]?.(args);
	if (look) {
		const [name, at, holds] = look;
		const now = await again(name, at);
		let done = false;
		try {
			done = holds(now);
		} catch {
			// What came back is no such record.
		}
		if (!done)
			throw new Error(
				`Windmill ${id}: the server says that it is done, but ${name} does not show it. Check the outcome before retrying.`,
			);
	}
	// The server says "archived" also when it brings the flow back.
	return id === 'flows.setArchived' ? { archived: args.archived } : reply;
}

// What decides who can call a route, and where.
const CALLED = [
	'route_path',
	'workspaced_route',
	'http_method',
	'script_path',
	'is_flow',
	'authentication_method',
	'authentication_resource_path',
];
const FORK =
	' In a fork of a workspace, Windmill saves schedules and routes switched off.';

const FIXED: Partial<Record<Id, Loose>> = {
	// Without this the server gives a secret to everyone who may read it.
	'variables.get': { decrypt_secret: false },
	'approvals.list': { all: true },
	'inputs.getArguments': { input: true, allow_large: true },
	'jobs.get': { no_logs: true },
	'jobs.getLogs': { remove_ansi_warnings: true },
};

const filled = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);

function prepare(id: Id, args: Loose): Loose {
	const { role, ...rest } = args;
	switch (id) {
		case 'jobs.runScript':
		case 'jobs.runScriptVersion':
		case 'jobs.runFlow':
			return {
				...pick(args, ['path', 'hash', 'scheduled_for', 'tag']),
				body: args.args ?? {},
			};
		case 'jobs.runCode':
		case 'jobs.runFlowSteps':
		case 'schedules.create':
			return {
				args: {},
				...args,
				...(id === 'schedules.create' && { cron_version: 'v2' }),
			};
		case 'schedules.preview':
			return { ...args, cron_version: 'v2' };
		case 'jobs.cancelMany':
			return { body: args.job_ids };
		case 'httpRoutes.create':
			return { ...args, is_static_website: false };
		case 'variables.create':
			return { description: '', ...args };
		case 'users.add':
		case 'users.invite':
		case 'users.update':
			return { ...rest, ...(typeof role === 'string' && ROLES[role]) };
	}
	return args;
}
