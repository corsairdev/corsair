import { z } from 'zod';

const token = z.string().regex(/^[!-~]+$/);
export const credentials = z.tuple([
	token,
	token,
	z
		.string()
		.regex(
			/^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i,
		)
		.refine((v) => !v.endsWith('.localhost')),
]);
