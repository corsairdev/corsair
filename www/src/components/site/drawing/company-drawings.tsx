import { Datum, edge, Plate } from './desk-drawings';
import { Trace } from './drawing';
import { blue, paper } from './line';

const labels = {
	partners: 'Two halves of a cable connector lined up to join.',
	brand: 'The block mark on a measured construction drawing.',
	projects: 'Three project windows with a shared source code symbol.',
};

export function CompanyDrawing({ kind }: { kind: keyof typeof labels }) {
	return (
		<Plate label={labels[kind]}>
			<Datum half={245} top={48} />
			{kind === 'brand' ? (
				<>
					<Trace at={110} length={440}>
						<path
							d="M-195 66H198M-195 273H198M-195 321H198M-121 36V350M-73 36V350M132 36V350M-175 329L169 22"
							opacity=".5"
							strokeDasharray="5 4"
						/>
					</Trace>
					<Trace at={350} length={1000}>
						<path d="M-121 114L-73 66H132V273L84 321H-121Z" fill={blue} />
						<path
							d="M-73 66H132V273H-73Z"
							strokeWidth={edge}
							fill="var(--primary)"
						/>
						<path d="M-73 273L-121 321" stroke={paper} />
						<path d="M-161 66V273M-171 76L-151 56M-171 283L-151 263M-73 302H132M-64 293L-82 311M141 293L123 311" />
					</Trace>
				</>
			) : kind === 'partners' ? (
				<>
					{[1, -1].map((sign, i) => (
						<g key={sign} transform={'translate(0 193) scale(' + sign + ' 1)'}>
							<Trace at={100 + i * 290} length={590}>
								<path
									d="M-253 -14H-178V14H-253M-178 -27H-145V27H-178ZM-145 -49L-116 -68H-44V68H-116L-145 49Z"
									fill={paper}
									strokeWidth={edge}
								/>
								<path d="M-170 -27V27M-160 -27V27M-115 -68V68M-57 -68V68M-104 -45H-71M-104 -35H-71M-104 35H-71M-104 45H-71" />
								<circle cx="-88" r="13" />
								<circle cx="-88" r="5" fill={blue} />
								{i === 0 && (
									<path
										strokeWidth={edge}
										d="M-44 -32H12V-18H-44M-44 18H12V32H-44"
									/>
								)}
							</Trace>
						</g>
					))}
					<Trace at={780} length={150}>
						<path
							d="M-53 96H-10L-20 86M53 96H10L20 86M0 247V306"
							strokeDasharray="5 4"
						/>
					</Trace>
				</>
			) : (
				<>
					{[2, 1, 0].map((i) => (
						<g key={i} transform={`translate(${(i - 1) * 42} ${(1 - i) * 25})`}>
							<Trace at={100 + (2 - i) * 140} length={1300}>
								<rect
									x="-185"
									y="80"
									width="370"
									height="232"
									rx="6"
									fill={paper}
									strokeWidth={edge}
								/>
								<path d="M-185 118H185M-72 99H163" />
								{[-163, -144, -125].map((x) => (
									<circle key={x} cx={x} cy="99" r="4" fill={blue} />
								))}
							</Trace>
						</g>
					))}
					<Trace at={620} length={350}>
						<g transform="translate(-42 25)">
							<path
								strokeWidth="5"
								d="M-40 174L-89 213L-40 252M40 174L89 213L40 252M19 152L-19 274"
							/>
						</g>
					</Trace>
				</>
			)}
		</Plate>
	);
}
