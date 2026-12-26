import type { Cut } from '../line';
import {
	blue,
	box,
	Measure,
	Move,
	Person,
	paper,
	polar,
	repeat,
	ring,
	ticks,
} from '../line';

// Plan of a stern-coxed sweep eight. Each pin is fixed to its rigger.
export function Eight({ small }: Cut) {
	return (
		<>
			{!small && (
				<>
					<Measure x={36} x2={604} y={65} y2={325} />
					<path
						d="M8 195H632M80 145H556M80 245H556"
						opacity=".6"
						strokeDasharray="10 3 1 3"
					/>
					<path
						d={repeat(
							10,
							(i) =>
								`M${20 + i * 42} ${130 - (i % 3) * 13}h63m-25 ${130 + (i % 3) * 26}h90`,
						)}
						opacity=".55"
					/>
				</>
			)}
			<path
				d="M26 195Q91 171 276 172Q538 171 614 195Q538 219 276 218Q91 219 26 195ZM69 195L147 181H486L555 195L486 209H147Z"
				fill={blue}
				fillOpacity=".12"
				fillRule="evenodd"
				strokeWidth="2.8"
			/>
			<path d="M40 195H106M510 195H606M93 187Q112 195 93 203M124 180V210M490 178V212" />
			<path d="M129 188L113 183L108 190V201L113 207L129 201Z" fill={blue} />
			<circle cx="119" cy="195" r="7" fill={paper} strokeWidth="2" />
			{Array.from({ length: 8 }, (_, i) => 145 + i * 46).map((x, i) => (
				<g key={x} transform={`translate(${x} 195) scale(1 ${i % 2 ? -1 : 1})`}>
					<path
						d="M-17 -21L4 -43L24 -21ZM-10 -20L4 -37L15 -20"
						strokeWidth="2"
					/>
					{!small && (
						<path d="M-10 -14V14M20 -14V14M-8 -7H22M-8 7H22M40 -20V20" />
					)}
					<path d="M3 -12L18 -10L26 -5V5L18 10L3 12Z" fill={blue} />
					<circle cx="13" r="7" fill={paper} strokeWidth="2" />
					<g transform="translate(4 -43)">
						<Move from="rotate(-27deg)">
							<path d="M-8 46L17 -76" strokeWidth="3.5" />
							<path fill={blue} d="M15 -68L13 -94L27 -91L21 -71Z" />
						</Move>
						<circle r="4" fill={paper} strokeWidth="2" />
					</g>
				</g>
			))}
		</>
	);
}

export function Tower({ small }: Cut) {
	return (
		<>
			{!small && (
				<>
					<Measure x={123} x2={426} y={110} y2={336} axis={274} />
					<path
						d={
							'M10 312H625M8 329H628M19 312V289H131L176 312M386 312V271H513V312M397 271L439 241H565L601 271H513L477 241M513 271H601V312' +
							repeat(14, (i) => box(399 + i * 14, 281, 8, 22))
						}
						opacity=".64"
					/>
					<path
						d={
							'M15 336L65 372H600L625 336M255 336L230 372M299 336L329 372' +
							repeat(3, (i) => `M${33 + i * 8} ${349 + i * 9}H${615 - i * 6}`)
						}
						opacity=".55"
					/>
				</>
			)}
			{!small && (
				<>
					<path
						d={
							repeat(
								13,
								(i) => `M${400 + i * 14} 271l38 -28M${400 + i * 14} 287v25`,
							) +
							repeat(13, (i) => `M${i * 13 + 15} 291v19`) +
							repeat(6, (i) => `M${i * 61 + 29} 314l-35 45`)
						}
						strokeWidth="1"
						opacity=".5"
					/>
					<path
						d="M12 296H172M12 301H172M101 291V242M87 246H115M93 253H109M101 260L61 289M525 243V226H539V245M575 264V238M568 240H582M99 301H580M447 302L512 302M457 311H491M431 320H608"
						opacity=".7"
					/>
				</>
			)}
			<path
				d="M228 336V245L173 216H377L320 245V336ZM228 245H320M215 240H333M243 247V336M303 247V336M213 336H335"
				fill={paper}
				strokeWidth="3"
			/>
			<path
				d={repeat(
					small ? 6 : 13,
					(i) => `M246 ${251 + i * (small ? 13 : 6)}h54`,
				)}
				strokeWidth="1.6"
			/>
			<path
				d="M111 206H437V218H111ZM150 205V181L123 110H426L399 181V205ZM112 109L163 86H387L438 109ZM128 110V119H422V110Z"
				fill={paper}
				strokeWidth="3"
			/>
			<path d="M131 121H418L397 177H152Z" fill={blue} fillOpacity=".13" />
			<path
				d={repeat(9, (i) => `M${131 + i * 36} 120L${152 + i * 30.5} 178`)}
				strokeWidth="3"
			/>
			<path
				d="M150 181H399M150 188H399M107 188H441M107 194H441M155 102H394M210 86V64H338V86M236 63V48M314 64V40M222 49H250M296 45H333M353 86V32M349 52H357"
				strokeWidth="2"
			/>
			{!small && (
				<>
					<path
						d={
							repeat(24, (i) => `M${114 + i * 14} 188v18`) +
							repeat(10, (i) => `M${196 + i * 16} 180l8 7h-14Z`)
						}
					/>
					<path
						d={
							repeat(27, (i) => `M${170 + i * 8} 88l-13 13`) +
							repeat(17, (i) => `M${181 + i * 11} 219l${(8 - i) * 5} 18`) +
							repeat(12, (i) => `M${155 + i * 21} 122l-16 39`)
						}
						strokeWidth="1.05"
						opacity=".66"
					/>
					<path
						d="M144 166H404M145 172H402M161 128H215L221 137H170ZM276 126H300V152H276ZM225 88V67H312V88M275 82H300M188 91H209M238 63L251 86M314 63L305 86M110 211H435"
						strokeWidth="1.4"
					/>
					<path
						d={
							repeat(6, (i) => box(158 + i * 42, 168, 19, 12)) +
							repeat(13, (i) => `M${212 + i * 10} 66v19`)
						}
						fill={blue}
						fillOpacity=".28"
					/>
					<Person x={222} y={178} />
					<Person x={328} y={178} s={1.12} />
					<Person x={383} y={336} s={0.85} />
					<Person x={402} y={337} />
				</>
			)}
			<path d="M273 63V29M244 30H302M249 35H298" strokeWidth="3" />
			<Move from="translate(-60px,40px)">
				<path
					d="M458 135L478 137L494 149L571 127Q597 122 603 130Q596 139 566 145L530 154L503 186L487 190L502 160L477 163ZM527 143L497 119L508 115L553 132"
					fill={paper}
					strokeWidth="2.6"
				/>
				<path
					d={repeat(10, (i) => ring(532 + i * 5, 144 - i * 1.25, 1.5))}
					fill={blue}
				/>
			</Move>
		</>
	);
}

export function Catalogue({ small }: Cut) {
	return (
		<>
			{!small && (
				<>
					<Measure x={144} x2={504} y={58} y2={300} />
					<path
						d="M33 310L548 43M39 340L554 73M43 372L564 102"
						strokeDasharray="8 4 2 4"
						opacity=".38"
					/>
				</>
			)}
			<g transform="matrix(1 .14 0 1 118 79)">
				<path
					d="M0 0L96 -52H456V166L360 218H0ZM0 0H360L456 -52M360 0V218M0 8H360L456 -44M0 209H360L456 157M0 214H360L456 162"
					fill={paper}
					strokeWidth="3"
				/>
				<path
					d={
						'M368 8L448 -36V151L368 195Z' +
						repeat(
							small ? 6 : 17,
							(i) => `M371 ${12 + i * (small ? 29 : 10)}l74 -40`,
						)
					}
					opacity=".54"
				/>
				{[0, 1, 2].flatMap((row) =>
					[0, 1, 2].map((col) => {
						const x = 8 + 115 * col,
							y = 14 + 64 * row;
						return (
							<g key={x + '-' + y} transform={`translate(${x} ${y})`}>
								<path d={box(0, 0, 112, 61)} strokeWidth="2" />
								{row === 1 && col === 1 ? (
									<path d={box(0, 0, 112, 61)} fill={blue} />
								) : (
									<>
										<path
											d={
												box(26, 10, 60, 21) +
												box(35, 37, 42, 6) +
												ring(56, 52, 3)
											}
											strokeWidth="2.2"
										/>
										{!small && (
											<path d="M30 14H82V27H30ZM35 20H65M39 40H73M8 8H12M100 8H104" />
										)}
									</>
								)}
							</g>
						);
					}),
				)}
				<g transform="translate(123 78)">
					<path
						d="M0 0L-94 51V112L0 61M112 0L18 51V112L112 61"
						fill={paper}
						strokeWidth="2.6"
					/>
					<path d="M3 4L-88 54H15L106 4Z" fill={blue} fillOpacity=".19" />
					<path
						d={repeat(
							small ? 5 : 15,
							(i) =>
								`M${-9 - i * (small ? 15 : 5)} ${9 + i * (small ? 8 : 2.7)}h100v-8h-100Z`,
						)}
						fill={paper}
						strokeWidth="1.5"
					/>
					<Move from="translateY(42px)">
						<path
							d="M-56 50V-22H-40V-31H-6V-22H44V50Z"
							fill={paper}
							strokeWidth="2.5"
						/>
						<path
							d="M-44 -9H31M-44 -3H12M-44 11H31M-44 17H31M-44 23H19M-44 29H30M-44 35H2"
							strokeWidth="1.6"
						/>
					</Move>
					<path
						d="M-94 51H18V112H-94ZM18 51L112 0V61L18 112Z"
						fill={paper}
						strokeWidth="3"
					/>
					<path
						d={box(-67, 61, 58, 21) + box(-59, 88, 42, 6) + ring(-38, 103, 3)}
						strokeWidth="2"
					/>
				</g>
			</g>
		</>
	);
}

export function Press({ small }: Cut) {
	return (
		<>
			{!small && <Measure x={81} x2={559} y={71} y2={328} />}
			<path
				d="M69 330H156L171 295H469L484 330H571V320L550 309V269H90V309L69 320ZM91 280H549M84 318H155M485 318H562"
				fill={paper}
				strokeWidth="3"
			/>
			<path
				d="M30 246H612V257H30ZM72 262H570V271H72Z"
				fill={paper}
				strokeWidth="3"
			/>
			<path
				d={repeat(small ? 13 : 26, (i) =>
					ring(82 + i * (small ? 37 : 19), 263, 5),
				)}
				fill={blue}
				fillOpacity=".3"
			/>
			<path
				d="M35 87L198 169V181L35 99ZM605 97L431 177V190L605 109ZM72 120V245H91L132 144M570 126V245H550L517 150M37 78L203 161M601 88L426 170"
				strokeWidth="2.5"
			/>
			<path
				d={
					ring(320, 149, 89) +
					ring(320, 149, 78) +
					ring(320, 149, 71) +
					ring(320, 149, 15)
				}
				fill={paper}
				strokeWidth="2.8"
			/>
			{[166, 208, 432, 474].map((x) => (
				<g key={x}>
					<path
						d={ring(x, 217, 21) + ring(x, 217, 16) + ring(x, 217, 5)}
						strokeWidth="2"
					/>
					<path d={ring(x, 217, 15)} fill={blue} opacity=".19" />
				</g>
			))}
			<path
				d={
					ring(188, 181, 21) +
					ring(452, 181, 21) +
					ring(188, 181, 6) +
					ring(452, 181, 6)
				}
				fill={paper}
				strokeWidth="2.5"
			/>
			<Move from="translate(320px,149px) rotate(-95deg) translate(-320px,-149px)">
				<path
					d={repeat(
						8,
						(i) =>
							`M${polar(320, 149, 16, i * 45 - 12)}L${polar(320, 149, 71, i * 45 - 3)}L${polar(320, 149, 71, i * 45 + 3)}L${polar(320, 149, 16, i * 45 + 12)}Z`,
					)}
					fill={blue}
					fillOpacity=".3"
					strokeWidth="2"
				/>
				<path d="M236 149A84 84 0 0 0 395 185" strokeWidth="6" />
			</Move>
			<path
				d="M320 149L245 295H262L320 181L378 295H395Z"
				fill={paper}
				strokeWidth="2.6"
			/>
			<circle cx="320" cy="149" r="12" fill={paper} strokeWidth="3" />
			<circle cx="320" cy="149" r="5" fill={blue} />
			{!small && (
				<path
					d={
						repeat(
							26,
							(i) =>
								`M${39 + i * 6} ${100 + i * 3}l-4 6M${601 - i * 6} ${111 + i * 2.81}l4 6`,
						) +
						repeat(13, (i) => `M${130 + i * 30} 300v6`) +
						ring(320, 149, 57) +
						ticks(320, 149, 87, 80) +
						repeat(64, (i) => box(101 + i * 7, 239, 4, 6)) +
						repeat(36, (i) => `M${105 + 12 * i} 282l8 11`)
					}
				/>
			)}
		</>
	);
}

export function Lens({ small }: Cut) {
	return (
		<>
			{!small && <Measure x={181} x2={459} y={51} y2={333} />}
			<path
				d="M138 309H502V321H138ZM211 321V345H429V321M195 345H445M163 300H477V309H163ZM183 299V61H457V299M163 61H477V51H163ZM203 51V43H437V51"
				strokeWidth="3"
				fill={paper}
			/>
			<path
				d="M183 80H457M183 105H457M183 251H457M183 279H457M181 292H459M181 69H459"
				strokeWidth="2"
			/>
			{[-1, 1].map((d) => (
				<g key={d} transform={`translate(320 180) scale(${d} 1)`}>
					<path
						d="M126 -118V118H114Q151 0 114 -118ZM-14 119V36H-8V22Q-24 -6 0 -31Q24 -6 8 22V36H14V119Z"
						fill={paper}
						strokeWidth="2"
					/>
					<path
						d={repeat(
							small ? 6 : 13,
							(i) => `M${i * 8 + 5} -118l4 14q${i * 2} 103 -4 210v12`,
						)}
						opacity=".65"
					/>
				</g>
			))}
			<path
				d="M321 81H600M322 275H606M458 120H566M458 240H566"
				strokeDasharray="8 6"
			/>
			<Move from="translateX(-45px)">
				<path
					d={repeat(small ? 5 : 12, (i) =>
						ring(320, 180, 13 + i * (small ? 19 : 8)),
					)}
					fill={paper}
					strokeWidth={small ? 3 : 1.75}
					fillRule="evenodd"
				/>
				<path
					d={ring(320, 180, 12) + ring(320, 180, 106)}
					strokeWidth="4"
					fill={blue}
					fillOpacity=".12"
				/>
				<path
					d="M320 73V111M320 249V286M214 180H244M396 180H426"
					strokeWidth="3"
				/>
			</Move>
			<path
				d="M23 180H612M33 170H178M33 190H178M470 170H604M470 190H604"
				strokeDasharray="17 4 2 4"
				opacity=".65"
			/>
			{!small && (
				<path
					d={
						repeat(16, (i) => ring(224 + 13 * i, 332, 5)) +
						repeat(10, (i) => `M${464 + i * 15} 154h9m-9 51h9`)
					}
				/>
			)}
		</>
	);
}
