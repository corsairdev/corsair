import type { Outcome } from '../kit/kit';
import { Tag } from '../kit/kit';
import { blue, box, Person, paper, repeat, ring } from './line';
import './checkpoint.css';

const everyday = [
	['Stripe', 'charges.list', 'List charges'],
	['Linear', 'issues.update', 'Update issue'],
	['Stripe', 'refunds.create', 'Issue refund'],
];
// Three gates: a read, a write and a destructive call.
export function Checkpoint({
	states,
	examples = everyday,
}: {
	states: string[];
	examples?: string[][];
}) {
	return (
		<div className="ad-crossing">
			<svg
				className="as-draft ad-print"
				viewBox="0 0 720 271"
				aria-hidden="true"
			>
				<path
					d="M0 45H720M0 186H720M0 228H720M120 11V269M360 11V269M600 11V269"
					opacity=".6"
					strokeDasharray="13 4 2 4"
				/>
				<path
					d="M16 65H704V85H16ZM8 60H712M16 68H704M10 86H710M12 94H708M20 55L150 27H570L700 55ZM66 47H654M101 38H619"
					strokeWidth="2"
				/>
				<path
					d={
						repeat(
							34,
							(i) =>
								`M${20 + i * 20} 84l10 -15 10 15M${20 + i * 20} 60l${(17 - i) * 0.9} -10`,
						) + repeat(6, (i) => `M0 ${188 + Math.pow(i, 2) * 3}H720`)
					}
				/>
				{[0, 240, 480, 720].map((x) => (
					<g key={x} transform={`translate(${x} 0)`}>
						<path
							d="M-60 87Q-14 98 -6 128V198H6V128Q14 98 60 87H42L0 110L-42 87ZM-13 202V184H13V202Z"
							fill={paper}
							strokeWidth="2.3"
						/>
						<path d="M-42 87H42M0 91V180M-8 105H8M-8 123H8M-8 167H8M-11 192H11" />
					</g>
				))}
				{states.map((state, i) => (
					<g key={examples[i][1]} transform={`translate(${120 + i * 240} 0)`}>
						<path
							d="M-105 267L-23 185M105 267L23 185M-90 267L-21 185M90 267L21 185M-62 99H62V132H-62ZM-48 99V85M48 99V85"
							strokeWidth="1.7"
						/>
						<path
							d={repeat(11, (j) => box(j * 10 - 55, 105, 9, 20))}
							fill={blue}
							fillOpacity=".09"
						/>
						<Person
							x={-16}
							y={state === 'Runs' ? 188 : 250}
							s={state === 'Runs' ? 0.95 : 1.37}
						/>
						<path
							d="M-85 231V167L-68 154L-51 167V231ZM51 231V167L68 154L85 167V231ZM-94 231H-42V237H-94ZM42 231H94V237H42Z"
							fill={paper}
							strokeWidth="2.8"
						/>
						{[-1, 1].map((dir) => (
							<g
								key={dir}
								transform={`translate(${dir * 68} 177) scale(${-dir} 1)`}
							>
								<path
									d={
										'M-17 12H17M-17 47H17' +
										repeat(5, (j) => `M${-10 + j * 5} 16v26`) +
										ring(0, 0, 10)
									}
									strokeWidth="1.6"
								/>
								<path d="M0 -62A62 62 0 0 1 62 0" strokeDasharray="4 4" />
								<g
									className="as-arm"
									transform={`rotate(${state === 'Runs' ? -84 : state === 'Ask first' ? -36 : 0})`}
								>
									<path d="M0 -6H64V6H0Z" fill={paper} strokeWidth="2.4" />
									<path
										d="M10 5L15 -5M23 5L28 -5M36 5L41 -5M49 5L54 -5"
										strokeWidth="6"
									/>
									<circle r="7" fill={paper} strokeWidth="2" />
									<circle r="3" fill={blue} />
								</g>
							</g>
						))}
						<path d="M-57 101H57V130H-57Z" fill={blue} />
						<text
							fill={paper}
							stroke="none"
							textAnchor="middle"
							y="121"
							fontSize="16"
						>
							{examples[i][0]}
						</text>
					</g>
				))}
			</svg>
			<div className="as-gates" aria-live="polite">
				{states.map((state, i) => (
					<div key={examples[i][1]}>
						<span className="sr-only">{examples[i][0]} </span>
						<code>{examples[i][1]}</code>
						<strong>{examples[i][2]}</strong>
						<Tag>{state as Outcome}</Tag>
					</div>
				))}
			</div>
		</div>
	);
}
