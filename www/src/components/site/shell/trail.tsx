export type Crumb = [string, string];
// Where you are, the way back, and the pages beside this one.
export function Trail({
	crumbs,
	beside = [],
}: {
	crumbs: Crumb[];
	beside?: Crumb[];
}) {
	const here = crumbs[crumbs.length - 1][1];
	return (
		<div className="as-width as-trail">
			<nav aria-label="Breadcrumb">
				<a href="/">Home</a>
				{crumbs.map(([name, path], i) =>
					i === crumbs.length - 1 ? (
						<span key={path} aria-current="page">
							{name}
						</span>
					) : (
						<a key={path} href={path}>
							{name}
						</a>
					),
				)}
			</nav>
			{beside.length > 0 && (
				<nav aria-label="Related pages" className="as-beside">
					{beside.map(([name, path]) => (
						<a
							key={path}
							href={path}
							aria-current={path === here ? 'page' : undefined}
						>
							{name}
						</a>
					))}
				</nav>
			)}
		</div>
	);
}
