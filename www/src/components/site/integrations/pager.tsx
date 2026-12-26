import {
	integrationsPageCount,
	integrationsPagePath,
} from '@/lib/integrations-listing';

// Every page of the directory links to every other one, so a search engine
// reaches all apps from any of them.
export function Pager({ page, total }: { page: number; total: number }) {
	const count = integrationsPageCount(total);
	if (count < 2) return null;
	return (
		<nav className="as-width directory-pages" aria-label="Directory pages">
			<strong>Browse by page</strong>
			{Array.from({ length: count }, (_, i) => i + 1).map((n) =>
				n === page ? (
					<b key={n} aria-current="page">
						{n}
					</b>
				) : (
					<a key={n} href={integrationsPagePath(n)}>
						{n}
					</a>
				),
			)}
		</nav>
	);
}
