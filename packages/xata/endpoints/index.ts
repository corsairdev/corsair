import { z } from 'zod';
import type { XataContext } from '..';
import { xataCall } from '../client';
import { EndpointInputSchemas as inputs } from './types';

const named = z.object({
	id: z.string().min(1),
	name: z.string(),
});

function org(id: string) {
	return `/organizations/${encodeURIComponent(id)}`;
}

async function call(
	ctx: XataContext,
	method: 'GET' | 'PUT',
	url: string,
	extra?: { query?: Record<string, string>; body?: Record<string, unknown> },
) {
	return xataCall({ key: ctx.key, method, url, ...extra });
}

function names(body: unknown, key: string, field: 'id' | 'name') {
	const parsed = z
		.object({
			[key]: z.array(z.object({ [field]: z.string().min(1) })),
		})
		.safeParse(body);
	if (!parsed.success) throw new Error('Invalid Xata response');
	const rows = parsed.data[key];
	if (!rows) throw new Error('Invalid Xata response');
	return rows.slice(0, 20).flatMap((row) => {
		const value = row[field];
		return value ? [value] : [];
	});
}

export const xataEndpointsNested = {
	organizations: {
		get: async (ctx: XataContext, input: { organization_id: string }) => {
			const parsed = inputs['organizations.get'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(ctx, 'GET', org(parsed.data.organization_id));
			const row = named.safeParse(body);
			if (!row.success) throw new Error('Invalid Xata response');
			return row.data;
		},
		update: async (
			ctx: XataContext,
			input: { organization_id: string; name: string },
		) => {
			const parsed = inputs['organizations.update'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(ctx, 'PUT', org(parsed.data.organization_id), {
				body: { name: parsed.data.name },
			});
			const row = named.safeParse(body);
			if (!row.success) throw new Error('Invalid Xata response');
			return row.data;
		},
		limits: async (
			ctx: XataContext,
			input: { organization_id: string; project_id: string },
		) => {
			const parsed = inputs['organizations.limits'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(
				ctx,
				'GET',
				`${org(parsed.data.organization_id)}/projects/${encodeURIComponent(parsed.data.project_id)}/limits`,
			);
			const row = z
				.object({
					maxBranchesPerProject: z.number().int(),
					maxInstancesPerBranch: z.number().int(),
				})
				.safeParse(body);
			if (!row.success) throw new Error('Invalid Xata response');
			return {
				max_branches: row.data.maxBranchesPerProject,
				max_instances: row.data.maxInstancesPerBranch,
			};
		},
		keys: async (ctx: XataContext, input: { organization_id: string }) => {
			const parsed = inputs['organizations.keys'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(
				ctx,
				'GET',
				`${org(parsed.data.organization_id)}/api-keys`,
			);
			const row = z.object({ keys: z.array(named) }).safeParse(body);
			if (!row.success) throw new Error('Invalid Xata response');
			return { keys: row.data.keys.slice(0, 20) };
		},
	},
	catalog: {
		regions: async (ctx: XataContext, input: { organization_id: string }) => {
			const parsed = inputs['catalog.regions'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(
				ctx,
				'GET',
				`${org(parsed.data.organization_id)}/regions`,
			);
			return { regions: names(body, 'regions', 'id') };
		},
		images: async (
			ctx: XataContext,
			input: { organization_id: string; region?: string },
		) => {
			const parsed = inputs['catalog.images'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(
				ctx,
				'GET',
				`${org(parsed.data.organization_id)}/images`,
				parsed.data.region
					? { query: { region: parsed.data.region } }
					: undefined,
			);
			return { images: names(body, 'images', 'name') };
		},
		extensions: async (
			ctx: XataContext,
			input: { organization_id: string; image: string; region?: string },
		) => {
			const parsed = inputs['catalog.extensions'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(
				ctx,
				'GET',
				`${org(parsed.data.organization_id)}/extensions`,
				{
					query: {
						image: parsed.data.image,
						...(parsed.data.region ? { region: parsed.data.region } : {}),
					},
				},
			);
			return { extensions: names(body, 'extensions', 'name') };
		},
		instanceTypes: async (
			ctx: XataContext,
			input: { organization_id: string; region: string },
		) => {
			const parsed = inputs['catalog.instanceTypes'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Xata input');
			const body = await call(
				ctx,
				'GET',
				`${org(parsed.data.organization_id)}/instanceTypes`,
				{ query: { region: parsed.data.region } },
			);
			const row = z
				.object({
					instanceTypes: z.array(
						z.object({ name: z.string().min(1), vcpus: z.number().int() }),
					),
				})
				.safeParse(body);
			if (!row.success) throw new Error('Invalid Xata response');
			return {
				instance_types: row.data.instanceTypes
					.slice(0, 20)
					.map(({ name, vcpus }) => ({ name, vcpus })),
			};
		},
	},
};
