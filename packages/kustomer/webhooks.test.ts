import { createHmac } from 'node:crypto';
import type { KustomerContext } from './index';
import { matches, tenant, webhooks } from './webhooks';

const org = 'a'.repeat(24);
const secret = 'fixture';
const ctx = { key: org + '\n' + secret } as KustomerContext;
for (const [type, group] of Object.entries(webhooks)) {
	for (const [action, hook] of Object.entries(group)) {
		it(
			'authenticates ' + type + '.' + action + ' and drops customer data',
			async () => {
				const event = {
					id: 'b'.repeat(24),
					name: 'kustomer.' + type + '.' + action,
					org,
					data: { type, id: 'c'.repeat(24) },
				};
				const payload = {
					...event,
					data: { ...event.data, attributes: { name: 'private' } },
				};
				const rawBody = JSON.stringify(payload);
				const unconfigured = {} as KustomerContext;
				await expect(
					hook.handler(unconfigured, {
						headers: {},
						payload,
						hubVerified: true,
					}),
				).resolves.toEqual({ success: true, statusCode: 200, data: event });
				await expect(
					hook.handler(unconfigured, { headers: {}, payload, rawBody }),
				).resolves.toMatchObject({ success: false, statusCode: 401 });
				await expect(
					hook.handler(ctx, {
						headers: {},
						payload: { ...payload, org: 'f'.repeat(24) },
						hubVerified: true,
					}),
				).resolves.toMatchObject({ success: false, statusCode: 400 });
				const headers = {
					'X-Kustomer-Webhook-Signature': createHmac('sha256', secret)
						.update(rawBody)
						.digest('hex'),
				};
				expect(matches({ headers, body: payload })).toBe(true);
				expect(tenant({ headers, body: payload })).toEqual({
					linkType: 'organization_id',
					externalId: org,
				});
				expect(hook.match({ headers, body: payload })).toBe(true);
				await expect(
					hook.handler(ctx, { headers, payload, rawBody }),
				).resolves.toEqual({ success: true, statusCode: 200, data: event });
				await expect(
					hook.handler(ctx, { headers, payload, rawBody: rawBody + ' ' }),
				).resolves.toMatchObject({ success: false });
				await expect(
					hook.handler(ctx, { headers, payload }),
				).resolves.toMatchObject({ success: false });
				await expect(
					hook.handler(
						{ ...ctx, key: 'different\n' + secret },
						{ headers, payload, rawBody },
					),
				).resolves.toMatchObject({ success: false });
			},
		);
	}
}
