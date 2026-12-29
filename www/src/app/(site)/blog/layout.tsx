import type { Metadata } from 'next';
import type { ReactNode } from 'react';

// Without this, Google may show a post's pictures only as small thumbnails.
export const metadata: Metadata = {
	robots: { 'max-image-preview': 'large' },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
	return children;
}
