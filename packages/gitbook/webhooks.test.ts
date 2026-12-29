import { createHmac } from 'node:crypto';
import type { GitBookContext } from './index';
import { matches, tenant, webhooks } from './webhooks';

const key = 'fixture';
const ctx = { key: 'install\n' + key } as GitBookContext;
const base = { installationId: 'install', eventId: 'event' };
const cases = [
	[
		webhooks.spaces.contentUpdated,
		{
			...base,
			type: 'space_content_updated',
			spaceId: 'space',
			revisionId: 'revision',
		},
	],
	[webhooks.sites.view, { ...base, type: 'site_view', siteId: 'site' }],
	[
		webhooks.sites.feedback,
		{
			...base,
			type: 'page_feedback',
			siteId: 'site',
			spaceId: 'space',
			pageId: 'page',
		},
	],
] as const;
for (const [hook, event] of cases)
	it('verifies ' + event.type + ' and emits only identifiers', async () => {
		const payload = {
			...event,
			visitor: { ip: 'private' },
			feedback: { comment: 'private' },
			url: 'private',
		};
		await expect(
			hook.handler({} as GitBookContext, {
				headers: {},
				payload,
				hubVerified: true,
			}),
		).resolves.toEqual({ success: true, statusCode: 200, data: event });
		await expect(
			hook.handler({} as GitBookContext, {
				headers: {},
				payload: {},
				hubVerified: true,
			}),
		).resolves.toMatchObject({ success: false, statusCode: 400 });
		const rawBody = JSON.stringify(payload);
		const signed = (age: number) => {
			const timestamp = Math.floor(Date.now() / 1000) - age;
			return {
				'X-GitBook-Signature':
					't=' +
					timestamp +
					',v1=' +
					createHmac('sha256', key)
						.update(timestamp + '.' + rawBody)
						.digest('hex'),
			};
		};
		const headers = signed(0);
		expect(matches({ headers, body: payload })).toBe(true);
		expect(tenant({ headers, body: payload })).toEqual({
			linkType: 'installation_id',
			externalId: 'install',
		});
		expect(hook.match({ headers, body: payload })).toBe(true);
		await expect(
			hook.handler(ctx, { headers, payload, rawBody }),
		).resolves.toEqual({ success: true, statusCode: 200, data: event });
		for (const req of [
			{ headers, payload },
			{ headers, payload, rawBody: rawBody + ' ' },
			{ headers: signed(330), payload, rawBody },
			{ headers: signed(-330), payload, rawBody },
		]) {
			await expect(hook.handler(ctx, req)).resolves.toMatchObject({
				success: false,
			});
		}
		await expect(
			hook.handler(
				{ ...ctx, key: 'other\n' + key },
				{ headers, payload, rawBody },
			),
		).resolves.toMatchObject({ success: false });
	});
