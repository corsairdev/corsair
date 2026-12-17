import type { CSSProperties, ReactNode } from 'react';
import { OnView } from './on-view';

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
export function Drawing({
	children,
	live = true,
}: {
	children: ReactNode;
	live?: boolean;
}) {
	return live ? (
		<div className="as-live">{children}</div>
	) : (
		<OnView className="as-print">{children}</OnView>
	);
}
