import type { ReactNode } from 'react';
import { blue, box, Person, paper, repeat, ring } from '../home/drawings/line';
import { Insignia } from '../home/marks';
import type { Product } from '../home/products';
import { home } from '../home/products';

// Four pieces of station equipment standing on one ground line (y = 276).
// Each has one large solid part, so it still reads at thumbnail size.

// Six sockets wired down to a single plug: many accounts, one URL.
function Apps() {
	return (
		<>
			<path d={box(24, 20, 272, 158)} fill={blue} strokeWidth="3" />
			<path d={box(31, 27, 258, 144)} stroke={paper} strokeWidth="1.5" />
			{['github', 'gmail', 'slack', 'linear', 'stripe', 'notion'].map(
				(app, i) => {
					const x = 76 + (i % 3) * 84;
					const y = 64 + Math.floor(i / 3) * 70;
					return (
						<g key={app}>
							<circle cx={x} cy={y} r="28" fill={paper} stroke="none" />
							<circle cx={x} cy={y} r="23.5" strokeWidth="1.2" />
							<g
								transform={`translate(${x - 14} ${y - 14}) scale(.875)`}
								stroke="none"
							>
								<Insignia app={app} />
							</g>
						</g>
					);
				},
			)}
			<path
				d={repeat(6, (i) => {
					const x = 50 + i * 44;
					return `M${x} 178C${x} 214 ${150 + i * 4} 200 ${150 + i * 4} 238`;
				})}
				strokeWidth="2.6"
			/>
			<path
				d="M138 238H182V262H138ZM146 262V276M174 262V276"
				fill={blue}
				strokeWidth="3"
			/>
			<path d="M138 246H182" stroke={paper} strokeWidth="2" />
		</>
	);
}

// A signal box. Whoever is on duty can see every train and who sent it.
function Agents() {
	return (
		<>
			<path d="M28 100L150 42L272 100V110H28Z" fill={blue} strokeWidth="3" />
			<path d="M143 45V26H157V45M136 26H164" fill={paper} strokeWidth="2.4" />
			<path d={box(44, 110, 212, 74)} fill={paper} strokeWidth="3" />
			<path
				d={repeat(5, (i) => box(52 + i * 40, 118, 35, 44))}
				fill={blue}
				fillOpacity=".16"
				strokeWidth="1.8"
			/>
			<path d="M44 162H256M44 170H256M44 177H256" strokeWidth="1.4" />
			<Person x={112} y={166} s={1.55} />
			<path
				d={repeat(5, (i) => `M${150 + i * 13} 162l${i === 2 ? -9 : 5} -26`)}
				strokeWidth="3"
			/>
			<path d="M36 184H264V192H36Z" fill={blue} strokeWidth="2" />
			<path d={box(60, 192, 168, 84)} fill={paper} strokeWidth="3" />
			<path
				d={
					repeat(6, (i) => `M60 ${204 + i * 12}h168`) +
					repeat(42, (i) => {
						const row = Math.floor(i / 7);
						return `M${72 + (i % 7) * 24 + (row % 2) * 12} ${192 + row * 12}v12`;
					})
				}
				strokeWidth="1"
				opacity=".8"
			/>
			<path d={box(124, 216, 40, 60)} fill={blue} strokeWidth="2" />
			<path d="M252 184L294 276M264 184L306 276" strokeWidth="2.4" />
			<path
				d={repeat(8, (i) => `M${257.5 + i * 4.6} ${196 + i * 10}h12`)}
				strokeWidth="2"
			/>
		</>
	);
}

// The key stays on its hook. What leaves the cabinet is a pass with an end date.
function Team() {
	return (
		<>
			<path d={box(32, 24, 164, 218)} fill={blue} strokeWidth="3" />
			<path d={box(42, 34, 144, 198)} stroke={paper} strokeWidth="1.5" />
			<path d="M50 242V276M178 242V276" strokeWidth="7" />
			<path d="M114 46V62" stroke={paper} strokeWidth="5" />
			<g fill={paper} stroke="none">
				<path
					fillRule="evenodd"
					d={
						ring(114, 92, 34) +
						ring(114, 84, 13) +
						'M106 122H122V214H106ZM122 172H146V184H136V190H146V202H122Z'
					}
				/>
			</g>
			<path d="M196 96C240 92 246 112 250 128" strokeWidth="2.4" />
			<g transform="rotate(5 250 190)">
				<path
					d="M212 142L226 128H274L288 142V252H212Z"
					fill={paper}
					strokeWidth="3"
				/>
				<circle cx="250" cy="143" r="6" strokeWidth="2.4" />
				<path d="M212 226H288V252H212Z" fill={blue} strokeWidth="3" />
				<g
					fill="var(--foreground)"
					stroke="none"
					textAnchor="middle"
					fontSize="16"
					fontWeight="700"
					fontFamily="var(--font-body)"
				>
					<text x="250" y="180">
						Read
					</text>
					<text x="250" y="199">
						only
					</text>
					<text x="250" y="245" fill={paper}>
						7 days
					</text>
				</g>
			</g>
		</>
	);
}

// Station clock over a short list of tasks.
function Board() {
	return (
		<>
			<path d="M56 226V276M264 226V276" strokeWidth="8" />
			<path d={box(22, 84, 276, 148)} fill={blue} strokeWidth="3" />
			<circle cx="160" cy="58" r="41" fill={paper} strokeWidth="5" />
			<path
				d={repeat(12, (i) => {
					const a = (i * Math.PI) / 6;
					const p = (r: number) =>
						`${(160 + Math.sin(a) * r).toFixed(1)} ${(58 - Math.cos(a) * r).toFixed(1)}`;
					return `M${p(33)}L${p(i % 3 ? 29 : 25)}`;
				})}
				strokeWidth="3"
			/>
			<path d="M160 58L142 46M160 58L178 38" strokeWidth="4.5" />
			{['01 Claimed', '02 Blocked', '03 Done'].map((row, i) => (
				<g key={row}>
					<path d={box(34, 108 + i * 38, 252, 31)} fill={paper} stroke="none" />
					<text
						x="46"
						y={129.5 + i * 38}
						fill="var(--foreground)"
						stroke="none"
						fontSize="17"
						fontWeight="600"
						fontFamily="var(--font-code)"
					>
						{row}
					</text>
				</g>
			))}
		</>
	);
}

const items: [Product, string, string, () => ReactNode][] = [
	['apps', 'Apps', 'Every account behind one URL.', Apps],
	['agents', 'Agents', 'See which agent made each call.', Agents],
	['team', 'Team', 'Lend an account, keep the key.', Team],
	['board', 'Board', 'Agents claim tasks and report back.', Board],
];

export function Four() {
	return (
		<ul className="ho-four">
			{items.map(([slug, name, line, Art]) => (
				<li key={slug}>
					<a href={home + '/' + slug}>
						<svg
							className="as-draft"
							viewBox="14 0 296 278"
							aria-hidden="true"
							strokeLinejoin="round"
						>
							<Art />
						</svg>
						<h3>{name}</h3>
						<p>{line}</p>
					</a>
				</li>
			))}
		</ul>
	);
}
