import type { ReactNode } from 'react';
import { OnView } from '../kit/on-view';
import { Drawing } from './drawing';

// The sheet a product drawing lies on. It draws itself when it is in view.
export function ProductPlate({
	label,
	children,
	live = false,
}: {
	label: string;
	children: ReactNode;
	// Parts of the drawing can be pressed.
	live?: boolean;
}) {
	return (
		<OnView className="as-product-art">
			<style href="as-product-art" precedence="default">{`
				@media (scripting: enabled) and (prefers-reduced-motion: no-preference) {
					.ah .as-product-art:not(.as-drawn) .as-live .as-plate :is(.as-trace, .as-trace *) {
						animation: none;
					}
					/* Allow hydration to start the first trace. Fall back to the
					   finished drawing if the observer never attaches. */
					.ah .as-product-art:not(.as-drawn) .as-live {
						animation: ah-begin 1ms 600ms backwards;
					}
				}
			`}</style>
			<Drawing>
				<svg
					className="as-draft as-plate"
					role={live ? 'group' : 'img'}
					aria-label={label}
					viewBox="-320 0 640 390"
					strokeWidth={1.5}
				>
					{children}
				</svg>
			</Drawing>
		</OnView>
	);
}
