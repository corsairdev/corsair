import { z } from 'zod';

export const pathSegment = z
	.string()
	.trim()
	.min(1)
	.refine(
		(value) => value !== '.' && value !== '..' && !value.includes('/'),
		'Expected a single path segment',
	);
