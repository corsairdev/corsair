export function Barrier({ state }: { state: string }) {
	return (
		<svg className="as-draft" viewBox="-100 -120 200 164" aria-hidden="true">
			<path
				d="M-98 16H98M-98 23H98M-94 -5H94M-64 -113V40M64 -113V40M0 -114V40"
				opacity=".5"
				strokeDasharray="8 4 1 4"
			/>
			<path d="M-78 -100H78M-68 -96l8 -8M60 -96l8 -8M-96 19H96" />
			{[-64, 64].map((x) => (
				<g key={x} transform={`translate(${x} 0)`}>
					<path
						d="M-11 16V-39L-6 -46H6L11 -39V16ZM-11 -39H11M-11 -32H11M-11 10H11M-15 16H15V19H-15Z"
						fill="var(--background)"
						strokeWidth="1.6"
					/>
					<path d="M-6 -19H6V2H-6ZM-3 -19V2M0 -19V2M3 -19V2" />
					<circle cy="-26" r="3" fill="currentColor" />
				</g>
			))}
			<path
				d="M-64 -86A60 60 0 0 1 -4 -26M64 -86A60 60 0 0 0 4 -26"
				strokeDasharray="3 3"
			/>
			{[-1, 1].map((dir) => (
				<g key={dir} transform={`translate(${-dir * 64} -26) scale(${dir} 1)`}>
					<g
						className="as-arm"
						transform={`rotate(${state === 'Runs' ? -82 : state === 'Ask first' ? -34 : 0})`}
					>
						<path
							d="M0 -4H60V4H0Z"
							fill="var(--background)"
							strokeWidth="1.6"
						/>
						<path
							d="M10 3L14 -3M22 3L26 -3M34 3L38 -3M46 3L50 -3"
							strokeWidth="5"
						/>
						<circle r="5" fill="var(--background)" strokeWidth="2" />
						<circle r="2" fill="currentColor" />
					</g>
				</g>
			))}
		</svg>
	);
}

export function Jack({
	left = true,
	right = true,
}: {
	left?: boolean;
	right?: boolean;
}) {
	return (
		<svg viewBox="0 0 216 206" className="as-draft" aria-hidden="true">
			<path
				strokeDasharray="10 3 2 3"
				d="M108 1V205M0 102H216M34 20V184M182 20V184"
				opacity=".5"
			/>
			<path d="M22 28H194M30 32L38 24M178 32L186 24M22 176H194M30 180L38 172M178 180L186 172" />
			<path d="M0 98H36M0 106H36M180 98H216M180 106H216" strokeWidth="1.7" />
			<g fill="var(--background)">
				<path
					strokeWidth="1.8"
					d="M62 36H154L174 56V148L154 168H62L42 148V56Z"
				/>
				<path d="M64 41H152L169 58V146L152 163H64L47 146V58ZM35 87H42V117H35ZM174 87H181V117H174Z" />
				<circle cx="108" cy="102" r="54" />
				<circle cx="108" cy="102" r="49" strokeWidth="1.6" />
			</g>
			{Array.from({ length: 48 }, (_, n) => (
				<path
					key={n}
					transform={'rotate(' + n * 7.5 + ' 108 102)'}
					d={n % 3 ? 'M108 50V52' : 'M108 48V53'}
				/>
			))}
			{[59, 157].flatMap((x) =>
				[54, 150].map((y) => (
					<g transform={'translate(' + x + ' ' + y + ')'} key={x + '-' + y}>
						<circle r="3.5" />
						<path d="M-2 -2L2 2" />
					</g>
				)),
			)}
			{left && <path d="M0 94V110M4 94V110" />}
			{right && <path d="M216 94V110M212 94V110" />}
		</svg>
	);
}
