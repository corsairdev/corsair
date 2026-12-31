import { Badge, Datum, edge, Plate } from '../../drawing/desk-drawings';
import { Trace } from '../../drawing/drawing';
import { box, paper, repeat, ring, ticks } from '../../drawing/line';
import type { Guide } from './guides';

// A bow-tie valve seen from the side. The handwheel lifts when it opens.
function Valve({ y, open }: { y: number; open: boolean }) {
	const lift = open ? 50 : 34;
	return (
		<g transform={`translate(132 ${y})`} strokeWidth={edge} fill={paper}>
			<path d={`M-4 -8V${-lift}H4V-8Z`} />
			<rect x="-27" y={-lift - 9} width="54" height="9" rx="4.5" />
			<path d="M-29 -19V19L0 6L29 19V-19L0 -6Z" />
			<path d="M-37 -23H-29V23H-37ZM29 -23H37V23H29Z" />
			<circle r="8" />
			<path d={open ? 'M-8 0H8' : 'M0 -8V8'} strokeWidth="4" />
		</g>
	);
}

function TriageBench() {
	return (
		<Plate label="A Slack report enters a sorting machine. One pipe leads to GitHub and another back to Slack. Each pipe has its own valve.">
			<Datum half={262} top={62} />
			<Trace at={90} length={1000}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-262 226H-150V240H-262ZM-246 240H-234V330H-246Z" />
					<path d="M-256 112H-184L-166 130V226H-256Z" />
					<path d="M-184 112V130H-166" />
				</g>
				<path d="M-242 184H-180M-242 197H-188M-242 210H-198" strokeWidth="4" />
				<g transform="translate(-219 149)">
					<Badge id="slack" />
				</g>
			</Trace>
			<Trace at={360} length={1200}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-138 318H54V330H-138Z" />
					<rect x="-128" y="62" width="172" height="256" rx="12" />
					<path d="M-150 206H-128V246H-150Z" />
					<circle cx="-42" cy="152" r="66" />
					<circle cx="-42" cy="152" r="52" />
				</g>
				<path
					d={
						ticks(-42, 152, 62, 40) +
						repeat(4, (i) => ring(i % 2 ? 32 : -116, i < 2 ? 74 : 306, 4)) +
						repeat(6, (i) => box(-108 + i * 22, 244, 16, 42)) +
						'M-116 234H32M-116 296H32'
					}
				/>
			</Trace>
			<Trace at={700}>
				<g strokeWidth={edge}>
					<circle cx="-48" cy="146" r="25" fill={paper} />
					<path d="M-30 164L-10 184" strokeWidth="7" />
					<path d="M-60 140H-37M-60 150H-44" />
				</g>
			</Trace>
			{[130, 272].map((y, i) => (
				<Trace key={y} at={880 + i * 260} length={520}>
					<g fill={paper} strokeWidth={edge}>
						<path d={`M44 ${y - 12}H54V${y + 12}H44Z`} />
						<path
							d={`M54 ${y - 7}H95V${y + 7}H54ZM169 ${y - 7}H192V${y + 7}H169Z`}
						/>
						<rect x="192" y={y - 35} width="70" height="70" rx="8" />
					</g>
					<Valve y={y} open={i === 0} />
					<g transform={`translate(227 ${y})`}>
						<Badge id={i ? 'slack' : 'github'} />
					</g>
				</Trace>
			))}
		</Plate>
	);
}

function IndexCards() {
	return (
		<Plate label="A magnifier picks out a line from a stack of Slack and GitHub records.">
			<Datum half={236} top={55} />
			{[0, 1, 2].map((i) => (
				<Trace key={i} at={100 + i * 180} length={1100}>
					<g transform={`translate(${-154 - 41 * i} ${55 + 43 * i})`}>
						<g fill={paper} strokeWidth={edge}>
							<path d="M0 0H334L361 27V189H0ZM334 0V27H361" />
						</g>
						<path
							d={
								repeat(5, (j) => `M88 ${32 + j * 30}h${j % 2 ? 166 : 215}`) +
								'M66 0V189'
							}
						/>
						<g transform="translate(33 33)">
							<Badge id={i === 2 ? 'github' : 'slack'} />
						</g>
					</g>
				</Trace>
			))}
			<Trace at={750} length={580}>
				<g
					fill={paper}
					strokeWidth={edge}
					transform="translate(75 171) rotate(-45)"
				>
					<path d="M-8 80V109H8V80ZM-14 109H14V204Q0 218 -14 204Z" />
					<path d="M-14 120H14M-14 195H14" />
					<circle r="86" />
					<circle r="76" />
				</g>
				<path d="M31 133H114M31 209H101M13 171H137" strokeWidth="4" />
				<path d="M17 158V184M133 158V184" />
			</Trace>
		</Plate>
	);
}

function Monitor() {
	return (
		<Plate label="A desktop monitor shows three GitHub issues with the middle one checked off.">
			<Datum half={225} top={45} />
			<Trace at={90} length={1450}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-40 275L-54 319H54L40 275ZM-94 319H94V330H-94Z" />
					<rect x="-225" y="45" width="450" height="239" rx="13" />
					<path d={box(-210, 60, 420, 193)} />
				</g>
				<path
					d={
						'M-127 60V253' +
						ring(0, 268, 6) +
						repeat(7, (i) => `M-190 ${144 + i * 12}h42`)
					}
				/>
				<g transform="translate(-169 101)">
					<Badge id="github" />
				</g>
			</Trace>
			{[100, 156, 212].map((y, i) => (
				<Trace key={y} at={470 + i * 170}>
					<g transform={`translate(0 ${y})`}>
						<path d={ring(-89, 0, 12) + box(149, -13, 26, 26) + 'M-55 8H44'} />
						<path d={`M-55 -6H${[114, 76, 97][i]}`} strokeWidth="4" />
						{i === 1 && (
							<path
								d="M-97 0l6 6 11 -13M154 0l6 6 11 -13M-61 0H114"
								strokeWidth={edge}
							/>
						)}
					</g>
				</Trace>
			))}
		</Plate>
	);
}

function Relay() {
	return (
		<Plate label="A GitHub merge closes a relay and sends a signal to Slack.">
			<Datum half={248} top={75} />
			<Trace at={80} length={940}>
				<g fill={paper} strokeWidth={edge}>
					<rect x="-136" y="75" width="272" height="255" rx="12" />
					<path d={box(-123, 88, 246, 229)} />
					<path d="M-186 187H-136V201H-186ZM136 187H186V201H136Z" />
				</g>
				<path
					d={repeat(4, (i) => ring(i % 2 ? 109 : -109, i < 2 ? 102 : 303, 4))}
				/>
			</Trace>
			{['github', 'slack'].map((id, i) => (
				<Trace key={id} at={250 + i * 680}>
					<g transform={`translate(${i ? 217 : -217} 194)`}>
						<g fill={paper} strokeWidth={edge}>
							<rect x="-31" y="-45" width="62" height="90" rx="6" />
						</g>
						<Badge id={id} />
					</g>
				</Trace>
			))}
			<Trace at={450}>
				<path
					d="M-123 194H-76V150H-58M58 150H76V194H123M-76 194V263H-50M50 263H76V194"
					strokeWidth={edge}
				/>
				<path
					d={
						repeat(10, (i) => box(-50 + i * 10, 235, 10, 56)) +
						'M-58 248H-50M50 248H58M0 235V166'
					}
				/>
				<path d="M-6 218L0 227L6 218M-56 150L48 109" strokeDasharray="5 5" />
			</Trace>
			<Trace at={850}>
				<path d="M-56 150H56" strokeWidth="6" />
				<g fill={paper} strokeWidth={edge}>
					<circle cx="-56" cy="150" r="10" />
					<circle cx="56" cy="150" r="10" />
				</g>
			</Trace>
		</Plate>
	);
}

export const drawings: Record<Guide, typeof Relay> = {
	agents: TriageBench,
	'knowledge-base': IndexCards,
	dashboards: Monitor,
	workflows: Relay,
};
