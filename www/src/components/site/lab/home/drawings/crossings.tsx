import type { Cut } from './line';
import {
	blue,
	box,
	Measure,
	Move,
	Person,
	paper,
	repeat,
	ring,
	Water,
	Waterfront,
} from './line';

// Looking along the quay. The lock floor steps down at the upper sill.
// The boat and the free surface move together between the two pools.
export function Lock({ small }: Cut) {
	return (
		<>
			{!small && (
				<>
					<Measure x={132} x2={508} y={119} y2={315} />
					<path
						opacity=".55"
						d={
							'M20 145H620M39 133V62L95 31L160 62V121M39 62H160M94 49V118M117 41V25H127V46M475 116V78H592V117M466 78L492 56H580L601 78Z' +
							repeat(5, (i) => box(48 + i * 22, 74, 11, 19)) +
							repeat(6, (i) => box(483 + i * 18, 85, 10, 19))
						}
					/>
					<path
						d={
							'M170 128H460M170 138H460M170 150H460' +
							repeat(24, (i) => `M${174 + i * 12} 128v22`) +
							repeat(
								8,
								(i) => `M${190 + i * 36} 150v132m-4 -117h8m0 50h-8m0 51h8`,
							)
						}
						opacity=".55"
					/>
					<path
						opacity=".65"
						strokeWidth=".85"
						d={
							repeat(9, (i) => `M39 ${64 + 6 * i}H160M476 ${78 + 5 * i}H592`) +
							repeat(11, (i) => `M${139 + i * 36} 295l14 9h-28Z`) +
							repeat(13, (i) => `M${45 + i * 8} 98v21`) +
							repeat(10, (i) => `M${481 + i * 10} 91v23`)
						}
					/>
					<path
						d="M99 90H344M93 94H368M391 98H600M155 129V82H166L184 125M160 83L200 128M485 116V88L467 117M90 232H121V254H90ZM142 232H167V254H142Z"
						opacity=".6"
					/>
					<Person x={452} y={127} />
					<Person x={438} y={127} s={0.9} />
				</>
			)}
			<path
				d="M12 167H132M508 252H630M12 172H132M508 257H626M12 270H132V315H630M12 283H115V330H630"
				strokeWidth="3"
			/>
			<path
				d={
					repeat(
						small ? 12 : 40,
						(i) => `M${126 + i * (small ? 40 : 12)} 330l15 -15`,
					) + repeat(8, (i) => `M${16 + i * 12} 282l12 -12`)
				}
			/>
			<path
				d="M20 168H129V269H20ZM510 253H619V314H510Z"
				fill={blue}
				fillOpacity=".09"
				stroke="none"
			/>
			<g transform="translate(140 315)">
				<Move from="scaleY(.42)">
					<path
						d="M0 0V-148H360V0Z"
						fill={blue}
						fillOpacity=".11"
						stroke="none"
					/>
				</Move>
			</g>
			<Move from="translateY(85px)">
				<path
					d="M140 167H500M142 172H202M430 172H500M167 184H301M302 192H403M385 180H450M202 200H260"
					strokeWidth="2"
				/>
				<path
					fill={paper}
					d="M193 147H435L412 175H211L200 164ZM205 147V116H256V147M199 116H263V110H199ZM269 147V124H395L412 147Z"
					strokeWidth="3"
				/>
				<path d="M201 155H424L418 162H204Z" fill={blue} />
				<path
					d={
						repeat(3, (i) => box(211 + i * 14, 121, 10, 16)) +
						repeat(small ? 3 : 7, (i) =>
							box(277 + i * (small ? 34 : 17), 130, 12, 11),
						)
					}
					fill={blue}
					fillOpacity=".3"
				/>
				<path
					d="M219 110V91H226V110M215 91H230M400 127V104L417 110L400 115"
					strokeWidth="2"
				/>
			</Move>
			{[132, 508].map((x, i) => (
				<g key={x} transform={`translate(${x} 119)`}>
					<path
						d={
							box(-9, 0, 18, i ? 196 : 151) +
							'M-16 0H16V-7H-16ZM-4 -7V-25H4V-7M-13 -25H13'
						}
						fill={paper}
						strokeWidth="3"
					/>
					<path d={repeat(i ? 10 : 8, (j) => `M-8 ${j * 18 + 3}l16 14h-16`)} />
					{!small && (
						<path
							d={
								'M23 41V175' +
								repeat(23, (j) => `M23 ${41 + j * 6}h${j % 5 ? 6 : 12}`)
							}
						/>
					)}
				</g>
			))}
		</>
	);
}

export function Bridge({ small }: Cut) {
	const n = small ? 6 : 14;
	return (
		<>
			{!small && (
				<>
					<Measure x={179} x2={461} y={60} y2={315} />
					<Waterfront y={304} />
					<path
						d="M52 257H589M52 251H589M52 256L88 301M587 256L550 301"
						strokeWidth="1.4"
					/>
					<path
						d={
							repeat(55, (i) => `M${54 + i * 9.6} 245l5 7l5 -7`) +
							repeat(38, (i) => `M${54 + i * 14} 220v8`)
						}
						strokeWidth=".9"
					/>
				</>
			)}
			{[179, 461].map((x) => (
				<g key={x} transform={`translate(${x} 0)`}>
					<path
						d="M-5 60H5L10 243L16 302H-16L-10 243ZM-26 302H26V315H-26ZM-2 65V227H2V65Z"
						strokeWidth="2.5"
						fill={paper}
					/>
					{[-1, 1].map((s) => (
						<g key={s} transform={`scale(${s} 1)`}>
							<path
								d={repeat(
									n,
									(i) => `M6 ${66 + (112 * i) / n}L${136 - (109 * i) / n} 229`,
								)}
								strokeWidth={small ? 2 : 1.45}
							/>
							{!small && (
								<path d={repeat(n, (i) => ring(6, 66 + (112 * i) / n, 2))} />
							)}
							<path fill={blue} d="M9 249L14 302H6L3 256Z" fillOpacity=".28" />
						</g>
					))}
				</g>
			))}
			<path
				d="M9 229H631V244H9ZM10 239H630M10 217H630M10 221H630"
				strokeWidth="2.5"
				fill={paper}
			/>
			<path
				d={repeat(
					small ? 30 : 60,
					(i) => `M${20 + i * (small ? 20 : 10)} 229v-12m0 13l9 9`,
				)}
			/>
			<Move from="translateX(-160px)">
				<path
					d="M295 217L297 199Q299 194 305 194H381L391 203H411Q419 203 424 217ZM306 212H418"
					strokeWidth="2.5"
					fill={paper}
				/>
				<path
					d={
						repeat(7, (i) => box(305 + i * 11, 199, 7, 9)) +
						'M389 206H403V212H389ZM311 217h14v3h-14ZM393 217h14v3h-14Z'
					}
					fill={blue}
				/>
			</Move>
			<path
				d="M21 244H53V315H21M587 315V244H619M33 244V315M603 244V315"
				strokeWidth="3"
			/>
			<Water y={315} />
		</>
	);
}

export function Harbour({ small }: Cut) {
	return (
		<>
			{!small && (
				<>
					<Measure x={35} x2={588} y={46} y2={311} axis={202} />
					<path
						d={
							'M8 300H628M470 263V196L496 173V252M450 226H612M496 173L590 226M528 270V180L545 154V262M510 194H627M547 154L619 194M510 194L547 154' +
							repeat(12, (i) => `M${460 + 12 * i} 226l6 -8h-12l6 8`)
						}
						opacity=".48"
					/>
				</>
			)}
			{!small && (
				<>
					<Waterfront y={307} />
					<path
						d={
							repeat(16, (i) => `M${22 + i * 17} 290l15 16`) +
							repeat(12, (i) => `M${60 + i * 7} 265v20`)
						}
						strokeWidth="1"
					/>
					<path
						d="M193 167L113 275H98L180 156ZM196 166L256 273H267L202 152ZM131 239L215 188M245 239L155 189M209 80L329 130M192 82L108 130M201 79L475 130M180 65L71 130M213 62L518 130"
						strokeWidth="1.5"
					/>
					<path
						d={
							repeat(12, (i) => `M${106 + i * 6} ${264 - i * 8}l17 5`) +
							repeat(10, (i) => `M${211 + i * 5} ${174 + i * 9}l-13 4`)
						}
						strokeWidth="1.1"
					/>
				</>
			)}
			<path
				d="M18 288H299V314H18ZM86 288L181 144V49H211V144L278 288H253L189 176L113 288ZM90 274H278M124 240H250M154 198H228"
				fill={paper}
				strokeWidth="3"
			/>
			<path
				d="M35 130H588V146H35ZM42 112H128V130H42ZM177 49H214M182 54L48 130M193 54L90 130M207 54L410 130M211 48L558 130M187 59V141M204 59V141"
				strokeWidth="2.5"
				fill={paper}
			/>
			<path
				d={repeat(
					small ? 22 : 42,
					(i) => `M${39 + i * (small ? 24 : 13)} 145l6 -14 7 14`,
				)}
			/>
			{!small && (
				<path
					d={
						repeat(18, (i) => `M182 ${57 + i * 4}h8`) +
						repeat(8, (i) => `M${51 + 9 * i} 118v8`) +
						'M209 116H575M209 120H575' +
						repeat(28, (i) => `M${210 + 13 * i} 116v14`)
					}
				/>
			)}
			<path
				d="M318 273H612L587 311H347ZM541 273V240H589V273M531 240V228H594V240ZM561 227V202M550 210H575"
				fill={paper}
				strokeWidth="2.5"
			/>
			<path fill={blue} d="M331 289H599L590 302H341Z" />
			<path
				d={
					repeat(5, (i) => box(539 + i * 10, 232, 6, 4)) +
					repeat(4, (i) => ring(92 + i * 8, 282, 5)) +
					repeat(4, (i) => ring(251 + i * 8, 282, 5))
				}
				fill={blue}
			/>
			{[103, 333, 399, 465].map((x) => (
				<g key={x} transform={`translate(${x} ${x === 103 ? 258 : 243})`}>
					<path d={box(0, 0, 62, 29)} fill={paper} strokeWidth="2" />
					<path
						d={repeat(
							small ? 5 : 11,
							(i) => `M${6 + i * (small ? 11 : 5)} 4v21`,
						)}
					/>
				</g>
			))}
			<Move from="translateX(-93px)">
				<path
					d="M384 146H454V157H384ZM387 157L390 195H448L451 157M394 157V195M444 157V195M381 195H457V201H381Z"
					strokeWidth="2.5"
					fill={paper}
				/>
				<path
					d={box(387, 202, 64, 29)}
					fill={blue}
					fillOpacity=".25"
					strokeWidth="2.5"
				/>
				<path d={repeat(10, (i) => `M${392 + i * 6} 205v23`)} />
			</Move>
			<Person x={288} y={287} s={0.85} />
			<Water y={312} />
		</>
	);
}
