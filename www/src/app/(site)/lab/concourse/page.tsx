import type { Metadata } from 'next';

import { ConcoursePage } from '@/components/site/lab/concourse/concourse-page';

export const metadata: Metadata = {
	title: 'Concourse (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <ConcoursePage />;
}
