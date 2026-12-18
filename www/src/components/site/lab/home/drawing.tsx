import type { CSSProperties, ReactNode } from 'react';

// A dash longer than the longest individual pen stroke also works on compound
// paths. Use short strokes for the fine details to keep their drawing speed even.
export function Trace({
	at,
	duration = 650,
	length = 350,
	children,
}: {
	at: number;
	duration?: number;
	length?: number;
	children: ReactNode;
}) {
	return (
		<g
			className="as-trace"
			style={
				{
					'--at': at + 'ms',
					'--duration': duration + 'ms',
					'--stroke': length,
				} as CSSProperties
			}
		>
			{children}
		</g>
	);
}
export function Drawing({ children }: { children: ReactNode }) {
	return <div className="as-live">{children}</div>;
}

export function Hatch({ id = 'ah-cut' }: { id?: string } = {}) {
	return (
		<pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse">
			<path d="M0 4L4 0" strokeWidth="1.5" />
		</pattern>
	);
}
