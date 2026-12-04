import { Fragment } from 'react';

/** Catalog copy marks code with backticks: render those spans as <code>. */
export function RichText({ text }: { text: string }) {
	return (
		<>
			{text
				.split(/(`[^`]+`)/g)
				.map((part, i) =>
					part.startsWith('`') && part.endsWith('`') && part.length > 1 ? (
						<code key={i}>{part.slice(1, -1)}</code>
					) : (
						<Fragment key={i}>{part}</Fragment>
					),
				)}
		</>
	);
}
