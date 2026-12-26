import type { ReactNode } from 'react';
import { Fragment } from 'react';
import { Copy } from './controls';

// Comments, strings and keywords, in that order, so a keyword inside a
// string stays part of it.
const token =
	/((?:^|\s)\/\/.*$|^#.*$)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|\b(import|export|from|const|await|async|return|new|try|catch|if|for|of|throw|type|instanceof|function)\b/gm;

function paint(code: string, plain: boolean) {
	const parts = [];
	let last = 0;
	for (const match of code.matchAll(token)) {
		const [text, comment, string] = match;
		if (plain && !comment) continue;
		parts.push(code.slice(last, match.index));
		parts.push(
			<span
				key={match.index}
				className={comment ? 'code-c' : string ? 'code-s' : 'code-k'}
			>
				{text}
			</span>,
		);
		last = match.index + text.length;
	}
	return [...parts, code.slice(last)];
}

// The lines a reader should look at: the text the first one contains, and how
// many there are.
export type Lit = readonly [from: string, lines: number];

function split(code: string, lit?: Lit) {
	const lines = code.split('\n');
	const start = lit ? lines.findIndex((line) => line.includes(lit[0])) : -1;
	if (!lit || start < 0) return [code];
	const end = start + lit[1];
	return [
		lines.slice(0, start).join('\n') + (start ? '\n' : ''),
		lines.slice(start, end).join('\n'),
		lines.slice(end).join('\n'),
	];
}

// One file or one command. It has the head, padding and button of every other
// panel in kit.css.
export function Code({
	file,
	line,
	code,
	copy = true,
	plain = file === 'Terminal' || !copy,
	lit,
	tall = false,
}: {
	file: string;
	// What this file is for, in one short sentence.
	line?: ReactNode;
	code: string;
	copy?: boolean;
	// Words or shell, so nothing but comments gets a colour.
	plain?: boolean;
	lit?: Lit;
	// A long file scrolls in its own panel.
	tall?: boolean;
}) {
	return (
		<figure className="k-panel build-code">
			<figcaption>
				<strong>{file}</strong>
				{copy && <Copy text={code} label="Copy code" />}
			</figcaption>
			{line && <p className="build-line">{line}</p>}
			<pre
				{...(tall && {
					'data-tall': true,
					tabIndex: 0,
					role: 'region',
					'aria-label': file,
				})}
			>
				<code>
					{split(code, lit).map((part, i) =>
						i === 1 ? (
							<span key={i} className="code-lit">
								{paint(part, plain)}
							</span>
						) : (
							<Fragment key={i}>{paint(part, plain)}</Fragment>
						),
					)}
				</code>
			</pre>
		</figure>
	);
}
