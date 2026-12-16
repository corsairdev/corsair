/** A historic drawing printed into the paper, with its credit line. */
export function Plate({
	src,
	alt,
	width,
	height,
	title,
	credit,
}: {
	src: string;
	alt: string;
	width: number;
	height: number;
	title: string;
	credit: string;
}) {
	return (
		<figure className="bp-elevation">
			<img src={src} alt={alt} width={width} height={height} />
			<figcaption>
				<span>{title}</span>
				<span>{credit}</span>
			</figcaption>
		</figure>
	);
}
