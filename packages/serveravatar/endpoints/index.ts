import { z } from 'zod';
import type { ServeravatarContext } from '..';
import { serveravatarCall } from '../client';
import {
	EndpointInputSchemas as inputs,
	EndpointOutputSchemas as outputs,
} from './types';

const id = z
	.union([z.number().int().positive(), z.string().regex(/^[1-9]\d*$/)])
	.transform(String);
const name = z.string().min(1);
const named = z.object({ id, name });
const provider = z.object({ id, provider: name });
const backup = z.object({ id, status: name });
const backupPage = z
	.object({ data: z.array(backup) })
	.transform(({ data }) => ({ backups: data }));
const providerPage = z
	.object({ data: z.array(provider) })
	.transform(({ data }) => ({ providers: data }));
const namedPage = z
	.object({ data: z.array(named) })
	.transform(({ data }) => data);
type RequestOptions = Omit<
	Parameters<typeof serveravatarCall>[0],
	'key' | 'method'
>;
function endpoint<I, O>(
	input: z.ZodType<I>,
	options: (args: I) => RequestOptions,
	response: z.ZodType<O>,
	output: z.ZodType<O>,
) {
	return async (ctx: ServeravatarContext, args: I): Promise<O> => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw new Error('Invalid ServerAvatar input');
		const params = options(parsed.data);
		const data = await serveravatarCall({
			...params,
			key: ctx.key,
			method: params.body ? 'POST' : 'GET',
		});
		const result = response.safeParse(data);
		if (result.success) {
			const projected = output.safeParse(result.data);
			if (projected.success) return projected.data;
		}
		throw new Error('Invalid ServerAvatar response');
	};
}

type Org = { organization_id: number };
function org(input: Org) {
	return `/organizations/${input.organization_id}`;
}
function server(input: Org & { server_id: number }) {
	return `${org(input)}/servers/${input.server_id}`;
}
function paged(
	input: Org & { page?: number },
	path: string,
	pagination = false,
) {
	return {
		url: `${org(input)}/${path}`,
		query: {
			...(pagination ? { pagination: '1' } : {}),
			page: String(input.page ?? 1),
		},
	};
}

export const serveravatarEndpointsNested = {
	backups: {
		destroy: endpoint(
			inputs['backups.destroy'],
			(input) => ({
				url: org(input) + '/backups/destroy',
				body: { ids: input.ids },
			}),
			z
				.object({
					message: z
						.string()
						.regex(
							/^Backup files successfully deleted(?: from your cloud storage provider)?\.?$/i,
						),
				})
				.transform((): { ok: true } => ({ ok: true })),
			outputs['backups.destroy'],
		),
		archived: endpoint(
			inputs['backups.archived'],
			(input) => paged(input, `backups/archive/${input.type}`),
			backupPage,
			outputs['backups.archived'],
		),
		presets: endpoint(
			inputs['backups.presets'],
			(input) => ({ url: server(input) + '/backups/presets' }),
			z
				.object({ schedules: z.array(name), retentionPeriod: z.array(name) })
				.transform(({ schedules, retentionPeriod }) => ({
					schedules,
					retention: retentionPeriod,
				})),
			outputs['backups.presets'],
		),
		list: endpoint(
			inputs['backups.list'],
			(input) => paged(input, 'backups'),
			backupPage,
			outputs['backups.list'],
		),
		deletedServers: endpoint(
			inputs['backups.deletedServers'],
			(input) => ({ url: org(input) + '/backups/deleted-server' }),
			z.object({ servers: z.array(named) }),
			outputs['backups.deletedServers'],
		),
	},
	organizations: {
		get: endpoint(
			inputs['organizations.get'],
			(input) => ({ url: org(input) }),
			z
				.object({ organization: named })
				.transform(({ organization }) => organization),
			outputs['organizations.get'],
		),
		list: endpoint(
			inputs['organizations.list'],
			() => ({ url: '/organizations' }),
			z.object({ organizations: z.array(named) }),
			outputs['organizations.list'],
		),
	},
	applications: {
		list: endpoint(
			inputs['applications.list'],
			(input) => paged(input, 'applications'),
			z.object({ applications: namedPage }),
			outputs['applications.list'],
		),
	},
	providers: {
		servers: endpoint(
			inputs['providers.servers'],
			(input) => paged(input, 'cloud-server-providers', true),
			z
				.object({ data: z.array(provider.extend({ name: z.string() })) })
				.transform(({ data }) => ({ providers: data })),
			outputs['providers.servers'],
		),
		storage: endpoint(
			inputs['providers.storage'],
			(input) => paged(input, 'cloud-storage-providers', true),
			providerPage,
			outputs['providers.storage'],
		),
		git: endpoint(
			inputs['providers.git'],
			(input) => paged(input, 'git-providers'),
			providerPage,
			outputs['providers.git'],
		),
	},
	cronjobs: {
		presets: endpoint(
			inputs['cronjobs.presets'],
			(input) => ({ url: server(input) + '/cronjobs/presets' }),
			z.object({ presets: z.record(name, name) }).transform(({ presets }) => ({
				presets: Object.entries(presets).map(([id, label]) => ({
					id,
					label,
				})),
			})),
			outputs['cronjobs.presets'],
		),
	},
	databases: {
		list: endpoint(
			inputs['databases.list'],
			(input) => paged(input, 'databases', true),
			z.object({ databases: namedPage }),
			outputs['databases.list'],
		),
	},
	members: {
		list: endpoint(
			inputs['members.list'],
			(input) => paged(input, 'members'),
			z
				.object({
					members: z.object({
						data: z.array(z.object({ id, designation: name })),
					}),
				})
				.transform(({ members }) => ({ members: members.data })),
			outputs['members.list'],
		),
	},
	servers: {
		list: endpoint(
			inputs['servers.list'],
			(input) => paged(input, 'servers', true),
			z.object({ servers: namedPage }),
			outputs['servers.list'],
		),
	},
	timezones: {
		list: endpoint(
			inputs['timezones.list'],
			() => ({ url: '/timezone' }),
			z
				.record(
					z.string().regex(/^(?:UTC|[A-Za-z_]+\/[A-Za-z0-9_+\-/]+)$/),
					name,
				)
				.transform((rows) => ({
					timezones: Object.entries(rows).map(([id, label]) => ({ id, label })),
				})),
			outputs['timezones.list'],
		),
	},
	languages: {
		list: endpoint(
			inputs['languages.list'],
			() => ({ url: '/wp/languages' }),
			z.object({
				languages: z.array(
					z
						.object({ language: name, english_name: name })
						.transform(({ language, english_name }) => ({
							code: language,
							name: english_name,
						})),
				),
			}),
			outputs['languages.list'],
		),
	},
};
