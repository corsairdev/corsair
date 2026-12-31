function Contacts() {
	return (
		<g transform="translate(180 85) rotate(-6)">
			<g transform="rotate(14)">
				<path
					fill="var(--sheet-paper)"
					d="M-96 -58H25L34 -70H86L96 -58V53H-96Z"
				/>
				<path d="M45 -60h30M82 -36v72" />
			</g>
			<rect
				x="-102"
				y="-55"
				width="192"
				height="112"
				rx="5"
				fill="var(--sheet-paper)"
			/>
			<path
				d="M-92 -55V57M-30 -38V35M-16 -22H64M-16 -12H38M-16 28H55"
				opacity=".5"
			/>
			<circle cx="-61" cy="-14" r="13" stroke="none" fill="var(--pen)" />
			<path d="M-83 24Q-82 3 -61 3T-39 24Z" fill="currentColor" />
			<rect x="-16" y="1" width="24" height="16" rx="1" />
			<path d="M-16 2l12 9 12-9M17 9H57" />
			<path d="M-74 -43v-12a7 7 0 0 1 14 0v14a4 4 0 0 1-8 0v-10" />
		</g>
	);
}
function Telephone() {
	return (
		<g transform="translate(180 87)">
			<path d="M-96 5C-151 -13 -149 44 -103 42H-56" />
			{Array.from({ length: 8 }, (_, i) => (
				<path
					key={i}
					transform={`translate(${-56 + i * 9} 42)`}
					d="M0 0c12 0 10 -18 3 -16s-8 21 6 16"
				/>
			))}
			<path d="M16 42h30q27 0 28 17" />
			<g transform="rotate(-12)" fill="var(--sheet-paper)">
				<path d="M-103 -6Q-106 -26 -88 -34C-44 -54 47 -54 88 -34Q105 -27 103 -6L100 6L60 6L55 -11Q0 -26 -55 -11L-60 6H-100Z" />
				<path d="M-90 -25Q-28 -54 71 -34M-60 0h-40M60 0h40" opacity=".5" />
				{[-80, 80].map((x) => (
					<g key={x} transform={`translate(${x} 6)`}>
						<rect
							x="-24"
							width="48"
							height="14"
							rx="5"
							fill="var(--pen)"
							stroke="none"
						/>
						<path d="M-19 16H19" />
					</g>
				))}
			</g>
			<path stroke="var(--pen)" d="M108 -33l15 -10M112 -20l21 -2M110 -8l14 7" />
		</g>
	);
}
function Keyboard() {
	return (
		<g transform="translate(180 94) rotate(-7)">
			<path d="M0 -37C0 -91 56 -21 76 -63" />
			<rect
				x="-117"
				y="-38"
				width="234"
				height="88"
				rx="7"
				fill="var(--sheet-paper)"
			/>
			<rect
				x="-117"
				y="-45"
				width="234"
				height="88"
				rx="7"
				fill="var(--sheet-paper)"
			/>
			{[0, 1, 2, 3].map((r) => (
				<g key={r} transform={`translate(-108 ${-36 + r * 18})`}>
					{Array.from({ length: 12 }, (_, c) =>
						r === 3 && c > 3 && c < 9 ? null : (
							<rect
								key={c}
								x={18 * c}
								y={0}
								width={r === 3 && c === 3 ? 104 : 14}
								height="14"
								rx="2"
								fill={
									(r === 3 && c === 3) || (!c && !r) ? 'var(--pen)' : 'none'
								}
							/>
						),
					)}
				</g>
			))}
			<path d="M-90 -55v-11M-100 -53l-8 -10M-81 -54l7 -8" stroke="var(--pen)" />
		</g>
	);
}
// A post on a card, with its replies hanging from one line.
function Posts() {
	return (
		<g transform="translate(180 85) rotate(-4)">
			<path d="M-78 34V62M-78 48H-52M-78 62H-52" opacity=".6" />
			<rect
				x="-104"
				y="-60"
				width="196"
				height="82"
				rx="5"
				fill="var(--sheet-paper)"
			/>
			<circle cx="-78" cy="-34" r="12" fill="currentColor" stroke="none" />
			<path d="M-56 -40H-8M-56 -29H-24" />
			<path d="M-86 -8H70M-86 5H28" opacity=".5" />
			<g transform="translate(66 -50) scale(.86)" stroke="none">
				<path d="M0 0H7L20 19H13Z" fill="currentColor" />
				<path
					d="M16 0H19.5L12 9L10.3 6.5ZM7.8 11L9.5 13.5L4 19H.5Z"
					fill="var(--pen)"
				/>
			</g>
			<rect
				x="-50"
				y="32"
				width="132"
				height="17"
				rx="3"
				fill="var(--sheet-paper)"
			/>
			<rect
				x="-50"
				y="55"
				width="104"
				height="17"
				rx="3"
				fill="var(--sheet-paper)"
			/>
			<path d="M-40 40.5H34M-40 63.5H16" opacity=".5" />
		</g>
	);
}
export function ToolArt({
	tool,
	close = false,
}: {
	tool: 'people' | 'phone' | 'social' | 'x';
	// Larger, for the top of the tool's own page.
	close?: boolean;
}) {
	return (
		<svg
			className="pt-svg"
			viewBox={close ? '38 0 284 168' : '0 0 360 168'}
			aria-hidden="true"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path
				opacity=".3"
				strokeWidth=".9"
				strokeDasharray="12 4 2 4"
				d="M5 28H355M5 142H355M180 3V165"
			/>
			{tool === 'people' ? (
				<Contacts />
			) : tool === 'phone' ? (
				<Telephone />
			) : tool === 'x' ? (
				<Posts />
			) : (
				<Keyboard />
			)}
		</svg>
	);
}
