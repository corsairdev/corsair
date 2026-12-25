import type { Node, Pair } from 'yaml';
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
const LOGIN = /(\b[a-z][a-z\d+.-]*:\/\/[^\s:/@'"]*:)([^\s'"]+)(@)/gi;

type Spot = {
	/** Where the value is in the text. */
	from: number;
	to: number;
	/** Which value it is: its place in the file and its name. */
	path: string;
	value: string;
	/** Set in a list of NAME=value lines. */
	name?: string;
};

export class Unreadable extends Error {}

const text = (node: unknown) =>
	isScalar(node) && node.value !== null && node.value !== undefined
		? String(node.value)
		: undefined;

/** Finds the values of variables, build arguments, secrets and ConfigMaps in a Compose or Kubernetes file. */
function spots(file: string): Spot[] {
	const documents = parseAllDocuments(file, {
		uniqueKeys: false,
		logLevel: 'silent',
	});
	const found = new Map<number, Spot>();
	if (!Array.isArray(documents)) return [];
	for (const [number, document] of documents.entries()) {
		if (document.errors.length) throw new Unreadable();
		const add = (node: unknown, path: string, name: string, line = false) => {
			const value = text(node);
			if (!isScalar(node) || !node.range || !value) return;
			const [from, to] = node.range;
			if (found.has(from)) return;
			if (!line) {
				if (!NAME_ONLY.test(value))
					found.set(from, { from, to, path: `${path}.${name}`, value });
				return;
			}
			const at = value.indexOf('=');
			// A name without a value takes it from the machine.
			if (at < 0) return;
			const rest = value.slice(at + 1);
			if (rest && !NAME_ONLY.test(rest))
				found.set(from, {
					from,
					to,
					path: `${path}.${value.slice(0, at)}`,
					value: rest,
					name: value.slice(0, at),
				});
		};
		// Everything below a node that holds variables, whatever form it has.
		const all = (node: unknown, path: string, depth = 0): void => {
			if (depth > 20) throw new Unreadable();
			if (isAlias(node)) return all(node.resolve(document), path, depth + 1);
			if (isMap(node))
				for (const { key, value } of node.items) {
					const name = text(key) ?? '';
					if (name === '<<' || isMap(value) || isSeq(value) || isAlias(value))
						all(value, name === '<<' ? path : `${path}.${name}`, depth + 1);
					else add(value, path, name);
				}
			else if (isSeq(node))
				for (const item of node.items)
					if (isScalar(item)) add(item, path, '', true);
					else all(item, path, depth + 1);
		};
		// Kubernetes: a list of { name, value }.
		const named = (node: unknown, path: string) => {
			const list = isAlias(node) ? node.resolve(document) : node;
			if (!isSeq(list)) return all(list, path);
			for (const entry of list.items) {
				const item = isAlias(entry) ? entry.resolve(document) : entry;
				if (!isMap(item)) all(item, path);
				else add(item.get('value', true), path, String(item.get('name')));
			}
		};
		visit(document, {
			Pair(_, pair, parents) {
				const key = text(pair.key);
				const holder = parents.at(-1);
				const kind = isMap(holder) ? text(holder.get('kind', true)) : undefined;
				const path = [
					number,
					...parents
						.filter((node) => isPair(node))
						.map((node) => text((node as Pair).key)),
					...parents.flatMap((node, n) =>
						isSeq(node) ? [node.items.indexOf(parents[n + 1] as Node)] : [],
					),
					key,
				].join('.');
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

/** Puts the values of the old file back where the new one says <hidden>. */
export function restore(file: string, old: string) {
	if (!file.includes(HIDDEN)) return file;
	const before = new Map(spots(old).map(({ path, value }) => [path, value]));
	const back = put(
		file,
		spots(file)
			.filter(({ value }) => value === HIDDEN)
			.map((spot) => {
				const value = before.get(spot.path);
				if (value === undefined) throw new Unreadable();
				return {
					...spot,
					text: JSON.stringify(
						spot.name === undefined ? value : `${spot.name}=${value}`,
					),
				};
			}),
	);
	if (back.includes(HIDDEN)) throw new Unreadable();
	return back;
}
