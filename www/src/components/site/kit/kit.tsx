import type { ReactNode } from 'react';
import { AppMark } from './app-mark';
import { Copy } from './controls';
import { OnView } from './on-view';

// The parts every page is made of. One job, one part: if two pages say the
// same kind of thing, they use the same part from here.
//
//   Prompt   what someone copies into their agent
//   Answer   what comes back, with the calls behind it
//   Steps    things that happen in order, each with its call
//   Facts    short answers under a title, side by side
//   Cards    links to other pages
//   Tag      how a call ended or what a rule does
//   Call     one operation of one app, always written the same way

// One operation: the app's mark, its name and the call. It links to the app.
export function Call({
	app,
	name,
	call,
}: {
	app: string;
	name?: string;
	call: string;
}) {
	return (
		<span className="k-call">
			<AppMark id={app} />
			{name && <b>{name}</b>}
			<code>{call}</code>
		</span>
	);
}

export type Outcome =
	| 'Runs'
	| 'Ask first'
	| 'Blocked'
	| 'Done'
	| 'Failed'
	| 'Didn’t finish'
	| 'Free';
export function Tag({ children }: { children: Outcome }) {
	return (
		<b className="k-tag" data-is={children}>
			{children}
		</b>
	);
}

// The words to paste into an agent. The button is always at the top right.
export function Prompt({
	title = 'Ask your agent',
	text,
	copy = text,
	note,
}: {
	title?: string;
	text: string;
	// When the copied words are longer than the ones on the page.
	copy?: string;
	// What to change before sending it.
	note?: ReactNode;
}) {
	return (
		<figure className="k-panel k-prompt">
			<figcaption>
				<strong>{title}</strong>
				<Copy label="Copy prompt" text={copy} />
			</figcaption>
			<blockquote>{text}</blockquote>
			{note && <p className="k-foot">{note}</p>}
		</figure>
	);
}

type Row = readonly [label: string, value: ReactNode];
// What the agent sends back. The calls come first, then the answer. It plays
// once when it comes into view.
export function Answer({
	app,
	title,
	kind = 'Example answer',
	calls = [],
	rows,
	text,
	children,
}: {
	app?: string;
	title: string;
	kind?: string;
	calls?: { app?: string; call: string; did: string }[];
	rows?: readonly Row[];
	text?: ReactNode;
	// Details to open, under the answer.
	children?: ReactNode;
}) {
	return (
		<OnView className="k-answer">
			<figure className="k-panel">
				<figcaption>
					{app && <AppMark id={app} />}
					<strong>{title}</strong>
					<span>{kind}</span>
				</figcaption>
				{calls.length > 0 && (
					<ol className="k-ran" aria-label="Calls your agent makes">
						{calls.map(({ app: from, call, did }, i) => (
							<li
								key={(from ?? '') + call}
								style={{ '--n': i } as React.CSSProperties}
							>
								<svg viewBox="0 0 16 16" aria-hidden="true">
									<circle cx="8" cy="8" r="7" />
									<path d="M4.6 8.2L7 10.6L11.4 5.8" />
								</svg>
								<span>{did}</span>
								{from ? <Call app={from} call={call} /> : <code>{call}</code>}
							</li>
						))}
					</ol>
				)}
				{rows && (
					<dl style={{ '--calls': calls.length } as React.CSSProperties}>
						{rows.map(([label, value], i) => (
							<div key={label} style={{ '--n': i } as React.CSSProperties}>
								<dt>{label}</dt>
								<dd>{value}</dd>
							</div>
						))}
					</dl>
				)}
				{text && <p className="k-text">{text}</p>}
				{children && <div className="k-more">{children}</div>}
			</figure>
		</OnView>
	);
}

// Things that happen in order.
export function Steps({
	steps,
}: {
	steps: {
		title: ReactNode;
		body?: ReactNode;
		call?: { app: string; name?: string; call: string; href?: string };
		is?: Outcome;
	}[];
}) {
	return (
		<ol className="k-steps">
			{steps.map(({ title, body, call, is }, i) => (
				// The order is fixed, and two steps can have the same words.
				<li key={i}>
					<div>
						<strong>{title}</strong>
						{body && (typeof body === 'string' ? <p>{body}</p> : body)}
						{call &&
							(call.href ? (
								<a href={call.href}>
									<Call {...call} />
								</a>
							) : (
								<Call {...call} />
							))}
					</div>
					{is && <Tag>{is}</Tag>}
				</li>
			))}
		</ol>
	);
}

// Short answers side by side. Two in a row, or three when there are three.
export function Facts({ facts }: { facts: readonly Row[] }) {
	return (
		<dl className="k-facts" data-three={facts.length % 3 === 0}>
			{facts.map(([title, body]) => (
				<div key={title}>
					<dt>{title}</dt>
					<dd>{body}</dd>
				</div>
			))}
		</dl>
	);
}

export type CardLink = {
	// Without a link it is a card to read.
	href?: string;
	title: string;
	line?: ReactNode;
	// The apps it uses.
	apps?: readonly string[];
	note?: string;
	art?: ReactNode;
};
// Links to other pages, or points with a picture. The whole card is the link, so
// it needs no arrow.
export function Cards({
	cards,
	wide = false,
}: {
	cards: CardLink[];
	// Alone on its row, so it can be three across.
	wide?: boolean;
}) {
	return (
		<div className="k-cards" data-wide={wide}>
			{cards.map(({ href, title, line, apps = [], note, art }) => {
				const inside = (
					<>
						{art && <div className="k-art">{art}</div>}
						<div>
							<h3>{title}</h3>
							{line && <p>{line}</p>}
							{(apps.length > 0 || note) && (
								<small>
									{apps.map((id) => (
										<AppMark key={id} id={id} />
									))}
									{note}
								</small>
							)}
						</div>
					</>
				);
				return href ? (
					<a key={href + title} href={href}>
						{inside}
					</a>
				) : (
					<article key={title}>{inside}</article>
				);
			})}
		</div>
	);
}
