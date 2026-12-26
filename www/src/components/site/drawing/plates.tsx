import { Insignia } from '../shell/marks';
import type { Product } from '../shell/products';
import { Drawing, Trace } from './drawing';

function repeat(n: number, fn: (i: number) => string) {
	return Array.from({ length: n }, (_, i) => fn(i)).join(' ');
}

function Datum({
	width = 240,
	top = 40,
	bottom = 340,
}: {
	width?: number;
	top?: number;
	bottom?: number;
}) {
	return (
		<Trace at={2620} duration={580} length={635}>
			<g strokeWidth=".8" opacity=".62">
				<path
					strokeDasharray="12 4 2 4"
					d={`M0 4V385M${-width - 45} ${top}H${width + 45}M${-width - 45} ${bottom}H${width + 45}`}
				/>
				<path
					d={`M${-width - 20} ${bottom + 22}H${width + 20}M${-width - 22} ${top - 15}V${bottom + 12}`}
				/>
				{[-width, width].map((x) => (
					<path key={x} d={`M${x} ${top - 20}V${bottom + 36}m-6 -8l12 -12`} />
				))}
				{[top, bottom].map((y) => (
					<path key={y} d={`M${-width - 28} ${y + 6}l12 -12`} />
				))}
			</g>
		</Trace>
	);
}

function Apps() {
	return (
		<>
			<Trace at={0} length={585} duration={1000}>
				<path d="M-292 146H292M-292 246H292M-275 142H275M-275 250H275" />
				<path opacity=".45" strokeDasharray="14 5 2 5" d="M-310 196H310" />
			</Trace>
			<Trace at={680} length={120}>
				<path d="M-254 133V92H-177M177 92H254V133M-254 259V300H-177M177 300H254V259M-159 92H-122M159 92H122M-159 300H-122M159 300H122" />
			</Trace>
			{['github', 'gmail', 'slack', 'linear', 'stripe', 'notion'].map(
				(app, i) => (
					<g key={app} transform={`translate(${i * 96 - 240} 196)`}>
						<Trace at={760 + i * 230} length={66}>
							<path d="M0 -81V-39M0 39V81M-5 -55l10 -10M-5 65l10 -10" />
							<path strokeWidth=".7" strokeDasharray="3 3" d="M0 -39V39" />
						</Trace>
						<g
							className="as-tone"
							style={{ animationDelay: 1150 + i * 245 + 'ms' }}
							transform="translate(-28 -28) scale(1.75)"
							stroke="none"
						>
							<Insignia app={app} />
						</g>
					</g>
				),
			)}
			<Trace at={2540} length={505}>
				<path d="M-252 114H252M-252 277H252M-116 108l-12 12M116 108l-12 12M-116 271l-12 12M116 271l-12 12" />
				<path
					opacity=".6"
					d={repeat(
						49,
						(i) =>
							`M${i * 10 - 240} 114v${i % 4 ? 3 : 7}M${i * 10 - 240} 277v${i % 4 ? -3 : -7}`,
					)}
				/>
			</Trace>
			<g className="as-tone" opacity=".08" fill="currentColor">
				<path d="M-275 142h550v4h-550ZM-275 246h550v4h-550Z" />
			</g>
		</>
	);
}

function Agents() {
	return (
		<>
			<Trace at={0} length={620}>
				<path
					d="M-302 339H302M-306 332H306M-268 343H268M-290 311H-51V332M290 311H51V332M-290 316H-51M290 316H51"
					strokeWidth="2"
				/>
				<path
					d={repeat(
						18,
						(i) => `M${-272 + i * 12} 317l-12 14M${272 - i * 12} 317l-12 14`,
					)}
				/>
			</Trace>
			{[-1, 1].map((s) => (
				<g key={s} transform={`scale(${s} 1)`}>
					<Trace at={360} length={345}>
						<path
							strokeWidth="2.1"
							d="M186 310V187L172 164H211L197 187V310M181 309V283H202V309M179 288H204M182 187H200M178 180H204M187 237Q187 173 113 164M196 237Q197 173 275 164"
						/>
						<path d="M191 284V185M164 184L180 198M223 181L203 198M92 164V310M261 164V310M250 164V310M110 287H156V263H110ZM114 287V310M153 287V310M105 290H161M118 267H148M118 272H148M118 277H148" />
					</Trace>
					<Trace at={870} length={510}>
						<path
							strokeWidth="2"
							d="M63 160H296V164H63ZM53 129L191 153L295 133V138L191 158L53 134ZM64 136V160M295 138V160"
						/>
						<path
							d={repeat(
								14,
								(i) =>
									`M${66 + i * 16} 160l8 ${i < 8 ? -22 + 2.7 * i : -3 - 3 * (i - 8)}l8 ${i < 8 ? 22 - 2.7 * i : 3 + 3 * (i - 8)}`,
							)}
						/>
					</Trace>
				</g>
			))}
			{[-31, 31].map((x, i) => (
				<g key={x} transform={`translate(${x} ${i ? 0 : 38})`}>
					<Trace at={1100 + i * 130} length={600} duration={820}>
						<path
							strokeWidth="2.5"
							d={`M-6 ${331 - (i ? 0 : 38)}V41H6V${i ? 332 : 294}M-10 46H10V40H-10ZM-13 108H13V101H-13ZM-6 42Q0 20 6 42`}
						/>
						<path
							d={
								`M-18 ${i ? 330 : 293}V96H-8V${i ? 330 : 293}` +
								repeat(i ? 22 : 19, (k) => `M-18 ${103 + 10 * k}h10`)
							}
						/>
					</Trace>
					<g
						transform={`translate(0 68) scale(${i ? 1 : -1} 1) rotate(${i ? -26 : 0})`}
					>
						<Trace at={1640 + i * 160} length={260}>
							<path
								fill="var(--background)"
								d="M-8 0A8 8 0 0 1 0 -8L96 -10V10L0 8A8 8 0 0 1 -8 0Z"
								strokeWidth="2.5"
							/>
							<path d="M60 -9V9M67 -9V9M76 -9V9M83 -9V9" strokeWidth="3" />
							<circle r="4" />
							<circle cy="18" r="10" />
							<circle cy="18" r="6" />
						</Trace>
					</g>
				</g>
			))}
			{[-140, 140].map((x, i) => (
				<g key={x} transform={`translate(${x} 182)`}>
					<Trace at={2140} length={200}>
						<path
							d="M-16 -18V0M16 -18V0M-21 0H21V41H-21Z"
							strokeWidth="2"
							fill="currentColor"
						/>
						<text
							y="30"
							textAnchor="middle"
							stroke="none"
							fontSize="26"
							fill="var(--background)"
						>
							0{i + 1}
						</text>
					</Trace>
				</g>
			))}
			<Datum width={295} top={131} bottom={332} />
		</>
	);
}

function Team() {
	return (
		<>
			<Trace at={0} length={620} duration={1100}>
				{[88, 84, 78].map((r) => (
					<circle key={r} cy="105" r={r} strokeWidth={r === 84 ? 1 : 2.5} />
				))}
				<path d="M-85 88Q-70 31 -18 23M-85 96Q-65 35 -8 25" />
			</Trace>
			{[-58, 0, 58].map((a, i) => (
				<g key={a} transform={`translate(0 105) rotate(${a}) translate(0 97)`}>
					<Trace at={540 + i * 210} length={330} duration={880}>
						<path
							strokeWidth="2.6"
							fill="var(--background)"
							fillRule="evenodd"
							d="M-9 30A35 35 0 1 1 9 30L8 39H-8ZM-5 -13A5 5 0 1 0 5 -13A5 5 0 1 0 -5 -13"
						/>
						<circle r="29" cy="-3" />
						<path d="M-20 12Q0 23 20 12M-16 -20L-22 -12M16 -20L22 -12M-13 36H13V42H-13ZM-11 43H11V48H-11Z" />
					</Trace>
					<Trace at={1130 + i * 130} length={256}>
						<path
							d="M-8 48V148Q0 156 8 148V48M-4 49V148M4 49V148M-12 101H12V106H-12Z"
							strokeWidth="2.3"
						/>
						<path
							fill="var(--background)"
							strokeWidth="2.4"
							d={
								[
									'M8 110H38V123H27V130H38V144H8Z',
									'M8 110H38V116H30V124H38V132H23V144H8Z',
									'M8 110H22V120H30V110H38V144H8Z',
								][i]
							}
						/>
						<path d="M14 111V142M18 111V142M8 136H21M8 115H20M-9 55H9M-9 94H9" />
					</Trace>
					<Trace at={2120} length={140}>
						<path
							d="M0 -14V-30Q0 -53 6 -53Q13 -53 13 -32V-26"
							strokeWidth="3"
						/>
						<text
							y="9"
							fontSize="16"
							textAnchor="middle"
							stroke="none"
							fill="currentColor"
						>
							0{i + 1}
						</text>
					</Trace>
					<g className="as-tone" fill="currentColor" opacity=".14">
						<path d="M-8 49H0V148H-8ZM8 111H17V144H8Z" />
					</g>
				</g>
			))}
			<Datum width={220} top={18} bottom={355} />
			<Trace at={2610} length={420}>
				<path
					strokeDasharray="8 4 2 4"
					d="M-269 105H269M-108 37L245 258M108 37L-245 258M-172 214A200 200 0 0 0 172 214"
					opacity=".6"
				/>
			</Trace>
		</>
	);
}

function Board() {
	return (
		<>
			<Trace at={0} duration={900} length={620}>
				<path
					strokeWidth="2"
					d="M-296 29H296M-296 34H296M-296 53H296M-296 58H296M-179 58V110H-170V58M179 58V110H170V58"
				/>
				<path d={repeat(23, (i) => `M${i * 25 - 288} 53l12.5 -19l12.5 19`)} />
			</Trace>
			<Trace at={580} duration={990} length={1580}>
				<path
					d="M-240 110H240V320H-240ZM-234 116H234V314H-234Z"
					strokeWidth="2.6"
				/>
				<path d="M-234 170H234M-234 166H234M-220 128H-208M208 128H220" />
			</Trace>
			<Trace at={1230} length={280}>
				<g transform="translate(0 83)">
					<circle r="42" fill="var(--background)" strokeWidth="3" />
					<circle r="37" />
					{Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
						<path
							key={a}
							transform={`rotate(${a})`}
							d="M0 -36V-29"
							strokeWidth="2"
						/>
					))}
					<path d="M-16 -10L0 0L22 -15" strokeWidth="3" />
					<circle r="3" />
				</g>
			</Trace>
			<g
				fontFamily="var(--font-code)"
				className="as-tone"
				style={{ animationDelay: '1750ms' }}
				fill="currentColor"
				stroke="none"
				textAnchor="middle"
				fontSize="21"
				letterSpacing="5"
			>
				<text y="155">DEPARTURES</text>
			</g>
			{[
				'01  REVIEW     CLAIMED',
				'02  TEST       BLOCKED',
				'03  RELEASE    READY  ',
			].map((row, i) => (
				<g key={row} transform={`translate(-218 ${181 + i * 44})`}>
					<Trace at={1540 + i * 245} length={440} duration={580}>
						<path d={repeat(22, (k) => `M${k * 20} 0h17v33h-17Z`)} />
						<path d="M0 16H437" opacity=".45" />
					</Trace>
					<g
						className="as-tone"
						fill="currentColor"
						stroke="none"
						opacity=".095"
					>
						<path d="M0 1H437V16H0Z" />
					</g>
					<text
						className="as-tone"
						fontFamily="var(--font-code)"
						fill="currentColor"
						stroke="none"
						fontSize="18"
						textAnchor="middle"
						y="23"
						x={repeat(22, (k) => String(k * 20 + 8.5))}
						xmlSpace="preserve"
						style={{ whiteSpace: 'pre', animationDelay: 2020 + i * 220 + 'ms' }}
					>
						{row}
					</text>
				</g>
			))}
			<Datum top={110} bottom={320} />
		</>
	);
}

const plates = { apps: Apps, agents: Agents, team: Team, board: Board };
const descriptions = {
	apps: 'App marks on a measured baseline',
	agents: 'Two platforms with semaphore signals',
	team: 'Three individually cut keys on a shared ring',
	board: 'Station departures board showing example tasks',
};
export function PlateFace({ product }: { product: Product }) {
	const Illustration = plates[product];
	return (
		<svg
			className="as-draft as-plate"
			role="img"
			aria-label={descriptions[product]}
			viewBox="-320 0 640 390"
		>
			<Illustration />
		</svg>
	);
}

export function Plate({ product }: { product: Product }) {
	return (
		<Drawing>
			<PlateFace product={product} />
		</Drawing>
	);
}
