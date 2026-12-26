import type { CSSProperties, ReactNode } from 'react';
import type { Outcome } from './kit';
import { Tag } from './kit';
import './bench.css';

// A working example: your choices on the left, what happens on the right.
// Every product and feature page shows its example in this frame.
export function Bench({
	choices,
	children,
	tall,
}: {
	choices: ReactNode;
	children: ReactNode;
	// The height of the longest answer, so the page below stays still.
	tall?: number;
}) {
	return (
		<div
			className="bench"
			style={tall ? ({ '--tall': tall + 'px' } as CSSProperties) : undefined}
		>
			<div className="bench-choices">{choices}</div>
			<div className="bench-result" aria-live="polite">
				{children}
			</div>
		</div>
	);
}

// One question to answer on the left side.
export function Ask({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) {
	return (
		<div>
			<strong>{label}</strong>
			{children}
		</div>
	);
}

// What happened to one request, with how it ended.
export function Said({ is, children }: { is: Outcome; children: ReactNode }) {
	return (
		<span className="bench-said">
			<span>{children}</span>
			<Tag>{is}</Tag>
		</span>
	);
}
