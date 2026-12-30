import { z } from 'zod';

const token = z.string().regex(/^[!-~]+$/);
export const credentials = z.tuple([
	token,
	token.refine((v) => !v.includes(':')),
]);
