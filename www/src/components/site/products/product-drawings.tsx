import { Datum, Mark, Trace } from '../drawing/drawing';
import { blue, box, paper, repeat, ring } from '../drawing/line';
import { ProductPlate } from '../drawing/product-plate';
import { Suitcase } from '../home/suitcase';
import { agentLogo } from '../kit/agent-mark';
import type { Product } from '../shell/products';

function Screw({ x, y }: { x: number; y: number }) {
	return (
		<path
			transform={`translate(${x} ${y}) rotate(-35)`}
			d={ring(0, 0, 5) + 'M-4 0H4'}
		/>
	);
}

// Each ruling is a section through the curved leaf. Project its width,
// rise and stamp at the same scale, from the gutter to the fore edge.
function leaf(y: number) {
	const scale = 1 - (297 - y) * 0.0011;
	return `translate(0 ${y}) scale(${scale.toFixed(4)})`;
}
const signatures = [
	[
		'claude',
		'M25 -8C36 -26 21 -26 10 -12C-5 7 18 6 31 -6C51 -24 42 -29 33 -12S33 1 40 -6C49 -16 47 0 39 0C34 0 49 -16 48 -6S53 0 59 -8Q50 9 65 -4L70 -9C68 2 71 2 77 -3C88 -26 97 -29 87 -10C77 8 71 -4 81 -8M89 -2C105 -11 91 -12 90 -4C89 4 106 -2 115 -5',
	],
	[
		'chatgpt',
		'M20 -13C31 -35 4 -19 2 -4C1 7 23 -5 32 -21C39 -34 26 -20 20 0Q34 -17 30 -6T37 -6C45 -18 48 -8 38 -2Q32 1 39 -8Q42 -12 46 -8L43 -3Q41 5 55 -15Q59 -22 52 -7T61 -5M49 -12L61 -14M81 -16C92 -32 68 -21 64 -6S84 -8 79 -10L70 -7M81 -11L74 2M84 0L96 -23M86 -20C113 -32 105 -10 89 -10M102 -21Q111 -24 125 -23M115 -23L102 0',
	],
	[
		'cursor',
		'M23 -13C43 -40 4 -20 4 -4C4 5 22 2 33 -10Q23 11 43 -10Q34 9 52 -10Q57 -17 54 -10Q47 6 52 -5Q60 -12 63 -7L69 -12Q59 -7 68 -4C74 1 58 5 63 -1L78 -8Q82 -14 87 -9Q88 -4 78 0Q71 1 78 -8Q85 -14 85 -7T99 -10Q87 9 98 -5Q106 -12 110 -8T124 -10',
	],
] as const;

function Pen() {
	return (
		<g transform="translate(42 249) rotate(-58) scale(.86)">
			<Trace at={1020} length={445} duration={950}>
				<g fill={paper} strokeWidth={2.2}>
					<path d="M0 0Q12 -2 24 -10L40 -6V6L24 10Q12 2 0 0Z" />
					<path d="M38 -9Q55 -7 78 -12H198L215 -9Q227 0 215 9L198 12H78Q55 7 38 9Z" />
					<path d="M135 -14H204L217 -11V11L204 14H135Z" />
				</g>
			</Trace>
			<Trace at={1420} length={160}>
				<path
					d={
						'M1 0H23' +
						ring(25, 0, 2.3) +
						'M43 -8V8M74 -11V11M81 -12V12M142 -14V14M148 -14V14M206 -13V13'
					}
				/>
				<g fill={paper}>
					<path d="M206 -6H198L159 -5Q150 -2 159 1L198 2H206Z" />
				</g>
				<path
					d="M82 -8H134M82 7H134M82 9H134M52 5L73 7M17 0L25 -6M17 0L25 6M154 10H204M212 -12V12"
					strokeWidth="1.1"
				/>
			</Trace>
		</g>
	);
}

// Rows are the agents: Claude, ChatGPT, Cursor.
export function Agents({
	chosen,
	gone = [2],
}: {
	// The row to mark, and the rows of agents that signed out.
	chosen?: number;
	gone?: readonly number[];
}) {
	const edge = 2.4;
	return (
		<>
			<Datum half={235} top={77} />
			<Trace at={85} length={1310} duration={1130}>
				<g strokeWidth={edge} fill={paper}>
					<path d="M-235 303V311L-27 321Q0 339 27 321L235 311V303L184 94L0 109L-184 94Z" />
					<path d="M-235 303L-27 313Q0 331 27 313L235 303M-28 313V321M28 313V321" />
				</g>
			</Trace>
			{[-1, 1].map((side) => (
				<g key={side} transform={`scale(${side} 1)`}>
					<Trace at={340} length={915} duration={880}>
						<g strokeWidth={edge} fill={paper}>
							<path d="M0 316C50 292 149 296 226 301L176 91L0 105Z" />
							<path d="M0 297C37 263 147 269 221 278L226 301C149 296 50 292 0 316Z" />
							<path d="M0 97C28.86 70.48 114.66 75.16 172.38 82.18L221 278C147 269 37 263 0 297Z" />
						</g>
						<path d="M0 97V297M7 92L9 290" />
					</Trace>
					<Trace at={750} length={240}>
						<path
							d={repeat(5, (i) => {
								const n = (i + 1) / 6;
								return `M0 ${297 + 19 * n}C${37 + n * 13} ${263 + n * 29} ${147 + n * 2} ${269 + 27 * n} ${221 + n * 5} ${278 + 23 * n}`;
							})}
							strokeWidth={0.94}
						/>
						{[121, 124, 176, 228, 280].map((y) => (
							<path
								key={y}
								transform={leaf(y)}
								d="M22 -13C62 -30 143 -27 204 -21"
								strokeWidth={1.2}
								opacity=".76"
							/>
						))}
						<path
							d="M159 81L203 276M162 81L207 276"
							opacity=".56"
							strokeWidth=".9"
						/>
					</Trace>
				</g>
			))}
			<Trace at={760} length={160}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M82 285L76 330L88 321L98 330L102 284Q91 284 82 285Z" />
				</g>
				<path d="M86 285L81 322M98 284L95 322" />
			</Trace>
			{signatures.map(([name, ink], i) => (
				<g key={name} transform={leaf(150 + 52 * i)}>
					<path
						className="bk-mark"
						data-on={chosen === i}
						d="M-203 -47L-6 -58V-6L-212 6Z"
						fill="var(--primary)"
						stroke="none"
					/>
					<Trace at={860 + i * 196} length={145}>
						<g
							transform="translate(-177 -23) skewX(-11) scale(1 .88)"
							fill="#fff"
						>
							<circle r="21" />
							<Mark
								href={agentLogo(name)}
								size={name === 'chatgpt' ? 42 : 32}
							/>
						</g>
					</Trace>
					<Trace at={1030 + i * 196} length={395} duration={820}>
						<path
							d={ink}
							transform="translate(-144 -10)"
							strokeWidth={2.2}
							strokeLinecap="round"
						/>
					</Trace>
					<path
						className="bk-strike"
						data-on={gone.includes(i)}
						pathLength="1"
						d="M-149 -12L-22 -32"
						strokeWidth={2.35}
						strokeLinecap="round"
					/>
				</g>
			))}
			<Pen />
		</>
	);
}

export function Team({
	app,
	access = 'Read only',
	until = 'Until Dec 24',
}: {
	app?: string;
	access?: string;
	until?: string;
}) {
	const edge = 2.5;
	return (
		<>
			<Datum half={216} top={54} />
			<Trace at={140} length={1020} duration={980}>
				<g fill={paper} strokeWidth={edge}>
					<path d="M-216 66Q-204 66 -204 54H204Q204 66 216 66V103Q204 103 204 115H-204Q-204 103 -216 103Z" />
				</g>
				<path d="M-209 72Q-200 70 -198 61H198Q200 70 209 72V97Q200 99 198 108H-198Q-200 99 -209 97Z" />
				{[-195, 195].map((x) => (
					<Screw key={x} x={x} y={84} />
				))}
			</Trace>
			{[-132, 132].map((x) => (
				<g key={x} transform={`translate(${x} 84)`}>
					<Trace at={420} length={185}>
						<g fill={paper}>
							<circle r="22" strokeWidth={edge} />
							<circle r="17" />
							<path d="M-9 0A9 9 0 0 1 9 0V37H-9Z" strokeWidth={edge} />
						</g>
						<path d="M-5 1V37M-9 9H9M-9 13H9" />
					</Trace>
				</g>
			))}
			<Trace at={1080} length={128}>
				<path d="M-104 144C-72 144 -36 159 -9 190" strokeWidth={1.9} />
			</Trace>
			<g transform="translate(-132 146)">
				<Trace at={570} length={490} duration={890}>
					<g strokeWidth={edge} fill={paper}>
						<path
							d={'M-12 41A43 43 0 1 1 12 41L10 49H-10Z' + ring(0, 0, 31)}
							fillRule="evenodd"
						/>
						<path d="M-9 49V179Q0 188 9 179V49ZM9 125H42V138H30V148H44V172H33V163H24V172H9Z" />
						<path d="M-15 47H15V55H-15ZM-12 55H12V62H-12ZM-13 111H13V118H-13Z" />
					</g>
				</Trace>
				<Trace at={990} length={245}>
					<circle r="37" />
					<path d="M-4 63V110M-4 119V178M15 126V171M20 126V160" />
					<path
						d="M4 63V110M4 119V178M-9 67H9M-9 106H9M-13 51H13M24 129H37M24 153H40M24 157H40"
						strokeWidth="1.1"
					/>
				</Trace>
			</g>
			{app && (
				<g transform="translate(-132 146)">
					<g key={app} className="ky-app">
						<circle r="25" fill="#fff" strokeWidth="1.2" />
						<Mark href={'/marks/' + app} size={30} />
					</g>
				</g>
			)}
			<g transform="translate(132 115)">
				<Trace at={720} length={630} duration={860}>
					<g fill={paper} strokeWidth={edge}>
						<path d="M-16 69H16V94L9 101V110L16 117V129L6 139L16 149V163L9 170L16 177V190L0 207L-16 190Z" />
						<path
							d="M-42 9L-19 -12H19L42 9V48L22 69H-22L-42 48ZM-18 9A9 9 0 0 1 -9 0H9A9 9 0 0 1 9 18H-9A9 9 0 0 1 -18 9Z"
							fillRule="evenodd"
						/>
						<path d="M-22 69H22V77H-22Z" />
					</g>
				</Trace>
				<Trace at={1100} length={260}>
					<path d="M-35 12L-16 -5H16L35 12V45L19 62H-19L-35 45ZM-9 78V197M-3 78V203" />
					<path
						d={repeat(4, (i) => `M-21 ${32 + 5 * i}H21`) + 'M2 77V193M16 83H2'}
						strokeWidth="1.2"
					/>
				</Trace>
			</g>
			{/* The hook tips turn up in front of both key bows. */}
			{[-132, 132].map((x) => (
				<g key={x} transform={`translate(${x} 115)`}>
					<Trace at={850} length={115}>
						<g fill={paper} strokeWidth={edge}>
							<path d="M-9 9V-13H9V9Q9 16 0 16T-9 9Z" />
							<circle cy="-12" r="13" />
						</g>
						<path d="M-7 -13Q-6 -19 0 -19M-4 1V11" />
					</Trace>
				</g>
			))}
			<Trace at={1130} length={148}>
				<path
					d="M-104 144C-112 144 -110 154 -92 155Q-56 157 -30 173"
					strokeWidth={1.9}
				/>
			</Trace>
			<g transform="translate(-9 190) rotate(-9)">
				<Trace at={1290} length={598} duration={800}>
					<g fill={paper}>
						<path strokeWidth={edge} d="M-72 6L-43 -21H43L72 6V115H-72Z" />
						<path d="M-65 9L-40 -14H40L65 9V108H-65Z" strokeWidth={1.15} />
						<circle r="10" />
						<circle r="5" />
					</g>
				</Trace>
				<Trace at={1580} length={125}>
					<path d="M-18 -20L0 0Q4 3 2 -3L-12 -21" strokeWidth={2} />
					<path d="M-8 -18L-15 -12M-6 -15L-13 -9M-4 -12L-10 -7" />
					<path d="M-52 61H52" />
					<g
						fontFamily="var(--font-body)"
						stroke="none"
						fill={blue}
						textAnchor="middle"
						fontWeight="600"
					>
						<text y="47" fontSize={access.length > 10 ? 19 : 24}>
							{access}
						</text>
						<text y="88" fontSize="18">
							{until}
						</text>
					</g>
				</Trace>
			</g>
		</>
	);
}

// Single-line pen lettering stays the same on machines without a script font.
const notes = [
	{
		name: 'Brief',
		x: -132,
		y: 149,
		angle: -6,
		outline: 'M-55 -14H55V85Q50 100 32 106H-55Z',
		fold: 'M32 106Q40 101 38 89Q50 92 55 85',
		seam: 'M-55 102H24',
		lettering: 'translate(5 61) skewX(-5) scale(1.13)',
		ink: 'M-32 1L-29 -18M-36 -14C-29 -23 -11 -22 -20 -13Q-23 -10 -30 -9C-8 -12 -17 3 -34 0M-12 -11L-13 0Q-9 -13 -5 -11M-1 -11L-2 0M0 -17L0 -18M2 -5C13 -5 11 -15 5 -10S0 5 12 -2M17 6L18 -11Q19 -23 25 -18M13 -9L23 -10',
	},
	{
		name: 'Login bug',
		x: 0,
		y: 131,
		angle: 3,
		outline: 'M-55 -14H55V117H-55Z',
		seam: 'M-55 113H55',
		lettering: 'translate(0 72) skewX(-5) scale(1.13)',
		ink: 'M-25 -36L-28 -16L-18 -17M-11 -28C-19 -27 -17 -12 -9 -18Q-3 -27 -11 -28ZM8 -28C-3 -31 -8 -9 5 -20L8 -28C6 -23 7 -4 -5 -10M13 -27L12 -17M14 -34V-33M19 -28L18 -17Q28 -37 27 -20L28 -17M-16 0L-18 20C-15 6 -5 5 -9 15Q-11 21 -17 19M-3 9Q-7 29 4 9L4 20M19 9C10 4 3 26 16 17L19 9C18 17 17 32 7 27',
	},
	{
		name: 'Refund',
		x: 131,
		y: 157,
		angle: 6,
		outline: 'M-55 -14H55V114H-32Q-50 110 -55 97Z',
		fold: 'M-55 97Q-46 102 -35 99Q-39 107 -32 114',
		seam: 'M-27 110H55',
		lettering: 'translate(-2 61) skewX(-5) scale(1.06)',
		ink: 'M-35 -13L-33 -32M-38 -30C-21 -42 -17 -24 -34 -24L-24 -13M-21 -18C-10 -17 -13 -28 -19 -22Q-26 -9 -12 -15M-9 -8Q-8 -38 0 -32M-12 -22L-2 -23M1 -23C-2 -8 5 -9 8 -24L8 -13M14 -24L13 -13C20 -30 23 -26 22 -13M36 -22C30 -29 21 -10 31 -14Q36 -15 39 -33L36 -13',
	},
];

const claude = agentLogo('claude');
export function Board({
	chosen,
	claims = [undefined, claude, undefined],
	finished = [false, false, true],
}: {
	// The note to lift, who has each note, and which notes are done.
	chosen?: number;
	claims?: readonly (string | undefined)[];
	finished?: readonly boolean[];
}) {
	const edge = 2.35;
	return (
		<>
			<Datum half={225} top={65} />
			<Trace at={120} length={1450} duration={1250}>
				<g strokeWidth={edge} fill={paper}>
					<path d={box(-225, 65, 450, 265)} />
					<path d={box(-204, 86, 408, 223)} />
				</g>
			</Trace>
			<Trace at={450} length={1430} duration={1050}>
				<path d={box(-219, 71, 438, 253) + box(-210, 80, 420, 235)} />
				<path
					d="M-225 65L-204 86M225 65L204 86M-225 330L-204 309M225 330L204 309"
					strokeWidth={edge}
				/>
				<path
					d={
						repeat(68, (i) => `M${-204 + i * 6} 86l6 -6`) +
						repeat(37, (i) => `M-210 ${92 + i * 6}l6 -6`)
					}
					strokeWidth="1"
				/>
			</Trace>
			<Trace at={650} length={100}>
				{[-150, 150].map((x) => (
					<g key={x} transform={`translate(${x} 65)`}>
						<g fill={paper} strokeWidth={edge}>
							<path
								d={'M-13 0V-10A13 13 0 0 1 13 -10V0Z' + ring(0, -11, 5)}
								fillRule="evenodd"
							/>
						</g>
					</g>
				))}
				<g fill={blue} opacity=".78" strokeWidth=".8">
					<path
						d={
							ring(-104, 112, 1) +
							ring(-160, 114, 1) +
							ring(-116, 274, 1) +
							ring(89, 124, 1) +
							ring(94, 120, 1) +
							ring(151, 113, 1) +
							ring(17, 273, 1)
						}
					/>
				</g>
			</Trace>
			{notes.map(
				({ name, x, y, angle, ink, outline, fold, seam, lettering }, i) => (
					<g key={name} transform={`translate(${x} ${y}) rotate(${angle})`}>
						<g className="nt" data-chosen={chosen === i}>
							<Trace at={730 + i * 195} length={515} duration={810}>
								<g fill={paper} strokeWidth={edge}>
									<path d={outline} />
									{fold && <path d={fold} />}
								</g>
								<path d={seam} strokeWidth="1" />
							</Trace>
							{/* A claimed note keeps its title clear of the agent's pin. */}
							<g
								transform={
									claims[i] && i !== 1
										? 'translate(0 -10) scale(.8)'
										: undefined
								}
							>
								<Trace at={1070 + i * 195} length={172}>
									<g strokeWidth={edge} fill={paper}>
										<circle cy="4" r={claims[i] ? 22 : 9} />
										{claims[i] ? (
											<g fill="#fff">
												<circle r="22" />
												<Mark href={claims[i]} size={30} />
											</g>
										) : (
											<circle r="9" />
										)}
									</g>
									{!claims[i] && <path d="M-4 0Q-4 -4 0 -4" />}
								</Trace>
							</g>
							<Trace at={1290 + i * 195} length={72} duration={700}>
								<g strokeWidth={2.1} strokeLinecap="round">
									<path transform={lettering} d={ink} />
									{finished[i] && (
										<path d="M-17 77L-6 89Q7 69 22 62" strokeWidth={3.7} />
									)}
								</g>
							</Trace>
						</g>
					</g>
				),
			)}
		</>
	);
}

const drawings = {
	apps: [
		Suitcase,
		'A suitcase with a sticker for each connected app: Gmail, Slack, GitHub, Google Calendar, Notion, Stripe and Linear. Its luggage tag says “Any agent”.',
	],
	agents: [
		Agents,
		'Claude, ChatGPT and Cursor signed the visitors’ book. Cursor has signed out.',
	],
	team: [
		Team,
		'Two keys hang on hooks. One has a tag reading “Read only” and “Until Dec 24”.',
	],
	board: [
		Board,
		'A pinboard with an unclaimed brief, a login bug claimed by Claude and a completed refund.',
	],
} as const;

// The case on the directory: every sticker opens that app.
export function SuitcaseLinks({ names }: { names: Record<string, string> }) {
	return (
		<ProductPlate live label={drawings.apps[1]}>
			<Suitcase
				sticker={(app, drawn) => (
					<a
						href={'/integrations/' + app}
						className="sc-tap"
						aria-label={names[app] ?? app}
					>
						<title>{names[app] ?? app}</title>
						{drawn}
					</a>
				)}
			/>
		</ProductPlate>
	);
}

export function ProductDrawing({ product }: { product: Product }) {
	const [Illustration, label] = drawings[product];
	return (
		<ProductPlate label={label}>
			<Illustration />
		</ProductPlate>
	);
}
