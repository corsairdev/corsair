import Link from 'next/link';

import { SiteFooter } from '@/components/site/site-footer';
import { SiteHeader } from '@/components/site/site-header';
import { DOCS_URL } from '@/lib/site/site';

/** The 404 body for the redesigned pages and for URLs that match no route. */
export function NotFoundPage() {
	return (
		<>
			<SiteHeader />
			<main className="pg">
				<div className="wrap">
					<header className="pg-head">
						<span className="eyebrow">404</span>
						<h1>Page not found</h1>
						<p>The page you are looking for doesn&apos;t exist or has moved.</p>
						<div className="pg-ctas">
							<Link className="btn primary" href="/">
								Back to home
							</Link>
							<Link className="btn outline" href="/integrations">
								Browse integrations
							</Link>
							<a className="btn outline" href={DOCS_URL}>
								Read the docs
							</a>
						</div>
					</header>
				</div>
			</main>
			<SiteFooter />
		</>
	);
}
