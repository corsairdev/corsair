// True when the reader asked their device for less motion.
export const calm = () =>
	window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// True when a mouse can point at things. A phone has none.
export const hasMouse = () =>
	window.matchMedia('(hover: hover) and (pointer: fine)').matches;
