import type { CSSProperties, ReactNode } from 'react';
import { agentLogo } from '../kit/agent-mark';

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

// The outside edge, seams and tool marks need different pen widths.
// Use inherited fills so each part occludes the last
// as soon as its outline starts, before the lettering appears.
export function Datum({ half, top }: { half: number; top: number }) {
	return (
		<Trace at={0} length={590} duration={900}>
			<g opacity={0.55} strokeWidth={0.85}>
				<path
					d={`M-288 ${top}H288M-288 330H288M0 18V371`}
					strokeDasharray="14 5 2 5"
				/>
				<path d={`M${-half - 15} 351H${half + 15}`} />
				<path
					d={`M${-half - 24} ${top - 13}V342M${-half - 30} ${top + 6}l12 -12M${-half - 30} 336l12 -12`}
				/>
				{[-half, half].map((x) => (
					<path
						key={x}
						d={`M${x} ${top - 18}v34M${x} 309V364M${x - 6} 357l12 -12`}
					/>
				))}
			</g>
		</Trace>
	);
}

export function Mark({ href, size }: { href: string; size: number }) {
	return (
		<image
			className="as-tone"
			href={href}
			style={href === agentLogo('cursor') ? { filter: 'invert(1)' } : undefined}
			width={size}
			height={size}
			x={-size / 2}
			y={-size / 2}
		/>
	);
}
