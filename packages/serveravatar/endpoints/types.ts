import { z } from 'zod';

const orgId = z.number().int().min(1).max(2_000_000_000);
const id = z.string().min(1).max(40);
const name = z.string().max(200);
const page = z.number().int().positive().optional();

export const EndpointInputSchemas = {
	'backups.destroy': z.object({
		organization_id: orgId,
		ids: z.array(orgId).min(1).max(20),
	}),
	'organizations.get': z.object({ organization_id: orgId }),
	'applications.list': z.object({ organization_id: orgId, page }),
	'backups.archived': z.object({
		organization_id: orgId,
		type: z.enum(['filesystem', 'database', 'application']),
		page,
	}),
	'backups.presets': z.object({ organization_id: orgId, server_id: orgId }),
	'backups.list': z.object({ organization_id: orgId, page }),
	'backups.deletedServers': z.object({ organization_id: orgId }),
	'providers.servers': z.object({ organization_id: orgId, page }),
	'providers.storage': z.object({ organization_id: orgId, page }),
	'cronjobs.presets': z.object({ organization_id: orgId, server_id: orgId }),
	'databases.list': z.object({ organization_id: orgId, page }),
	'providers.git': z.object({ organization_id: orgId, page }),
	'members.list': z.object({ organization_id: orgId, page }),
	'organizations.list': z.strictObject({}),
	'servers.list': z.object({ organization_id: orgId, page }),
	'timezones.list': z.strictObject({}),
	'languages.list': z.strictObject({}),
};

const named = z.object({ id, name });
const provided = z.object({ id, provider: z.string().max(40) });
const statusRow = z.object({ id, status: z.string().max(40) });

export const EndpointOutputSchemas = {
	'backups.destroy': z.object({ ok: z.literal(true) }),
	'organizations.get': named,
	'applications.list': z.object({ applications: z.array(named) }),
	'backups.archived': z.object({ backups: z.array(statusRow) }),
	'backups.presets': z.object({
		schedules: z.array(z.string().max(40)),
		retention: z.array(z.string().max(40)),
	}),
	'backups.list': z.object({ backups: z.array(statusRow) }),
	'backups.deletedServers': z.object({ servers: z.array(named) }),
	'providers.servers': z.object({
		providers: z.array(z.object({ id, name, provider: z.string().max(40) })),
	}),
	'providers.storage': z.object({ providers: z.array(provided) }),
	'cronjobs.presets': z.object({
		presets: z.array(
			z.object({ id: z.string().max(40), label: z.string().max(80) }),
		),
	}),
	'databases.list': z.object({ databases: z.array(named) }),
	'providers.git': z.object({ providers: z.array(provided) }),
	'members.list': z.object({
		members: z.array(z.object({ id, designation: z.string().max(80) })),
	}),
	'organizations.list': z.object({ organizations: z.array(named) }),
	'servers.list': z.object({ servers: z.array(named) }),
	'timezones.list': z.object({
		timezones: z.array(
			z.object({ id: z.string().max(80), label: z.string().max(80) }),
		),
	}),
	'languages.list': z.object({
		languages: z.array(
			z.object({ code: z.string().max(20), name: z.string().max(80) }),
		),
	}),
};
