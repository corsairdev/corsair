'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';

// A long list on a phone: the first five, and a button for the rest. On a
// larger screen it is only the list.
export function Rows({
	count,
	name,
	children,
}: {
	count: number;
	// What the rows are, for the button.
	name: string;
	children: ReactNode;
}) {
	const [all, setAll] = useState(false);
	return (
		<div className="gd-rows" data-all={all}>
			{children}
			{count > 6 && !all && (
				<button type="button" className="as-copy" onClick={() => setAll(true)}>
					Show {count - 5} more {name}
				</button>
			)}
		</div>
	);
}
