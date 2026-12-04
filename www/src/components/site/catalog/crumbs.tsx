import Link from 'next/link';

export function Crumbs({
	items,
}: {
	items: { label: string; href?: string }[];
}) {
	return (
		<nav aria-label="Breadcrumb" className="crumbs">
			{items.map((it, i) => (
				<span key={it.label}>
					{i > 0 && <i aria-hidden="true">/</i>}
					{it.href ? (
						<Link href={it.href}>{it.label}</Link>
					) : (
						<span aria-current="page">{it.label}</span>
					)}
				</span>
			))}
		</nav>
	);
}
