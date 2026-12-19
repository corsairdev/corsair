import { z } from 'zod';

const uniqueId = z.string().regex(/^[A-Za-z0-9_-]{1,80}$/);
const page = z.number().int().min(1).max(100).optional();
const pageSize = z.number().int().min(1).max(100).optional();
const ok = z.object({ ok: z.literal(true) });

export const EndpointInputSchemas = {
	'lists.list': z.object({ page, page_size: pageSize }),
	'lists.get': z.object({ unique_id: uniqueId }),
	'qrcodes.create': z.object({}),
};

export const EndpointOutputSchemas = {
	'lists.list': ok,
	'lists.get': ok,
	'qrcodes.create': ok,
};
