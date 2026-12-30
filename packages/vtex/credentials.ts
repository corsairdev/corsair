import { z } from 'zod';

const token = z.string().regex(/^[!-~]+$/);
export const credentials = z.tuple([
	token,
	token,
	z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
	z.enum(['vtexcommercestable', 'vtexcommercebeta']),
]);
