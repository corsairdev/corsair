// OpenStreetMap takes edits as XML and answers an upload in XML. Everything else is JSON.
type Tags = Record<string, string>;
type Member = { type: string; ref: number | string; role?: string };
/** A node, way or relation, checked by the schema of the operation. */
export type Element = {
	type: 'node' | 'way' | 'relation';
	id?: number | string;
	version?: number;
	lat?: number;
	lon?: number;
	nodes?: (number | string)[];
	members?: Member[];
	tags?: Tags;
};
export type Changes = {
	create?: Element[];
	modify?: Element[];
	delete?: Element[];
	skip_used?: boolean;
};

const ESCAPES: Record<string, string> = {
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;',
	'"': '&quot;',
	'\n': '&#10;',
	'\r': '&#13;',
	'\t': '&#9;',
};
const attributes = (values: Record<string, string | number | undefined>) =>
	Object.entries(values)
		.filter(([, value]) => value !== undefined)
		.map(
			([name, value]) =>
				` ${name}="${String(value).replace(/[&<>"\n\r\t]/g, (c) => ESCAPES[c]!)}"`,
		)
		.join('');
const tagsXml = (tags: Tags = {}) =>
	Object.entries(tags)
		.map(([k, v]) => `<tag${attributes({ k, v })}/>`)
		.join('');

function element(changeset: number | string, item: Element) {
	const { type, id, version, lat, lon, nodes = [], members = [] } = item;
	const inside =
		nodes.map((ref) => `<nd${attributes({ ref })}/>`).join('') +
		members
			.map(
				({ type: kind, ref, role = '' }) =>
					`<member${attributes({ type: kind, ref, role })}/>`,
			)
			.join('') +
		tagsXml(item.tags);
	return `<${type}${attributes({ id, version, changeset, lat, lon })}>${inside}</${type}>`;
}

export const changesetXml = (tags: Tags) =>
	`<osm><changeset>${tagsXml(tags)}</changeset></osm>`;
export const elementXml = (changeset: number | string, item: Element) =>
	`<osm>${element(changeset, item)}</osm>`;

const ORDER = ['node', 'way', 'relation'];
/** New nodes go before the ways that use them, and deleted ways before their nodes. */
const sorted = (items: Element[] = [], step: 1 | -1 = 1) =>
	[...items].sort(
		(a, b) => step * (ORDER.indexOf(a.type) - ORDER.indexOf(b.type)),
	);
export function changesXml(changeset: number | string, changes: Changes) {
	const block = (name: string, items: Element[], extra = '') =>
		items.length
			? `<${name}${extra}>${items.map((item) => element(changeset, item)).join('')}</${name}>`
			: '';
	return (
		'<osmChange version="0.6" generator="Corsair">' +
		block('create', sorted(changes.create)) +
		block('modify', sorted(changes.modify)) +
		block(
			'delete',
			sorted(changes.delete, -1),
			changes.skip_used ? ' if-unused="true"' : '',
		) +
		'</osmChange>'
	);
}

/**
 * The new IDs and versions in a diffResult, which has one element for each edit, in
 * the same order. Undefined when it is something else or a part of it is missing.
 */
export function readResult(text: string, changes: Changes) {
	const document = text.trimEnd();
	if (!/<diffResult[\s>]/.test(document) || !document.endsWith('</diffResult>'))
		return;
	const results = [
		...document.matchAll(/<(node|way|relation)\s([^>]*?)\/?>/g),
	].map(([, type, inside]) => {
		const number = (name: string) => {
			const found = new RegExp(`(?:^|\\s)${name}="(-?\\d+)"`).exec(inside!);
			return found ? Number(found[1]) : undefined;
		};
		return {
			type,
			old_id: number('old_id'),
			new_id: number('new_id'),
			new_version: number('new_version'),
		};
	});
	const { create = [], modify = [], delete: gone = [] } = changes;
	const edits = create.length + modify.length;
	if (results.length !== edits + gone.length) return;
	// A deleted element has no new ID. With skip_used, one that is still used, or was
	// deleted before, comes back with the ID it has.
	return results.map((result, i) =>
		i >= edits && result.new_id !== undefined
			? { ...result, skipped: true }
			: result,
	);
}
