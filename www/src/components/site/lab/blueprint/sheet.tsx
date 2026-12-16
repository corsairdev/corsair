import type { ReactNode } from 'react';

import { Mark } from '@/components/site/brand';

/**
 * One sheet of the drawing set. Light by design: no box, no grid. A sheet is a
 * heading with its general notes, the drawing, and a thin caption strip that
 * names it the way a drawing set does (project, drawing, scale, sheet number).
 * A new feature is a new sheet.
 */
export function Sheet({
	id,
	number,
	title,
	scale,
	heading,
	notes,
	children,
	foot,
	labelledBy,
}: {
	id?: string;
	/** Sheet number, e.g. "A-101". */
	number: string;
	/** Drawing title in the caption strip, e.g. "Plan". */
	title: string;
	/** Scale line, e.g. "1 request". */
	scale: string;
	/** The sheet's heading: an h2 and one short sentence. */
	heading?: ReactNode;
	/** General notes: short numbered facts about this part of the product. */
	notes?: ReactNode[];
	children: ReactNode;
	/** A drawing that runs the full width of the sheet, above the caption strip. */
	foot?: ReactNode;
	labelledBy?: string;
}) {
	return (
		<section
			id={id ?? number.toLowerCase()}
			className="bp-sheet"
			aria-labelledby={labelledBy}
		>
			{heading || notes?.length ? (
				<header className="bp-sheet-head">
					{heading ? <div className="bp-block-heading">{heading}</div> : null}
					{notes?.length ? (
						<ol className="bp-block-notes">
							{notes.map((n, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: notes are static and ordered
								<li key={i}>{n}</li>
							))}
						</ol>
					) : null}
				</header>
			) : null}
			<div className="bp-sheet-draw">{children}</div>
			{foot ? <div className="bp-sheet-foot">{foot}</div> : null}
			<footer className="bp-strip" aria-label={`Sheet ${number}`}>
				<span className="bp-strip-project">
					<Mark className="bp-block-mark" />
					corsair.dev
				</span>
				<span>{title}</span>
				<span>Scale {scale}</span>
				<span className="bp-strip-number">{number}</span>
			</footer>
		</section>
	);
}

/** A drawing callout: a circle with a detail number over the sheet it points to. */
export function Callout({ n, sheet }: { n: string; sheet: string }) {
	return (
		<span className="bp-callout" aria-hidden>
			<span>{n}</span>
			<span>{sheet}</span>
		</span>
	);
}
