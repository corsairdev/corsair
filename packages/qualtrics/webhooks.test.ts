import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { qualtrics } from './index';

const headers = { 'content-type': 'application/x-www-form-urlencoded' };
const brand = 'samplebrand';
const secret = 'test shared key';
const SurveyID = 'SV_ebdf20QralHTzQF';
const ResponseID = 'R_2wi681bbsyaTItU';
function form(brandId: string, key: string, topic: string, message: object) {
	const MSG = JSON.stringify({ SurveyID, BrandID: brandId, ...message });
	const HMAC = createHmac('sha512', key).update(MSG).digest('hex');
	const encoded = new URLSearchParams({
		Topic: `${brandId}.${topic}`,
		MSG,
		HMAC,
	});
	return Object.fromEntries(encoded);
}

it.each([
	['surveys.activated', 'controlpanel.activateSurvey', { Status: 'Active' }],
	[
		'surveys.deactivated',
		'controlpanel.deactivateSurvey',
		{ Status: 'Inactive' },
	],
	[
		'responses.started',
		`surveyengine.startedRecipientSession.${SurveyID}`,
		{ Status: 'Started', StartedDate: '2019-03-29 16:00:00' },
	],
	[
		'responses.partial',
		`surveyengine.partialResponse.${SurveyID}`,
		{ Status: 'Partial', ResponseID },
	],
	[
		'responses.completed',
		`surveyengine.completedResponse.${SurveyID}`,
		{ Status: 'Complete', ResponseID, CompletedDate: '2019-03-29 16:00:00' },
	],
])('verifies the signed message for %s', async (action, topic, data) => {
	const corsair = createCorsair({
		plugins: [qualtrics({ brandId: brand, webhookSecret: secret })],
	});
	const event = form(brand, secret, topic, data);
	await expect(processWebhook(corsair, headers, event)).resolves.toMatchObject({
		action,
		response: { success: true },
	});
	await expect(
		processWebhook(corsair, headers, { ...event, HMAC: '0'.repeat(128) }),
	).resolves.toMatchObject({ response: { statusCode: 401 } });
});

it('matches an authorized Hub retry whose signature field is absent', async () => {
	const corsair = createCorsair({ plugins: [qualtrics()] });
	const input = form(
		brand,
		secret,
		`surveyengine.completedResponse.${SurveyID}`,
		{ Status: 'Complete', ResponseID },
	);
	const retry = { Topic: input.Topic, MSG: input.MSG };
	await expect(
		processWebhook(corsair, headers, retry, undefined, {
			plugin: 'qualtrics',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		action: 'responses.completed',
		response: { success: true },
	});
});

it('routes by the brand in the signed payload and rejects the other tenant key', async () => {
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'qualtrics', 'team-a');
		const current = new Date();
		await testDb.db
			.insertInto('corsair_accounts')
			.values({
				id: 'qualtrics-account-b',
				tenant_id: 'team-b',
				integration_id: 'qualtrics-integration',
				created_at: current,
				updated_at: current,
				config: {},
				dek: undefined,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [qualtrics({ key: 'default-only', datacenter: 'yul1' })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
			multiTenancy: true,
		});
		for (const team of ['team-a', 'team-b']) {
			const { keys } = corsair.withTenant(team).qualtrics;
			await keys.issue_new_dek();
			await keys.set_qualtrics_brand_id(team);
			await keys.set_qualtrics_shared_key(`${team} signing key`);
			await keys.set_api_key(`${team}-token`);
			await keys.set_datacenter('fra1');
		}
		const topic = 'controlpanel.activateSurvey';
		const message = { Status: 'Active' };
		await expect(
			processWebhook(
				corsair,
				headers,
				form('team-a', 'team-a signing key', topic, message),
			),
		).resolves.toMatchObject({
			action: 'surveys.activated',
			response: { success: true },
		});
		await expect(
			processWebhook(
				corsair,
				headers,
				form('team-b', 'team-a signing key', topic, message),
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });
		await expect(
			processWebhook(
				corsair,
				headers,
				form('team-b', 'team-b signing key', topic, message),
			),
		).resolves.toMatchObject({
			action: 'surveys.activated',
			response: { success: true },
		});
		await corsair
			.withTenant('team-b')
			.qualtrics.keys.set_qualtrics_brand_id('team-a');
		await expect(
			processWebhook(
				corsair,
				headers,
				form('team-a', 'team-b signing key', topic, message),
				{ tenantId: 'team-b' },
			),
		).resolves.toMatchObject({ response: { success: true } });
		await expect(
			processWebhook(
				corsair,
				headers,
				form('team-a', 'team-a signing key', topic, message),
				{ tenantId: 'team-b' },
			),
		).resolves.toMatchObject({ response: { statusCode: 401 } });

		jest
			.mocked(fetch)
			.mockResolvedValueOnce(
				Response.json({ result: { elements: [], nextPage: null } }),
			);
		await corsair.withTenant('team-a').qualtrics.api.surveys.list({});
		const [url, request] = jest.mocked(fetch).mock.lastCall ?? [];
		expect(String(url)).toBe('https://fra1.qualtrics.com/API/v3/surveys');
		expect(new Headers(request?.headers).get('X-API-TOKEN')).toBe(
			'team-a-token',
		);
	} finally {
		await testDb.cleanup();
	}
});
