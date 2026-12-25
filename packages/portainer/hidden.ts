import type { Pair, YAMLMap } from 'yaml';
import {
	isAlias,
	isMap,
	isPair,
	isScalar,
	isSeq,
	parseAllDocuments,
	visit,
} from 'yaml';

/** Stands in the place of a value that can be a password. */
export const HIDDEN = '<hidden>';

// A value that only names a variable of the stack says nothing secret.
const NAME_ONLY = /^\$(\{[A-Za-z_]\w*\}|[A-Za-z_]\w*)$/;
// The password in an address such as postgres://user:password@host.
const LOGIN =
	/(\b[a-z][a-z\d+.-]{0,30}:\/\/[^\s:/@'"]{0,200}:)([^\s'"]{1,4000})(@[^\s/@'"?#]*)/gi;
// A small file can name one part of itself so often that reading it takes forever.
const MOST = { letters: 1_000_000, steps: 20_000, aliases: 500 };

type Spot = {
	/** Where the value is in the text. */
	from: number;
	to: number;
	/** Which value it is: its resource, its place and its name. Without one it cannot be told from others. */
	path?: string;
	value: string;
	/** Set in a list of NAME=value lines. */
	name?: string;
};

// The fields that hold them.
const HOLDS = new Set(
	'env environment args data stringData binaryData content'.split(' '),
);

export class Unreadable extends Error {}

const text = (node: unknown) =>
	isScalar(node) && node.value !== null && node.value !== undefined
		? String(node.value)
		: undefined;

/** Finds the values of variables, build arguments, secrets and ConfigMaps in a Compose or Kubernetes file. */
function spots(file: string): Spot[] {
	if (file.length > MOST.letters) throw new Unreadable();
	let steps = 0;
	let aliases = 0;
	const step = () => {
		if (++steps > MOST.steps) throw new Unreadable();
	};
	const documents = parseAllDocuments(file, {
		uniqueKeys: false,
		logLevel: 'silent',
	});
	const found = new Map<number, Spot>();
	if (!Array.isArray(documents)) return [];
	for (const document of documents) {
		if (document.errors.length) throw new Unreadable();
		const real = (node: unknown) => {
			if (!isAlias(node)) return node;
			if (++aliases > MOST.aliases) throw new Unreadable();
			return node.resolve(document);
		};
		const field = (map: YAMLMap, name: string) =>
			text(real(map.get(name, true)));
		/** What a map in a list, or a whole document, is called. */
		const called = (node: unknown) => {
			if (!isMap(node)) return undefined;
			const kind = field(node, 'kind');
			if (!kind) return field(node, 'name');
			// A list has no name, and what is in it has.
			if (kind.endsWith('List')) return kind;
			const about = real(node.get('metadata', true));
			const name = isMap(about) ? field(about, 'name') : undefined;
			return isMap(about) && name
				? JSON.stringify([kind, field(about, 'namespace') ?? '', name])
				: undefined;
		};
		const join = (path: string | undefined, name: string | undefined) =>
			path === undefined || name === undefined
				? undefined
				: `${path}/${JSON.stringify(name)}`;
		// Kubernetes fills in no variables, so there `$NAME` is the value itself.
		let literal = false;
		const add = (
			entry: unknown,
			path: string | undefined,
			name: string,
			line = false,
		) => {
			step();
			const node = real(entry);
			const value = text(node);
			if (!isScalar(node) || !node.range || !value) return;
			const [from, to] = node.range;
			if (found.has(from)) return;
			if (!line) {
				if (literal || !NAME_ONLY.test(value))
					found.set(from, { from, to, path: join(path, name), value });
				return;
			}
			const at = value.indexOf('=');
			// A name without a value takes it from the machine.
			if (at < 0) return;
			const rest = value.slice(at + 1);
			if (rest && (literal || !NAME_ONLY.test(rest)))
				found.set(from, {
					from,
					to,
					path: join(path, value.slice(0, at)),
					value: rest,
					name: value.slice(0, at),
				});
		};
		// Everything below a node that holds variables, whatever form it has.
		const all = (entry: unknown, path: string | undefined, depth = 0): void => {
			step();
			const node = real(entry);
			if (depth > 20) throw new Unreadable();
			if (isMap(node))
				for (const { key, value } of node.items) {
					const name = text(key) ?? '';
					const target = real(value);
					if (isMap(target) || isSeq(target))
						all(target, name === '<<' ? path : join(path, name), depth + 1);
					else add(target, path, name);
				}
			else if (isSeq(node))
				for (const entry of node.items) {
					const item = real(entry);
					if (isScalar(item)) add(item, path, '', true);
					else all(item, path, depth + 1);
				}
		};
		// Kubernetes: a list of { name, value }.
		const named = (node: unknown, path: string | undefined) => {
			const list = real(node);
			if (!isSeq(list)) return all(list, path);
			for (const entry of list.items) {
				const item = real(entry);
				if (!isMap(item)) all(item, path);
				else add(item.get('value', true), path, field(item, 'name') ?? '');
			}
		};
		visit(document, {
			Pair(_, pair, parents) {
				const key = text(pair.key);
				if (!HOLDS.has(key ?? '')) return;
				const holder = parents.at(-1);
				const kind = isMap(holder) ? field(holder, 'kind') : undefined;
				literal = parents.some((node) => isMap(node) && node.has('kind'));
				let path: string | undefined = '';
				for (const [n, node] of parents.entries())
					if (isPair(node)) path = join(path, text(node.key));
					else if (isMap(node) && (node.has('kind') || isSeq(parents[n - 1])))
						path = join(path, called(node));
				path = join(path, key);
				if (key === 'env') named(pair.value, path);
				else if (key === 'environment' || key === 'args') {
					// `args` of a container in Kubernetes is its command, and not a set of values.
					if (
						key === 'environment' ||
						!isSeq(pair.value) ||
						parents.some((node) => isPair(node) && text(node.key) === 'build')
					)
						all(pair.value, path);
				} else if (
					(kind === 'Secret' || kind === 'ConfigMap') &&
					['data', 'stringData', 'binaryData'].includes(key ?? '')
				)
					all(pair.value, path);
				else if (
					key === 'content' &&
					parents.some(
						(node) =>
							isPair(node) &&
							['configs', 'secrets'].includes(text(node.key) ?? ''),
					)
				)
					add(pair.value, path, '');
			},
		});
	}
	return [...found.values()].sort((a, b) => a.from - b.from);
}

/** Puts new text in the places found. */
function put(file: string, changes: readonly (Spot & { text: string })[]) {
	let out = '';
	let at = 0;
	for (const { from, to, text } of changes) {
		// A block of lines ends with its line break.
		const end = file.slice(from, to).endsWith('\n') ? '\n' : '';
		out += file.slice(at, from) + text + end;
		at = to;
	}
	return out + file.slice(at);
}

/** The file without its passwords, for people and agents to read. */
export function hide(file: string) {
	const found = spots(file);
	const masked = put(
		file,
		found.map((spot) => ({
			...spot,
			text: JSON.stringify(
				spot.name === undefined ? HIDDEN : `${spot.name}=${HIDDEN}`,
			),
		})),
	);
	return masked.replace(LOGIN, `$1${HIDDEN}$3`);
}

/** The values by name. One name for several values is as good as none. */
function known(
	all: readonly (readonly [name: string | undefined, value: string])[],
) {
	const values = new Map<string, string | undefined>();
	for (const [name, value] of all)
		if (name !== undefined)
			values.set(
				name,
				values.has(name) && values.get(name) !== value ? undefined : value,
			);
	return (name: string | undefined) => {
		const value = name === undefined ? undefined : values.get(name);
		if (value === undefined) throw new Unreadable();
		return value;
	};
}

/** Puts the values of the old file back where the new one says <hidden>. */
export function restore(file: string, old: string) {
	if (!file.includes(HIDDEN)) return file;
	const value = known(spots(old).map((spot) => [spot.path, spot.value]));
	// Only for the same user at the same host.
	const login = known(
		[...old.matchAll(LOGIN)].map(([, start, password, host]) => [
			`${start}${host}`,
			password!,
		]),
	);
	const back = put(
		file,
		spots(file)
			.filter((spot) => spot.value === HIDDEN)
			.map((spot) => ({
				...spot,
				text: JSON.stringify(
					spot.name === undefined
						? value(spot.path)
						: `${spot.name}=${value(spot.path)}`,
				),
			})),
	).replace(LOGIN, (whole, start: string, password: string, host: string) =>
		password === HIDDEN ? `${start}${login(`${start}${host}`)}${host}` : whole,
	);
	if (back.includes(HIDDEN)) throw new Unreadable();
	return back;
}
