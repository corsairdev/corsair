'use client';

import { useSeen } from './flap';
import { Plane, Runway } from './parts';

// The closing band's picture: the same runway as the hero, and an agent
// rotating off it when the band scrolls into view.

const GROUND = 180;

export function Takeoff() {
	const [ref, seen] = useSeen<SVGSVGElement>('0px 0px -10% 0px');
	return (
		<svg
			ref={ref}
			className="tml-takeoff"
			data-seen={seen || undefined}
			viewBox="0 0 1440 230"
			aria-hidden="true"
		>
			<rect
				className="tml-concrete"
				x="0"
				y={GROUND}
				width="1440"
				height="50"
			/>
			<Runway y={GROUND + 4} from={-20} to={1460} />
			<g className="tml-lift">
				<g transform={`translate(900 ${GROUND}) scale(1.4)`}>
					<Plane livery="YOUR AGENT" fin="tml-amber" />
				</g>
			</g>
			<rect className="tml-ink" x="-20" y={GROUND} width="1480" height="4" />
		</svg>
	);
}
