import type { ReactNode } from 'react';

import { VariantSwitcher } from '@/components/site/lab/variant-switcher';

/** Homepage variants for review: each page, plus the switcher pinned to the bottom. */
export default function LabLayout({ children }: { children: ReactNode }) {
	return (
		<>
			{children}
			{/* room so the switcher never covers the footer's last line */}
			<div aria-hidden style={{ height: 72 }} />
			<VariantSwitcher />
		</>
	);
}
