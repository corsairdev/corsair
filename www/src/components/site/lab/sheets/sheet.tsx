import type { ReactNode } from 'react';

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
	strip = true,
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
	/** The caption strip; the last sheet is its own title block and has none. */
	strip?: boolean;
}) {
	const head =
		heading || notes?.length ? (
			<header className="ss-sheet-head" data-plate={plate ? true : undefined}>
				<div>
					{heading ? <div className="ss-block-heading">{heading}</div> : null}
					{plate && notes?.length ? <Notes notes={notes} /> : null}
				</div>
				{plate ? (
					<figure className="ss-plate">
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
			className="ss-sheet"
			aria-labelledby={labelledBy}
			data-number={number}
			data-title={title}
		>
			{headBelow ? null : head}
			<div className="ss-sheet-draw">{children}</div>
			{headBelow ? head : null}
			{foot ? <div className="ss-sheet-foot">{foot}</div> : null}
			{strip ? (
				<footer className="ss-strip" aria-label={`Sheet ${number}`}>
					<span className="ss-strip-title">{title}</span>
					<span>Scale {scale}</span>
					<span className="ss-strip-number">{number}</span>
				</footer>
			) : null}
		</section>
	);
}

function Notes({ notes }: { notes: ReactNode[] }) {
	return (
		<ol className="ss-block-notes">
			{notes.map((n, i) => (
				<li key={i}>
					<span>{n}</span>
				</li>
			))}
		</ol>
	);
}

/** A drawing callout: a circle with a detail number over the sheet it points to. */
export function Callout({ n, sheet }: { n: string; sheet: string }) {
	return (
		<span className="ss-callout" aria-hidden>
			<span>{n}</span>
			<span>{sheet}</span>
		</span>
	);
}
