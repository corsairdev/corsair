// Two tracks past the same signal gantry. App calls have a clear road; paid
// API calls wait at a lowered arm until there are credits.
const sleepers = (y: number) =>
	Array.from({ length: 67 }, (_, i) => `M${i * 20 + 4} ${y}v5`).join('');
function Coach({ x, cab }: { x: number; cab?: boolean }) {
	return (
		<g transform={`translate(${x})`}>
			<path
				d={
					cab
						? 'M0 0H150Q176 2 188 34V52H0ZM0 34H188M150 8h8q10 4 16 20h-24Z'
						: 'M0 0H180V52H0ZM0 34H180M156 8h14v36h-14Z'
				}
			/>
			<path d="M12 10h22v16H12zM42 10h22v16H42zM72 10h22v16H72zM102 10h22v16h-22zM8 0l4-5h118l4 5" />
			{[30, 48, 132, 150].map((c) => (
				<circle key={c} cx={c} cy="58" r="6.5" />
			))}
			<path d="M20 58h38M122 58h38" />
			{!cab && <path d="M180 46h12" />}
		</g>
	);
}
function Signal({ clear }: { clear: boolean }) {
	return (
		<g>
			<path d="M0 0V-104M6 0V-104M-5 0H11M-3 -104H9L3 -113ZM0 -20H6M0 -40H6M0 -60H6" />
			<g transform={`translate(3 -92) rotate(${clear ? -42 : 0})`}>
				<path className="ae-arm" d="M0 -6H50V6H0Z" />
				<path d="M39 -6V6" />
				<circle r="4" />
			</g>
		</g>
	);
}
export function Tracks() {
	return (
		<div className="ae-tracks">
			<svg
				role="img"
				aria-label="Two railway tracks. The train for your apps runs past a raised signal. The train for paid APIs waits at a lowered one."
				viewBox="0 0 1320 330"
				fill="none"
				stroke="currentColor"
				strokeWidth="1.5"
			>
				<path d={'M0 140H1320M0 144H1320' + sleepers(145)} />
				<path d={'M0 310H1320M0 314H1320' + sleepers(315)} />
				<g className="ae-run" transform="translate(0 75)">
					<Coach x={872} />
					<Coach x={1064} />
					<Coach x={1256} cab />
				</g>
				<g transform="translate(0 245)">
					<Coach x={400} />
					<Coach x={592} cab />
				</g>
				<g transform="translate(806 140)">
					<Signal clear />
				</g>
				<g transform="translate(806 310)">
					<Signal clear={false} />
				</g>
			</svg>
			<p>
				<strong>Your apps</strong> Gmail, Slack, Notion and the rest
			</p>
			<p>
				<strong>Paid APIs</strong> wait for credits
			</p>
		</div>
	);
}
