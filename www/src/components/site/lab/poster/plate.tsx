import { ArrowRight } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import type { ReactNode } from 'react';

/**
 * One poster in the series: printer's crop marks at the sheet's corners, a top
 * band (plate number, series, the pattern's name), the image field, and the
 * small print at the foot, set like a museum caption.
 */
export function Plate({
	no,
	pattern,
	labelledBy,
	className = '',
	field,
	print,
}: {
	no: string;
	pattern: string;
	labelledBy: string;
	className?: string;
	field: ReactNode;
	print: ReactNode;
}) {
	return (
		<section
			className={`pst-plate ${className}`}
			aria-labelledby={labelledBy}
			data-plate
		>
			<span className="pst-crop tl" aria-hidden="true" />
			<span className="pst-crop tr" aria-hidden="true" />
			<span className="pst-crop bl" aria-hidden="true" />
			<span className="pst-crop br" aria-hidden="true" />
			<div className="pst-band" aria-hidden="true">
				<span>Plate {no}</span>
				<span className="pst-band-series">corsair.dev</span>
				<span>{pattern}</span>
			</div>
			<div className="pst-field">{field}</div>
			<div className="pst-print">{print}</div>
		</section>
	);
}

/** The museum caption: the pattern's name, then what the picture means. */
export function Caption({
	name,
	children,
}: {
	name: string;
	children: ReactNode;
}) {
	return (
		<p className="pst-cap">
			<span className="pst-cap-name">{name}</span>
			<span>{children}</span>
		</p>
	);
}

export function More({
	href,
	children,
}: {
	href: string;
	children: ReactNode;
}) {
	const inner = (
		<>
			{children}
			<ArrowRight aria-hidden="true" weight="bold" />
		</>
	);
	return href.startsWith('/') ? (
		<Link className="pst-more" href={href}>
			{inner}
		</Link>
	) : (
		<a className="pst-more" href={href}>
			{inner}
		</a>
	);
}
