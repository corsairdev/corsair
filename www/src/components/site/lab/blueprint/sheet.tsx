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
	plate,
	headBelow,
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
	/** A historic drawing set beside the heading. */
	plate?: { src: string; alt: string; caption: string };
	/** Put the heading and notes under the drawing, so the drawing leads. */
	headBelow?: boolean;
	labelledBy?: string;
}) {
	const head =
		heading || notes?.length ? (
			<header className="bp-sheet-head" data-plate={plate ? true : undefined}>
				<div>
					{heading ? <div className="bp-block-heading">{heading}</div> : null}
					{plate && notes?.length ? <Notes notes={notes} /> : null}
				</div>
				{plate ? (
					<figure className="bp-plate">
						<img src={plate.src} alt={plate.alt} loading="lazy" />
						<figcaption>{plate.caption}</figcaption>
					</figure>
				) : notes?.length ? (
					<Notes notes={notes} />
				) : null}
			</header>
		) : null;
	return (
		<section
			id={id ?? number.toLowerCase()}
			className="bp-sheet"
			aria-labelledby={labelledBy}
		>
			{headBelow ? null : head}
			<div className="bp-sheet-draw">{children}</div>
			{headBelow ? head : null}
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

function Notes({ notes }: { notes: ReactNode[] }) {
	return (
		<ol className="bp-block-notes">
			{notes.map((n, i) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: notes are static and ordered
				<li key={i}>{n}</li>
			))}
		</ol>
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
