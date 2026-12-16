import type { Metadata } from 'next';

import { BlueprintPageOwn } from '@/components/site/lab/blueprint/blueprint-page-own';

export const metadata: Metadata = {
	title: 'Blueprint, own building (homepage lab)',
	robots: { index: false },
};

export default function Page() {
	return <BlueprintPageOwn />;
}
