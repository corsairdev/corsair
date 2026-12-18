import type { Metadata } from 'next';
import { clampMetaDescription } from '@/lib/page-seo';
import { home } from './products';

export const origin = 'https://corsair.dev';
export function meta(path: string, title: string, body: string): Metadata {
	const description = clampMetaDescription(body);
	const image = {
		url: origin + home + '/share' + (path === '/' ? '/home' : path),
		width: 1200,
		height: 630,
		alt: title,
	};
	return {
		title,
		description,
		robots: { index: false, follow: false },
		alternates: { canonical: path },
		openGraph: { title, description, url: origin + path, images: [image] },
		twitter: {
			card: 'summary_large_image',
			title,
			description,
			images: [image],
		},
	};
}
