import type { ReactNode } from 'react';
import { ResultScene } from '../drawing/scenes';
import { Cards, Facts, Prompt, Steps } from '../kit/kit';
import { Chapter } from '../shell/edition';
import { Folio } from '../shell/folio';
import { cases } from '../use-cases/cases';

// What every product and feature page is made of, in this order: an example
// you can change, how to use it, its limits, and tasks to try next. The words
// are in product-copy.ts and feature-copy.ts.

type Pair = readonly [string, string];
export type Guide = {
	show: { title: string; lead: string };
	how: {
		title: string;
		// What you should see if it worked.
		result: string;
		// Left out where you do the work yourself.
		prompt?: string;
		note?: string;
		steps: readonly Pair[];
		link?: Pair;
	};
	limits: {
		title: string;
		lead?: string;
		// The three main points, each with a picture.
		cards?: readonly Pair[];
		facts: readonly Pair[];
		link?: [string, string];
	};
	tasks: { title: string; lead: string; jobs: readonly string[] };
};

export function HowTo({
	how: { title, result, prompt, note, steps, link },
	id,
	band = true,
	children,
}: {
	how: Guide['how'];
	id: string;
	stop: string;
	band?: boolean;
	// Something to work with, before the steps.
	children?: ReactNode;
}) {
	return (
		<Chapter
			band={band}
			id={id}
			title={title}
			intro={
				<>
					<p>{result}</p>
					{link && (
						<a className="as-link" href={link[1]}>
							{link[0]}
						</a>
					)}
				</>
			}
		>
			<div className="pp-how">
				{children}
				{prompt && <Prompt text={prompt} note={note} />}
				<Steps steps={steps.map(([name, body]) => ({ title: name, body }))} />
			</div>
		</Chapter>
	);
}

export function Limits({
	limits: { title, lead, facts, link, cards },
	id,
	band = false,
	picture,
	pictures = [],
}: {
	limits: Guide['limits'];
	picture?: ReactNode;
	// One for each card.
	pictures?: ReactNode[];
	id: string;
	stop: string;
	band?: boolean;
}) {
	if (cards && lead)
		return (
			<Folio band={band} id={id} title={title} lead={lead} link={link}>
				<Cards
					wide
					cards={cards.map(([name, line], i) => ({
						title: name,
						line,
						art: pictures[i],
					}))}
				/>
				<div className="pp-facts">
					<Facts facts={facts} />
				</div>
			</Folio>
		);
	return (
		<Chapter
			band={band}
			id={id}
			title={title}
			intro={
				<>
					{lead && <p>{lead}</p>}
					{picture && <div className="pp-picture">{picture}</div>}
					{link && (
						<a className="as-link" href={link[1]}>
							{link[0]}
						</a>
					)}
				</>
			}
		>
			<Facts facts={facts} />
		</Chapter>
	);
}

export function Tasks({
	tasks: { title, lead, jobs },
	id,
}: {
	tasks: Guide['tasks'];
	id: string;
	stop: string;
}) {
	return (
		<Folio
			band
			id={id}
			title={title}
			lead={lead}
			link={['All use cases', '/use-cases']}
		>
			<Cards
				wide
				cards={jobs.flatMap((slug) => {
					const job = cases.find((item) => item.slug === slug);
					return job
						? [
								{
									href: '/use-cases/' + slug,
									title: job.name,
									line: job.summary,
									art: <ResultScene slug={slug} />,
								},
							]
						: [];
				})}
			/>
		</Folio>
	);
}
