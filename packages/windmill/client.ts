import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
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
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/^Not found: workspace \S+ not found/i,
		'there is no such workspace on this server',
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
	[/not waiting to be resumed/i, 'this run is not waiting for an approval'],
	[
		/no rows returned|does not exist/i,
		'there is no such record, or this token cannot see it',
	],
	[/not an owner|not the owner|owner of/i, 'only an owner of it can do this'],
	[/admin/i, 'this needs an admin of the workspace'],
	[/missing field `(\w+)`/i, 'a required value is missing'],
];

// Windmill answers a failure in plain words, not in JSON.
function problem(_status: number, body: unknown): Problem {
	return {
		text: SAYS.find(([says]) =>
			says.test(String(body ?? '').slice(0, 2000)),
		)?.[1],
	};
}

const HIDDEN = '[hidden]';
const SECRET =
	/(pass(word|phrase|wd)?|secret|token|api_?key|access_?key(_?id)?|private_?key|secret_?key|authorization|cookie|credentials?|webhook_?url|connection_?string|dsn|signature|encrypt(ion)?_?key)$/i;
// Code and its lock file are what was asked for, and are given as they are.
const CODE = /^(content|raw_code|code|lock|raw_lock|expr|schema)$/;

/** Takes logins out of addresses, and secrets out of a text such as a log. */
const covered = (_: string, name: string, value: string) => {
	const quote = /^\\?["']/.exec(value)?.[0] ?? '';
	return `${name}${quote}${HIDDEN}${quote}`;
};
const redact = (text: string) =>
	text
		.replace(
			/-----BEGIN [A-Z ]{0,40}PRIVATE KEY-----[\s\S]*?(?:-----END [A-Z ]{0,40}PRIVATE KEY-----|$)/g,
			HIDDEN,
		)
		.replace(/\b([a-z][a-z0-9+.-]{0,30}:\/\/)[^\s/@]+@/gi, `$1${HIDDEN}@`)
		.replace(/(\bBearer\s+)\S+/gi, `$1${HIDDEN}`)
		// A name is read once from its start, so that a long log takes no longer than its length.
		// A quoted value can go over several lines.
		.replace(
			/(?<![\w-])([\w-]{0,200}?(?:pass(?:word|wd|phrase)?|secret|token|(?:api|access|private)[-_]?key)[\w-]{0,200}(?:\\?["'])?\s*[=:]\s*)(\\["'].*?\\["']|"(?:\\[\s\S]|[^"\\]){0,4000}"|'(?:\\[\s\S]|[^'\\]){0,4000}'|"(?:\\.|[^"\\\n])*|'(?:\\.|[^'\\\n])*|[^\s"',}]+)/gi,
			covered,
		)
		.replace(
			/(--[\w-]{0,200}?(?:pass(?:word|wd|phrase)?|secret|token|key)[\w-]{0,200}\s+)(\\["'].*?\\["']|"(?:\\[\s\S]|[^"\\]){0,4000}"|'(?:\\[\s\S]|[^'\\]){0,4000}'|"(?:\\.|[^"\\\n])*|'(?:\\.|[^'\\\n])*|\S+)/gi,
			covered,
		);

/** A reference such as $var:f/shop/key names a secret, but is none. */
const reference = (value: unknown) =>
	typeof value === 'string' && /^\$(var|res):[\w/-]+$/.test(value);

/** Leaves the secrets out of a reply. */
// Replies have passed no schema yet, so anything can come in.
function clean(value: unknown, name = ''): unknown {
	if (
		value === null ||
		value === undefined ||
		value === '' ||
		typeof value === 'boolean'
	)
		return value;
	if (CODE.test(name) && typeof value === 'string') return value;
	if (SECRET.test(name) && !reference(value)) {
		// A step of a flow or the form of a script describes an argument with such a name.
		if (typeof Object(value).type === 'string' && !Array.isArray(value))
			return Object.fromEntries(
				Object.entries(Object(value)).map(([key, item]) => [
					key,
					['value', 'default', 'examples', 'enum'].includes(key) &&
					!reference(item)
						? HIDDEN
						: clean(item, key),
				]),
			);
		return Array.isArray(value) ? value.map(() => HIDDEN) : HIDDEN;
	}
	if (Array.isArray(value)) return value.map((item) => clean(item, name));
	if (typeof value === 'string') return redact(value);
	if (typeof value !== 'object') return value;
	// A deleted variable is kept with its encrypted value.
	const secret = Object(value).is_secret === true;
	return Object.fromEntries(
		Object.entries(value).map(([key, item]) => [
			key,
			secret && key === 'value' && item ? HIDDEN : clean(item, key),
		]),
	);
}

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: unknown, fields: readonly string[]): Loose {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(
			([name, item]) => fields.includes(name) && item !== null,
		),
	);
}

// The reply has passed no schema yet.
function show(id: Id, reply: unknown): unknown {
	switch (id) {
		case 'jobs.runScript':
		case 'jobs.runScriptVersion':
		case 'jobs.runFlow':
		case 'jobs.runCode':
		case 'jobs.runFlowSteps':
			return { jobId: String(reply).trim() };
		case 'jobs.rerun': {
			const lines = String(reply)
				.split('\n')
				.map((line) => line.trim())
				.filter(Boolean);
			const jobIds = lines.filter((line) => UUID.test(line));
			if (!jobIds.length || jobIds.length < lines.length)
				throw new Error(
					`Windmill jobs.rerun: not every run was started. Started: ${jobIds.join(', ') || 'none that the server named'}. Check the outcome before retrying.`,
				);
			return { jobIds };
		}
		case 'jobs.cancelMany':
			return { cancelled: reply };
		case 'jobs.resolve':
		case 'jobs.unresolve':
			return { changed: reply };
		case 'jobs.countCompleted':
			return { count: reply };
		case 'jobs.getLogs':
		case 'jobs.getFlowLogs':
			return { log: redact(String(reply)) };
		case 'jobs.getResult':
			return { result: clean(reply) };
		case 'jobs.getArguments':
		case 'inputs.getArguments':
			return { args: clean(reply) };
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
	}
	if (id.endsWith('.exists')) return { exists: reply };
	if (
		table[id].riskLevel !== 'read' &&
		(typeof reply === 'string' || (DONE[id] && !reply))
	)
		return { message: String(reply ?? '').trim() || 'Done' };
	return clean(reply);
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
	'jobs.cancel': UUID,
	'jobs.forceCancel': UUID,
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
function confirm(id: Id, reply: unknown) {
	const words = DONE[id];
	const text = reply === null || reply === undefined ? '' : reply;
	if (words && (typeof text !== 'string' || !words.test(text.trim())))
		throw new Error(
			`Windmill ${id}: the server did not say that it is done. Check the outcome before retrying.`,
		);
	return reply;
}

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, workspace, key } = JSON.parse(resolved);
	if (JSON.stringify(args).includes(HIDDEN))
		throw new Error(
			`${HIDDEN} stands for a value this plugin does not show, so it cannot be saved.`,
		);
	if (!/^[\w-]+$/.test(workspace))
		throw new Error('The workspace is its id: letters, digits, _ and -.');
	const target = {
		base: `${server(baseUrl)}/api`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key, args.value].filter((value) => typeof value === 'string'),
	};
	const call = (name: Id, sent: Loose) => {
		const route: Route = table[name];
		return run(
			id,
			{
				...route,
				path: route.path.replace('{workspace}', workspace),
				...(FIXED[name] && {
					query: [...(route.query ?? []), ...Object.keys(FIXED[name])],
				}),
			},
			target,
			{
				...(route.query?.includes('per_page') &&
					name !== 'runnables.search' && { per_page: 100 }),
				...sent,
				...FIXED[name],
			},
			problem,
		);
	};
	/** Reads the item that is about to change, and makes sure that it is the right one. */
	const current = async (name: Id) => {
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
		return show(id, confirm(id, reply));
	};
	/** Windmill gives rights to any name, also of nobody, so the name is looked up first. */
	const known = async (owner: string) => {
		const user = owner.startsWith('u/');
		const all = await call(
			user ? 'users.list' : 'groups.list',
			user ? {} : { per_page: 1000 },
		);
		if (!Array.isArray(all))
			throw new Error('The names could not be read, so nothing was changed.');
		const name = owner.slice(2);
		if (!all.some((item) => Object(item)[user ? 'username' : 'name'] === name))
			throw new Error(
				`There is no ${user ? 'member' : 'group'} ${name} in this workspace.`,
			);
	};
	switch (id) {
		case 'jobs.waitForResult': {
			const until = Date.now() + Number(args.wait_seconds ?? 10) * 1000;
			for (let wait = 250; ; wait = Math.min(wait * 2, 2000)) {
				const answer = Object(await call(id, { id: args.id })) as Loose;
				if (typeof answer.completed !== 'boolean')
					throw new Error('The state of the run could not be read.');
				if (answer.completed || Date.now() + wait > until) return clean(answer);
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
			return finish({
				...pick(
					now,
					SCRIPT.filter((name) => !renewed || !FROM_CODE.includes(name)),
				),
				...filled(args),
				// When someone deploys in between, the server refuses this one.
				parent_hash: now.hash,
				...(Boolean(now.on_behalf_of || now.on_behalf_of_email) && {
					preserve_on_behalf_of: true,
				}),
			});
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
			return finish({
				...pick(now, FLOW),
				...filled(args),
				value: { ...Object(now.value), ...Object(args.value) },
				...(Boolean(now.on_behalf_of || now.on_behalf_of_email) && {
					preserve_on_behalf_of: true,
				}),
			});
		}
		// The server says "archived" also when it brings the flow back.
		case 'flows.setArchived':
			await finish(args);
			return { archived: args.archived };
		case 'schedules.update':
			return finish({
				...pick(await current('schedules.get'), SCHEDULE),
				...filled(args),
				path: args.path,
				preserve_permissioned_as: true,
			});
		case 'httpRoutes.update': {
			const sent = {
				...pick(await current('httpRoutes.get'), ROUTE),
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
			return finish(sent);
		}
		case 'resources.update': {
			const { set, remove, ...rest } = args;
			if (set === undefined && remove === undefined) return finish(rest);
			const { value } = await current('resources.get');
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
			return finish({
				...rest,
				value: Object.fromEntries(
					Object.entries({ ...value, ...Object(set) }).filter(
						([name]) => !gone.includes(name),
					),
				),
			});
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
	return finish(prepare(id, args));
}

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
		case 'jobs.rerun':
			return { ...args, script_options_by_path: {}, flow_options_by_path: {} };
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
