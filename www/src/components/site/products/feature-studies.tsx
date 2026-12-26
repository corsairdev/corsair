import type { featurePages } from './feature-copy';

// Small ink studies for the reference section of each feature.
export function FeatureStudy({ slug }: { slug: keyof typeof featurePages }) {
	return (
		<svg
			aria-hidden="true"
			className="feature-study"
			viewBox="0 0 280 126"
			stroke="currentColor"
			fill="none"
			strokeLinecap="round"
			strokeLinejoin="round"
			strokeWidth="1.8"
		>
			<path
				d="M4 98H268M10 24H262M139 5V120"
				strokeDasharray="13 4 2 4"
				opacity=".27"
				strokeWidth="1"
			/>
			{slug === 'files' ? (
				<g transform="translate(65 15)">
					<path
						d="M0 14h56l18 18v62H0zM56 14v18h18M14 48h41M14 59h25M14 70h31M11 14V5h56l16 17v54"
						fill="var(--background)"
					/>
					<circle cx="102" cy="61" r="39" fill="var(--background)" />
					<circle cx="102" cy="61" r="33" />
					<path d="M102 37v24l16 9" stroke="var(--pen)" strokeWidth="3" />
				</g>
			) : slug === 'reminders' ? (
				<g transform="translate(63 14)">
					<rect
						x="0"
						y="9"
						width="150"
						height="89"
						rx="5"
						fill="var(--background)"
					/>
					<path d="M0 30h150M26 0v18M124 0v18" strokeWidth="3" />
					{Array.from({ length: 28 }, (_, i) => (
						<circle
							key={i}
							cx={15 + (i % 7) * 20}
							cy={42 + Math.floor(i / 7) * 15}
							r={i % 7 === 0 ? 5 : 2}
							fill={i % 7 === 0 ? 'var(--pen)' : 'currentColor'}
							stroke="none"
						/>
					))}
				</g>
			) : slug === 'history' ? (
				<g transform="translate(78 7) rotate(-5 60 55)">
					<path
						d="M0 0h118v108l-10-7-10 7-10-7-10 7-10-7-10 7-10-7-10 7-10-7-10 7-10-7-8 7Z"
						fill="var(--background)"
					/>
					{[21, 45, 69].map((y) => (
						<g key={y} transform={`translate(14 ${y})`}>
							<path d="M0 0l4 4 8-10" stroke="var(--pen)" strokeWidth="3" />
							<path d="M24 0h37M72 0h18M24 6h22" />
						</g>
					))}
				</g>
			) : slug === 'webhooks' ? (
				<g>
					<path
						d="M20 62h53l16-29 16 57 16-28h42l16-29 16 57 16-28h49"
						stroke="var(--pen)"
						strokeWidth="3"
					/>
					<path d="M20 43V80M260 43V80M29 104h221M29 100v8M250 100v8" />
				</g>
			) : slug === 'search' ? (
				<g transform="translate(49 25)">
					<path fill="var(--background)" d="M0 4h45l10 10h88v68H0Z" />
					<path d="M6 23h139l-5 59H0Z" fill="var(--sheet-paper)" />
					<circle cx="119" cy="22" r="34" fill="var(--background)" />
					<circle cx="119" cy="22" r="28" />
					<path d="M143 46l31 31" strokeWidth="9" />
					<path
						d="M104 14h28M104 23h21M104 32h12"
						stroke="var(--pen)"
						strokeWidth="3"
					/>
				</g>
			) : (
				<g transform="translate(44 22)">
					<rect width="127" height="82" rx="6" fill="var(--background)" />
					<path d="M0 19h127M11 9h2M21 9h2M31 9h2M19 38h49M19 51h30" />
					<circle cx="125" cy="50" r="23" fill="var(--background)" />
					<circle cx="121" cy="50" r="6" />
					<path
						d="M148 44h49v13h-9v9h-13v-9h-27"
						fill="var(--pen)"
						stroke="var(--pen)"
					/>
				</g>
			)}
		</svg>
	);
}
