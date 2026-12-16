/** An app's icon from /plugin-icons, with the dark variant swapped in by `.dark` (CSS). */
export function AppMark({ id, size = 16 }: { id: string; size?: number }) {
	return (
		<span className="cc-mark" style={{ width: size, height: size }} aria-hidden>
			<img
				className="cc-mark-l"
				src={`/plugin-icons/${id}?v=4`}
				alt=""
				width={size}
				height={size}
				decoding="async"
			/>
			<img
				className="cc-mark-d"
				src={`/plugin-icons/${id}?v=4&theme=dark`}
				alt=""
				width={size}
				height={size}
				decoding="async"
				loading="lazy"
			/>
		</span>
	);
}
