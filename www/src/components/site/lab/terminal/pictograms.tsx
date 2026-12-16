// Wayfinding pictograms in the AIGA manner: filled, one weight, on a 24 grid.

const PLANE =
	'M12 1.8c.9 0 1.5 1 1.5 2.2v5.1l7.7 4.4v2.1l-7.7-2.3v4.6l2.4 1.8v1.6L12 20.2l-3.9 1.1v-1.6l2.4-1.8v-4.6l-7.7 2.3v-2.1l7.7-4.4V4c0-1.2.6-2.2 1.5-2.2Z';

export function DeparturePicto() {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path
				d={PLANE}
				transform="translate(13 11) rotate(60) scale(.82) translate(-12 -12)"
			/>
			<rect x="2" y="20.5" width="20" height="2" />
		</svg>
	);
}

export function TowerPicto() {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<rect x="11.2" y="1" width="1.6" height="3" />
			<rect x="5" y="4" width="14" height="2" />
			<path d="M5.5 6.6h13l-1.2 5H6.7Z" />
			<path d="M7.4 12.4h9.2l-1.6 2H9Z" />
			<rect x="10" y="14.4" width="4" height="6.6" />
			<rect x="4" y="21" width="16" height="2" />
		</svg>
	);
}

export function GatePicto() {
	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<rect x="2" y="2" width="2.4" height="20" />
			<rect x="4.4" y="10.8" width="4.6" height="2.4" />
			<path
				d={PLANE}
				transform="translate(15.5 12) rotate(-90) scale(.78) translate(-12 -12)"
			/>
		</svg>
	);
}

/** The section sign on the left of the spine: pictogram tile, then the word. */
export function Sign({
	picto,
	children,
}: {
	picto: 'departures' | 'tower' | 'gates';
	children: string;
}) {
	return (
		<p className="tml-sign">
			<span className="tml-sign-tile">
				{picto === 'departures' ? (
					<DeparturePicto />
				) : picto === 'tower' ? (
					<TowerPicto />
				) : (
					<GatePicto />
				)}
			</span>
			<span className="tml-sign-word">{children}</span>
		</p>
	);
}
