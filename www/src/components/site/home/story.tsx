'use client';

import type { ReactNode } from 'react';
import { useId } from 'react';
import { Tile } from '../kit/tile';

export type StoryStep = {
	title: string;
	// A 24 px line drawing.
	icon: string;
	// What is chosen now, at the right of the title.
	now?: string;
	body: ReactNode;
};

// One row that opens. The row above it closes.
export function StoryRow({
	title,
	icon,
	now,
	body,
	id,
	open,
	onOpen,
}: StoryStep & { id: string; open: boolean; onOpen: () => void }) {
	return (
		<div className="st-step" data-open={open}>
			<h3>
				<button
					type="button"
					aria-expanded={open}
					aria-controls={id}
					onClick={onOpen}
				>
					<Tile icon={icon} />
					{title}
					{now && <small>{now}</small>}
				</button>
			</h3>
			<div className="st-body" id={id} inert={!open}>
				<div>{body}</div>
			</div>
		</div>
	);
}

// One product on the homepage: a drawing and three things to do with it. The
// drawing answers every choice. All four products use this and nothing else.
export function Story({
	title,
	lead,
	figure,
	hint,
	steps,
	link,
	open,
	setOpen,
}: {
	title: string;
	lead: string;
	figure: ReactNode;
	hint?: string;
	steps: StoryStep[];
	link: [label: string, href: string];
	open: number;
	setOpen: (step: number) => void;
}) {
	const base = useId();
	// Under the steps, or on a phone under the title, where you see it at once.
	const more = (
		<a className="as-link" href={link[1]}>
			{link[0]}
		</a>
	);
	return (
		<>
			<div className="story-intro">
				<h2>{title}</h2>
				<p>{lead}</p>
				{more}
			</div>
			<figure>
				{figure}
				{hint && <figcaption>{hint}</figcaption>}
			</figure>
			<div className="story-details">
				{steps.map((step, i) => (
					<StoryRow
						key={step.title}
						{...step}
						id={base + i}
						open={open === i}
						onOpen={() => setOpen(i)}
					/>
				))}
				{more}
			</div>
		</>
	);
}
