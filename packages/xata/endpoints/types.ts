import { z } from 'zod';

const organizationId = z.string().regex(/^[A-Za-z0-9_~:-]{1,80}$/);
const projectId = z.string().regex(/^[A-Za-z0-9_.:~-]{1,120}$/);
const label = z.string().trim().min(1).max(80);
const named = z.object({ id: z.string().min(1), name: z.string() });

export const EndpointInputSchemas = {
	'organizations.get': z.object({ organization_id: organizationId }),
	'organizations.update': z.object({
		organization_id: organizationId,
		name: label,
	}),
	'organizations.limits': z.object({
		organization_id: organizationId,
		project_id: projectId,
	}),
	'organizations.keys': z.object({ organization_id: organizationId }),
	'catalog.regions': z.object({ organization_id: organizationId }),
	'catalog.images': z.object({
		organization_id: organizationId,
		region: label.optional(),
	}),
	'catalog.extensions': z.object({
		organization_id: organizationId,
		image: label,
		region: label.optional(),
	}),
	'catalog.instanceTypes': z.object({
		organization_id: organizationId,
		region: label,
	}),
};

export const EndpointOutputSchemas = {
	'organizations.get': named,
	'organizations.update': named,
	'organizations.limits': z.object({
		max_branches: z.number().int(),
		max_instances: z.number().int(),
	}),
	'organizations.keys': z.object({ keys: z.array(named) }),
	'catalog.regions': z.object({ regions: z.array(z.string()) }),
	'catalog.images': z.object({ images: z.array(z.string()) }),
	'catalog.extensions': z.object({ extensions: z.array(z.string()) }),
	'catalog.instanceTypes': z.object({
		instance_types: z.array(
			z.object({ name: z.string(), vcpus: z.number().int() }),
		),
	}),
};
