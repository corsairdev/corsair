import { createHmac } from 'node:crypto';
import type { TransloaditContext } from './index';
import {
	matchTransloaditTenant,
	matchTransloaditWebhook,
	transloaditWebhooksNested,
} from './webhooks';

const secret = 'fixture-notification-key';
const ctx = {
	key: JSON.stringify(['fixture-old-key', secret]),
	options: {},
} as TransloaditContext;
it.each([
	{ ok: 'ASSEMBLY_COMPLETED' },
	{ ok: 'ASSEMBLY_CANCELED' },
	{ error: 'ASSEMBLY_EXECUTION_FAILED' },
])(
	'verifies the exact signed transloadit form string for %p',
	async (status) => {
		const data = {
			...status,
			assembly_id: '23c96d084c744219a2ce156772ec3211',
			account_id: '1024814',
		};
		const raw = JSON.stringify({
			...data,
			uploads: [{ meta: { width: 320, latitude: 12.34, longitude: 56.78 } }],
			results: {
				resized: [{ meta: { width: 160, latitude: 12.34, longitude: 56.78 } }],
			},
			params: JSON.stringify({
				auth: { key: 'fixture-auth-key' },
				template_id: 'fixture-template',
			}),
		});
		const body = {
			transloadit: raw,
			signature: createHmac('sha1', secret).update(raw).digest('hex'),
		};
		const webhook = transloaditWebhooksNested.assemblies.finished;
		const request = { body, payload: body, headers: {} };
		expect(matchTransloaditWebhook(request)).toBe(true);
		expect(matchTransloaditTenant(request)).toEqual({
			linkType: 'account_id',
			externalId: '1024814',
		});
		expect(webhook.match(request)).toBe(true);
		await expect(webhook.handler(ctx, request)).resolves.toEqual({
			success: true,
			statusCode: 200,
			data: {
				...data,
				uploads: [{ meta: { width: 320 } }],
				results: { resized: [{ meta: { width: 160 } }] },
				params: '{"template_id":"fixture-template"}',
			},
		});
		await expect(
			webhook.handler({ options: {} } as TransloaditContext, {
				...request,
				hubVerified: true,
				payload: { transloadit: raw },
			}),
		).resolves.toMatchObject({ success: true, statusCode: 200 });
		await expect(
			webhook.handler(ctx, {
				...request,
				payload: { ...body, transloadit: `${raw} ` },
			}),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	},
);
