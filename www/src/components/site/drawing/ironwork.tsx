// The pen of the station, for drawings that stand on the page at full width:
// 2.2 for an outline, 1.4 for an edge, .8 for a detail, hatching for shade.
export const outline = 2.2;
export const edge = 1.4;
export const hair = 0.8;

export function Shade({ id }: { id: string }) {
	const gap = 4.5;
	return (
		<pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse">
			<path
				d={`M0 ${gap}L${gap} 0M-1 1L1 -1M${gap - 1} ${gap + 1}L${gap + 1} ${gap - 1}`}
				strokeWidth={hair}
				stroke="currentColor"
			/>
		</pattern>
	);
}
