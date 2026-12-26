/** An icon on a small tile. It turns red with the row it belongs to. */
export const Tile = ({ icon }: { icon: string }) => (
	<svg className="k-tile" viewBox="0 0 24 24" aria-hidden="true">
		<path d={icon} />
	</svg>
);
