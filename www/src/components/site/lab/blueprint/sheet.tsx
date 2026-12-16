import type { ReactNode } from 'react';

import { Mark } from '@/components/site/brand';

/**
 * One sheet of the drawing set. Every section of the page is a sheet: a
 * bordered drawing area and, on the right, the title block with the drawing's
 * name, its general notes (the product, in plain words) and the sheet number.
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
	/** Drawing title in the title block, e.g. "Plan". */
	title: string;
	/** Scale line, e.g. "1 request". */
	scale: string;
	/** The sheet's heading, set at the top of the title block. */
	heading?: ReactNode;
	/** General notes: short numbered facts about this part of the product. */
	notes?: ReactNode[];
	children: ReactNode;
	/** A drawing that runs the full width of the sheet, under the title block. */
	foot?: ReactNode;
	labelledBy?: string;
}) {
	return (
		<section id={id} className="bp-sheet" aria-labelledby={labelledBy}>
			<div className="bp-sheet-draw">{children}</div>
			<aside className="bp-block" aria-label={`Sheet ${number}`}>
				{heading ? <div className="bp-block-heading">{heading}</div> : null}
				{notes?.length ? (
					<div className="bp-block-notes">
						<p className="bp-tag">General notes</p>
						<ol>
							{notes.map((n, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: notes are static and ordered
								<li key={i}>{n}</li>
							))}
						</ol>
					</div>
				) : null}
				<dl className="bp-block-table">
					<div>
						<dt>Project</dt>
						<dd className="bp-block-project">
							<Mark className="bp-block-mark" />
							corsair.dev
						</dd>
					</div>
					<div>
						<dt>Drawing</dt>
						<dd>{title}</dd>
					</div>
					<div>
						<dt>Scale</dt>
						<dd>{scale}</dd>
					</div>
					<div className="bp-block-number">
						<dt>Sheet</dt>
						<dd>{number}</dd>
					</div>
				</dl>
			</aside>
			{foot ? <div className="bp-sheet-foot">{foot}</div> : null}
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
