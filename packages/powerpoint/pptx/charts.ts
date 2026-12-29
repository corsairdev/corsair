import type { Deck } from './deck';
import { paragraphText } from './text';
import type { Element } from './xml';
import { below, int, kid, kids, NS, rAttr, rootOf } from './xml';

export type ChartView = {
	/** bar, line, pie, area, scatter... A combined chart has several. */
	types: string[];
	title?: string;
	categories: string[];
	/** x is set for scatter and bubble charts, where each series has its own. */
	series: { name: string; x?: (number | null)[]; values: (number | null)[] }[];
	/** Set when the chart has more than is shown here. */
	truncated?: boolean;
};

const MAX_POINTS = 100;
const MAX_SERIES = 20;

/** A chart's title and numbers, as PowerPoint last drew them. */
export function chartView(
	deck: Deck,
	slide: string,
	frame: Element,
): ChartView | null {
	const data = kid(frame, 'a:graphic', 'a:graphicData');
	const ref = data ? kid(data, 'c:chart') : null;
	const part = deck.pkg.target(slide, rAttr(ref));
	// The newer chart kinds (funnel, map, waterfall) are stored in another way.
	if (!part) return null;
	const chart = kid(rootOf(deck.pkg.xml(part)), 'c:chart');
	const area = kid(chart, 'c:plotArea');
	if (!chart || !area) return null;
	const plots = kids(area).filter(
		(el) => el.namespaceURI === NS.c && el.localName?.endsWith('Chart'),
	);
	const all = plots.flatMap((plot) => kids(plot, 'c:ser'));
	const title = kid(chart, 'c:title', 'c:tx', 'c:rich');
	const since1904 = isOn(
		kid(rootOf(deck.pkg.xml(part)), 'c:date1904')?.getAttribute('val') ?? null,
	);
	const shown = all.slice(0, MAX_SERIES).map((ser) => {
		const x = kid(ser, 'c:xVal');
		return {
			name: points(kid(ser, 'c:tx')).values.join(' '),
			x: x ? points(x) : null,
			y: points(kid(ser, 'c:val') ?? kid(ser, 'c:yVal')),
		};
	});
	const labels = all.map((ser) => kid(ser, 'c:cat')).find((el) => el !== null);
	const categories = points(labels ?? null);
	const dated = labels ? isDates(labels) : false;
	const truncated =
		all.length > MAX_SERIES ||
		categories.more ||
		shown.some((series) => series.y.more || series.x?.more);
	return {
		types: [
			...new Set(
				plots.map((p) => (p.localName ?? '').replace(/(3D)?Chart$/, '')),
			),
		],
		...(title
			? { title: kids(title, 'a:p').map(paragraphText).join(' ') }
			: {}),
		categories: categories.values.map((v) =>
			dated ? toDate(v, since1904) : (v ?? ''),
		),
		series: shown.map(({ name, x, y }) => ({
			name,
			...(x ? { x: x.values.map(toNumber) } : {}),
			values: y.values.map(toNumber),
		})),
		...(truncated ? { truncated } : {}),
	};
}

const isOn = (value: string | null) => value === '1' || value === 'true';

const toNumber = (value: string | null): number | null =>
	value && Number.isFinite(Number(value)) ? Number(value) : null;

/** Whether category numbers are dates, by the format they are shown in: "mmm yy", not "0.0" or "General". */
function isDates(labels: Element): boolean {
	const code = below(labels, 'c:formatCode')[0]?.textContent ?? '';
	return /[dmy]/i.test(code.replace(/"[^"]*"|\[[^\]]*\]|General/gi, ''));
}

/** A spreadsheet's day number as a date. */
function toDate(value: string | null, since1904: boolean): string {
	const days = toNumber(value);
	if (days === null || Math.abs(days) > 3_000_000) return value ?? '';
	const start = since1904 ? Date.UTC(1904, 0, 1) : Date.UTC(1899, 11, 30);
	return new Date(start + Math.round(days * 86_400_000))
		.toISOString()
		.slice(0, 10);
}

/** The points saved with a chart, each at its index: a missing one is a gap. */
function points(el: Element | null): {
	values: (string | null)[];
	more: boolean;
} {
	const values: (string | null)[] = [];
	let more = false;
	if (!el) return { values, more };
	const direct = kid(el, 'c:v');
	if (direct) return { values: [direct.textContent ?? ''], more };
	for (const pt of below(el, 'c:pt')) {
		const at = int(pt, 'idx') ?? 0;
		if (at < 0 || at >= MAX_POINTS) {
			more = true;
			continue;
		}
		const value = kid(pt, 'c:v')?.textContent ?? '';
		while (values.length < at) values.push(null);
		// Categories in levels (quarter within year) give one index several labels.
		values[at] = values[at] ? `${value} ${values[at]}` : value;
	}
	// Blanks at the end have no point, only the count tells of them.
	const count = int(below(el, 'c:ptCount')[0] ?? null, 'val') ?? 0;
	while (values.length < Math.min(count, MAX_POINTS)) values.push(null);
	return { values, more: more || count > MAX_POINTS };
}
