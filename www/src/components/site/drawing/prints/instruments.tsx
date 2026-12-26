import type { Cut } from '../line';
import {
	blue,
	box,
	Measure,
	Move,
	paper,
	polar,
	repeat,
	ring,
	ticks,
} from '../line';

export function Switchboard({ small }: Cut) {
	const n = small ? 5 : 9;
	return (
		<>
			{!small && <Measure x={73} x2={567} y={54} y2={339} />}
			<path
				d="M73 288V54H567V288L603 328V339H37V328ZM37 328H603M74 288H567M73 64H567M83 64V288M557 64V288M81 278H560"
				fill={paper}
				strokeWidth="3"
			/>
			{[94, 326].map((x) => (
				<g key={x} transform={`translate(${x} 76)`}>
					<path d={box(0, 0, 220, 192) + box(5, 5, 210, 182)} strokeWidth="2" />
					{[32, 86, 140].map((y) => (
						<g key={y} transform={`translate(0 ${y})`}>
							<path
								d={repeat(n, (i) =>
									ring(22 + (i * 176) / (n - 1), 0, small ? 12 : 8),
								)}
								strokeWidth="2"
							/>
							<path
								d={repeat(n, (i) =>
									ring(22 + (i * 176) / (n - 1), 0, small ? 6 : 4),
								)}
								fill={blue}
							/>
							{!small && (
								<path
									d={repeat(
										n,
										(i) =>
											ring(22 + i * 22, 18, 3) + box(14 + i * 22, 24, 16, 7),
									)}
								/>
							)}
						</g>
					))}
				</g>
			))}
			{!small && (
				<>
					<path
						d={
							repeat(24, (i) => `M${78 + 20 * i} 58h11M${78 + 20 * i} 284h11`) +
							repeat(
								17,
								(i) => ring(78, 78 + 11 * i, 2) + ring(562, 78 + 11 * i, 2),
							) +
							repeat(10, (i) => `M${70 + 49 * i} 293l-9 29`)
						}
						strokeWidth=".95"
					/>
					<path
						d="M63 287V45H577V287M58 285V39H582V285M39 333H602M313 67V277M321 67V277M85 273H554"
						strokeWidth="1.6"
					/>
				</>
			)}
			<path
				d={repeat(10, (i) => `M${79 + i * 49} 290l-5 36m6 -7h31l2 -19h-31Z`)}
				fill={blue}
				fillOpacity=".1"
			/>
			{!small && (
				<path
					d={repeat(
						10,
						(i) =>
							ring(90 + i * 49, 310, 4) +
							ring(102 + i * 49, 310, 4) +
							box(86 + i * 49, 294, 20, 3),
					)}
					fill={blue}
				/>
			)}
			{[
				[116, 162, 144],
				[392, 216, 291],
				[524, 108, 438],
				[204, 216, 240],
			].map(([x, y, end]) => (
				<g key={x}>
					<path
						d={`M${x} ${y}C${x} 275 ${end} 230 ${end} 296`}
						strokeWidth="7"
					/>
					<path
						d={`M${x} ${y}C${x} 275 ${end} 230 ${end} 296`}
						stroke={paper}
						strokeWidth="2"
					/>
					<path d={box(x - 6, y - 4, 12, 25) + ring(x, y, 7)} fill={blue} />
				</g>
			))}
			<path d="M340 296C340 237 248 247 248 144" strokeWidth="8" />
			<Move from="translateY(17px)">
				<path
					fill={paper}
					strokeWidth="3"
					d="M245 111V99H251V111L256 115V145H240V115ZM240 121H256M240 137H256"
				/>
				<circle cx="248" cy="108" r="5" fill={blue} />
			</Move>
		</>
	);
}

export function Balance({ small }: Cut) {
	return (
		<>
			{!small && <Measure x={131} x2={509} y={103} y2={342} />}
			<path
				d="M200 342V332H223L260 315H279L300 300V277H310V118L299 104L320 52L341 104L330 118V277H340V300L361 315H380L417 332H440V342ZM221 332H414M260 315H380M300 300H340M300 277H340M315 119V276"
				strokeWidth="3"
				fill={paper}
			/>
			<path
				d="M321 122H326V276H321ZM305 280H335V291H305ZM246 329L266 320H374L394 329Z"
				fill={blue}
				fillOpacity=".38"
			/>
			<path
				d="M273 63Q320 33 367 63L358 77Q320 55 282 77Z"
				fill={paper}
				strokeWidth="2"
			/>
			{!small && <path d={ticks(320, 133, 82, 31, -30, 2)} />}
			<g transform="translate(320 103)">
				<Move from="rotate(-7deg)">
					<path
						d="M-189 0L-8 -14L0 -56L8 -14L189 0L14 13H-14ZM-155 0L-18 -6V6ZM155 0L18 -6V6Z"
						fill={paper}
						fillRule="evenodd"
						strokeWidth="3"
					/>
					<path fill={blue} d="M-9 0L0 -54L9 0Z" />
					<circle r="11" fill={paper} strokeWidth="3" />
					<circle r="5" fill={blue} />
					{[-189, 189].map((x) => (
						<g key={x} transform={`translate(${x} 0)`}>
							<Move from="rotate(7deg)">
								{!small && (
									<>
										<path
											d="M-87 155L-4 29L-52 155M87 155L4 29L52 155M-5 17H5V26H-5ZM-8 28H8M-9 32H9M-2 31V155"
											strokeWidth="1.2"
										/>
										<path d={repeat(14, (i) => ring(0, 40 + i * 8, 2.6))} />
										<path
											d="M-31 156V146H-27V129H-11V146H-6V156ZM7 156V147H13V137H25V147H31V156ZM-23 129V123H-16V129"
											fill={blue}
											fillOpacity=".2"
											strokeWidth="2"
										/>
									</>
								)}
								<path
									d="M-91 156L0 12L91 156M0 12V156M-4 10L0 16L4 10V0H-4Z"
									strokeWidth="2"
								/>
								<circle r="7" fill={paper} strokeWidth="3" />
								<path
									d="M-95 156H95Q74 190 0 190Q-74 190 -95 156Z"
									fill={paper}
									strokeWidth="3"
								/>
								<path
									d="M-87 163H87Q0 198 -87 163Z"
									fill={blue}
									fillOpacity=".22"
								/>
								{!small && (
									<path d={repeat(9, (i) => `M${i * 12 - 48} 166l6 13`)} />
								)}
							</Move>
						</g>
					))}
				</Move>
			</g>
			{!small && (
				<>
					<path
						d={
							repeat(21, (i) => `M${215 + i * 10} 334l7 7`) +
							repeat(20, (i) => `M308 ${147 + i * 6}h-4M332 ${147 + i * 6}h4`) +
							repeat(6, (i) => `M${268 + i * 19} 298l-15 13`)
						}
						strokeWidth="1.1"
					/>
					<path
						d="M299 298Q275 295 253 325M341 298Q365 295 387 325M214 342V353H250V342M390 342V353H426V342M302 144H338M302 140H338M306 147H334M304 138L294 115M336 138L346 115M320 128V275M289 311H351M294 307H346"
						strokeWidth="2"
					/>
					<path
						d="M42 295H254M386 295H598M131 45V332M509 45V332M96 79H544"
						strokeDasharray="11 4 2 4"
						opacity=".48"
					/>
				</>
			)}
			<path d="M96 342H544M165 348H475" />
		</>
	);
}

export function Sextant({ small }: Cut) {
	return (
		<>
			{!small && (
				<>
					<Measure x={142} x2={498} y={48} y2={342} />
					<path
						strokeDasharray="12 4 2 4"
						d="M36 152H620M320 51L50 16M320 51L190 152M320 51L141 346"
					/>
				</>
			)}
			<path
				d="M320 51L123 280A302 302 0 0 0 517 280L320 51ZM320 81L196 225Q320 282 444 225ZM184 238L155 272Q320 383 485 272L456 238Q320 303 184 238Z"
				fill={blue}
				fillOpacity=".12"
				fillRule="evenodd"
				strokeWidth="3.5"
			/>
			<path
				d="M131 271A290 290 0 0 0 509 271M148 261A271 271 0 0 0 492 261M216 245L325 105L429 244M320 102V263"
				strokeWidth="2.2"
			/>
			<path
				d={ticks(320, 51, 300, small ? 25 : 81, 140, small ? 80 / 24 : 1)}
				strokeWidth={small ? 2.5 : 1.3}
			/>
			<path
				d="M160 122H180L211 176H188ZM175 147L161 158L185 194H207V179M349 130H443V173H349ZM443 135H492V167H443ZM492 130H509V172H492ZM509 138H549V164H509ZM549 131H558V171H549ZM402 173V193H423V173"
				fill={paper}
				strokeWidth="3"
			/>
			<path
				d="M363 131V172M434 131V172M457 136V167M510 144H548M165 127L191 170"
				strokeWidth="3"
			/>
			{!small && (
				<path
					d={
						ticks(320, 51, 286, 41, 140, 2) +
						repeat(14, (i) => `M${374 + 4 * i} 133v9m-3 18v12`) +
						repeat(13, (i) =>
							ring(254 + 11 * i, 266 - Math.pow(i - 6, 2) * 0.31, 2),
						) +
						repeat(4, (i) => `M${220 + i * 12} 180l-14 -56h7l14 56Z`)
					}
				/>
			)}
			<g transform="translate(320 51)">
				<Move from="rotate(23deg)">
					<g transform="rotate(-14)">
						<path
							d="M-10 0H10L16 262H27V293H-27V262H-16ZM-4 40H4L7 243H-7Z"
							strokeWidth="3"
							fill={paper}
							fillRule="evenodd"
						/>
						<path
							d="M-19 269H19V287H-19ZM0 260V299M-34 302H35V315H-34Z"
							fill={paper}
							strokeWidth="2.5"
						/>
						<path
							d={repeat(12, (i) => `M${-28 + i * 5} 303v11`)}
							strokeWidth="2"
						/>
					</g>
					<circle r="19" fill={paper} strokeWidth="3" />
					<circle r="9" fill={blue} />
					<path d="M-30 -14H30V-6H-30Z" fill={paper} strokeWidth="2" />
				</Move>
			</g>
		</>
	);
}

// Axonometric disassembly. The bezel, minute ring and bowl share an axis.
export function Chronometer({ small }: Cut) {
	return (
		<>
			{!small && (
				<>
					<Measure x={140} x2={500} y={81} y2={325} />
					<path
						d="M140 81V246M500 81V246M105 165H535"
						strokeDasharray="8 4 1 4"
						opacity=".6"
					/>
				</>
			)}
			<path
				d="M146 221V267C146 356 494 356 494 267V221M158 252V275C170 344 470 344 482 275V252"
				strokeWidth="3"
			/>
			<path
				d={repeat(small ? 14 : 38, (i) => {
					const a = (Math.PI * (i + 1)) / (small ? 15 : 39);
					return `M${+(320 + 174 * Math.cos(a)).toFixed(2)} ${+(232 + 65 * Math.sin(a)).toFixed(2)}v31`;
				})}
			/>
			<ellipse cx="320" cy="222" rx="217" ry="81" strokeWidth="3" />
			<ellipse cx="320" cy="225" rx="226" ry="86" strokeWidth="2" />
			<path
				d="M56 211H147V232H56ZM493 211H584V232H493ZM81 200H98V243H81ZM542 200H559V243H542Z"
				fill={paper}
				strokeWidth="2.5"
			/>
			<ellipse
				cx="320"
				cy="221"
				rx="174"
				ry="69"
				fill={paper}
				strokeWidth="3"
			/>
			{!small && (
				<path
					d={
						repeat(12, (i) => `M${60 + i * 6} 212v18M${508 + i * 6} 212v18`) +
						repeat(6, (i) => `M145 ${210 + i * 4}q170 124 350 0`)
					}
					strokeWidth="1.1"
				/>
			)}
			<g transform="translate(320 170) scale(1 .47)">
				<circle r="180" fill={paper} strokeWidth="5" />
				<circle r="166" strokeWidth="3" />
				<path d={ticks(0, 0, 164, small ? 12 : 60)} strokeWidth="3" />
				{!small && (
					<path
						d={
							repeat(
								12,
								(i) =>
									`M${polar(0, 0, 142, i * 30)}L${polar(0, 0, 122, i * 30)}`,
							) +
							ring(0, 74, 42) +
							ring(0, 74, 39) +
							ring(0, 0, 148) +
							ticks(0, 0, 120, 48) +
							ticks(0, 74, 38, 24) +
							'M0 74L18 48M-37 -89Q0 -113 37 -89L0 -57Z'
						}
						strokeWidth="3"
					/>
				)}
				<Move from="rotate(-53deg)">
					<path d="M-20 12L110 -91L-8 22Z" fill={blue} />
				</Move>
				<path d="M8 10L-88 -57L-7 12Z" fill={blue} />
				<circle r="10" fill={paper} strokeWidth="4" />
			</g>
			<g transform="translate(320 82) scale(1 .35)">
				<path
					d={ring(0, 0, 181) + ring(0, 0, 161)}
					fillRule="evenodd"
					fill={paper}
					strokeWidth="5"
				/>
				{!small && (
					<path
						d={
							ring(0, 0, 174) +
							repeat(12, (i) => {
								const [x, y] = polar(0, 0, 168, i * 30)
									.split(' ')
									.map(Number);
								return ring(x, y, 4);
							})
						}
						strokeWidth="2"
					/>
				)}
			</g>
		</>
	);
}
