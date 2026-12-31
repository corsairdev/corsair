import type { Raw } from './transport';

// What the server sends has passed no schema yet; it is checked by the output schema after this.
export type Loose = Record<string, Raw>;
export const record = (value: Raw): Loose =>
	value && typeof value === 'object' && !Array.isArray(value)
		? (value as Loose)
		: {};
export const list = (value: Raw) =>
	Array.isArray(value) ? value.map(record) : [];

/** The name of a label or relation without what only says where or whether it counts. Trilium does not look at capitals. */
export const bare = (name: Raw) =>
	String(name)
		.trim()
		.toLowerCase()
		.replace(/^((child|disabled):)+/, '');
/** The label with the name and password that visitors of a shared note need. */
export const CREDENTIALS = 'sharecredentials';

// Numbers of stored content, a second form of every time, and where the files are on the server.
const LEFT_OUT = new Set([
	'blobId',
	'utcDateCreated',
	'utcDateModified',
	'utcDateLastEdited',
	'dataDirectory',
	// The time the server was started, not the present time.
	'utcDateTime',
	'version',
	'debugInfo',
]);

/** Gives a reply the form an agent can use. Texts of the customer stay as they are. */
export function tidy(value: Raw): Raw {
	if (Array.isArray(value)) return value.map(tidy);
	if (!value || typeof value !== 'object') return value;
	const found = value as Loose;
	const secret = 'attributeId' in found && bare(found.name) === CREDENTIALS;
	return {
		...Object.fromEntries(
			Object.entries(found)
				.filter(
					([name, item]) =>
						!(
							LEFT_OUT.has(name) &&
							(item === null || typeof item !== 'object')
						) && !(secret && name === 'value'),
				)
				.map(([name, item]) => [name, tidy(item)]),
		),
		...(secret && { hidden: true }),
	};
}

/** One change as the server lists it, with names that say what they are. */
export const change = (row: Loose) => ({
	noteId: row.noteId,
	title: row.current_title,
	...(row.title !== row.current_title && { titleThen: row.title }),
	date: row.date,
	isDeleted: Boolean(row.current_isDeleted),
	...(row.canBeUndeleted !== undefined && {
		canBeRestored: row.canBeUndeleted,
	}),
});

/** A part of a long text, and how much there is. */
export function part(content: string, from: Raw, maxLength: Raw) {
	const start = Number(from ?? 0);
	const text = content.slice(start, start + Number(maxLength ?? 50_000));
	return {
		length: content.length,
		from: start,
		more: start + text.length < content.length,
		content: text,
	};
}
