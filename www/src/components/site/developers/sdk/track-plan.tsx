'use client';

import type { CSSProperties } from 'react';
import { useState } from 'react';
import { AppMark } from '../../kit/app-mark';
import { Code } from '../../kit/code';
import { roads } from './samples';
import './sdk.css';

// The plan over the levers in a signal box: one line in, a road to every app.
// Setting a road shows its call, and the call always has the same shape.
const row = 56;
const middle = (row * roads.length) / 2;
const road = (i: number) => {
	const y = row * (i + 0.5);
	return `M0 ${middle}H34L${34 + Math.abs(y - middle) / 4} ${y}H100`;
};

function SignalBox() {
	return (
		<svg className="as-draft tp-box" viewBox="0 0 120 150" aria-hidden="true">
			<g fill="var(--background)" strokeWidth="2.2">
				<path d="M22 72H98V138H22Z" />
				<path d="M12 34H108V74H12Z" />
				<path d="M4 34L20 14H100L116 34Z" />
			</g>
			<path
				fill="none"
				strokeWidth="1.3"
				d="M18 41H102V67H18ZM39 41V67M60 41V67M81 41V67M18 54H102M12 24H108M22 84H98M22 94H98M22 104H98M22 114H98M22 124H98M50 138V106H70V138M4 138H116M56 14V4H64V14"
			/>
		</svg>
	);
}

export function TrackPlan() {
	const [set, setRoad] = useState(0);
	return (
		<div className="tp">
			<div className="tp-plan" style={{ '--row': row + 'px' } as CSSProperties}>
				<div className="tp-line">
					{[roads.map((_, i) => road(i)).join(''), road(set)].map((d, i) => (
						<svg
							key={i ? set : 'all'}
							className={i ? 'tp-set' : undefined}
							viewBox={`0 0 100 ${row * roads.length}`}
							preserveAspectRatio="none"
							aria-hidden="true"
						>
							<path d={d} />
						</svg>
					))}
					<SignalBox />
					<span>Your app</span>
				</div>
				<div role="group" aria-label="Show a call to">
					{roads.map(({ app, name }, i) => (
						<button
							key={app}
							type="button"
							aria-pressed={set === i}
							onClick={() => setRoad(i)}
						>
							<AppMark id={app} />
							{name}
						</button>
					))}
				</div>
			</div>
			<Code file="The same call for every app" code={roads[set].code} />
		</div>
	);
}
