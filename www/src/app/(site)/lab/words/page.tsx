import type { Metadata } from 'next';

import { WordsHero } from '@/components/site/lab/words/words-hero';

export const metadata: Metadata = {
	title: 'Words (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <WordsHero />;
}
