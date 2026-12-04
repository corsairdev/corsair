import type { Metadata } from 'next';
import './(legacy)/globals.css';
import '@/components/landing/theme.css';
import { SiteAnalytics } from '@/components/site-shell';
import { cn } from '@/lib/utils';
import { aleo, azeretMono, hostGrotesk } from './(legacy)/fonts';
import NotFound from './(legacy)/not-found';

// With two root layouts, (legacy) and (site), a URL that matches no route has no
// layout to render app/not-found in; Next renders this page for it instead.
export const metadata: Metadata = {
	title: 'Page not found | Corsair',
	robots: { index: false },
};

export default function GlobalNotFound() {
	return (
		<html
			lang="en"
			className={cn(
				'scroll-smooth',
				hostGrotesk.variable,
				aleo.variable,
				azeretMono.variable,
			)}
		>
			<body className="min-h-screen antialiased">
				<NotFound />
			</body>
			<SiteAnalytics />
		</html>
	);
}
