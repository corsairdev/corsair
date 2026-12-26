import type { Metadata } from 'next';

import { NotFound } from '@/components/site/shell/not-found';
import { SiteAnalytics } from '@/components/site-shell';
import { siteFontClasses, THEME_INIT } from './(site)/fonts';
import '@/components/site/styles/index.css';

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
				<NotFound />
			</body>
			<SiteAnalytics />
		</html>
	);
}
