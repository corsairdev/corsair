import type { ReactNode } from 'react';
import { Copy } from '../kit/controls';

// The three drop-downs in the bar are made of the same parts: one open sheet,
// something that hangs from the bar as the lamp does, and short lists.
export type MenuRow = [
	name: string,
	line: string,
	path: string,
	icon: ReactNode,
];
export type MenuLink = [name: string, path: string];

export function MenuList({
	title,
	path,
	rows = [],
	links = [],
	point,
}: {
	title: string;
	// A page about the whole list.
	path?: string;
	// Links with a drawing and a line.
	rows?: MenuRow[];
	// Links with only a name.
	links?: MenuLink[];
	// Called with the row under the pointer or the focus.
	point?: (row: number) => void;
}) {
	return (
		<div className={links.length ? 'pm-list pm-more' : 'pm-list'}>
			<h2>
				{path ? (
					<a className="pm-head" href={path}>
						{title}
						<svg viewBox="0 0 16 16" aria-hidden="true">
							<path d="M3 8H13M8.500 3.500L13 8L8.500 12.500" />
						</svg>
					</a>
				) : (
					title
				)}
			</h2>
			{rows.map(([name, line, href, icon], i) => (
				<a
					key={href}
					href={href}
					onFocus={() => point?.(i)}
					onMouseEnter={() => point?.(i)}
				>
					{icon}
					<strong>{name}</strong>
					<span>{line}</span>
				</a>
			))}
			{links.map(([name, href]) => (
				<a key={href} href={href}>
					{name}
				</a>
			))}
		</div>
	);
}

// Logos in a row, each partly over the next, as on the homepage.
export function MenuMarks({ marks }: { marks: string[] }) {
	return (
		<span className="pm-marks" aria-hidden="true">
			{marks.map((src) => (
				<i key={src}>
					<img src={src} alt="" />
				</i>
			))}
		</span>
	);
}

// Words to copy, on a metal station sign.
export function MenuSign({ text }: { text: string }) {
	return (
		<div className="pm-hang">
			<Copy text={text} sign />
		</div>
	);
}
// Words to read, on a paper notice.
export function MenuNotice({ children }: { children: ReactNode }) {
	return (
		<div className="pm-hang">
			<div className="pm-notice">{children}</div>
		</div>
	);
}
