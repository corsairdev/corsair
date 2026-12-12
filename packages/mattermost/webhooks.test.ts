import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { mattermost } from './index';

const body = {
	team_id: 'kwoknj9nwpypzgzy78wkw516qe',
	channel_id: 'hawos4dqtby53pd64o4a4cmeoo',
	post_id: 'axdygg1957njfe5pu38saikdho',
	user_id: 'rnina9994bde8mua79zqcg5hmo',
	timestamp: '1445532266',
	text: 'some text here',
	user_name: 'somename',
	trigger_word: 'some',
};
const other = { ...body, team_id: '30a9qxzwxbyp9q5j5bz6yo5kya' };
it('verifies both delivery encodings and routes by the stored team rather than the token', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'mattermost', 'harbor');
		const delivered = jest.fn();
		const corsair = createCorsair({
			plugins: [
				mattermost({
					webhookHooks: {
						messages: {
							receive: {
								after: async (_ctx, result) => {
									delivered(result.data);
								},
							},
						},
					},
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		const a = corsair.withTenant('harbor').mattermost.keys;
		const b = corsair.withTenant('ridge').mattermost.keys;
		await a.issue_new_dek();
		await b.issue_new_dek();
		await a.set_webhook_team_id(body.team_id);
		await b.set_webhook_team_id(other.team_id);
		await a.set_webhook_signature(
			JSON.stringify(['mock-harbor-a', 'mock-harbor-b']),
		);
		await b.set_webhook_signature('mock-ridge');
		await expect(
			processWebhook(
				corsair,
				{ 'Content-Type': 'application/json' },
				JSON.stringify({ ...body, token: 'mock-harbor-a' }),
			),
		).resolves.toMatchObject({ response: { success: true } });
		const form = new URLSearchParams({
			...other,
			token: 'mock-ridge',
		}).toString();
		await expect(
			processWebhook(
				corsair,
				{ 'Content-Type': 'application/x-www-form-urlencoded' },
				Object.fromEntries(new URLSearchParams(form)),
			),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				{},
				JSON.stringify({ ...other, token: 'mock-harbor-b' }),
			),
		).resolves.toMatchObject({ response: { success: false, statusCode: 401 } });
		await expect(
			processWebhook(corsair, {}, body, undefined, {
				plugin: 'mattermost',
				hubVerified: true,
			}),
		).resolves.toMatchObject({ response: { success: true } });
		expect(delivered).toHaveBeenCalledTimes(3);
		expect(delivered.mock.calls[0]?.[0]).toEqual({
			team_id: body.team_id,
			channel_id: body.channel_id,
			post_id: body.post_id,
			user_id: body.user_id,
			timestamp: body.timestamp,
		});
	} finally {
		db.cleanup();
	}
});
