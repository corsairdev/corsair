import type { ReactNode } from 'react';

import { VariantSwitcher } from '@/components/site/lab/variant-switcher';

/** Homepage variants for review: each page, plus the switcher in the corner. No space is added under the page, so footers end flush with the bottom. */
export default function LabLayout({ children }: { children: ReactNode }) {
	return (
		<>
			{children}
			<VariantSwitcher />
		</>
	);
}
