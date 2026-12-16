'use client';

import { useEffect, useState } from 'react';

import { reducedMotion, useFlap } from './flap';
import { GateSign, PLANE_HALF, PLANE_SCALE, Plane } from './parts';

/**
 * The one moving part of the hero: an agent taxis in from the runway end, and
 * when it stops at its gate the sign flaps to the app it came for.
 */
export function Taxi({
	cx,
	signY,
	groundY,
}: {
	cx: number;
	signY: number;
	groundY: number;
}) {
	const [arrived, setArrived] = useState(false);
	const [still, setStill] = useState(false);

	useEffect(() => {
		if (reducedMotion()) {
			setStill(true);
			setArrived(true);
		}
	}, []);

	const name = useFlap('SLACK', arrived, '');

	return (
		<>
			<GateSign x={cx} y={signY} gate="B4" name={name} />
			<g
				className={still ? undefined : 'tml-taxi'}
				onAnimationEnd={() => setArrived(true)}
			>
				<g
					transform={`translate(${cx - PLANE_HALF} ${groundY}) scale(${PLANE_SCALE})`}
				>
					<Plane livery="CODEX" fin="tml-amber" />
				</g>
			</g>
		</>
	);
}
