import { z } from 'zod';

const projectId = z.string().regex(/^pr_[A-Za-z0-9]{4,80}$/);
const name = z.string().min(1).max(120);
const id = z.string().min(1).max(80);

export const EndpointInputSchemas = {
	'projects.create': z.object({ name }),
	'projects.delete': z.object({ id: projectId }),
	'experiments.list': z.object({ project_id: projectId }),
	'sessions.list': z.object({
		project_id: projectId,
		page: z.number().int().min(1).max(20).optional(),
		size: z.number().int().min(1).max(20).optional(),
	}),
};

export const EndpointOutputSchemas = {
	'projects.create': z.object({ id, name }),
	'projects.delete': z.object({ ok: z.literal(true) }),
	'experiments.list': z.object({
		experiments: z.array(z.object({ id, name })),
	}),
	'sessions.list': z.object({
		sessions: z.array(z.object({ id })),
	}),
};
