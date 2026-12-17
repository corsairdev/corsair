import type { SidetrackerContext } from '..';
import { sidetrackerCall } from '../client';
import { EndpointInputSchemas as inputs } from './types';

const ok = { ok: true } as const;

async function call(
	ctx: SidetrackerContext,
	method: 'GET' | 'POST',
	url: string,
	query?: Record<string, string>,
) {
	await sidetrackerCall({ key: ctx.key, method, url, query });
	return ok;
}

export const sidetrackerEndpointsNested = {
	lists: {
		list: async (
			ctx: SidetrackerContext,
			input: { page?: number; page_size?: number },
		) => {
			const parsed = inputs['lists.list'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Sidetracker input');
			const query: Record<string, string> = {};
			if (parsed.data.page !== undefined) query.page = String(parsed.data.page);
			if (parsed.data.page_size !== undefined)
				query.page_size = String(parsed.data.page_size);
			return call(
				ctx,
				'GET',
				'/api/lists',
				Object.keys(query).length ? query : undefined,
			);
		},
		get: async (ctx: SidetrackerContext, input: { unique_id: string }) => {
			const parsed = inputs['lists.get'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Sidetracker input');
			return call(ctx, 'GET', `/api/lists/${parsed.data.unique_id}`);
		},
	},
	qrcodes: {
		create: async (ctx: SidetrackerContext, _input: Record<string, never>) => {
			const parsed = inputs['qrcodes.create'].safeParse(_input);
			if (!parsed.success) throw new Error('Invalid Sidetracker input');
			return call(ctx, 'POST', '/api/generate_qrcode');
		},
	},
};
