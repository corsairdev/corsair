const signs: Record<string, React.ReactNode> = {
	github: (
		<path d="M16 1a15 15 0 0 0 -4.7 29.25c.75.14 1-.32 1-.73v-2.9c-4.18.9-5-1.78-5-1.78-.71-1.72-1.7-2.16-1.7-2.16-1.34-.95.12-.92.12-.92 1.49.1 2.29 1.54 2.29 1.54 1.34 2.31 3.51 1.64 4.36 1.26.12-.98.51-1.64.94-2.01-3.33-.37-6.82-1.66-6.82-7.43 0-1.6.58-2.98 1.54-4.05-.15-.38-.67-1.91.15-3.98 0 0 1.26-.42 4.13 1.53a14 14 0 0 1 7.48 0c2.87-1.95 4.13-1.53 4.13-1.53.82 2.07.3 3.6.15 3.98.96 1.07 1.54 2.45 1.54 4.05 0 5.77-3.49 7.06-6.82 7.43.54.47 1.02 1.38 1.02 2.78v4.19c0 .41.25.87 1 .73A15 15 0 0 0 16 1Z" />
	),
	gmail: (
		<path d="M1 26V7Q1 3 5 5L16 13L27 5Q31 3 31 7V26Q31 28 29 28H25V14L16 21L7 14V28H3Q1 28 1 26Z" />
	),
	slack: [0, 90, 180, 270].map((a) => (
		<g key={a} transform={`rotate(${a} 16 16)`}>
			<path d="M5 15a3.4 3.4 0 0 1 0 -6.8H11.6a3.4 3.4 0 0 1 0 6.8Z" />
			<path d="M15 7H12a3 3 0 1 1 3 -3Z" />
		</g>
	)),
	linear: (
		<>
			<circle cx="16" cy="16" r="15" />
			<path
				stroke="var(--background)"
				strokeWidth="2"
				d="M1 1l30 30M1 10l21 21M1 19l12 12"
			/>
		</>
	),
	stripe: (
		<>
			<rect x="1" y="1" width="30" height="30" rx="4" />
			<path fill="var(--background)" d="M8 23V13L24 9V19Z" />
		</>
	),
	notion: (
		<>
			<path
				d="M1 4L23 2L31 8V29L9 31L1 24ZM5 6L10 10L27 8L22 5ZM10 12V29L29 27V10Z"
				fillRule="evenodd"
			/>
			<path d="M12 14H17L23 22V15H21V13L27 12V14L25 15V26H22L16 18V25H18V27H12V25H14V16H12Z" />
		</>
	),
};
export function Insignia({ app }: { app: string }) {
	return (
		<svg
			width="32"
			height="32"
			className="as-insignia"
			aria-hidden="true"
			viewBox="0 0 32 32"
		>
			{signs[app]}
		</svg>
	);
}

// Y Combinator's own mark, from public/backed-by-yc.svg.
export const YCMark = () => (
	<svg viewBox="35 49 57.27 60" aria-hidden="true">
		<path d="M35 109H92.2727V49H35V109Z" fill="#FB651E" />
		<path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M65.9631 81.9812V95.3125H61.1307V81.9812L48.7992 62.6875H54.6875L63.5648 76.9375L72.4063 62.6875H78.2946L65.9631 81.9812Z"
			fill="#fff"
		/>
	</svg>
);
