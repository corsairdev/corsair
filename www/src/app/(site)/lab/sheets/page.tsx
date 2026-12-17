import type { Metadata } from 'next';

import { SheetsPage } from '@/components/site/lab/sheets/sheets-page';

export const metadata: Metadata = {
	title: 'Sheet set (homepage lab)',
	robots: { index: false },
};

/** The building is only Corsair; every app is a sheet in the drawing set. */
export default function Page() {
	return <SheetsPage />;
}
