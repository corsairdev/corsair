import type { ReactNode } from 'react';
import './wait.css';

/** The pen draws a line while you wait. */
const PenLine = () => (
	<svg className="k-pen" viewBox="0 0 44 12" aria-hidden="true">
		<path pathLength={1} d="M2 8c3-6 6-6 8-1s5 5 8 0 6-6 8-1 5 5 8 0 5-5 8-1" />
	</svg>
);

/** What we are waiting for, in words. Screen readers say it too. */
export const Wait = ({
	children,
	live = true,
}: {
	children: ReactNode;
	// Off inside a line that screen readers follow already.
	live?: boolean;
}) => (
	<span className="k-wait" role={live ? 'status' : undefined}>
		<PenLine />
		<span>{children}</span>
	</span>
);

/**
 * The button that sends a form. While it waits, the pen line covers its words,
 * so it keeps its width. Say what it waits for with Wait, next to it.
 */
export const Send = ({
	busy,
	disabled,
	className = 'as-start',
	children,
}: {
	busy: boolean;
	disabled?: boolean;
	className?: string;
	children: ReactNode;
}) => (
	<button
		type="submit"
		className={className}
		disabled={busy || disabled}
		data-busy={busy || undefined}
	>
		{children}
		{busy && <PenLine />}
	</button>
);
