import { agentLogo } from '../kit/agent-mark';

// The people in the hall. Through the glass, three of them turn out to be agents.
const people: [number, number, number, boolean?][] = [
	[-18, 26, 0.35],
	[22, 35, 0.48],
	[37, 42, -0.54, true],
	[-34, 63, 0.78],
	[-59, 65, 0.88, true],
	[147, 73, -0.96, true],
];

function Person({ x, y, scale }: { x: number; y: number; scale: number }) {
	return (
		<g
			transform={`translate(${x} ${y}) scale(${scale} ${Math.abs(scale)})`}
			stroke="var(--background)"
			strokeWidth="1.4"
			fill="currentColor"
		>
			<ellipse cx="0" cy="-66" rx="4.5" ry="5.5" />
			<path d="M-3 -62L-9 -59L-12 -33L-9 -31L-6 -48L-8 -29L-6 -3L-9 0H-1L0 -28L6 -4L5 0H13L10 -4L8 -23L6 -46L11 -31L13 -33L9 -57L3 -62Z" />
		</g>
	);
}
// The creature from Claude's terminal, on its own pixel grid.
function ClaudeCode() {
	return (
		<g transform="translate(-72 68) scale(3.5)" stroke="none" fill="#d97757">
			<path d="M-5 -8H5V-5H7V-3H5V-2H4V0H3V-2H2V0H1V-2H-1V0H-2V-2H-3V0H-4V-2H-5V-3H-7V-5H-5Z" />
			<path d="M-4 -6H-3V-4H-4ZM3 -6H4V-4H3Z" fill="#1a1917" />
		</g>
	);
}
function OpenClaw() {
	return (
		<image href={agentLogo('openclaw')} x="20" y="2" width="42" height="42" />
	);
}
function GrokBuild() {
	return (
		<g>
			<circle
				cx="147"
				cy="53"
				r="21"
				fill="#faf9f5"
				stroke="#17181a"
				strokeWidth="1.2"
			/>
			<image
				href={agentLogo('grok-build')}
				x="128"
				y="34"
				width="38"
				height="38"
			/>
		</g>
	);
}
export function Crowd({ revealed }: { revealed: boolean }) {
	return (
		<>
			{people.map(
				([x, y, scale, agent]) =>
					!(revealed && agent) && <Person key={x} x={x} y={y} scale={scale} />,
			)}
			{revealed && (
				<>
					<OpenClaw />
					<ClaudeCode />
					<GrokBuild />
				</>
			)}
		</>
	);
}
