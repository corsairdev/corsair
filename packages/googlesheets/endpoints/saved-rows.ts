import type { GoogleSheetsContext } from '../index';
import type { ValueRange } from '../types';

// Corsair's copy of a sheet: one record per row, keyed by tab and row number.

type Rows = GoogleSheetsContext['db']['rows'];
type Cells = NonNullable<ValueRange['values']>[number];

/** A block of cells in one tab. Rows count from 1, as Google's do, and columns from 0. An open end is Infinity. */
type Area = {
	sheetName: string;
	firstRow: number;
	lastRow: number;
	firstCol: number;
	lastCol: number;
};

// A1-notation ranges carry the sheet in a `Sheet!...` (or `'My Sheet'!...`)
// prefix. The stored row must name the sheet the API actually wrote to, which
// can differ from input.sheetName when the caller passes an explicit range.
// Quoted names may contain `!` and escape `'` as `''`, so the separator is
// located after the closing quote instead of splitting at the first `!`.
function sheetNameFromRange(range: string, fallback: string): string {
	if (range.startsWith("'")) {
		let name = '';
		let i = 1;
		while (i < range.length) {
			const ch = range[i];
			if (ch === "'") {
				if (range[i + 1] === "'") {
					name += "'";
					i += 2;
					continue;
				}
				if (range[i + 1] === '!') return name;
				break;
			}
			name += ch;
			i++;
		}
	} else {
		const bang = range.indexOf('!');
		if (bang > 0) return range.slice(0, bang);
	}
	return fallback;
}

const columnIndex = (letters: string) =>
	[...letters.toUpperCase()].reduce(
		(n, letter) => n * 26 + letter.charCodeAt(0) - 64,
		0,
	) - 1;

/** The cells a range such as `'My Tab'!A5:Z9`, `A:Z`, `3:3` or `B2` names. Undefined for a bare tab name or a named range. */
export function areaOf(range: string, sheetName: string): Area | undefined {
	const cells = range.slice(range.lastIndexOf('!') + 1);
	const match =
		/^\$?([A-Z]{1,3})?\$?(\d+)?(:\$?([A-Z]{1,3})?\$?(\d+)?)?$/i.exec(cells);
	if (!match) return undefined;
	const [, col, row, to, toCol, toRow] = match;
	if (!to && !(col && row)) return undefined;
	const firstRow = row ? Number(row) : 1;
	const firstCol = col ? columnIndex(col) : 0;
	return {
		sheetName: sheetNameFromRange(range, sheetName),
		firstRow,
		firstCol,
		lastRow: to ? (toRow ? Number(toRow) : Infinity) : firstRow,
		lastCol: to ? (toCol ? columnIndex(toCol) : Infinity) : firstCol,
	};
}

/**
 * The cells a read covers. Google cuts its answer to the tab's size, so when the
 * caller asked for more, the rows and columns past that size no longer exist.
 */
export function areaRead(
	asked: string,
	answered: string | undefined,
	sheetName: string,
): Area | undefined {
	const want = areaOf(asked, sheetName);
	const got = answered ? areaOf(answered, sheetName) : undefined;
	if (!want || !got) return got ?? want;
	if (want.firstRow !== got.firstRow || want.firstCol !== got.firstCol)
		return got;
	return {
		...got,
		lastRow: Math.max(want.lastRow, got.lastRow),
		lastCol: Math.max(want.lastCol, got.lastCol),
	};
}

const rowRecord = (spreadsheetId: string, sheetName: string, row: number) => {
	const range = `${sheetName}!${row}:${row}`;
	return {
		rowId: `${spreadsheetId}_${sheetName}_${range}`,
		spreadsheetId,
		sheetName,
		range,
	};
};

// The whole row after the cells of the area changed: the ones beside them stay as they were saved.
function withCells(
	old: Cells,
	{ firstCol, lastCol }: Area,
	given: Cells,
): Cells {
	// Only a write holds a null, and Google leaves that cell as it was.
	const cells = given.map((cell, i) => cell ?? old[firstCol + i] ?? '');
	const after = old.slice(lastCol + 1);
	if (firstCol === 0 && after.length === 0) return cells;
	const width = after.length ? lastCol - firstCol + 1 : cells.length;
	const row = [
		...Array.from({ length: firstCol }, (_, i) => old[i] ?? ''),
		...Array.from({ length: width }, (_, i) => cells[i] ?? ''),
		...after,
	];
	// Google leaves out the empty cells at the end of a row.
	while (row.at(-1) === '') row.pop();
	return row;
}

const LOOKUP_BATCH = 500;
const SAVES_AT_ONCE = 5;

/**
 * Makes the saved rows match what the area holds now. `values` starts at its
 * first row, and Google leaves out the empty rows at the end, so a saved row
 * past them is gone from the sheet and is deleted.
 *
 * Saving one row takes a few database round trips, so a 1,000-row tab saved one
 * row after another took up to 24 seconds. Every row still goes through the
 * store, which leaves an unchanged one alone, seals it when encryption was
 * turned on later, and replaces one it cannot read.
 */
export async function saveArea(
	rows: Rows,
	spreadsheetId: string,
	area: Area,
	values: NonNullable<ValueRange['values']>,
): Promise<void> {
	const { sheetName, firstRow } = area;
	const lastRow = Math.max(area.lastRow, firstRow + values.length - 1);
	for (let from = firstRow; from <= lastRow; from += LOOKUP_BATCH) {
		const size = Math.min(LOOKUP_BATCH, lastRow - from + 1);
		const batch = Array.from({ length: size }, (_, i) => ({
			...rowRecord(spreadsheetId, sheetName, from + i),
			at: from + i - firstRow,
		}));
		// Only a hint, so one unreadable row must not stop the batch.
		const found = await rows
			.findManyByEntityIds(batch.map((r) => r.rowId))
			.catch(() => []);
		const saved = new Map(found.map((r) => [r.entity_id, r.data]));
		// Saved rows follow on from each other, so a whole batch without one is past the last.
		if (from - firstRow >= values.length && saved.size === 0) return;

		const due = batch.filter((r) => values[r.at] || saved.has(r.rowId));
		for (let i = 0; i < due.length; i += SAVES_AT_ONCE) {
			const saves = await Promise.allSettled(
				due.slice(i, i + SAVES_AT_ONCE).map(({ at, ...record }) => {
					const old = saved.get(record.rowId);
					const cells = withCells(old?.values ?? [], area, values[at] ?? []);
					if (at >= values.length && cells.length === 0)
						return rows.deleteByEntityId(record.rowId);
					// A new time would make the same cells look changed.
					const same = JSON.stringify(old?.values) === JSON.stringify(cells);
					return rows.upsertByEntityId(record.rowId, {
						...record,
						values: cells,
						createdAt: (same && old?.createdAt) || new Date(),
					});
				}),
			);
			const failed = saves.find((save) => save.status === 'rejected');
			if (failed) throw failed.reason;
		}
	}
}

/** Saves a row that was just added at `range`, Google's `updatedRange`. */
export async function saveNewRow(
	rows: Rows,
	spreadsheetId: string,
	range: string,
	sheetName: string,
	cells: Cells,
): Promise<void> {
	const area = areaOf(range, sheetName);
	if (!area) return;
	const record = rowRecord(spreadsheetId, area.sheetName, area.firstRow);
	await rows.upsertByEntityId(record.rowId, {
		...record,
		// A table can start in a later column than A.
		values: withCells([], area, cells),
		createdAt: new Date(),
	});
}

/** Saves the cells that were just written over the row they are in. Google's `updatedRange` starts at the first of them, null or not. */
export async function saveWrittenCells(
	rows: Rows,
	spreadsheetId: string,
	range: string,
	sheetName: string,
	cells: Cells,
): Promise<void> {
	const start = areaOf(range, sheetName);
	if (!start) return;
	const lastCol = start.firstCol + cells.length - 1;
	const area = { ...start, lastRow: start.firstRow, lastCol };
	await saveArea(rows, spreadsheetId, area, [cells]);
}
