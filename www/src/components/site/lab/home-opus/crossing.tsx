'use client';
import type { CSSProperties } from 'react';
import { useRef, useState } from 'react';
import { box, Person, repeat, ring } from '../home/drawings/line';
import { useArrival } from './arrive';

type Result = 'Runs' | 'Waits for you' | 'Refused' | 'Approved once' | 'Denied';

// Labels, sentences and outcomes from hub grant-modes.ts and the SDK's permission policy.
const modes: { name: string; note: string; calls: Result[] }[] = [
	{
		name: 'Read',
		note: 'Reads only. Writes are refused.',
		calls: ['Runs', 'Refused', 'Refused'],
	},
	{
		name: 'Cautious',
		note: 'Writes go through. A destructive call needs approval.',
		calls: ['Runs', 'Runs', 'Waits for you'],
	},
	{
		name: 'Strict',
		note: 'A write needs approval. Destructive calls are refused.',
		calls: ['Runs', 'Waits for you', 'Refused'],
	},
	{
		name: 'Open',
		note: 'Everything, unprompted.',
		calls: ['Runs', 'Runs', 'Runs'],
	},
];
const calls = [
	{ name: 'Read the charges', op: 'stripe.charges.list' },
	{ name: 'Update the issue', op: 'linear.issues.update' },
	{ name: 'Refund the payment', op: 'stripe.refunds.create' },
];
// The same numbers place the masts in the drawing and the labels under it.
const gates = [330, 690, 1050];
const rail = 340;
const goes = (result: Result) =>
	result === 'Runs' || result === 'Approved once';

function Train() {
	const field = 'var(--field)';
	return (
		<g stroke={field} strokeWidth="2">
			<path
				d="M-300 -17V-80Q-300 -92 -288 -92H-155V-17ZM-149 -17V-92H-58Q-22 -92 -7 -48Q0 -32 0 -17Z"
				fill="currentColor"
				stroke="none"
			/>
			<path
				d={
					repeat(6, (i) => box(-288 + i * 21, -76, 14, 25)) +
					repeat(4, (i) => box(-139 + i * 21, -76, 14, 25)) +
					'M-51 -76H-44Q-29 -74 -20 -51H-51Z'
				}
				fill={field}
				stroke="none"
			/>
			<path d="M-300 -38H-155M-149 -38H-4" strokeWidth="5" />
			<path
				d={repeat(4, (i) => box([-286, -202, -138, -62][i], -17, 46, 8))}
				fill="currentColor"
			/>
			<path
				d={repeat(8, (i) =>
					ring(
						[-286, -202, -138, -62][Math.floor(i / 2)] + 9 + (i % 2) * 28,
						-8,
						8,
					),
				)}
				fill="currentColor"
				strokeWidth="3"
			/>
		</g>
	);
}

function Signal({ x, result }: { x: number; result: Result }) {
	const go = goes(result);
	const refused = result === 'Refused' || result === 'Denied';
	return (
		<g transform={`translate(${x} ${rail})`} strokeWidth="2">
			<path
				d="M-4 0V-286H4V0ZM-15 0V-12H15V0M-9 -292H9M0 -292V-304"
				fill="var(--field)"
			/>
			<path
				d={'M9 -8V-262M19 -8V-262' + repeat(18, (i) => `M9 ${-16 - i * 14}h10`)}
				strokeWidth="1.2"
				opacity=".7"
			/>
			<g transform="translate(0 -262)">
				<g className="ho-arm" data-go={go}>
					<path d="M12 -9H-96V11H12Z" fill="currentColor" />
					<path
						d="M-82 -9V11M-74 -9V11"
						stroke="var(--field)"
						strokeWidth="5"
					/>
				</g>
				<circle r="8" fill="var(--field)" strokeWidth="3" />
			</g>
			<g className="ho-stop" data-shut={refused}>
				<path
					d="M-34 0L-14 -46M-2 0V-52M-22 -56H6V-32H-22Z"
					fill="currentColor"
					strokeWidth="5"
				/>
				<path
					d="M-20 -34L-8 -54M-8 -34L4 -54"
					stroke="var(--field)"
					strokeWidth="5"
				/>
			</g>
		</g>
	);
}

// Everything behind the running line: one platform canopy, its far wall and the wires.
function Yard() {
	return (
		<g strokeWidth="1.3">
			<path
				d="M0 206H1440M0 212H1440M0 226H1440M0 230H1440M0 320H1440"
				opacity=".5"
			/>
			<path
				d={repeat(72, (i) => `M${i * 20} 226l10 -14 10 14`)}
				opacity=".42"
			/>
			<path
				d={repeat(
					13,
					(i) =>
						`M${-30 + i * 120} 320V256Q${-30 + i * 120} 232 ${-64 + i * 120} 230M${-24 + i * 120} 320V256Q${-24 + i * 120} 232 ${10 + i * 120} 230`,
				)}
				opacity=".5"
			/>
			<path
				d={repeat(
					5,
					(i) =>
						`M${-30 + i * 360} 36Q${150 + i * 360} 74 ${330 + i * 360} 36M${-30 + i * 360} 46Q${150 + i * 360} 88 ${330 + i * 360} 46`,
				)}
				opacity=".4"
			/>
			<path d={`M0 ${rail}H1440`} strokeWidth="4" />
			<path
				d={repeat(96, (i) => `M${i * 15 + 3} ${rail + 5}h8`)}
				strokeWidth="5"
				opacity=".75"
			/>
			<path d={`M0 ${rail + 18}H1440`} opacity=".5" />
		</g>
	);
}

export function Crossing() {
	const [mode, setMode] = useState(modes[1]);
	const [answer, setAnswer] = useState<Result>();
	const list = useRef<HTMLOListElement>(null);
	// The card goes away with the button that was pressed, so hand focus to the outcome.
	const decide = (result: Result) => {
		setAnswer(result);
		list.current?.focus({ preventScroll: true });
	};
	const [ref, arrival] = useArrival<HTMLDivElement>(0.5);
	const asked = mode.calls.indexOf('Waits for you');
	const results = mode.calls.map((r, i) => (i === asked && answer) || r);
	const stop = results.findIndex((r) => !goes(r));
	const waiting = results.indexOf('Waits for you');
	const nose = stop < 0 ? 1404 : gates[stop] - 42;
	const style = {
		'--nose': nose + 'px',
		'--look': (stop < 0 ? 2.45 : stop) + '',
		'--gate': (waiting < 0 ? 2 : waiting) + '',
	} as CSSProperties;
	return (
		<section className="ho-field" id="modes">
			<div className="as-width ho-field-top">
				<div>
					<h2>
						You decide
						<br />
						where it stops.
					</h2>
					<p>
						“Check Stripe for a duplicate charge, flag it in Linear and refund
						the extra payment.”
					</p>
				</div>
				<div className="ho-modes">
					<div role="group" aria-label="Approval mode for this example">
						{modes.map((m) => (
							<button
								key={m.name}
								type="button"
								aria-pressed={m === mode}
								onClick={() => {
									setMode(m);
									setAnswer(undefined);
								}}
							>
								{m.name}
							</button>
						))}
					</div>
					<p>{mode.note}</p>
					<small>This example starts in Cautious. New links start Open.</small>
				</div>
			</div>
			<div className="ho-scene" ref={ref} style={style} data-arrival={arrival}>
				<div className="ho-stage">
					<svg viewBox="0 20 1440 350" aria-hidden="true" fill="none">
						<Yard />
						{[46, 92, 160, 1426].map((x, i) => (
							<Person key={x} x={x} y={320} s={1.5 + (i % 2) * 0.15} />
						))}
						{results.map((result, i) => (
							<Signal key={calls[i].op} x={gates[i]} result={result} />
						))}
						<g className="ho-train" transform={`translate(0 ${rail - 2})`}>
							<g className="ho-run">
								<g className="ho-enter">
									<Train />
								</g>
							</g>
						</g>
					</svg>
				</div>
				{waiting >= 0 && (
					<div className="ho-ask" key={mode.name}>
						<strong>Approve this action?</strong>
						<dl>
							<dt>Action</dt>
							<dd>{calls[waiting].op.split('.').slice(1).join('.')}</dd>
							<dt>{waiting === 2 ? 'Charge' : 'Issue'}</dt>
							<dd>{waiting === 2 ? 'ch_example' : 'BILL-27'}</dd>
						</dl>
						<div>
							<button type="button" onClick={() => decide('Approved once')}>
								Approve
							</button>
							<button type="button" onClick={() => decide('Denied')}>
								Deny
							</button>
						</div>
					</div>
				)}
			</div>
			<ol className="ho-calls" aria-live="polite" tabIndex={-1} ref={list}>
				{calls.map((call, i) => (
					<li key={call.op} data-state={results[i]}>
						<strong>{results[i]}</strong>
						<span>{call.name}</span>
						<code>{call.op}</code>
					</li>
				))}
			</ol>
		</section>
	);
}
