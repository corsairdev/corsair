import meta from './sheets-meta.json';

/**
 * The set's paperwork, generated from explorer/data/catalog.json and the
 * repo's history by generate-sheets.mjs. Counts are the catalog's own.
 */

/** [sheet number, app id, app name, operations, discipline index, last revised, marks] */
export type SheetRow = [
	string,
	string,
	string,
	number,
	number,
	string | null,
	string,
];

export type Discipline = {
	id: string;
	code: string;
	label: string;
	sheets: number;
	ops: number;
};

export type KeyRow = {
	id: string;
	number: string;
	name: string;
	auth: string[];
	ops: number;
	read: number;
	write: number;
	undo: number;
	writeOp: string;
	undoOp: string;
};

export type SetMeta = {
	asOf: string;
	apps: number;
	ops: number;
	issues: string[];
	issued: number;
	disciplines: Discipline[];
	shown: SheetRow[];
	keys: KeyRow[];
};

export const SET = meta as SetMeta;

/** The apps that have a lab integration page; the rest link to the live one. */
const LAB_PAGES = new Set(['slack', 'stripe', 'github']);

export function sheetHref(id: string) {
	return LAB_PAGES.has(id) ? `/lab/integration/${id}` : `/integrations/${id}`;
}

export const fmt = (n: number) => n.toLocaleString('en-US');

/** 2026-12-16 as 12-16, the way the set dates its issues. */
export const shortDate = (d: string) => d.slice(5);

export function sheetOf(id: string) {
	const k = SET.keys.find((r) => r.id === id);
	if (k) return k.number;
	return SET.shown.find((r) => r[1] === id)?.[0] ?? '';
}
