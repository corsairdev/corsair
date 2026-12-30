/** The Block mark: a rust face on its ink extrusion at 45°, down and to the left (DESIGN.md, Logo). */
export function Mark({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 64 64" className={className} aria-hidden="true">
			<polygon points="30,4 30,34 60,34 34,60 4,60 4,30" fill="currentColor" />
			<rect x="30" y="4" width="30" height="30" fill="var(--primary)" />
		</svg>
	);
}

/** corsair.dev, always lowercase, the dot in rust. */
export function Wordmark({ className }: { className?: string }) {
	return (
		<span className={`wm ${className ?? ''}`}>
			corsair<span className="dot">.</span>dev
		</span>
	);
}
