import type { Metadata } from 'next';

import { NotFoundPage } from '@/components/site/not-found-page';
import { SiteAnalytics } from '@/components/site-shell';
import { siteFontClasses, THEME_INIT } from './(site)/fonts';
import './(site)/site.css';

// With two root layouts, (legacy) and (site), a URL that matches no route has no
// layout to render a not-found page in; Next renders this page for it instead.
export const metadata: Metadata = {
	title: 'Page not found | Corsair',
};

export default function GlobalNotFound() {
	return (
		<html lang="en" className={siteFontClasses} suppressHydrationWarning>
			<head>
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
			</head>
			<body>
				<NotFoundPage />
			</body>
			<SiteAnalytics />
		</html>
	);
}
