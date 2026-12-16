export function PlusCorner() {
	return (
		<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
			<path
				d="M7 0v14M0 7h14"
				stroke="color-mix(in oklab, var(--foreground) 35%, transparent)"
				strokeWidth="1"
			/>
		</svg>
	);
}

export function ArrowRightIcon() {
	return (
		<svg
			width="14"
			height="14"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<path d="M5 12h14M13 6l6 6-6 6" />
		</svg>
	);
}

export function ChevronIcon() {
	return (
		<svg
			width="12"
			height="12"
			viewBox="0 0 12 12"
			fill="none"
			className="shrink-0 text-[#1c1c1c66] transition-transform duration-200 group-open:rotate-180"
			aria-hidden
		>
			<path
				d="M2.5 4.5L6 8L9.5 4.5"
				stroke="currentColor"
				strokeWidth="1.5"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	);
}
