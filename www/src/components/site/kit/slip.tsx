import type { ReactNode } from 'react';
import { AppMark } from './app-mark';

// One thing from an app, in the shape it has there: a message looks like a
// message and a payment looks like a payment.
export type Item = { app: string; place: string } & (
	| { kind: 'message'; who: string; at: string; text: string }
	| { kind: 'mail'; from: string; subject: string; text: string }
	| { kind: 'event'; day: string; date: string; title: string; time: string }
	| { kind: 'issue'; ref: string; title: string; was?: string; is: string }
	| { kind: 'page'; items: [text: string, done: boolean][] }
	| { kind: 'charge'; amount: string; who: string; is: string }
);

function body(item: Item): ReactNode {
	switch (item.kind) {
		case 'message':
			return (
				<>
					<i>{item.who[0]}</i>
					<p>
						<b>{item.who}</b> <small>{item.at}</small>
						<span>{item.text}</span>
					</p>
				</>
			);
		case 'mail':
			return (
				<p>
					<small>{item.from}</small>
					<b>{item.subject}</b>
					<span>{item.text}</span>
				</p>
			);
		case 'event':
			return (
				<>
					<time>
						<small>{item.day}</small>
						<b>{item.date}</b>
					</time>
					<p>
						<b>{item.title}</b>
						<span>{item.time}</span>
					</p>
				</>
			);
		case 'issue':
			return (
				<p>
					<b>
						<code>{item.ref}</code> {item.title}
					</b>
					<span className="slip-state">
						{item.was && <s>{item.was}</s>}
						<em>{item.is}</em>
					</span>
				</p>
			);
		case 'page':
			return (
				<ul>
					{item.items.map(([text, done]) => (
						<li key={text} data-done={done}>
							<svg viewBox="0 0 16 16" aria-hidden="true">
								<path d="M1.500 1.500h13v13h-13Z" />
								{done && <path d="M4.500 8.300l2.500 2.500L11.700 5.500" />}
							</svg>
							{text}
						</li>
					))}
				</ul>
			);
		case 'charge':
			return (
				<>
					<strong>{item.amount}</strong>
					<p>
						<em>{item.is}</em>
						<span>{item.who}</span>
					</p>
				</>
			);
	}
}

// It is always the same height, so nothing below it moves when it changes.
export function Slip({
	item,
	note,
	empty,
}: {
	item?: Item;
	// Who sees it, or when it happened.
	note?: string;
	// What to say when there is nothing to see.
	empty?: string;
}) {
	return (
		<div className="slip" aria-live="polite" data-kind={item?.kind ?? 'none'}>
			{item ? (
				<div key={item.app + item.place + note}>
					<div className="slip-head">
						<AppMark id={item.app} />
						<strong>{item.place}</strong>
						{note && <span>{note}</span>}
					</div>
					<div className="slip-body">{body(item)}</div>
				</div>
			) : (
				<p>{empty}</p>
			)}
		</div>
	);
}

// What someone typed to an agent.
export function Asked({
	logo,
	children,
}: {
	logo?: ReactNode;
	children: string;
}) {
	return (
		<p className="slip-asked">
			{logo}
			<span>“{children}”</span>
		</p>
	);
}
