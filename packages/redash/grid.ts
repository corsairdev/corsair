import type { Raw } from './transport';

/** A page of Redash was 6 columns wide until version 25.1 and is 12 wide since. This plugin always counts 12. */
const WIDE = 12;
export function gridOf(version: Raw) {
	const [year = 0, month = 0] = String(version).split('.').map(Number);
	return year < 25 || (year === 25 && month < 2) ? 6 : WIDE;
}

type Place = { column?: number; row?: number; width?: number; height?: number };
const whole = (value: Raw) =>
	Number.isInteger(value) ? Number(value) : undefined;

/** Where a widget is, counted in twelfths. A place nobody chose yet is left out. */
// Settings of a widget as Redash keeps them. Any part can be missing.
export function position(options: Raw, columns: number): Place {
	const { col, row, sizeX, sizeY } = Object(Object(options).position);
	const scale = WIDE / columns;
	const wide = (value: Raw) => {
		const found = whole(value);
		return found === undefined ? undefined : found * scale;
	};
	return {
		column: wide(col),
		row: whole(row),
		width: wide(sizeX),
		height: whole(sizeY),
	};
}

/** Sizes Redash gives a new widget, by the type of its visualization. */
const SIZES: Record<string, [number, number]> = {
	COUNTER: [4, 5],
	TABLE: [6, 14],
	PIVOT: [6, 10],
	FUNNEL: [6, 10],
	DETAILS: [4, 2],
	undefined: [6, 3],
};

/** The place as Redash keeps it. Without a wish it is the first free one, from the top. */
// What people asked for, and the settings of the widgets that are there.
export function size(
	wish: Record<string, Raw>,
	columns: number,
	others: readonly Raw[],
	type: string,
) {
	const scale = WIDE / columns;
	const [usual, tall] = SIZES[type] ?? [6, 8];
	const width = whole(wish.width) ?? usual;
	const height = whole(wish.height) ?? tall;
	let { column, row } = wish;
	if (column === undefined) {
		const bottoms = Array<number>(WIDE).fill(0);
		for (const other of others) {
			const {
				column: left = 0,
				row: top = 0,
				width: w = WIDE / 2,
				height: h = 3,
			} = position(other, columns);
			for (let i = left; i < Math.min(left + w, WIDE); i++)
				bottoms[i] = Math.max(bottoms[i]!, top + h);
		}
		let best = { column: 0, row: Number.POSITIVE_INFINITY };
		for (let i = 0; i + width <= WIDE; i += scale) {
			const free = Math.max(...bottoms.slice(i, i + width));
			if (free < best.row) best = { column: i, row: free };
		}
		({ column, row } = best);
	}
	return {
		autoHeight: type === 'TABLE' && wish.height === undefined,
		col: Math.floor(Number(column) / scale),
		row: Number(row ?? 0),
		sizeX: Math.max(1, Math.round(width / scale)),
		sizeY: height,
	};
}
