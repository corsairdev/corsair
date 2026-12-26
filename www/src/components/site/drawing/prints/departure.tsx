import {
	blue,
	box,
	Move,
	Person,
	paper,
	polar,
	repeat,
	ring,
	ticks,
} from '../line';

// Looking back across the tracks. Each shed beyond the clock face is
// projected toward the same point at platform height on the right.
const ribs = [1, 0.9, 0.82, 0.75, 0.69, 0.64, 0.6];
const arc = (r: number) => `M${-r} 0a${r} ${r} 0 0 1 ${2 * r} 0`;
export function Departure() {
	return (
		<svg
			className="as-draft ad-print ad-departure"
			viewBox="0 0 1440 353"
			aria-hidden="true"
			strokeWidth="1.4"
		>
			<path
				strokeDasharray="14 5 1 5"
				d="M0 285H1440M0 178H1440M490 5V345M304 17V324M676 17V324M237 32H853M1172 95V335"
				opacity=".52"
			/>
			<path d="M294 21H686M298 27l12 -12M670 27l12 -12M0 293H1440M0 300H1440M0 329H1440M0 336H1440M0 350H1440" />
			<path d={repeat(110, (i) => `M${i * 14} 349l12 -12`)} opacity=".65" />
			<path
				d={repeat(41, (i) => `M${i * 36} 292l${(i * 36 - 810) / 10} 37`)}
				opacity=".45"
			/>
			<g transform="translate(490 178)">
				{ribs
					.slice()
					.reverse()
					.map((k) => (
						<g
							key={k}
							transform={`translate(${(1 - k) * 930} ${(1 - k) * 92}) scale(${k})`}
						>
							<path d={arc(146) + 'V109H-146V0Z'} fill={paper} />
							<path
								d={
									arc(146) +
									arc(141) +
									arc(135) +
									'M-146 0H146V110H-146ZM-145 7H146M-145 11H146'
								}
								strokeWidth="2.6"
							/>
							<path
								d={repeat(
									39,
									(i) =>
										`M${polar(0, 0, 146, -90 + (i * 180) / 39)}L${polar(0, 0, 135, -90 + ((i + 0.5) * 180) / 39)}L${polar(0, 0, 146, -90 + ((i + 1) * 180) / 39)}`,
								)}
							/>
						</g>
					))}
				<path
					d={repeat(51, (i) => {
						const a = (Math.PI * i) / 100;
						const x = 146 * Math.cos(a),
							y = -146 * Math.sin(a);
						return `M${x.toFixed(2)} ${y.toFixed(2)}L${(372 + x * 0.6).toFixed(2)} ${(36.8 + y * 0.6).toFixed(2)}`;
					})}
					opacity=".58"
				/>
				<path
					d={repeat(31, (i) => {
						const k = 1 / (1 + i / 45);
						const x = 930 - (930 - 146) * k;
						return `M${x.toFixed(1)} ${(92 - 77 * k).toFixed(1)}v${(93 * k).toFixed(1)}`;
					})}
					opacity=".8"
				/>
				<path
					d={repeat(
						6,
						(i) => `M146 ${17 + i * 16}L460 ${(47 + i * 9.6).toFixed(1)}`,
					)}
					strokeWidth="2"
				/>
				<path d={arc(146) + 'V109H-146V0Z'} fill={paper} strokeWidth="3" />
				<path
					d={
						repeat(5, (i) => arc(142 - i * 5)) +
						arc(76) +
						arc(71) +
						arc(38) +
						arc(34)
					}
					strokeWidth="1.9"
				/>
				<path
					d={
						repeat(
							53,
							(i) =>
								`M${polar(0, 0, 38, -90 + (i * 180) / 52)}L${polar(0, 0, 122, -90 + (i * 180) / 52)}`,
						) +
						repeat(
							64,
							(i) =>
								`M${polar(0, 0, 142, -90 + (i * 180) / 64)}L${polar(0, 0, 126, -90 + ((i + 0.5) * 180) / 64)}L${polar(0, 0, 142, -90 + ((i + 1) * 180) / 64)}`,
						)
					}
				/>
				<path d={arc(120) + 'Z'} fill={blue} fillOpacity=".09" />
				<path
					d={
						'M-146 0H146M-146 5H146M-146 17H146M-146 23H146M-146 76H146M-146 88H146' +
						repeat(35, (i) => `M${i * 8 - 136} 6V108`)
					}
				/>
				<path
					d={repeat(8, (i) => box(i * 33 - 131, 33, 29, 75))}
					strokeWidth="3"
					fill={paper}
				/>
				<path
					d={repeat(
						8,
						(i) =>
							box(i * 33 - 127, 39, 21, 23) + box(i * 33 - 127, 69, 21, 36),
					)}
					fill={blue}
					fillOpacity=".18"
				/>
				{[-1, 1].map((s) => (
					<g key={s} transform={`scale(${s} 1)`}>
						<path
							d="M139 109V-11L146 -44L181 -37L186 109ZM142 0H182M142 7H182M144 87H184M133 109V96H189V109ZM142 -33H183V-27H142Z"
							fill={paper}
							strokeWidth="2.8"
						/>
						<path
							d={
								repeat(5, (i) => `M${147 + i * 7} 9v76`) +
								repeat(14, (i) => `M142 ${9 + i * 6}h39`)
							}
							opacity=".64"
						/>
					</g>
				))}
				<circle r="31" fill={blue} />
				<circle r="28" fill={paper} />
				<path d={ticks(0, 0, 26, 60)} strokeWidth="1.1" />
				<path d="M-11 -8L0 0L15 -12" strokeWidth="3" />
			</g>
			{[0, 100, 200, 920, 1020, 1120, 1220, 1320].map((x) => (
				<g key={x} transform={`translate(${x} 0)`}>
					<path
						d="M0 196H100V212H0ZM0 216H100M0 207H100M0 253H100M0 282H100M0 226H100M0 277H100"
						strokeWidth="2"
					/>
					<path
						d={repeat(10, (i) => `M${i * 10} 207l5 -10 5 10M${i * 10} 217v65`)}
					/>
					<path
						d="M30 212Q48 220 48 242V291H52V242Q52 220 70 212ZM42 291V275H58V291Z"
						fill={paper}
						strokeWidth="2"
					/>
				</g>
			))}
			{[102, 180, 266, 287, 398, 519, 548, 603, 619, 910, 964, 1042, 1204].map(
				(x, i) => (
					<Person
						key={x}
						x={x}
						y={292 + (i % 3) * 2}
						s={0.78 + (i % 4) * 0.1}
					/>
				),
			)}
			<Move from="translateX(-240px)">
				<g transform="translate(730 234)">
					{[0, 228, 456, 684].map((x) => (
						<g key={x} transform={`translate(${x} 0)`}>
							<path
								d="M0 80V21Q0 0 19 0H215Q225 0 225 12V80ZM1 64H225M2 70H225M4 11H224M6 6H219M0 48H225M22 13V63M191 12V64M216 12V64"
								fill={paper}
								strokeWidth="2.5"
							/>
							<path
								d={
									repeat(9, (i) => box(30 + i * 18, 18, 14, 23)) +
									'M4 40V23L9 18H18V40ZM196 18H211V40H196Z'
								}
								fill={blue}
								fillOpacity=".66"
							/>
							<path
								d={
									repeat(9, (i) => `M${30 + i * 18} 24h14`) +
									repeat(
										4,
										(i) =>
											ring(38 + i * 36, 34, 3) +
											`M${33 + i * 36} 41q5 -8 10 0Z`,
									)
								}
								fill={paper}
								strokeWidth="1"
							/>
							<path
								d="M8 57H16M196 57H207M11 46V56M203 46V56M2 84H-4M225 84H229"
								strokeWidth="2.4"
							/>
							<path d="M2 52H224V60H2ZM11 81H210V87H11Z" fill={blue} />
							<path
								d={
									repeat(24, (i) => `M${12 + i * 8} 72v6`) +
									repeat(4, (i) =>
										ring(22 + (i % 2) * 25 + Math.floor(i / 2) * 150, 87, 8),
									)
								}
								strokeWidth="2"
								fill={paper}
							/>
							<path
								d={repeat(4, (i) =>
									ring(22 + (i % 2) * 25 + Math.floor(i / 2) * 150, 87, 4),
								)}
								fill={blue}
							/>
						</g>
					))}
				</g>
			</Move>
		</svg>
	);
}
