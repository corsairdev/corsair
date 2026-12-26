// True when the reader asked their device for less motion.
export const calm = () =>
	window.matchMedia('(prefers-reduced-motion: reduce)').matches;
