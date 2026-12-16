import { z } from 'zod';

const banner = z.object({ id: z.string().min(1), status: z.string().min(1) });

export const EndpointInputSchemas = {
	'system.info': z.object({}),
	'system.me': z.object({}),
	'banners.list': z.object({
		limit: z.number().int().min(1).max(50).optional(),
		offset: z.number().int().min(0).max(10000).optional(),
		search: z.string().trim().min(1).max(80).optional(),
		status: z
			.string()
			.regex(/^(exporting|ready|failed)$/)
			.optional(),
	}),
} as const;

export const EndpointOutputSchemas = {
	'system.info': z.object({ version: z.string() }),
	'system.me': z.object({
		id: z.string(),
		api_version: z.string(),
		backend_version: z.string(),
	}),
	'banners.list': z.object({ banners: z.array(banner) }),
} as const;
