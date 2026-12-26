import type { ReactNode } from 'react';
import { plans } from '@/lib/plans';
import './deal-ticket.css';

const width = 600;
const height = 292;
// Where the stub tears off.
const tear = 430;
const notch = 13;
const main = `M12 0H${tear - notch}A${notch} ${notch} 0 0 0 ${tear} ${notch}V${height - notch}A${notch} ${notch} 0 0 0 ${tear - notch} ${height}H12A12 12 0 0 1 0 ${height - 12}V12A12 12 0 0 1 12 0Z`;
const stub = `M${tear} ${notch}A${notch} ${notch} 0 0 0 ${tear + notch} 0H${width - 12}A12 12 0 0 1 ${width} 12V${height - 12}A12 12 0 0 1 ${width - 12} ${height}H${tear + notch}A${notch} ${notch} 0 0 0 ${tear} ${height - notch}Z`;

// The fine lines of a printed ticket: waves that cross each other.
const waves = Array.from({ length: 15 }, (_, line) => {
	const points = Array.from({ length: 87 }, (_, i) => {
		const x = i * 5;
		const swing = 46 * Math.sin(x / 66 + line * 0.21);
		return `${x} ${(height / 2 + swing + (line - 7) * 13).toFixed(1)}`;
	});
	return 'M' + points.join('L');
}).join('');
const bars = [3, 1.5, 1.5, 4, 1.5, 3, 1.5, 1.5, 3, 4, 1.5, 3, 1.5, 4, 1.5, 3];

// A ticket for the Team plan. All of it is one link, and the stub comes loose
// when you point at it.
export function DealTicket({
	months,
	href,
	label,
	mark,
	tone,
}: {
	months: number;
	href: string;
	// What the link does.
	label: string;
	// A mark of 66 by 66.
	mark: ReactNode;
	tone: 'yc' | 'startup';
}) {
	let x = 0;
	return (
		<a className="dt" href={href} aria-label={label} data-tone={tone}>
			<svg viewBox={`-6 -14 ${width + 40} ${height + 44}`} aria-hidden="true">
				<g className="dt-main">
					<path className="dt-paper" d={main} />
					<svg
						x="0"
						y="8"
						width={tear - 2}
						height={height - 16}
						viewBox={`0 8 ${tear - 2} ${height - 16}`}
					>
						<path className="dt-waves" d={waves} />
					</svg>
					<svg x="30" y="30" width="66" height="66">
						{mark}
					</svg>
					<text className="dt-name" x={tear - 28} y="52" textAnchor="end">
						corsair.dev
					</text>
					<text x="26" y="196" fontSize="92" letterSpacing="-5">
						Team
					</text>
					<text x="31" y="250" fontSize="27" letterSpacing="-.7">
						Free for {months} months
					</text>
				</g>
				<g className="dt-stub">
					<path className="dt-paper" d={stub} />
					<path
						className="dt-tear"
						d={`M${tear} ${notch + 9}V${height - notch - 6}`}
					/>
					<g textAnchor="middle">
						<text x="518" y="72" fontSize="25" letterSpacing="-.6">
							${plans.team.price}
						</text>
						<path className="dt-struck" d="M494 68L542 58" />
						<text x="516" y="156" fontSize="78" letterSpacing="-4">
							$0
						</text>
					</g>
					<g transform="translate(476 198)">
						{bars.map((bar, i) => {
							const at = x;
							x += bar + 2.4;
							return <rect key={i} x={at} width={bar} height="50" />;
						})}
					</g>
				</g>
			</svg>
		</a>
	);
}

// The mark of Corsair, for a ticket that is not YC's. Its ink is the ticket's.
export const Block = () => (
	<svg viewBox="4 4 56 56">
		<path d="M30 4V34H60L34 60H4V30Z" fill="#17181c" />
		<path d="M30 4H60V34H30Z" fill="#b6411c" />
	</svg>
);
