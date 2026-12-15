import type { XataContext } from '..';
import { textList, xataCall, xataKey } from '../client';

const orgPattern = /^[A-Za-z0-9_~:-]{1,80}$/;
const idPattern = /^[A-Za-z0-9_.:~-]{1,120}$/;

function orgId(value: string): string {
	if (!orgPattern.test(value)) throw new Error('organization id is invalid');
	return encodeURIComponent(value);
}

function projectId(value: string): string {
	if (!idPattern.test(value)) throw new Error('project id is invalid');
	return encodeURIComponent(value);
}

function label(value: string, name: string): string {
	const text = value.trim();
	if (!/^[\p{L}\p{N} ._:/~-]{1,80}$/u.test(text))
		throw new Error(`${name} is invalid`);
	return text;
}

async function run(
	ctx: XataContext,
	method: 'GET' | 'PUT',
	url: string,
	extra?: { query?: Record<string, string>; body?: Record<string, unknown> },
): Promise<unknown> {
	return xataCall({ key: xataKey(ctx.key), method, url, ...extra });
}

function org(input: { organization_id: string }): string {
	return orgId(input.organization_id);
}

export const xataEndpointsNested = {
	organizations: {
		get: async (input: { organization_id: string }, ctx: XataContext) => {
			const body = await run(ctx, 'GET', `/organizations/${org(input)}`);
			const row =
				body && typeof body === 'object'
					? (body as Record<string, unknown>)
					: {};
			return {
				id: typeof row.id === 'string' ? row.id : input.organization_id,
				name: typeof row.name === 'string' ? row.name.slice(0, 80) : '',
			};
		},
		update: async (
			input: { organization_id: string; name: string },
			ctx: XataContext,
		) => {
			const name = label(input.name, 'name');
			const body = await run(ctx, 'PUT', `/organizations/${org(input)}`, {
				body: { name },
			});
			const row =
				body && typeof body === 'object'
					? (body as Record<string, unknown>)
					: {};
			return {
				id: typeof row.id === 'string' ? row.id : input.organization_id,
				name: typeof row.name === 'string' ? row.name.slice(0, 80) : name,
			};
		},
		limits: async (
			input: { organization_id: string; project_id: string },
			ctx: XataContext,
		) => {
			const body = await run(
				ctx,
				'GET',
				`/organizations/${org(input)}/projects/${projectId(input.project_id)}/limits`,
			);
			const row =
				body && typeof body === 'object'
					? (body as Record<string, unknown>)
					: {};
			const number = (key: string) =>
				typeof row[key] === 'number' ? (row[key] as number) : 0;
			return {
				max_branches: number('maxBranchesPerProject'),
				max_instances: number('maxInstancesPerBranch'),
			};
		},
		keys: async (input: { organization_id: string }, ctx: XataContext) => {
			const body = await run(
				ctx,
				'GET',
				`/organizations/${org(input)}/api-keys`,
			);
			const row =
				body && typeof body === 'object'
					? (body as Record<string, unknown>)
					: {};
			const items = Array.isArray(row.keys) ? row.keys : [];
			return {
				keys: items
					.flatMap((item) => {
						if (!item || typeof item !== 'object') return [];
						const record = item as Record<string, unknown>;
						const id =
							typeof record.id === 'string' ? record.id.slice(0, 80) : '';
						const name =
							typeof record.name === 'string' ? record.name.slice(0, 80) : '';
						return id ? [{ id, name }] : [];
					})
					.slice(0, 50),
			};
		},
	},
	catalog: {
		regions: async (input: { organization_id: string }, ctx: XataContext) => {
			const body = await run(
				ctx,
				'GET',
				`/organizations/${org(input)}/regions`,
			);
			return { regions: textList(body, 'regions') };
		},
		images: async (
			input: { organization_id: string; region?: string },
			ctx: XataContext,
		) => {
			const body = await run(
				ctx,
				'GET',
				`/organizations/${org(input)}/images`,
				{
					...(input.region
						? { query: { region: label(input.region, 'region') } }
						: {}),
				},
			);
			return { images: textList(body, 'images') };
		},
		extensions: async (
			input: { organization_id: string; image: string; region?: string },
			ctx: XataContext,
		) => {
			const body = await run(
				ctx,
				'GET',
				`/organizations/${org(input)}/extensions`,
				{
					query: {
						image: label(input.image, 'image'),
						...(input.region ? { region: label(input.region, 'region') } : {}),
					},
				},
			);
			return { extensions: textList(body, 'extensions') };
		},
		instanceTypes: async (
			input: { organization_id: string; region: string },
			ctx: XataContext,
		) => {
			const body = await run(
				ctx,
				'GET',
				`/organizations/${org(input)}/instanceTypes`,
				{
					query: { region: label(input.region, 'region') },
				},
			);
			const row =
				body && typeof body === 'object'
					? (body as Record<string, unknown>)
					: {};
			const items = Array.isArray(row.instanceTypes) ? row.instanceTypes : [];
			return {
				instance_types: items
					.flatMap((item) => {
						if (!item || typeof item !== 'object') return [];
						const record = item as Record<string, unknown>;
						const name =
							typeof record.name === 'string' ? record.name.slice(0, 80) : '';
						const vcpus = typeof record.vcpus === 'number' ? record.vcpus : 0;
						return name ? [{ name, vcpus }] : [];
					})
					.slice(0, 50),
			};
		},
	},
} as const;
