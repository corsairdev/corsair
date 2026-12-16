import type { Metadata } from 'next';

import { RustHero } from '@/components/site/lab/rust/rust-hero';

export const metadata: Metadata = {
	title: 'Rust (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <RustHero />;
}
