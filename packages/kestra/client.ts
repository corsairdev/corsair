import { ApiError, resolveFileInput } from 'corsair/http';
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
	// Some servers live under a path; what follows it is a page.
	return (
		url.origin +
		(/^((?:\/(?!(?:ui|api)(?:\/|$))[\w.-]+)*)(?:\/(?:ui|api)(?:\/|$)|\/?$)/.exec(
			url.pathname,
		)?.[1] ?? '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;
type Pairs = [name: string, value: string | Blob][];

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/tenant must be/i,
		'the tenant is not right, it is main in the open source edition',
	],
	[
		/paused on an approval/i,
		'it waits for an approval, decide that with executions.review',
	],
	[
		/^Cannot restart/,
		'only an execution that failed can be restarted, use executions.replay for others',
	],
	[/No task found to restart/, 'no task of it failed, use executions.replay'],
	[/^Cannot pause/, 'only an execution that runs can be paused'],
	[/^Cannot unqueue/, 'it does not wait in the queue'],
	[/^Cannot reschedule/, 'it does not wait for a start date'],
	[
		/scheduleDate must be in the future/,
		'the new start has to be in the future',
	],
	[
		/must be terminated and not killed/,
		'the execution has to be over, and not killed',
	],
	[/already terminated|only non-terminated/, 'the execution is over already'],
	[/task run .*not running/i, 'this task does not run at the moment'],
	[/not an Approval/, 'this task is not an approval'],
	[
		/no task run|^Task run .* not found/i,
		'the execution has no such task run, see executions.get',
	],
	[/not paused/, 'it is not paused, or it was decided already'],
	[
		/still running its onWait/,
		'the approval is still being prepared, try again in a moment',
	],
	[
		/a system label|^System labels/i,
		'labels that start with system. belong to Kestra',
	],
	[
		/Requested Flow is not found|^Flow '.*was not found/,
		'there is no such flow or revision, see flows.search',
	],
	[
		/^Flow .*already exists/,
		'there is a flow with this id already, change it with flows.update',
	],
	[
		/Illegal (flow id|namespace) update/,
		'the source has another id or namespace than the flow',
	],
	[/cyclic/i, 'the flow would start itself in a circle'],
	[
		/yaml parsing|unrecognized field|invalid type|duplicate field/i,
		'the source of the flow is not right, see flows.validate',
	],
	[
		/encryption is not configured/,
		'the server has no encryption key set up, which inputs of type SECRET need',
	],
	[
		/^Invalid value for input|^Missing required input|input.*required/i,
		'an input is missing or not right, see executions.checkInputs',
	],
	[
		/backfill is already running/i,
		'this trigger has a backfill already, delete that one first',
	],
	[
		/only supported on schedule triggers/,
		'only a schedule can have a backfill',
	],
	[/already unlocked/, 'the trigger is not locked'],
	[
		/is a realtime trigger/,
		'a realtime trigger is not unlocked but restarted, see triggers.restart',
	],
	[/^Trigger .*not found/i, 'there is no such trigger, see triggers.search'],
	[/is a directory/, 'that is a folder, see files.listFolder'],
	[/^(File|Directory) .*not found/i, 'there is no such file or folder'],
	[/^No value found/, 'there is no such key, see keyValues.list'],
	[/regular expression|regex/i, 'the regular expression is not right'],
	[/timed out waiting/i, 'Kestra took it, but did not confirm it in time'],
	[
		/query filters are invalid/,
		'this version of Kestra does not know one of the filters',
	],
];

// The body has passed no schema. Only names of fields are repeated from it.
function problem(status: number, body: unknown): Problem {
	const { detail, errors, type } = Object(body) as Loose;
	const says = String(detail ?? '').slice(0, 2000);
	const input = /input `([\w.-]{1,64})`/.exec(says)?.[1];
	const places = (Array.isArray(errors) ? errors : []).map((item) =>
		String(Object(item).path ?? '').replace(/^flow\./, ''),
	);
	return {
		text: SAYS.find(([words]) => words.test(says))?.[1],
		// The last word of an address in the documentation, such as conflict.
		...(status !== 500 && {
			code: /\/([a-z-]{1,40})$/.exec(String(type ?? ''))?.[1],
		}),
		fields: input ? [input] : places,
	};
}

const HIDDEN = '[hidden]';
const LEFT_OUT =
	'A password or key stands in the source in a form that cannot be hidden';
const MARK = /__hidden_(\d+)_(\d+)__/g;
/** What a value is called when it is a secret. */
const SECRET =
	/(password|passphrase|passwd|secret|token|api_?key|private_?key|secret_?key|access_?key)$/i;

/** The object or list in a text, if that is what it holds. */
function parseJson(value: string): object | undefined {
	if (!/^\s*(\{\s*["}]|\[)/.test(value)) return undefined;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/** Hides values by what they are called, and those that Kestra keeps encrypted. */
// What inputs and outputs hold is up to the customer.
function masked(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(masked);
	if (typeof value === 'string') {
		// The answer of another service is often kept as JSON in a text.
		const parsed = parseJson(value);
		if (!parsed) return value;
		const safe = JSON.stringify(masked(parsed));
		return safe === JSON.stringify(parsed) ? value : safe;
	}
	if (!value || typeof value !== 'object') return value;
	if (String(Object(value).type).endsWith('aes_encrypted')) return HIDDEN;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			SECRET.test(name) &&
			item !== null &&
			item !== '' &&
			typeof item !== 'boolean'
				? HIDDEN
				: masked(item),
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

const list = (value: unknown, what: string): Loose[] => {
	if (!Array.isArray(value)) throw new Error(`The ${what} could not be read.`);
	return value.map((item) => Object(item));
};

/** An input that is called a password or token is one, whatever its type says. */
const secretInput = (item: Loose) =>
	item.type === 'SECRET' || SECRET.test(String(item.id ?? ''));

/** Secrets written in a flow: keys of webhooks, defaults of secret inputs, and what is called a password or token. */
// A flow has passed no schema yet, and each plugin has settings of its own.
function secretsOf(flow: unknown) {
	const found: { name: string; value: string; times: number }[] = [];
	const add = (name: string, value: unknown) => {
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			String(value).includes('{{')
		)
			return;
		// A long key can go over several lines.
		for (const line of String(value)
			.split('\n')
			.map((one) => one.trim())) {
			if (!line) continue;
			const known = found.find(
				(one) => one.name === name && one.value === line,
			);
			if (known) known.times += 1;
			else found.push({ name, value: line, times: 1 });
		}
	};
	const addAll = (name: string, value: unknown): void => {
		if (value && typeof value === 'object')
			for (const item of Object.values(value)) addAll(name, item);
		else add(name, value);
	};
	const walk = (item: unknown) => {
		if (Array.isArray(item)) return item.forEach(walk);
		// Some plugins get their settings as JSON in a text.
		if (typeof item === 'string') return walk(parseJson(item));
		if (!item || typeof item !== 'object') return;
		const type = String(Object(item).type);
		const hidden = secretInput(item as Loose);
		for (const [name, value] of Object.entries(item)) {
			if (hidden && (name === 'defaults' || name === 'values'))
				addAll(name, value);
			else if (
				(typeof value !== 'string' && typeof value !== 'number') ||
				(!SECRET.test(name) && parseJson(String(value)))
			)
				walk(value);
			else if (
				SECRET.test(name) ||
				(name === 'key' && type.endsWith('.Webhook'))
			)
				add(name, value);
		}
	};
	const { source: _, ...parts } = Object(flow);
	walk(parts);
	return found;
}

const escaped = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The text as YAML reads it, without spaces: escapes and folded lines come out the same. */
const plain = (text: string) =>
	text
		.replace(/\\\r?\n/g, '')
		.replace(
			/\\(?:x([\da-fA-F]{2})|u([\da-fA-F]{4})|U([\da-fA-F]{8})|(["\\/]))/g,
			(all, x, u, big, char) => {
				if (char) return char;
				const code = Number.parseInt(x ?? u ?? big, 16);
				return code <= 0x10ffff ? String.fromCodePoint(code) : all;
			},
		)
		.replace(/''/g, "'")
		.replace(/\s+/g, '');

/** The source with a mark in place of each secret, or nothing when one of them can still be in it. */
function hideSource(flow: Loose) {
	let text = String(flow.source);
	const secrets = secretsOf(flow);
	for (const [n, { name, value, times }] of secrets.entries()) {
		const mark = `__hidden_${flow.revision}_${n + 1}__`;
		let hidden = 0;
		text = text.replace(
			new RegExp(
				`(\\b${escaped(name)}["']?\\s*:\\s*["']?)${escaped(value)}(?=["']?\\s*(?:[,}#\\r\\n]|$))`,
				'g',
			),
			(_, start: string) => {
				hidden += 1;
				return start + mark;
			},
		);
		if (value.length >= 6) {
			const parts = text.split(value);
			hidden += parts.length - 1;
			text = parts.join(mark);
		}
		// Each place where Kestra reads it has to be found in the text.
		if (hidden < times) return undefined;
	}
	const rest = plain(text);
	const left = ({ name, value }: { name: string; value: string }) =>
		value.length >= 6
			? rest.includes(plain(value))
			: new RegExp(
					`\\b${escaped(name)}["']?:["']?${escaped(plain(value))}["']?(?:[,}#]|$)`,
				).test(rest);
	return secrets.some(left) ? undefined : text;
}

const depth = (line: string) => line.length - line.trimStart().length;
/** Where the name on a line starts, behind the dashes of a list. */
const column = (line: string) => /^[\s]*(?:-\s+)*/.exec(line)?.[0].length ?? 0;
/** The id of the task, input or trigger a line belongs to; it can stand above or below that line. */
function idOf(lines: readonly string[], n: number) {
	const own = column(lines[n]!);
	const empty = (line: string) => /^\s*(?:#|$)/.test(line);
	const opens = (line: string) => !empty(line) && depth(line) < own;
	const belongs = (line: string) => empty(line) || column(line) >= own;
	let first = n;
	while (first > 0 && !opens(lines[first]!) && belongs(lines[first - 1]!))
		first -= 1;
	let last = n;
	while (
		last + 1 < lines.length &&
		belongs(lines[last + 1]!) &&
		!opens(lines[last + 1]!)
	)
		last += 1;
	return lines
		.slice(first, last + 1)
		.filter(
			(line) =>
				column(line) === own && /^["']?id["']?\s*:/.test(line.slice(own)),
		)
		.map((line) => line.slice(own).trim());
}
/** Where each mark stands: its line, and the lines it belongs to, up to the top of the flow. */
function placesOf(text: string) {
	const lines = text.split(/\r?\n/);
	const places: { mark: string; place: string }[] = [];
	for (const [n, line] of lines.entries())
		for (const [mark] of line.matchAll(MARK)) {
			const above = [line.trim(), ...idOf(lines, n)];
			let at = line;
			for (let i = n - 1; i >= 0; i -= 1) {
				const one = lines[i]!;
				if (!one.trim() || one.trim().startsWith('#')) continue;
				const list = at.trim().startsWith('-') && !one.trim().startsWith('-');
				if (depth(one) < depth(at) || (list && depth(one) === depth(at))) {
					above.push(one.trim(), ...idOf(lines, i));
					at = one;
				}
			}
			places.push({ mark, place: above.join('\n') });
		}
	return places;
}

const INPUT = [
	'id',
	'type',
	'required',
	'displayName',
	'description',
	'values',
	'itemType',
	'min',
	'max',
	'validator',
];

function input(value: unknown): Loose {
	const { defaults, inputs } = Object(value);
	const secret = secretInput(Object(value));
	return {
		...pick(value, secret ? INPUT.filter((name) => name !== 'values') : INPUT),
		...(defaults !== undefined &&
			defaults !== null && { defaults: secret ? HIDDEN : masked(defaults) }),
		...(Array.isArray(inputs) && { inputs: inputs.map(input) }),
	};
}

/** Tasks can hold tasks; their settings stand in the source. */
const step = (value: unknown): Loose => ({
	...pick(value, ['id', 'type', 'description', 'disabled']),
	...(Array.isArray(Object(value).tasks) && {
		tasks: Object(value).tasks.map(step),
	}),
});

function flowOf(value: unknown): Loose {
	const { inputs, outputs, tasks, triggers, variables } = Object(value);
	return {
		...pick(value, [
			'id',
			'namespace',
			'revision',
			'updated',
			'description',
			'disabled',
			'draft',
			'deleted',
			'labels',
			'concurrency',
		]),
		...(Array.isArray(inputs) && { inputs: inputs.map(input) }),
		...(Array.isArray(outputs) && {
			outputs: outputs.map((item) => pick(item, ['id', 'type', 'description'])),
		}),
		...(variables && { variables: masked(variables) }),
		tasks: list(tasks ?? [], 'tasks').map(step),
		...(Array.isArray(triggers) && { triggers: triggers.map(triggerOf) }),
	};
}

const triggerOf = (value: unknown) =>
	pick(value, [
		'id',
		'type',
		'description',
		'disabled',
		'cron',
		'timezone',
		'interval',
		'namespace',
		'flowId',
	]);

const stateOf = (value: unknown) =>
	pick(value, ['current', 'startDate', 'endDate', 'duration']);

function executionOf(value: unknown): Loose {
	const { state, inputs, outputs, variables, trigger, taskRunList } =
		Object(value);
	if (typeof Object(value).id !== 'string' || !Object(state).current)
		throw new Error('The execution could not be read.');
	return {
		...pick(value, [
			'id',
			'namespace',
			'flowId',
			'flowRevision',
			'parentId',
			'originalId',
			'scheduleDate',
			'kind',
			'labels',
			'lastTaskRun',
			'url',
		]),
		state: stateOf(state),
		...(inputs && { inputs: masked(inputs) }),
		...(outputs && { outputs: masked(outputs) }),
		...(variables && { variables: masked(variables) }),
		// What came in with a webhook can hold the sign-in of the caller.
		...(trigger && { trigger: pick(trigger, ['id', 'type']) }),
		...(Array.isArray(taskRunList) && {
			taskRunList: taskRunList.map((item) => ({
				...pick(item, [
					'id',
					'taskId',
					'parentTaskRunId',
					'value',
					'iteration',
				]),
				state: stateOf(Object(item).state),
				attempts: Array.isArray(Object(item).attempts)
					? Object(item).attempts.length
					: 0,
			})),
		}),
	};
}

const LOG = [
	'namespace',
	'flowId',
	'triggerId',
	'executionId',
	'taskId',
	'taskRunId',
	'attemptNumber',
	'timestamp',
	'level',
	'message',
];

const checksOf = (reply: unknown, given: string[]) => {
	const { inputs, checks } = Object(reply);
	const all = list(inputs, 'inputs');
	const known = all.map((item) => Object(item.input).id);
	return {
		inputs: all.map(({ input: about, value, errors, ...more }) => ({
			...input(about),
			...(value !== undefined &&
				value !== null && {
					value: secretInput(Object(about)) ? HIDDEN : masked(value),
				}),
			...pick(more, ['isDefault']),
			errors: list(errors ?? [], 'errors').map(
				(item) => item.message ?? item.detail ?? 'not right',
			),
		})),
		checks: checks ?? [],
		unknown: given.filter((name) => !known.includes(name)),
	};
};

const KINDS = ['tasks', 'triggers', 'taskRunners', 'charts', 'logExporters'];
const INFO = [
	'version',
	'edition',
	'commitDate',
	'systemNamespace',
	'hiddenLabelsPrefixes',
	'isPluginAutoInstallEnabled',
	'isCustomDashboardsEnabled',
];
const ENDED = [
	'SUCCESS',
	'WARNING',
	'FAILED',
	'KILLED',
	'CANCELLED',
	'SKIPPED',
	'RETRIED',
	'RESUBMITTED',
];

/** A page of rows, each one as this plugin shows it. */
const rows = (reply: unknown, what: string, show: (row: Loose) => unknown) => ({
	results: list(Object(reply).results, what).map(show),
	...pick(reply, ['total']),
});

// These say nothing at all when they are done.
const SILENT: readonly Id[] = [
	'executions.delete',
	'executions.interruptTask',
	'flows.delete',
	'flows.deleteRevisions',
	'logs.deleteForExecution',
	'logs.deleteForFlow',
	'files.write',
	'files.move',
	'files.delete',
	'files.deleteFolder',
	'files.createFolder',
	'keyValues.set',
];

/** Whether the reply shows that the change was made. */
// The reply has passed no schema yet.
function done(id: Id, args: Loose, reply: unknown): boolean {
	if (SILENT.includes(id)) return reply === null || reply === undefined;
	// show() tells these two apart from a key that is not there.
	if (id === 'keyValues.delete') return typeof reply === 'boolean';
	const answer = Object(reply) as Loose;
	if (id.startsWith('flows.'))
		return (
			typeof answer.revision === 'number' &&
			(id === 'flows.create'
				? typeof answer.id === 'string'
				: answer.id === args.flow_id && answer.namespace === args.namespace)
		);
	if (id.startsWith('triggers.')) {
		if (answer.triggerId !== args.trigger_id || answer.flowId !== args.flow_id)
			return false;
		const paused = Object(answer.backfill).paused;
		switch (id) {
			case 'triggers.setEnabled':
				return answer.disabled === !args.enabled;
			case 'triggers.unlock':
				return !answer.locked;
			case 'triggers.createBackfill':
				return Boolean(answer.backfill);
			case 'triggers.deleteBackfill':
				return !answer.backfill;
			case 'triggers.pauseBackfill':
				return paused === true;
			case 'triggers.resumeBackfill':
				// It can be through already.
				return paused !== true;
		}
		return true;
	}
	const state = String(Object(answer.state).current ?? '');
	if (!state || typeof answer.id !== 'string') return false;
	if (id === 'executions.start')
		return (
			answer.flowId === args.flow_id && answer.namespace === args.namespace
		);
	if (id === 'executions.replay')
		return (
			answer.id !== args.execution_id && answer.parentId === args.execution_id
		);
	if (answer.id !== args.execution_id) return false;
	const rows = (value: unknown) =>
		(Array.isArray(value) ? value : []).map((item) => Object(item) as Loose);
	switch (id) {
		case 'executions.kill':
			return state.startsWith('KILL');
		case 'executions.pause':
			return state.startsWith('PAUS');
		case 'executions.changeStatus':
			return state === args.status;
		case 'executions.changeTaskStatus':
			return rows(answer.taskRunList).some(
				(item) =>
					item.id === args.task_run_id &&
					Object(item.state).current === args.status,
			);
		case 'executions.reschedule':
			return (
				Date.parse(String(answer.scheduleDate)) ===
				Date.parse(String(args.schedule_date))
			);
		case 'executions.updateLabels': {
			const now = rows(answer.labels);
			return (
				rows(args.set).every((one) =>
					now.some((item) => item.key === one.key && item.value === one.value),
				) &&
				!now.some((item) =>
					((args.remove ?? []) as unknown[]).includes(item.key),
				)
			);
		}
	}
	return true;
}

// The reply has passed no schema yet.
function show(id: Id, reply: unknown): unknown {
	switch (id) {
		case 'executions.search':
			return rows(reply, 'executions', executionOf);
		case 'executions.listLatest':
		case 'executions.getAverageDuration':
			return reply;
		case 'logs.search':
			return rows(reply, 'logs', (log) => pick(log, LOG));
		case 'logs.listForExecution':
			return list(reply, 'logs').map((log) => pick(log, LOG));
		case 'logs.deleteForExecution':
		case 'logs.deleteForFlow':
		case 'executions.delete':
		case 'flows.delete':
		case 'flows.deleteRevisions':
		case 'files.delete':
		case 'files.deleteFolder':
			return { message: 'Deleted' };
		case 'secrets.listInherited':
			return Object.entries(Object(reply)).map(([namespace, names]) => ({
				namespace,
				names,
			}));
		case 'files.read':
		case 'outputs.downloadFile': {
			// Kestra names no type for a file, so a script would come as base64 only.
			const file = reply as { contentBase64?: string; byteLength?: number };
			if (!file.contentBase64 || (file.byteLength ?? 0) > 100_000) return reply;
			const text = Buffer.from(file.contentBase64, 'base64').toString('utf8');
			return /[\u0000\uFFFD]/.test(text) ? reply : { ...file, text };
		}
		case 'files.write':
		case 'keyValues.set':
			return { message: 'Saved' };
		case 'files.createFolder':
			return { message: 'Created' };
		case 'files.move':
			return { message: 'Moved' };
		case 'executions.interruptTask':
			return { message: 'Kestra stops the task, see executions.get' };
		case 'keyValues.delete':
			if (reply !== true)
				throw new Error('There is no such key, so nothing was deleted.');
			return { message: 'Deleted' };
		case 'outputs.get':
		case 'outputs.getTask':
			return masked(reply);
		case 'outputs.previewFile':
			return { ...Object(reply), content: masked(Object(reply).content) };
		case 'flows.search':
			return rows(reply, 'flows', flowOf);
		case 'flows.create':
		case 'flows.update':
		case 'flows.restoreRevision':
			return flowOf(reply);
		case 'flows.get': {
			const source = hideSource(Object(reply));
			return {
				...flowOf(reply),
				...(source === undefined ? { source_left_out: LEFT_OUT } : { source }),
			};
		}
		case 'flows.listRevisions':
			return list(reply, 'revisions').map((item) =>
				pick(item, [
					'revision',
					'updated',
					'description',
					'draft',
					'disabled',
					'deleted',
				]),
			);
		case 'flows.validate':
			return list(reply, 'outcome').map(({ constraints: _, ...item }) => ({
				...item,
				valid: list(item.errors, 'errors').length === 0,
			}));
		case 'flows.listDeprecated':
			return list(reply, 'flows').map(({ source: _, ...item }) => item);
		case 'triggers.search':
			return rows(reply, 'triggers', ({ trigger, state }) => ({
				trigger: triggerOf(trigger),
				state: pick(state, Object.keys(Object(state))),
			}));
		case 'plugins.list':
			return rows(reply, 'plugins', (item) => ({
				...pick(item, ['name', 'title', 'group', 'version', 'description']),
				...Object.fromEntries(
					KINDS.filter(
						(kind) => Array.isArray(item[kind]) && Object(item[kind]).length,
					).map((kind) => [
						kind,
						list(item[kind], kind).map(({ cls, title, deprecated }) => ({
							type: cls,
							...(title ? { title } : {}),
							...(deprecated ? { deprecated } : {}),
						})),
					]),
				),
			}));
		case 'plugins.get':
			return pick(Object(reply).schema, [
				'properties',
				'outputs',
				'definitions',
			]);
		case 'server.getInfo':
			return pick(reply, INFO);
	}
	// What is left are single executions, and replies without anything to hide.
	return id.startsWith('executions.') ? executionOf(reply) : reply;
}

type Query = Record<string, string | number | boolean | string[] | undefined>;

const filter = (field: string, how: string, value: unknown): Query =>
	value === undefined
		? {}
		: {
				[`filters[${field}][${how}]`]: Array.isArray(value)
					? value.join(',')
					: String(value),
			};

/** The filters that several lists share, as the server names them. */
const filters = (args: Loose): Query => ({
	...filter(
		'namespace',
		args.include_children ? 'PREFIX' : 'EQUALS',
		args.namespace,
	),
	...filter('flowId', 'EQUALS', args.flow_id),
	...filter('q', 'EQUALS', args.q),
	...Object.fromEntries(
		((args.labels ?? []) as Loose[]).map(({ key, value }) => [
			`filters[labels][EQUALS][${key}]`,
			String(value),
		]),
	),
});

const paging = (args: Loose, size = 25): Query => ({
	page: Number(args.page ?? 1),
	size: Number(args.size ?? size),
});

const labelsOf = (labels: unknown) =>
	(labels as Loose[] | undefined)?.map(({ key, value }) => `${key}:${value}`);

/** Values for a form. Whole numbers, lists and the like go out as JSON. */
const values = (inputs: unknown): Pairs =>
	Object.entries(Object(inputs)).map(([name, value]) => [
		name,
		typeof value === 'string' ? value : JSON.stringify(value),
	]);

const attached = async (files: unknown): Promise<Pairs> =>
	Promise.all(
		(
			(files ?? []) as {
				input: string;
				file: Parameters<typeof resolveFileInput>[0];
			}[]
		).map(
			async ({ input: name, file }): Promise<[string, Blob]> => [
				name,
				(
					await resolveFileInput(file, {
						maxBytes: 25 * 1024 * 1024,
						httpsOnly: true,
					})
				).file,
			],
		),
	);

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, tenant, username, key } = JSON.parse(resolved);
	const given = JSON.stringify(args);
	if (given.includes(HIDDEN))
		throw new Error(
			`${HIDDEN} stands for a value this plugin does not show, so it cannot be saved.`,
		);
	if (
		given.search(MARK) >= 0 &&
		id !== 'flows.update' &&
		id !== 'flows.validate'
	)
		throw new Error(
			'A name such as __hidden_1_1__ stands for a value this plugin does not show. Only flows.update can put it back.',
		);
	const place = String(tenant || 'main');
	if (!/^[A-Za-z0-9][\w-]*$/.test(place))
		throw new Error('The tenant is its id: letters, digits, _ and -.');
	const login = Buffer.from(`${username}:${key}`).toString('base64');
	const target = {
		base: `${server(baseUrl)}/api/v1`,
		headers: { Authorization: username ? `Basic ${login}` : `Bearer ${key}` },
		secrets: username ? [key, login] : [key],
	};
	const call = (
		name: Id,
		inPath: Loose,
		{
			query = {},
			body,
			headers = {},
			more = {},
		}: {
			query?: Query;
			body?: unknown;
			headers?: Record<string, string>;
			more?: Partial<Route>;
		} = {},
	) => {
		const route: Route = { ...table[name], ...more };
		return run(
			id,
			{
				...route,
				path: route.path.replace('{tenant}', place),
				query: Object.keys(query),
				whole: true,
				body: body === undefined ? undefined : (route.body ?? 'json'),
			},
			{ ...target, headers: { ...target.headers, ...headers } },
			{ ...inPath, ...query, body },
			problem,
		);
	};
	type Rest = Parameters<typeof call>[2];
	const finish = async (inPath: Loose, rest?: Rest) => {
		const reply = await call(id, inPath, rest);
		if (table[id].riskLevel !== 'read' && !done(id, args, reply))
			throw new Error(
				`Kestra ${id}: the server did not say that it is done. Check the outcome before retrying.`,
			);
		return show(id, reply);
	};
	const { execution_id, namespace, flow_id, trigger_id } = args;
	const flow = { namespace, flow_id };
	const form = { body: 'multipart' as const };
	const yaml = { contentType: 'application/x-yaml' };

	/** Reads what is about to change, and makes sure that it is the right one. */
	const execution = async () => {
		const now = Object(await call('executions.get', { execution_id })) as Loose;
		if (now.id !== execution_id || !Object(now.state).current)
			throw new Error(
				'The execution could not be read, so nothing was changed.',
			);
		return now;
	};
	const flowNow = async (query: Query = { source: true }) => {
		const now = Object(await call('flows.get', flow, { query })) as Loose;
		if (
			now.id !== flow_id ||
			now.namespace !== namespace ||
			typeof now.revision !== 'number'
		)
			throw new Error('The flow could not be read, so nothing was changed.');
		return now;
	};
	/** The server leaves out names it does not know and starts all the same, with the default. */
	const known = async (
		name: Id,
		inPath: Loose,
		names: string[],
		query: Query = {},
		path?: string,
	) => {
		if (!names.length) return;
		const { inputs, unknown } = checksOf(
			await call(name, inPath, {
				query,
				body: [],
				more: { ...form, method: 'POST', ...(path && { path }), empty: false },
			}),
			names,
		);
		if (unknown.length)
			throw new Error(
				`There is no input called ${unknown.join(', ')}, so nothing was started. It takes ${inputs.map((item) => Object(item).id).join(', ') || 'no inputs'}.`,
			);
	};
	/** A line alone does not show whether it is a secret, so the lines come from the source as flows.get gives it. */
	const searchSource = async (reply: unknown) => {
		const results: Loose[] = [];
		for (const { matches, ...found } of list(Object(reply).results, 'flows')) {
			const one = Object(
				await call(
					'flows.get',
					{ namespace: found.namespace, flow_id: found.id },
					{ query: { source: true } },
				),
			) as Loose;
			const lines =
				one.id === found.id ? hideSource(one)?.split(/\r?\n/) : undefined;
			results.push({
				...pick(found, ['namespace', 'id']),
				matches: list(matches, 'lines').map(({ line }) => ({
					line,
					// Kestra counts from 1.
					...(lines?.[Number(line) - 1] !== undefined && {
						text: lines[Number(line) - 1],
					}),
				})),
				...(!lines && { source_left_out: LEFT_OUT }),
			});
		}
		return { results, ...pick(reply, ['total']) };
	};
	/** A flow that is off has that in its source, so another source can start its triggers again. */
	const staysOff = (now: Loose, source: string) => {
		if (
			now.disabled === true &&
			now.draft !== true &&
			!/(?:^|[\r\n])["']?disabled["']?[ \t]*:[ \t]*true[ \t]*(?:#[^\r\n]*)?(?=[\r\n]|$)/.test(
				source,
			)
		)
			throw new Error(
				'The flow is switched off, and this source would switch it on, so nothing was changed. Keep the line disabled: true, or switch it on with flows.setEnabled first.',
			);
	};
	const names = () => [
		...Object.keys(Object(args.inputs)),
		...((args.files ?? []) as { input: string }[]).map((item) => item.input),
	];
	const filled = async (): Promise<Pairs> => [
		...values(args.inputs),
		...(await attached(args.files)),
	];
	const actions = '/{tenant}/executions/{execution_id}/actions';
	/** The state of one trigger; the server says yes, too, when there is no backfill. */
	const withBackfill = async () => {
		const all = list(
			Object(
				await call('triggers.listForFlow', flow, {
					query: { page: 1, size: 1000 },
				}),
			).results,
			'triggers',
		);
		const now = all.find((item) => item.triggerId === trigger_id);
		if (!now)
			throw new Error(
				'The flow has no such trigger, see triggers.listForFlow.',
			);
		if (!now.backfill)
			throw new Error('This trigger has no backfill, so nothing was changed.');
	};
	const info = async (path: unknown) =>
		Object(
			await call(
				'files.getInfo',
				{ namespace },
				{ query: { path: String(path) } },
			),
		) as Loose;
	const trigger = { namespace, flowId: flow_id, triggerId: trigger_id };

	switch (id) {
		case 'executions.search':
			return finish(
				{},
				{
					query: {
						...filters(args),
						...filter('state', 'IN', args.states),
						...filter(
							'startDate',
							'GREATER_THAN_OR_EQUAL_TO',
							args.started_after,
						),
						// Two filters on startDate find nothing. This one, too, is about the start.
						...filter('endDate', 'LESS_THAN', args.started_before),
						...filter('triggerExecutionId', 'EQUALS', args.parent_execution_id),
						...paging(args),
						sort: `state.startDate:${args.sort === 'oldest' ? 'asc' : 'desc'}`,
					},
				},
			);
		case 'executions.listLatest':
			return finish(
				{},
				{
					body: (args.flows as Loose[]).map((item) => ({
						namespace: item.namespace,
						id: item.flow_id,
					})),
				},
			);
		case 'executions.checkInputs': {
			const { inputs, checks, unknown } = checksOf(
				await call(id, flow, {
					query: { revision: args.revision as number },
					body: values(args.inputs),
					more: form,
				}),
				names(),
			);
			return { inputs, checks, unknown_inputs: unknown };
		}
		case 'executions.start': {
			const now = await flowNow({ revision: args.revision as number });
			if (now.disabled === true && now.draft !== true)
				throw new Error(
					'The flow is switched off, so nothing was started. See flows.setEnabled.',
				);
			await known('executions.checkInputs', flow, names(), {
				revision: args.revision as number,
			});
			return finish(flow, {
				query: {
					labels: labelsOf(args.labels),
					revision: args.revision as number,
					scheduleDate: args.schedule_date as string,
				},
				body: await filled(),
				more: form,
			});
		}
		case 'executions.replay': {
			const query = {
				taskRunId: args.task_run_id as string,
				revision: args.revision as number,
			};
			if (!args.inputs && !args.files)
				return finish({ execution_id }, { query });
			const old = await execution();
			await known(
				'executions.checkInputs',
				{ namespace: old.namespace, flow_id: old.flowId },
				names(),
				{ revision: Number(args.revision ?? old.flowRevision) },
			);
			return finish(
				{ execution_id },
				{
					query,
					body: await filled(),
					more: { ...form, path: `${actions}/replay-with-inputs` },
				},
			);
		}
		case 'executions.resume':
			await known(
				id,
				{ execution_id },
				names(),
				{},
				`${actions}/resume/validate`,
			);
			return finish({ execution_id }, { body: await filled(), more: form });
		case 'executions.review': {
			const query = {
				taskRunId: args.task_run_id as string,
				decision: args.decision === 'approve' ? 'APPROVE' : 'DENY',
			};
			await known(
				id,
				{ execution_id },
				names(),
				query,
				`${actions}/review/validate`,
			);
			return finish(
				{ execution_id },
				{
					query,
					body: [
						...(args.comment
							? [['kestra_review_comment', String(args.comment)]]
							: []),
						...(await filled()),
					],
					more: form,
				},
			);
		}
		case 'executions.kill':
			return finish(
				{ execution_id },
				{ query: { isOnKillCascade: args.include_subflows !== false } },
			);
		case 'executions.cancelApproval':
			return finish(
				{ execution_id },
				{ query: { taskRunId: args.task_run_id as string } },
			);
		case 'executions.interruptTask':
		case 'executions.changeTaskStatus':
			return finish(
				{ execution_id },
				{ body: { taskRunId: args.task_run_id, state: args.status } },
			);
		case 'executions.changeStatus':
			return finish(
				{ execution_id },
				{ query: { status: args.status as string } },
			);
		case 'executions.reschedule':
			return finish(
				{ execution_id },
				{ query: { scheduleDate: args.schedule_date as string } },
			);
		case 'executions.updateLabels': {
			const set = (args.set ?? []) as Loose[];
			const remove = (args.remove ?? []) as string[];
			const now = list((await execution()).labels ?? [], 'labels').filter(
				(item) => !String(item.key).startsWith('system.'),
			);
			const missing = remove.find(
				(name) => !now.some((item) => item.key === name),
			);
			if (missing !== undefined)
				throw new Error(
					`There is no label ${missing}, so nothing was changed.`,
				);
			return finish(
				{ execution_id },
				{
					body: [
						...now.filter(
							(item) =>
								!remove.includes(String(item.key)) &&
								!set.some((one) => one.key === item.key),
						),
						...set,
					],
				},
			);
		}
		case 'executions.delete':
			if (!ENDED.includes(String(Object((await execution()).state).current)))
				throw new Error(
					'The execution is not over yet, so nothing was deleted. See executions.kill.',
				);
			break;
		case 'outputs.previewFile':
			return finish(
				{ execution_id },
				{
					query: {
						path: args.path as string,
						maxRows: Number(args.max_rows ?? 100),
						encoding: args.encoding as string,
					},
				},
			);
		case 'outputs.downloadFile':
			return finish(
				{ execution_id },
				{
					query: {
						path: args.path as string,
						format: args.as_json_lines ? 'JSONL' : undefined,
					},
				},
			);
		case 'logs.search':
			return finish(
				{},
				{
					query: {
						...filters(args),
						...filter('level', 'GREATER_THAN_OR_EQUAL_TO', args.min_level),
						...filter('startDate', 'GREATER_THAN_OR_EQUAL_TO', args.after),
						...filter('endDate', 'LESS_THAN', args.before),
						...filter('triggerId', 'EQUALS', trigger_id),
						...paging(args),
						sort: `timestamp:${args.sort === 'oldest' ? 'asc' : 'desc'}`,
					},
				},
			);
		case 'logs.listForExecution':
			return finish(
				{ execution_id },
				{
					query: {
						...filter('q', 'EQUALS', args.q),
						...filter('taskId', 'EQUALS', args.task_id),
						...filter('taskRunId', 'EQUALS', args.task_run_id),
						...filter('level', 'GREATER_THAN_OR_EQUAL_TO', args.min_level),
						...paging(args, 200),
					},
				},
			);
		case 'logs.deleteForExecution': {
			// The server says yes, too, for an execution that is not there.
			const now = await execution();
			const runs = list(now.taskRunList ?? [], 'tasks');
			if (
				args.task_run_id &&
				!runs.some((item) => item.id === args.task_run_id)
			)
				throw new Error(
					'The execution has no such task run, so nothing was deleted.',
				);
			return finish(
				{ execution_id },
				{ query: { taskRunId: args.task_run_id as string } },
			);
		}
		case 'logs.deleteForFlow':
			await flowNow({ allowDeleted: true });
			return finish(flow, { query: { triggerId: trigger_id as string } });
		case 'metrics.listForExecution':
			return finish(
				{ execution_id },
				{ query: { taskId: args.task_id as string, ...paging(args) } },
			);
		case 'metrics.aggregate':
			return finish(
				{ ...flow, metric: args.metric, task_id: args.task_id },
				{
					query: {
						aggregation: String(args.aggregation ?? 'sum'),
						startDate: args.start as string,
						endDate: args.end as string,
					},
					more: args.task_id
						? {
								path: '/{tenant}/metrics/aggregates/{namespace}/{flow_id}/{task_id}/{metric}',
							}
						: {},
				},
			);
		case 'flows.search':
			return finish({}, { query: { ...filters(args), ...paging(args) } });
		case 'flows.get':
			return finish(flow, {
				query: {
					source: true,
					revision: args.revision as number,
					...(args.revision !== undefined && { allowDeleted: true }),
				},
			});
		case 'flows.searchSource':
			return searchSource(
				await call(
					id,
					{},
					{
						query: {
							q: args.q as string,
							namespace: namespace as string,
							caseSensitive: args.case_sensitive as boolean,
							wholeWord: args.whole_word as boolean,
							regex: args.regex as boolean,
							scope: args.scope as string,
							...paging(args, 10),
						},
					},
				),
			);
		case 'flows.validate':
			return finish({}, { body: args.source, more: yaml });
		case 'flows.create':
			return finish(
				{},
				{
					query: { draft: args.draft === true },
					body: args.source,
					more: yaml,
				},
			);
		case 'flows.update': {
			const now = await flowNow();
			if (now.revision !== args.revision)
				throw new Error(
					`The flow is at revision ${now.revision} by now, so nothing was changed. Read it again with flows.get.`,
				);
			const marks = placesOf(String(args.source));
			const secrets = new Map<string, { value: string; places: string[] }>();
			for (const revision of new Set(
				marks.map(({ mark }) => Number(mark.split('_')[3])),
			)) {
				const then =
					revision === now.revision
						? now
						: await flowNow({ source: true, revision, allowDeleted: true });
				const places = placesOf(hideSource(then) ?? '');
				for (const [n, { value }] of secretsOf(then).entries()) {
					const mark = `__hidden_${revision}_${n + 1}__`;
					secrets.set(mark, {
						value,
						places: places
							.filter((one) => one.mark === mark)
							.map(({ place }) => place),
					});
				}
			}
			for (const { mark, place } of marks) {
				const secret = secrets.get(mark);
				if (!secret?.places.length)
					throw new Error(
						`${mark} does not stand for a value of this flow, so nothing was changed.`,
					);
				// Somewhere else, such as in a log message, the value would be open to everyone.
				if (!secret.places.includes(place))
					throw new Error(
						`${mark} is not on the line where flows.get showed it, so nothing was changed. Put that line back in its place, or write a new value.`,
					);
			}
			const source = String(args.source).replace(
				MARK,
				(mark) => secrets.get(mark)?.value ?? mark,
			);
			staysOff(now, source);
			return finish(flow, {
				query: { draft: args.draft === true },
				body: source,
				more: yaml,
			});
		}
		case 'flows.restoreRevision': {
			const now = await flowNow();
			if (now.revision === args.revision)
				throw new Error(
					'That is the newest revision already, so nothing was changed.',
				);
			const old = await flowNow({
				source: true,
				revision: args.revision as number,
			});
			if (old.revision !== args.revision || typeof old.source !== 'string')
				throw new Error(
					'The old revision could not be read, so nothing was changed.',
				);
			staysOff(now, old.source);
			return finish(flow, {
				query: { draft: old.draft === true },
				body: old.source,
				more: yaml,
			});
		}
		case 'flows.deleteRevisions': {
			// The server deletes the flow itself when its newest revision is among them.
			const all = list(
				await call('flows.listRevisions', flow),
				'revisions',
			).map((item) => Number(item.revision));
			const asked = args.revisions as number[];
			const missing = asked.find((revision) => !all.includes(revision));
			if (missing !== undefined)
				throw new Error(
					`There is no revision ${missing}, so nothing was deleted.`,
				);
			if (asked.includes(Math.max(...all)))
				throw new Error(
					'The newest revision is the flow itself, so nothing was deleted. See flows.delete.',
				);
			return finish(flow, { query: { revisions: asked.map(String) } });
		}
		case 'flows.setEnabled': {
			const reply = Object(
				await call(
					id,
					{},
					{
						body: [{ id: flow_id, namespace }],
						more: args.enabled
							? {}
							: { path: '/{tenant}/flows/disable/by-ids' },
					},
				),
			);
			if (typeof reply.count !== 'number')
				throw new Error(
					'Kestra took it, but its reply could not be read. Check the flow with flows.get.',
				);
			return { enabled: args.enabled, changed: reply.count === 1 };
		}
		case 'flows.listDependencies':
			return finish(flow, {
				query: {
					destinationOnly: args.only_downstream === true,
					expandAll: args.all_levels === true,
				},
			});
		case 'flows.listNamespaceDependencies':
			return finish({ namespace }, { query: { destinationOnly: false } });
		case 'triggers.search':
			return finish({}, { query: { ...filters(args), ...paging(args) } });
		case 'triggers.listForFlow':
			return finish(flow, { query: paging(args) });
		case 'triggers.setEnabled':
			return finish(
				{},
				{
					body: {
						...trigger,
						disabled: args.enabled === false,
						recoverMissedSchedules: args.recover_missed_schedules === true,
					},
				},
			);
		case 'triggers.createBackfill':
			await known('executions.checkInputs', flow, names());
			return finish(
				{},
				{
					body: {
						...trigger,
						backfill: {
							start: args.start,
							end: args.end,
							inputs: args.inputs,
							labels: args.labels,
						},
					},
				},
			);
		case 'triggers.pauseBackfill':
		case 'triggers.resumeBackfill':
		case 'triggers.deleteBackfill':
			await withBackfill();
			return finish({}, { body: trigger });
		case 'namespaces.search':
			return finish(
				{},
				{
					query: {
						...filters({ q: args.q }),
						existing: args.only_with_flows === true,
						...paging(args),
					},
				},
			);
		case 'files.listFolder':
			return finish(
				{ namespace },
				{ query: { path: String(args.path ?? '/') } },
			);
		case 'files.search':
			return finish({ namespace }, { query: { q: args.q as string } });
		case 'files.getInfo':
		case 'files.listRevisions':
		case 'files.createFolder':
			return finish({ namespace }, { query: { path: args.path as string } });
		case 'files.read':
			return finish(
				{ namespace },
				{
					query: {
						path: args.path as string,
						revision: args.revision as number,
					},
				},
			);
		case 'files.write': {
			const [file] = args.file
				? await attached([{ input: 'file', file: args.file }])
				: [];
			const content = file?.[1] ?? String(args.text);
			return finish(
				{ namespace },
				{
					query: { path: args.path as string },
					// Under its own name an archive would be unpacked over the other files.
					body: [['fileContent', new File([content], 'content')]],
					more: form,
				},
			);
		}
		case 'files.move': {
			const [from, to] = [String(args.from), String(args.to)];
			if (`${to}/`.startsWith(`${from}/`))
				throw new Error(
					'The new path is the old one or below it, so nothing was moved.',
				);
			// The server says yes, too, when there is nothing to move.
			if (!(await info(from)).type)
				throw new Error('The file could not be read, so nothing was moved.');
			const taken = await info(to).then(
				() => true,
				(error) => {
					if (error instanceof ApiError && error.status === 404) return false;
					throw error;
				},
			);
			if (taken)
				throw new Error(
					'There is something at the new path already, so nothing was moved.',
				);
			return finish({ namespace }, { query: { from, to } });
		}
		case 'files.delete':
		case 'files.deleteFolder': {
			const folder = id === 'files.deleteFolder';
			if ((await info(args.path)).type !== (folder ? 'Directory' : 'File'))
				throw new Error(
					folder
						? 'That is not a folder, so nothing was deleted. See files.delete.'
						: 'That is not a file, so nothing was deleted. See files.deleteFolder.',
				);
			return finish({ namespace }, { query: { path: args.path as string } });
		}
		case 'keyValues.list':
		case 'secrets.list':
			return finish({}, { query: { ...filters(args), ...paging(args) } });
		case 'keyValues.get': {
			const { value, ...reply } = Object(
				await call(id, { namespace, key: args.key }),
			);
			// The key is the name of the value, so it says whether it is a password.
			return {
				...reply,
				value: Object.values(Object(masked({ [String(args.key)]: value })))[0],
			};
		}
		case 'keyValues.set':
			return finish(
				{ namespace, key: args.key },
				{
					// As JSON, or a text such as 2026-01-01 would be stored as a date.
					body: JSON.stringify(args.value),
					headers: {
						...(args.expires_in !== undefined && {
							ttl: `PT${args.expires_in}S`,
						}),
						...(args.description !== undefined && {
							description: String(args.description),
						}),
					},
					more: { contentType: 'text/plain' },
				},
			);
		case 'concurrencyLimits.list':
			return finish({}, { query: paging(args) });
		case 'plugins.list':
			return finish(
				{},
				{ query: { ...filters({ q: args.q }), ...paging(args) } },
			);
		case 'server.getUsage':
			return finish({}, { query: { days: args.days as number } });
	}
	return finish(args);
}
