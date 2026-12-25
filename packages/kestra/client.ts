import { ApiError, resolveFileInput } from 'corsair/http';
import type { routes } from './endpoints/routes';
import { routes as table } from './endpoints/routes';
import type { Raw } from './hide';
import {
	HIDDEN,
	hide,
	hideText,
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
	// Some servers live under a path; what follows it is a page.
	return (
		url.origin +
		(/^((?:\/(?!(?:ui|api)(?:\/|$))[\w.-]+)*)(?:\/(?:ui|api)(?:\/|$)|\/?$)/.exec(
			url.pathname,
		)?.[1] ?? '')
	);
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;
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
function problem(status: number, body: Raw): Problem {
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

const MARK = /__hidden_(\d+)_(\d+)__/g;

/** The object or list in a text, if that is what it holds. */
function parseJson(value: string): object | undefined {
	if (!/^\s*(\{\s*["}]|\[)/.test(value)) return undefined;
	try {
		return JSON.parse(value);
	} catch {
		return undefined;
	}
}

/** Kestra gives what it keeps encrypted as an object with this type. */
// What inputs and outputs hold is up to the customer.
function sealed(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(sealed);
	if (!value || typeof value !== 'object') return value;
	if (String(Object(value).type).endsWith('aes_encrypted')) return HIDDEN;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [name, sealed(item)]),
	);
}
const masked = (value: Raw) => hide(sealed(value), '', true);

/** In inputs and variables, key can be the name of a password. Elsewhere it is mostly the name of a file or record. */
// What inputs and variables hold is up to the customer.
function keyed(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(keyed);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value).map(([name, item]) => [
			name,
			name === 'key' &&
			!('value' in value) &&
			['string', 'number'].includes(typeof item)
				? HIDDEN
				: keyed(item),
		]),
	);
}

/** Only the named fields of a record. */
// Replies have passed no schema yet, so anything can come in.
function pick(value: Raw, fields: readonly string[]): Loose {
	return Object.fromEntries(
		Object.entries(Object(value)).filter(
			([name, item]) => fields.includes(name) && item !== null,
		),
	);
}

const list = (value: Raw, what: string): Loose[] => {
	if (!Array.isArray(value)) throw new Error(`The ${what} could not be read.`);
	return value.map((item) => Object(item));
};

/** An input that is called a password or token is one, whatever its type says. */
const secretInput = (item: Loose) =>
	item.type === 'SECRET' ||
	/^key$/i.test(String(item.id)) ||
	secretName(String(item.id ?? ''));

/** In these, a key is the name of a value. */
const NAMED_KEY =
	/\.(kv|redis|valkey|memcached|kafka|s3|gcs|minio|oss|dynamodb|storage)\./;
type Secret = { name: string; value: string; times: number };

/** Secrets written in a flow, as Kestra read them from its source. */
// A flow has passed no schema yet, and each plugin has settings of its own.
function secretsOf(flow: Raw) {
	const found: Secret[] = [];
	const add = (name: string, value: Raw) => {
		if (
			(typeof value !== 'string' && typeof value !== 'number') ||
			REFERENCE.test(String(value))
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
	const addAll = (name: string, value: Raw): void => {
		if (Array.isArray(value)) for (const item of value) addAll(name, item);
		else if (value && typeof value === 'object')
			for (const [key, item] of Object.entries(value)) {
				if (key !== 'type') addAll(key, item);
			}
		else add(name, value);
	};
	const walk = (item: Raw) => {
		if (Array.isArray(item)) return item.forEach(walk);
		// Some plugins get their settings as JSON in a text.
		if (typeof item === 'string') return walk(parseJson(item));
		if (!item || typeof item !== 'object') return;
		const row = item as Loose;
		const called = [row.name, row.key, row.header].some(
			(one) => typeof one === 'string' && secretName(one),
		);
		const hidden = secretInput(row) || called;
		for (const [name, value] of Object.entries(row)) {
			if (hidden && /^(defaults|values?)$/.test(name)) addAll(name, value);
			else if (secretName(name)) addAll(name, value);
			else if (
				name === 'key' &&
				row.type &&
				row.value === undefined &&
				!NAMED_KEY.test(String(row.type))
			)
				add(name, value);
			else walk(value);
		}
	};
	const { source: _, ...parts } = Object(flow);
	walk(parts);
	if (Object(parts.variables).key !== undefined)
		addAll('key', parts.variables.key);
	return found;
}

/** Hides these secrets wherever they stand; an anchor in the source can put one under another name. */
const without = (secrets: readonly Secret[], value: Raw): Raw => {
	if (Array.isArray(value)) return value.map((item) => without(secrets, item));
	if (value && typeof value === 'object')
		return Object.fromEntries(
			Object.entries(value).map(([name, item]) => [
				name,
				without(secrets, item),
			]),
		);
	const text = String(value);
	return secrets.some(
		(one) =>
			text === one.value || (one.value.length >= 6 && text.includes(one.value)),
	)
		? HIDDEN
		: value;
};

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

/** The source with a mark in place of each secret and what they stand for, or nothing when a secret can still be in it. */
function hideSource(flow: Loose) {
	const source = String(flow.source);
	if (source.search(MARK) >= 0) return undefined;
	const values: string[] = [];
	const cover = (value: string) => {
		values.push(value);
		return `__hidden_${flow.revision}_${values.length}__`;
	};
	let text = hideText(source, cover);
	/** Changes what stands between the marks. */
	const between = (change: (part: string) => string) => {
		text = text
			.split(/(__hidden_\d+_\d+__)/)
			.map((part, n) => (n % 2 ? part : change(part)))
			.join('');
	};
	const secrets = secretsOf(flow);
	// Only Kestra can tell what a value belongs to: the key of a webhook, or the default of a secret input.
	for (const { name, value } of secrets) {
		const own = new RegExp(
			`((?<![\\w-])${escaped(name)}["']?\\s*:\\s*["']?)${escaped(value)}(?=["']?\\s*(?:[,}#\\r\\n]|$))`,
			'g',
		);
		between((part) =>
			part.replace(own, (_, start: string) => start + cover(value)),
		);
		if (value.length >= 6)
			between((part) =>
				part
					.split(value)
					.reduce((before, after) => before + cover(value) + after),
			);
	}
	const rest = plain(text.replace(MARK, ' '));
	const covered = values.map(plain);
	const aliases = /(?:^|[\s:,[{])\*[\w-]+/.test(source);
	const left = ({ name, value, times }: Secret) => {
		const one = plain(value);
		// Each place where Kestra reads it has to be found in the text.
		const seen = covered.reduce(
			(sum, item) => sum + item.split(one).length - 1,
			0,
		);
		if (seen < (aliases ? 1 : times)) return true;
		return value.length >= 6
			? rest.includes(one)
			: new RegExp(
					`(?<![\\w-])${escaped(name)}["']?:["']?${escaped(one)}["']?(?:[,}#]|$)`,
				).test(rest);
	};
	return secrets.some(left) ? undefined : { text, values };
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
	const found: string[] = [];
	for (let i = first; i <= last; i += 1) {
		const line = lines[i]!;
		if (column(line) !== own || !/^["']?id["']?\s*:/.test(line.slice(own)))
			continue;
		found.push(line.slice(own).trim());
		// An id can go on in the lines below it.
		while (i < last && depth(lines[i + 1]!) > own)
			found.push(lines[(i += 1)]!.trim());
	}
	return found;
}
/** The lines a line belongs to, up to the top of the flow. */
function above(lines: readonly string[], n: number) {
	const found: number[] = [];
	let at = lines[n]!;
	for (let i = n - 1; i >= 0; i -= 1) {
		const one = lines[i]!;
		if (!one.trim() || one.trim().startsWith('#')) continue;
		const list = at.trim().startsWith('-') && !one.trim().startsWith('-');
		if (depth(one) < depth(at) || (list && depth(one) === depth(at))) {
			found.push(i);
			at = one;
		}
	}
	return found;
}

/** Addresses, and what the variables and inputs in them are set to. */
function withParts(lines: readonly string[], addresses: readonly string[]) {
	const found = [...addresses];
	const seen = new Set<string>();
	// A variable can be made of others, so what is found is looked through as well.
	for (const text of found)
		for (const [, filled] of text.matchAll(/\{\{([^{}]*)\}\}/g))
			for (const [, name] of filled!.matchAll(
				/\b(?:vars|inputs)\s*(?:\.\s*|\[\s*["'])([\w-]+)/g,
			)) {
				if (seen.has(name!)) continue;
				seen.add(name!);
				const set = new RegExp(
					`(?:^|[\\s{,])(?:["']?${escaped(name!)}["']?\\s*:|["']?id["']?\\s*:\\s*["']?${escaped(name!)}["']?(?=[\\s,}]|$))`,
					'i',
				);
				lines.forEach((line, i) => {
					if (set.test(line))
						found.push(
							lines
								.slice(i, blockEnd(lines, i))
								.map((one) => one.trim())
								.join('\n'),
						);
				});
			}
	return found;
}

/** The addresses that can get what stands on this line: those of its task and of the variables, or all of them. */
function reach(lines: readonly string[], n: number) {
	const item = [n, ...above(lines, n)].find((i) => {
		const own = column(lines[i]!);
		return (
			lines[i]!.trim().startsWith('-') &&
			idOf(lines, i).length > 0 &&
			lines
				.slice(i, blockEnd(lines, i))
				.some(
					(line) =>
						column(line) === own &&
						/^["']?type["']?\s*:\s*["']?\w+\./.test(line.slice(own)),
				)
		);
	});
	if (item === undefined) return withParts(lines, servers(lines.join('\n')));
	const shared = lines.flatMap((line, i) =>
		/^["']?(?:variables|inputs|pluginDefaults)["']?\s*:/.test(line)
			? lines.slice(i, blockEnd(lines, i))
			: [],
	);
	return withParts(
		shared,
		servers(
			[...lines.slice(item, blockEnd(lines, item)), ...shared].join('\n'),
		),
	);
}
/** The first line that no longer belongs to this one. */
function blockEnd(lines: readonly string[], n: number) {
	const own = depth(lines[n]!);
	const dash = lines[n]!.trim().startsWith('-');
	const next = lines.findIndex(
		(line, i) =>
			i > n &&
			line.trim() !== '' &&
			(depth(line) < own ||
				(depth(line) === own && (dash || !line.trim().startsWith('-')))),
	);
	return next < 0 ? lines.length : next;
}

/** A line, the lines it belongs to, and the addresses that can get what stands on it. */
const placeAt = (lines: readonly string[], n: number) => ({
	line: lines[n]!,
	place: [n, ...above(lines, n)]
		.flatMap((i) => [lines[i]!.trim(), ...idOf(lines, i)])
		.join('\n'),
	to: reach(lines, n),
});
/** Where each mark stands. */
function placesOf(text: string) {
	const lines = text.split(/\r?\n/);
	return lines.flatMap((line, n) => {
		const marks = [...line.matchAll(MARK)];
		if (!marks.length) return [];
		const at = placeAt(lines, n);
		return marks.map(([mark]) => ({ mark, ...at }));
	});
}

const ANCHOR = /&([^\s\u0085,[\]{}]+)/g;
/** The anchors that hold a hidden value, with each place that sets or uses them. A merge (<<) is a use. */
function anchorsOf(text: string) {
	const lines = text.split(/\r?\n/);
	const on = (sign: string, name: string) =>
		new RegExp(`\\${sign}${escaped(name)}(?![\\w-])`);
	const names = [
		...new Set(
			[...text.matchAll(ANCHOR)].map(([, name]) =>
				name!.replace(/[?:%@`]+$/, ''),
			),
		),
	].filter((name) => on('*', name).test(text));
	const blocks = names.map((name) => {
		const sets = on('&', name);
		const parts = lines.flatMap((line, n) => {
			if (!sets.test(line)) return [];
			// An anchor on a line of its own belongs to what follows it.
			const start = line.trim().startsWith('&') ? (above(lines, n)[0] ?? 0) : n;
			const block = lines.slice(start, blockEnd(lines, start)).join('\n');
			const open = block.split(/[{[]/).length > block.split(/[}\]]/).length;
			return [open ? lines.slice(start).join('\n') : block];
		});
		return { name, text: parts.join('\n') };
	});
	const held = new Set<string>();
	let before = -1;
	while (before < held.size) {
		before = held.size;
		for (const one of blocks)
			if (
				one.text.search(MARK) >= 0 ||
				[...held].some((name) => on('*', name).test(one.text))
			)
				held.add(one.name);
	}
	return new Map(
		[...held].map((name) => {
			const sets = on('&', name);
			const uses = on('*', name);
			return [
				name,
				lines.flatMap((line, n) =>
					sets.test(line) || uses.test(line)
						? [{ ...placeAt(lines, n), sets: sets.test(line) }]
						: [],
				),
			];
		}),
	);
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

function input(value: Raw): Loose {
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
const step = (value: Raw): Loose => ({
	...pick(value, ['id', 'type', 'description', 'disabled']),
	...(Array.isArray(Object(value).tasks) && {
		tasks: Object(value).tasks.map(step),
	}),
});

/** Hides the secrets of a flow in what else is shown of it. A description can repeat one without its name. */
function veil(flow: Raw) {
	const secrets = [
		...secretsOf(flow),
		...(Object(flow).source
			? (hideSource(Object(flow))?.values ?? [])
			: []
		).map((one) => ({ name: '', value: one.trim(), times: 1 })),
	];
	const veiled = (item: Raw) => without(secrets, masked(item));
	const told = (item: Raw): Raw => {
		if (Array.isArray(item)) return item.map(told);
		if (!item || typeof item !== 'object') return item;
		return Object.fromEntries(
			Object.entries(item).map(([name, one]) => [
				name,
				/^(?:description|displayName|title|value)$/.test(name) && one
					? veiled(one)
					: told(one),
			]),
		);
	};
	return { veiled, told };
}

function flowOf(value: Raw): Loose {
	const { inputs, outputs, tasks, triggers, variables } = Object(value);
	const { veiled, told } = veil(value);
	return {
		...Object(
			told(
				pick(value, [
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
			),
		),
		...(Array.isArray(inputs) && { inputs: veiled(inputs.map(input)) }),
		...(Array.isArray(outputs) && {
			outputs: told(
				outputs.map((item) => pick(item, ['id', 'type', 'description'])),
			),
		}),
		...(variables && { variables: keyed(veiled(variables)) }),
		tasks: told(list(tasks ?? [], 'tasks').map(step)),
		...(Array.isArray(triggers) && { triggers: told(triggers.map(triggerOf)) }),
	};
}

const triggerOf = (value: Raw) =>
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

const stateOf = (value: Raw) =>
	pick(value, ['current', 'startDate', 'endDate', 'duration']);

function executionOf(value: Raw): Loose {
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
		...(inputs && { inputs: keyed(masked(inputs)) }),
		...(outputs && { outputs: masked(outputs) }),
		...(variables && { variables: keyed(masked(variables)) }),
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

const checksOf = (reply: Raw, given: string[]) => {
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
			// The message can repeat the value.
			errors: list(errors ?? [], 'errors').map((item) =>
				secretInput(Object(about))
					? 'not right'
					: hide(item.message ?? item.detail ?? 'not right'),
			),
		})),
		checks: hide(checks ?? []),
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
const rows = (reply: Raw, what: string, show: (row: Loose) => Raw) => ({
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
function done(id: Id, args: Loose, reply: Raw): boolean {
	if (SILENT.includes(id)) return reply === null || reply === undefined;
	// show() tells these two apart from a key that is not there.
	if (id === 'keyValues.delete') return typeof reply === 'boolean';
	const answer = Object(reply) as Loose;
	if (id.startsWith('flows.'))
		return (
			typeof answer.revision === 'number' &&
			(id === 'flows.create'
				? typeof answer.id === 'string'
				: answer.id === args.flow_id && answer.namespace === args.namespace) &&
			// Asked for a draft, or for a flow that stays off, and got that.
			Boolean(answer.draft) === Boolean(args.draft) &&
			(args.disabled !== true || answer.disabled === true)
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
	const rows = (value: Raw) =>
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
				!now.some((item) => ((args.remove ?? []) as Raw[]).includes(item.key))
			);
		}
	}
	return true;
}

// The reply has passed no schema yet.
function show(id: Id, reply: Raw): Raw {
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
			// Without the source it is not known which variables hold a secret, so flows.get shows them.
			return rows(reply, 'flows', ({ variables: _, ...flow }) => flowOf(flow));
		case 'flows.create':
		case 'flows.update':
		case 'flows.restoreRevision':
			return flowOf(reply);
		case 'flows.get': {
			const hidden = hideSource(Object(reply));
			return {
				...flowOf(reply),
				...(hidden
					? { source: hidden.text }
					: {
							source_left_out:
								'A password or key stands in the source in a form that cannot be hidden',
						}),
			};
		}
		case 'flows.listRevisions':
			return list(reply, 'revisions').map((item) =>
				veil(item).told(
					pick(item, [
						'revision',
						'updated',
						'description',
						'draft',
						'disabled',
						'deleted',
					]),
				),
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
				state: keyed(masked(pick(state, Object.keys(Object(state))))),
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
	// What is left are single executions, and replies that are shown as they come.
	return id.startsWith('executions.') ? executionOf(reply) : reply;
}
// These hold names, documentation or a file, and flows.get hides on its own.
const AS_THEY_ARE =
	/^(?:plugins|expressions|secrets|server)\.|^(?:files\.read|outputs\.downloadFile|flows\.get)$/;

type Query = Record<string, string | number | boolean | string[] | undefined>;

const filter = (field: string, how: string, value: Raw): Query =>
	value === undefined
		? {}
		: {
				[`filters[${field}][${how}]`]: Array.isArray(value)
					? value.join(',')
					: String(value),
			};

function byLabel(labels: Loose[]): Query {
	const keys = labels.map(({ key }) => String(key));
	const double = keys.find((key, n) => keys.indexOf(key) !== n);
	// Only the last one would be sent.
	if (double !== undefined)
		throw new Error(
			`The label ${double} is there twice. Look for one value of it at a time.`,
		);
	return Object.fromEntries(
		labels.map(({ key, value }) => [
			`filters[labels][EQUALS][${key}]`,
			String(value),
		]),
	);
}

/** The filters that several lists share, as the server names them. */
const filters = (args: Loose): Query => ({
	...filter(
		'namespace',
		args.include_children ? 'PREFIX' : 'EQUALS',
		args.namespace,
	),
	...filter('flowId', 'EQUALS', args.flow_id),
	...filter('q', 'EQUALS', args.q),
	...byLabel((args.labels ?? []) as Loose[]),
});

const paging = (args: Loose, size = 25): Query => ({
	page: Number(args.page ?? 1),
	size: Number(args.size ?? size),
});

const labelsOf = (labels: Raw) =>
	(labels as Loose[] | undefined)?.map(({ key, value }) => `${key}:${value}`);

/** Values for a form. Whole numbers, lists and the like go out as JSON. */
const values = (inputs: Raw): Pairs =>
	Object.entries(Object(inputs)).map(([name, value]) => [
		name,
		typeof value === 'string' ? value : JSON.stringify(value),
	]);

const MB = 1024 * 1024;
/** Up to 25 MB for one file and 50 MB for all of them. */
const attached = async (files: Raw): Promise<Pairs> => {
	const all: [string, Blob][] = [];
	let left = 50 * MB;
	for (const { input: name, file } of (files ?? []) as {
		input: string;
		file: Parameters<typeof resolveFileInput>[0];
	}[]) {
		if (left <= 0)
			throw new Error(
				'The files are larger than 50 MB together, so nothing was sent.',
			);
		const one = (
			await resolveFileInput(file, {
				maxBytes: Math.min(25 * MB, left),
				httpsOnly: true,
			})
		).file;
		left -= one.size;
		all.push([name, one]);
	}
	return all;
};

const SHORT: Record<string, string> = {
	'@yearly': '0 0 1 1 *',
	'@annually': '0 0 1 1 *',
	'@monthly': '0 0 1 * *',
	'@weekly': '0 0 * * 0',
	'@daily': '0 0 * * *',
	'@midnight': '0 0 * * *',
	'@hourly': '0 * * * *',
};
const MONTHS = [
	'',
	'jan',
	'feb',
	'mar',
	'apr',
	'may',
	'jun',
	'jul',
	'aug',
	'sep',
	'oct',
	'nov',
	'dec',
];
const DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
/** The numbers one field of a cron expression stands for. */
function numbers(
	field: string,
	min: number,
	max: number,
	names: readonly string[] = [],
) {
	const found = new Set<number>();
	const read = (one: string) =>
		names.includes(one) ? names.indexOf(one) : Number(one);
	for (const part of field.toLowerCase().split(',')) {
		const [, from, to, step] =
			/^(\*|\w+)(?:-(\w+))?(?:\/([1-9]\d*))?$/.exec(part) ?? [];
		if (!from) return undefined;
		const first = from === '*' ? min : read(from);
		const last = to ? read(to) : from === '*' || step ? max : first;
		if (!(first >= min && last <= max && first <= last)) return undefined;
		for (let n = first; n <= last; n += Number(step ?? 1)) found.add(n);
	}
	return found;
}
/** How often a schedule runs between two times at most, or nothing when that cannot be counted. */
function runsOf(trigger: Loose, start: string, end: string) {
	const cron = SHORT[String(trigger.cron)] ?? String(trigger.cron ?? '');
	const fields = cron
		.trim()
		.split(/\s+/)
		.map((one) => (one === '?' ? '*' : one));
	if (fields.length === 5) fields.unshift('0');
	if (fields.length !== 6) return undefined;
	const [seconds, minutes, hours, days, months, weekdays] = [
		numbers(fields[0]!, 0, 59),
		numbers(fields[1]!, 0, 59),
		numbers(fields[2]!, 0, 23),
		numbers(fields[3]!, 1, 31),
		numbers(fields[4]!, 1, 12, MONTHS),
		numbers(fields[5]!, 0, 7, DAYS),
	];
	if (!seconds || !minutes || !hours || !months) return undefined;
	// The last day, the nearest weekday or the second Monday: never more often than every day.
	const everyDay = !days || !weekdays;
	// The clock of the schedule, written as if it were UTC.
	const clock = (time: string) =>
		Date.parse(
			`${new Date(time).toLocaleString('sv-SE', { timeZone: String(trigger.timezone ?? 'UTC') }).replace(' ', 'T')}Z`,
		);
	const [from, to] = [clock(start), clock(end)];
	const DAY = 86_400_000;
	let count = 0;
	for (let day = Math.floor(from / DAY) * DAY; day <= to; day += DAY) {
		const date = new Date(day);
		const inMonth = everyDay || days.has(date.getUTCDate());
		const inWeek =
			everyDay ||
			weekdays.has(date.getUTCDay()) ||
			(date.getUTCDay() === 0 && weekdays.has(7));
		const both = fields[3]!.startsWith('*') || fields[5]!.startsWith('*');
		if (
			!months.has(date.getUTCMonth() + 1) ||
			!(both ? inMonth && inWeek : inMonth || inWeek)
		)
			continue;
		if (day >= from && day + DAY <= to) {
			count += seconds.size * minutes.size * hours.size;
			continue;
		}
		for (const hour of hours)
			for (const minute of minutes)
				for (const second of seconds) {
					const time = day + ((hour * 60 + minute) * 60 + second) * 1000;
					if (time >= from && time <= to) count += 1;
				}
	}
	return count;
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, tenant, username, key } = JSON.parse(resolved);
	refuseMarks(args);
	if (
		JSON.stringify(args).search(MARK) >= 0 &&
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
			body?: Raw;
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
	const finish = async (inPath: Loose, rest?: Rest, asked = args) => {
		const reply = await call(id, inPath, rest);
		if (table[id].riskLevel !== 'read' && !done(id, asked, reply))
			throw new Error(
				`Kestra ${id}: the server did not say that it is done. Check the outcome before retrying.`,
			);
		const shown = show(id, reply);
		return AS_THEY_ARE.test(id) ? shown : hide(shown);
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
	/** The revision that runs. A draft on top of it changes nothing yet. */
	const running = async (now: Loose) => {
		if (now.draft !== true) return now;
		const saved = list(
			await call('flows.listRevisions', flow),
			'revisions',
		).filter((item) => item.draft !== true);
		return saved.length
			? flowNow({
					source: true,
					revision: Math.max(...saved.map((item) => Number(item.revision))),
				})
			: undefined;
	};
	/**
	 * Kestra looks for the text in the real source, so its answer would tell whether a guessed secret is right.
	 * Only lines where the text stands outside of the secrets are given, and a page is filled from what follows.
	 */
	const searchSource = async () => {
		const [page, size] = [Number(args.page ?? 1), Number(args.size ?? 10)];
		const cased = (text: string) =>
			args.case_sensitive === true ? text : text.toLowerCase();
		const q = cased(String(args.q));
		const word = /[\p{L}\p{N}_]/u;
		const inside = (part: string, first: boolean, last: boolean) => {
			for (let at = part.indexOf(q); at >= 0; at = part.indexOf(q, at + 1)) {
				if (args.whole_word !== true) return true;
				const [before, after] = [part[at - 1], part[at + q.length]];
				// Next to a mark it is not known whether the word ends there.
				const starts =
					before === undefined ? first : word.test(before) !== word.test(q[0]!);
				const ends =
					after === undefined
						? last
						: word.test(after) !== word.test(q.at(-1)!);
				if (starts && ends) return true;
			}
			return false;
		};
		const visible = (line: string) => {
			const parts = cased(line).split(/__hidden_\d+_\d+__/);
			return parts.some((part, n) =>
				inside(part, n === 0, n === parts.length - 1),
			);
		};
		const read = async (found: Loose) => {
			const now = Object(
				await call(
					'flows.get',
					{ namespace: found.namespace, flow_id: found.id },
					{ query: { source: true } },
				),
			) as Loose;
			const hidden = now.id === found.id ? hideSource(now) : undefined;
			if (!hidden) return [];
			// A hidden value can go over several lines, and the numbers are those of the real source.
			const lines = hidden.text
				.replace(
					MARK,
					(mark, _, n: string) =>
						mark +
						'\n'.repeat(hidden.values[Number(n) - 1]!.split('\n').length - 1),
				)
				.split('\n');
			const matches = [
				...new Set(
					list(found.matches, 'lines').map(({ line }) => Number(line)),
				),
			]
				.filter((line) => visible(lines[line - 1] ?? ''))
				.map((line) => ({ line, text: lines[line - 1]!.trimEnd() }));
			return matches.length
				? [{ ...pick(found, ['namespace', 'id']), matches }]
				: [];
		};
		const results: Loose[] = [];
		for (
			let from = 1, more = true;
			more && results.length < page * size;
			from += 1
		) {
			const all = list(
				Object(
					await call(
						id,
						{},
						{
							query: {
								q: args.q as string,
								namespace: namespace as string,
								caseSensitive: args.case_sensitive as boolean,
								wholeWord: args.whole_word as boolean,
								scope: args.scope as string,
								page: from,
								size: 25,
							},
						},
					),
				).results,
				'flows',
			);
			for (let at = 0; at < all.length; at += 5)
				results.push(
					...(await Promise.all(all.slice(at, at + 5).map(read))).flat(),
				);
			more = all.length === 25;
		}
		return { results: results.slice((page - 1) * size, page * size) };
	};
	/** A flow that is off has that in its source, so another source can start its triggers again. */
	const staysOff = async (now: Loose, source: string, draft: boolean) => {
		// A draft does not run, and what is saved before it stays as it is.
		if (draft || ((await running(now)) ?? now).disabled !== true) return false;
		if (
			!/(?:^|[\r\n])["']?disabled["']?[ \t]*:[ \t]*true[ \t]*(?:#[^\r\n]*)?(?=[\r\n]|$)/.test(
				source,
			)
		)
			throw new Error(
				'The flow is switched off, and this source would switch it on, so nothing was changed. Keep the line disabled: true, or switch it on with flows.setEnabled first.',
			);
		return true;
	};
	const publishes = (now: Loose) => {
		if (now.draft === true && args.draft === undefined)
			throw new Error(
				'The newest revision is a draft, so say with draft what this one is to be. false publishes it, and its triggers start. true keeps it a draft. Nothing was changed.',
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
	const info = async (path: Raw) =>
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
			// The one whose inputs are checked is the one that starts, also when someone saves in between.
			const now = await flowNow({ revision: args.revision as number });
			const active = args.revision === undefined ? await running(now) : now;
			if (!active)
				throw new Error(
					'The flow is only a draft so far, so nothing was started. Give its revision to start it all the same.',
				);
			if (active.disabled === true)
				throw new Error(
					'The flow is switched off, so nothing was started. See flows.setEnabled.',
				);
			const revision = Number(active.revision);
			await known('executions.checkInputs', flow, names(), { revision });
			return finish(flow, {
				query: {
					labels: labelsOf(args.labels),
					revision,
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
			return searchSource();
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
			publishes(now);
			const marks = placesOf(String(args.source));
			const secrets = new Map<
				string,
				{ value: string; places: ReturnType<typeof placesOf> }
			>();
			const shown: ReturnType<typeof anchorsOf>[] = [];
			for (const revision of new Set(
				marks.map(({ mark }) => Number(mark.split('_')[3])),
			)) {
				const then =
					revision === now.revision
						? now
						: await flowNow({ source: true, revision, allowDeleted: true });
				const hidden = hideSource(then);
				const places = placesOf(hidden?.text ?? '');
				shown.push(anchorsOf(hidden?.text ?? ''));
				for (const [n, value] of (hidden?.values ?? []).entries()) {
					const mark = `__hidden_${revision}_${n + 1}__`;
					secrets.set(mark, {
						value,
						places: places.filter((one) => one.mark === mark),
					});
				}
			}
			const kept = marks.map(({ mark, line, place, to }) => {
				const secret = secrets.get(mark);
				if (!secret?.places.length)
					throw new Error(
						`${mark} does not stand for a value of this flow, so nothing was changed.`,
					);
				// Somewhere else, such as in a log message, the value would be open to everyone.
				const same = secret.places.find(
					(one) =>
						one.place === place &&
						(!secret.value.includes('\n') || one.line === line),
				);
				if (!same)
					throw new Error(
						`${mark} is not on the line where flows.get showed it, so nothing was changed. Put that line back in its place, or write a new value.`,
					);
				return { mark, other: to.find((server) => !same.to.includes(server)) };
			});
			for (const { mark, other } of kept)
				if (other !== undefined)
					throw new Error(
						`${mark} would go to another address than before (${hideText(other)}), so nothing was changed. Write the value itself, or an expression such as {{ secret('NAME') }}, in place of the mark.`,
					);
			// In YAML, *name repeats the value of &name. Kestra 2.1.2 reads it as a text, but another version may not,
			// so each use of a hidden value has to be where it was.
			for (const [name, places] of anchorsOf(String(args.source))) {
				const same = shown
					.map((one) => one.get(name) ?? [])
					.find((old) =>
						places.filter((one) => one.sets).length > 1
							? places.map((one) => one.place).join('\n\n') ===
								old.map((one) => one.place).join('\n\n')
							: places.every((one) =>
									old.some((then) => then.place === one.place),
								),
					);
				if (!same)
					throw new Error(
						`The anchor &${name} holds a value this plugin does not show, and the source uses it where flows.get did not show it, so nothing was changed. Write the value itself, or an expression such as {{ secret('NAME') }}, in that place.`,
					);
				for (const { place, to } of places) {
					const other = to.find(
						(server) =>
							!same.some(
								(one) => one.place === place && one.to.includes(server),
							),
					);
					if (other !== undefined)
						throw new Error(
							`What &${name} holds would go to another address than before (${hideText(other)}), so nothing was changed. Write the value itself, or an expression such as {{ secret('NAME') }}, in place of *${name}.`,
						);
				}
			}
			const source = String(args.source).replace(
				MARK,
				(mark) => secrets.get(mark)?.value ?? mark,
			);
			const draft = args.draft === true;
			const disabled = await staysOff(now, source, draft);
			return finish(
				flow,
				{ query: { draft }, body: source, more: yaml },
				{ ...args, draft, disabled },
			);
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
			publishes(now);
			const draft =
				args.draft === undefined ? old.draft === true : args.draft === true;
			const disabled = await staysOff(now, old.source, draft);
			return finish(
				flow,
				{ query: { draft }, body: old.source, more: yaml },
				{ ...args, draft, disabled },
			);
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
			const now = await running(await flowNow());
			if (now && (now.disabled === true) === args.enabled)
				throw new Error(
					'Kestra took it, but the flow is not switched. Check it with flows.get.',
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
			const now = Object(await running(await flowNow()));
			const schedule = list(now.triggers ?? [], 'triggers').find(
				(item) => item.id === trigger_id,
			);
			if (!schedule)
				throw new Error(
					'The flow has no such trigger, so nothing was started. See triggers.search.',
				);
			const runs = runsOf(schedule, String(args.start), String(args.end));
			const most = Number(args.max_executions ?? 100);
			if (runs === undefined || runs > most)
				throw new Error(
					runs === undefined
						? 'It cannot be counted how many executions this starts, so nothing was started.'
						: `This would start up to ${runs} executions, more than ${most}, so nothing was started. Take a shorter time, or give max_executions.`,
				);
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
			// Here Kestra reads them as addresses, and would move another file.
			if (/[#?%]/.test(from + to))
				throw new Error(
					'Kestra cannot move a path with #, ? or % in it, so nothing was moved. Write the file at its new path and delete the old one.',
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
				...Object(hide(reply)),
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
