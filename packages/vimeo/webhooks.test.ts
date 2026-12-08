import { createHmac } from 'node:crypto';
import type { VimeoContext } from './index';
import { matchesVimeoWebhook, vimeoEvents, vimeoWebhooks } from './webhooks';

const key = 'fixture-signing-secret';
const ctx = { key } as VimeoContext;

it.each(Object.keys(vimeoEvents) as (keyof typeof vimeoEvents)[])(
	'verifies and parses %s',
	async (event) => {
		const body = {
			webhook_type: vimeoEvents[event],
			data: { video_uri: '/videos/890352789' },
			timestamp: 1644961452,
		};
		const rawBody = JSON.stringify(body);
		const headers = {
			'X-Webhook-Signature': createHmac('sha256', key)
				.update(rawBody)
				.digest('hex'),
		};
		const handler = vimeoWebhooks.events[event];
		expect(matchesVimeoWebhook({ headers, body })).toBe(true);
		expect(handler.match({ headers, body })).toBe(true);
		await expect(
			handler.handler(ctx, { headers, rawBody, payload: body }),
		).resolves.toEqual({ success: true, data: body });
		const deliveredFromHub = await handler.handler({} as VimeoContext, {
			hubVerified: true,
			headers: {},
			payload: body,
		});
		expect(deliveredFromHub).toMatchObject({ success: true, data: body });
		expect(deliveredFromHub?.statusCode ?? 200).toBe(200);
		await expect(
			handler.handler(ctx, { headers, rawBody: rawBody + ' ', payload: body }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
		await expect(
			handler.handler(ctx, { headers: {}, rawBody, payload: body }),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);
