import { z } from 'zod';
import type { AdrapidContext } from '..';
import { adrapidCall } from '../client';
import {
	EndpointInputSchemas as inputs,
	EndpointOutputSchemas as outputs,
} from './types';

const version = z.string().trim().min(1);
const info = z.union([
	z.object({ apiVersion: version }),
	z.object({ version }),
]);
const me = z.object({
	user: z.object({ id: z.string().min(1) }),
	apiVersion: version,
	backendVersion: version,
});
const banners = z.object({ rows: outputs['banners.list'].shape.banners });

async function run<T>(
	ctx: AdrapidContext,
	url: string,
	schema: z.ZodType<T>,
	query?: Record<string, string>,
) {
	const parsed = schema.safeParse(
		await adrapidCall({ key: ctx.key, method: 'GET', url, query }),
	);
	if (!parsed.success) throw new Error('Invalid Adrapid response');
	return parsed.data;
}

export const adrapidEndpointsNested = {
	system: {
		info: async (ctx: AdrapidContext, input: Record<string, never>) => {
			inputs['system.info'].parse(input);
			const data = await run(ctx, '/', info);
			return outputs['system.info'].parse({
				version: 'apiVersion' in data ? data.apiVersion : data.version,
			});
		},
		me: async (ctx: AdrapidContext, input: Record<string, never>) => {
			inputs['system.me'].parse(input);
			const data = await run(ctx, '/me', me);
			return outputs['system.me'].parse({
				id: data.user.id,
				api_version: data.apiVersion,
				backend_version: data.backendVersion,
			});
		},
	},
	banners: {
		list: async (
			ctx: AdrapidContext,
			input: z.input<(typeof inputs)['banners.list']>,
		) => {
			const args = inputs['banners.list'].parse(input);
			const query: Record<string, string> = {};
			for (const [key, value] of Object.entries(args))
				if (value !== undefined) query[key] = String(value);
			const data = await run(ctx, '/banners', banners, query);
			return outputs['banners.list'].parse({ banners: data.rows });
		},
	},
} as const;
