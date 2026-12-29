import type { ReactNode } from 'react';
import { OnView } from '../kit/on-view';
import { Drawing, Mark, Trace } from './drawing';
import { ring } from './line';

export const edge = 'var(--desk-edge, 2.4)';

export function Plate({
	label,
	children,
}: {
	label: string;
	children: ReactNode;
}) {
	return (
		<OnView className="as-desk-art">
			<style href="as-desk-art" precedence="default">{`
				.as-desk-art { container-type: inline-size; width: 100%; }
				.ah .ae-runout .as-desk-art .as-plate { color: inherit; }
				@container (width < 420px) {
					.as-desk-art .as-plate {
						--desk-edge: 3.3;
						--desk-hand: 2.6;
						stroke-width: 2.25;
					}
					.as-desk-art .as-detail { display: none; }
					.as-desk-art .as-datum { stroke-width: 1.4; opacity: .45; }
				}
				@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
					.ah .as-desk-art:not(.as-drawn) .as-live .as-plate :is(.as-trace, .as-trace *) {
						animation: none;
					}
					.ah .as-desk-art:not(.as-drawn) .as-live {
						animation: ah-begin 1ms 600ms backwards;
					}
				}
			`}</style>
			<Drawing>
				<svg
					className="as-draft as-plate"
					role="img"
					aria-label={label}
					viewBox="-320 0 640 390"
					strokeWidth="1.5"
				>
					{children}
				</svg>
			</Drawing>
		</OnView>
	);
}

export function Datum({ half, top }: { half: number; top: number }) {
	return (
		<Trace at={0} length={590} duration={900}>
			<g className="as-datum" opacity=".55" strokeWidth=".85">
				<path
					d={`M-288 ${top}H288M-288 330H288M0 18V371`}
					strokeDasharray="14 5 2 5"
				/>
				<path d={`M${-half - 15} 351H${half + 15}`} />
				<path
					className="as-detail"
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

function Screw({ x, y }: { x: number; y: number }) {
	return (
		<path
			transform={`translate(${x} ${y}) rotate(-35)`}
			d={ring(0, 0, 5) + 'M-4 0H4'}
		/>
	);
}

export function Badge({ id, size = 32 }: { id: string; size?: number }) {
	return (
		<g fill="#fff">
			<circle r="22" />
			<Mark href={id.startsWith('/') ? id : '/marks/' + id} size={size} />
		</g>
	);
}
