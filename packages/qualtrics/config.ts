import { z } from 'zod';

export const datacenterSchema = z
	.string()
	.regex(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$/);
export const connectionSchema = z.strictObject({
	token: z.string().regex(/^[\x21-\x7e]+$/),
	datacenter: datacenterSchema,
});

export const endpointOrigin = (datacenter: string) =>
	`https://${datacenter}.qualtrics.com`;
