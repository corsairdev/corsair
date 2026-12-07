import type { CloverContext } from '../index';
import { cloverWebhooks, matchCloverTenantWebhook } from './index';

const key = 'mock-clover-auth-code';
const ctx = { key } as CloverContext;

it('preserves all merchant events in a Clover app delivery', async () => {
	const body = {
		appId: 'DRKVJT2ZRRRSC',
		merchants: {
			XYZVJT2ZRRRSC: [
				{ objectId: 'O:GHIVJT2ABCRSC', type: 'CREATE', ts: 1537970958000 },
			],
			MNOVJT2ZRRRSC: [
				{ objectId: 'O:ABCVJTABCRRSC', type: 'UPDATE', ts: 1536156558000 },
			],
		},
	};
	const headers = { 'X-Clover-Auth': key };
	expect(matchCloverTenantWebhook({ headers, body })).toEqual({
		linkType: 'app_id',
		externalId: 'DRKVJT2ZRRRSC',
	});
	await expect(
		cloverWebhooks.events.delivery.handler(ctx, { headers, payload: body }),
	).resolves.toEqual({ success: true, data: body });
	await expect(
		cloverWebhooks.events.delivery.handler(ctx, {
			headers: { 'X-Clover-Auth': 'wrong' },
			payload: body,
		}),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

it('routes the unsigned verification ping only with an explicit Clover app', async () => {
	const body = { verificationCode: '5220ecf5-7dea-4396-bOba-a1659c182887' };
	const query = { clover_app: 'DRKVJT2ZRRRSC' };
	expect(matchCloverTenantWebhook({ body, headers: {} })).toBeNull();
	expect(matchCloverTenantWebhook({ body, headers: {}, query })).toEqual({
		linkType: 'app_id',
		externalId: 'DRKVJT2ZRRRSC',
	});
	await expect(
		cloverWebhooks.events.verify.handler(ctx, {
			payload: body,
			headers: {},
			query,
		}),
	).resolves.toEqual({ success: true, data: body });
});
