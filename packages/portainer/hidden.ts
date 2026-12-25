import type { Document, YAMLMap } from 'yaml';
import {
	isAlias,
	isMap,
	isPair,
	isScalar,
	isSeq,
	parseAllDocuments,
	visit,
} from 'yaml';
import type { Raw } from './transport';

/** Stands in the place of a value that can be a password. */
export const HIDDEN = '<hidden>';

// A value that only names a variable of the stack says nothing secret.
const NAME_ONLY = /^\$(\{[A-Za-z_]\w*\}|[A-Za-z_]\w*)$/;
/** The sign-ins in addresses: what comes before the secret, the secret, and the host. */
const forms = (quotes: string) =>
	[
		// The password in an address such as postgres://user:password@host. Programs take one with / ? or # in it as well.
		String.raw`(\b(?!https?:)[a-z][a-z\d+.-]{0,30}:(?:\\?\/){2}[^\s:/?#@Q]{0,200}:)([^\sQ]{1,4000})(@[^\s/@Q?#]*)`,
		// In a web address a sign-in ends before the first of these, and what comes later is a path.
		String.raw`(\bhttps?:(?:\\?\/){2}[^\s:/?#@Q]{0,200}:)([^\s/?#Q]{1,4000})(@[^\s/@Q?#]*)`,
		// A token alone, such as https://token@host.
		String.raw`(\bhttps?:(?:\\?\/){2})([^\s:/?#@Q<>]{1,4000})(@[^\s/@Q?#]*)`,
	].map((form) => new RegExp(form.replaceAll('Q', quotes), 'gi'));
// In the text of a file a quote ends an address. In a value read from it an apostrophe can be part of the password.
const WRITTEN = forms(`'"`);
const READ = forms('"');
const TOKEN_HIDDEN = /(\bhttps?:(?:\\?\/){2})<hidden>(@[^\s/@'"?#]*)/gi;
const mask = (text: string, all: RegExp[]) =>
	all.reduce((masked, form) => masked.replace(form, `$1${HIDDEN}$3`), text);
// kubectl keeps the whole object here as it was applied, a Secret included.
const APPLIED = 'kubectl.kubernetes.io/last-applied-configuration';
// A small file can name one part of itself so often that reading it takes forever.
const MOST = { letters: 1_000_000, steps: 20_000, aliases: 500 };

type Spot = {
	/** Where the value is in the text. */
	from: number;
	to: number;
	/**
	 * Which values it is: resource, place and name of each. An anchor makes one text the value of several.
	 * Without a path it cannot be told from others.
	 */
	paths: (string | undefined)[];
	value: string;
	/** Set for a number, true or false. */
	bare?: boolean;
	/** Set in a list of NAME=value lines. */
	name?: string;
};

// The fields that hold them.
const HOLDS = new Set(
	`env environment args data stringData binaryData content driver_opts ${APPLIED}`.split(
		' ',
	),
);

export class Unreadable extends Error {}

// A number is taken as it is written: 1.10 and a very long one would change otherwise.
const text = (node: Raw) =>
	isScalar(node) && node.value !== null && node.value !== undefined
		? typeof node.value === 'string'
			? node.value
			: (node.source ?? String(node.value))
		: undefined;

/**
 * Tells whether this is Kubernetes: only then `args` is a command and `$NAME` no variable. Only the
 * document itself says so, as a label or a service of a Compose file can be called kind too.
 * A part of the file could be a Secret without looking like one: a merge can bring in the kind,
 * and so can a key that is given twice, is no plain word or is used again elsewhere.
 */
function unclear(document: Document) {
	const { contents } = document;
	const compose = isMap(contents) && contents.has('services');
	const kube = isMap(contents) && contents.has('kind') && !compose;
	let kinds = false;
	let merge = false;
	let odd = false;
	visit(document, {
		Map(_, map) {
			const keys = new Set<string>();
			for (const { key } of map.items) {
				const name =
					isScalar(key) && typeof key.value !== 'symbol'
						? text(key)
						: undefined;
				if (
					name === undefined ||
					keys.has(name) ||
					(isScalar(key) && key.anchor)
				)
					odd = true;
				else keys.add(name);
			}
			kinds ||= keys.has('kind');
			merge ||= keys.has('<<');
		},
	});
	return { compose, kube, kinds, unsure: odd || (kinds && merge) };
}

/**
 * Finds the values of variables, build arguments, secrets and ConfigMaps in a Compose or Kubernetes file.
 * Where that cannot be told for certain it finds every value, and `sure` is false.
 */
function spots(file: string): { found: Spot[]; sure: boolean } {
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
	let sure = true;
	if (!Array.isArray(documents)) return { found: [], sure };
	for (const document of documents) {
		if (document.errors.length) throw new Unreadable();
		// Kubernetes fills in no variables, so there `$NAME` is the value itself.
		const { compose, kube, kinds, unsure } = unclear(document);
		if (unsure) {
			sure = false;
			visit(document, {
				Scalar(key, node) {
					const value = text(node);
					if (key === 'key' || !node.range || !value) return;
					const [from, to] = node.range;
					found.set(from, { from, to, paths: [undefined], value });
				},
			});
			continue;
		}
		const real = (node: Raw) => {
			if (!isAlias(node)) return node;
			if (++aliases > MOST.aliases) throw new Unreadable();
			return node.resolve(document);
		};
		const field = (map: YAMLMap, name: string) =>
			text(real(map.get(name, true)));
		/** What a map in a list, or a whole document, is called. */
		const called = (node: Raw) => {
			if (!isMap(node)) return undefined;
			const kind = compose ? undefined : field(node, 'kind');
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
		const keep = (spot: Omit<Spot, 'paths'>, path: string | undefined) => {
			const same = found.get(spot.from);
			if (same) same.paths.push(path);
			else found.set(spot.from, { ...spot, paths: [path] });
		};
		const add = (
			entry: Raw,
			path: string | undefined,
			name: string,
			line = false,
		) => {
			step();
			const node = real(entry);
			const value = text(node);
			if (!isScalar(node) || !node.range || !value) return;
			const [from, to] = node.range;
			if (!line) {
				if (kinds || !NAME_ONLY.test(value))
					keep(
						{ from, to, value, bare: typeof node.value !== 'string' },
						join(path, name),
					);
				return;
			}
			const at = value.indexOf('=');
			// A name without a value takes it from the machine.
			if (at < 0) return;
			const rest = value.slice(at + 1);
			const label = value.slice(0, at);
			if (rest && (kinds || !NAME_ONLY.test(rest)))
				keep({ from, to, value: rest, name: label }, join(path, label));
		};
		// Everything below a node that holds variables, whatever form it has.
		const all = (entry: Raw, path: string | undefined, depth = 0): void => {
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
		const named = (node: Raw, path: string | undefined) => {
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
				let path: string | undefined = '';
				for (const [n, node] of parents.entries())
					if (isPair(node)) path = join(path, text(node.key));
					else if (
						isMap(node) &&
						((node.has('kind') && !compose) || isSeq(parents[n - 1]))
					)
						path = join(path, called(node));
				path = join(path, key);
				if (key === 'env') named(pair.value, path);
				else if (key === 'environment' || key === 'args') {
					// `args` of a container in Kubernetes is its command, and not a set of values.
					if (key === 'environment' || !kube || !isSeq(real(pair.value)))
						all(pair.value, path);
				} else if (
					(kind === 'Secret' || kind === 'ConfigMap') &&
					['data', 'stringData', 'binaryData'].includes(key ?? '')
				)
					all(pair.value, path);
				else if (key === 'driver_opts') all(pair.value, path);
				else if (key === APPLIED) add(pair.value, path, '');
				// The text of a config or secret in a Compose file.
				else if (key === 'content' && !kube) add(pair.value, path, '');
			},
		});
	}
	return { found: [...found.values()].sort((a, b) => a.from - b.from), sure };
}

/** The names and values of a file as a program reads them: with escapes an address looks different there. */
function scalars(file: string) {
	const documents = parseAllDocuments(file, {
		uniqueKeys: false,
		logLevel: 'silent',
	});
	const found: { from: number; to: number; value: string }[] = [];
	if (!Array.isArray(documents)) return found;
	for (const document of documents) {
		if (document.errors.length) throw new Unreadable();
		visit(document, {
			Scalar(_, { range, value }) {
				if (range && typeof value === 'string')
					found.push({ from: range[0], to: range[1], value });
			},
		});
	}
	return found.sort((a, b) => a.from - b.from);
}

/** Puts new text in the places found. */
function put(
	file: string,
	changes: readonly { from: number; to: number; text: string }[],
) {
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
	const { found } = spots(file);
	const masked = put(
		file,
		found.map((spot) => ({
			...spot,
			text: JSON.stringify(
				spot.name === undefined ? HIDDEN : `${spot.name}=${HIDDEN}`,
			),
		})),
	);
	const shown = mask(masked, WRITTEN);
	return put(
		shown,
		scalars(shown).flatMap(({ value, ...place }) => {
			const clean = mask(value, READ);
			return clean === value ? [] : [{ ...place, text: JSON.stringify(clean) }];
		}),
	);
}

/** The secrets of the addresses, by address. One that is written in another way than it is read has none. */
function logins(file: string): [string, string | undefined][] {
	const all = (text: string, by: RegExp[]) =>
		by
			.flatMap((form) => [...text.matchAll(form)])
			.map(([, start, secret, host]): [string, string] => [
				`${start}${host}`.replaceAll('\\', ''),
				secret!,
			]);
	const written = all(file, WRITTEN);
	const same = new Set(written.map((one) => JSON.stringify(one)));
	const read = scalars(file).flatMap(({ value }) => all(value, READ));
	return [
		...written,
		...read.map(([name, secret]): [string, string | undefined] => [
			name,
			same.has(JSON.stringify([name, secret])) ? secret : undefined,
		]),
	];
}

/** The values by name. One name for several values is as good as none. */
function known(
	all: readonly (readonly [
		name: string | undefined,
		value: string | undefined,
	])[],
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
	const before = spots(old);
	const after = spots(file);
	if (!before.sure || !after.sure) throw new Unreadable();
	const value = known(
		before.found.flatMap(({ paths, value, bare }) =>
			paths.map(
				(path) => [path, JSON.stringify([value, bare === true])] as const,
			),
		),
	);
	/** One text can stand for several values, and then all of them have to be the same. */
	const again = ({ paths, name }: Spot) => {
		const [first, ...rest] = paths.map(value);
		if (first === undefined || rest.some((other) => other !== first))
			throw new Unreadable();
		const [text, bare] = JSON.parse(first) as [string, boolean];
		if (name !== undefined) return JSON.stringify(`${name}=${text}`);
		return bare ? text : JSON.stringify(text);
	};
	// Only for the same user at the same host.
	const login = known(logins(old));
	const secret = (start: string, host: string) =>
		login(`${start}${host}`.replaceAll('\\', ''));
	const signIn = (
		whole: string,
		start: string,
		password: string,
		host: string,
	) => (password === HIDDEN ? `${start}${secret(start, host)}${host}` : whole);
	const back = put(
		file,
		after.found
			.filter((spot) => spot.value === HIDDEN)
			.map((spot) => ({ ...spot, text: again(spot) })),
	)
		.replace(WRITTEN[0]!, signIn)
		.replace(WRITTEN[1]!, signIn)
		.replace(
			TOKEN_HIDDEN,
			(_, start: string, host: string) =>
				`${start}${secret(start, host)}${host}`,
		);
	if (back.includes(HIDDEN)) throw new Unreadable();
	return back;
}
