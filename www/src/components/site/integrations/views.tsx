import type { ReactNode } from 'react';
import { Copy } from '../kit/controls';
import type { CardLink } from '../kit/kit';
import { Cards, Prompt } from '../kit/kit';
import { plural } from '../kit/numbers';
import { Chapter } from '../shell/edition';
import { Folio } from '../shell/folio';
import './views.css';

// The first thing to try with an app: the words to send, then what comes back.
export function FirstTask({
	title,
	lead,
	prompt,
	copy,
	note,
	children,
}: {
	// A page with tabs reads these two to name this section.
	id?: 'first-task';
	stop?: string;
	title: string;
	lead: ReactNode;
	prompt: string;
	copy?: string;
	note?: ReactNode;
	children: ReactNode;
}) {
	return (
		<Chapter id="first-task" title={title} intro={lead}>
			<div className="k-stack">
				<Prompt text={prompt} copy={copy} note={note} />
				{children}
			</div>
		</Chapter>
	);
}

// More questions for the same app, each with its own copy button.
export function MoreAsks({
	name,
	asks,
	lead = 'Copy one and change the names. Your agent finds the right operation by itself.',
}: {
	name: string;
	// The words on the page, and the longer words to copy when they differ.
	asks: (string | { ask: string; copy: string })[];
	lead?: string;
}) {
	if (!asks.length) return null;
	return (
		<Chapter band title={'What to ask ' + name + '.'} intro={<p>{lead}</p>}>
			<ul className="vw-asks">
				{asks
					.map((one) =>
						typeof one === 'string' ? { ask: one, copy: one } : one,
					)
					.map(({ ask, copy }) => (
						<li key={ask}>
							<span>{ask}</span>
							<Copy label="Copy" text={copy} />
						</li>
					))}
			</ul>
		</Chapter>
	);
}

// The apps it works with. The best three have a reason, the rest are links.
export function Pairings({
	name,
	cards,
	rest,
}: {
	name: string;
	cards: CardLink[];
	rest: { href: string; name: string }[];
}) {
	return (
		<Folio
			id="pairings"
			title={'Use ' + name + ' with other apps.'}
			lead={'One question can use ' + name + ' and another app together.'}
		>
			<Cards wide cards={cards} />
			{rest.length > 0 && (
				<details className="vw-rest">
					<summary>
						{rest.length} more {plural(rest.length, 'pair')}
					</summary>
					<nav aria-label={'More apps that work with ' + name}>
						{rest.map((pair) => (
							<a key={pair.href} href={pair.href}>
								{pair.name}
							</a>
						))}
					</nav>
				</details>
			)}
		</Folio>
	);
}
