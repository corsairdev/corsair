import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { HystructContext } from '..';
import { hystructRequest, projectWebhooks } from '../client';
import { EmptyInput, WebhookOutput } from './types';

type Endpoint<I extends z.ZodType, O extends z.ZodType> = CorsairEndpoint<
	HystructContext,
	z.input<I>,
	z.output<O>
>;

function call<T>(
	ctx: HystructContext,
	args: Omit<Parameters<typeof hystructRequest<T>>[0], 'key' | 'base'>,
): Promise<T> {
	return hystructRequest<T>({
		...args,
		key: ctx.key,
		base: 'https://api.hystruct.com',
	});
}

const listWebhooks: Endpoint<typeof EmptyInput, typeof WebhookOutput> = async (
	ctx,
	raw,
) => {
	EmptyInput.parse(raw);
	const body = await call<unknown>(ctx, {
		method: 'GET',
		path: '/v1/integrations/webhooks/list',
	});
	return WebhookOutput.parse(projectWebhooks(body));
};

export const hystructEndpointsNested = {
	webhooks: { list: listWebhooks },
} as const;
