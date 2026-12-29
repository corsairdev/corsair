import { createHmac } from 'node:crypto';
import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { dbtcloud } from './index';
import {
	dbtcloudEventOf,
	dbtcloudWebhooks,
	matchDbtcloudTenantWebhook,
	matchDbtcloudWebhook,
	verifyDbtcloudSignature,
} from './webhooks';

// Deliveries as documented in "Webhooks for your jobs"
// (https://docs.getdbt.com/docs/deploy/webhooks): the `Authorization` header
// is the hex HMAC-SHA256 of the raw body keyed with the webhook's
// `hmac_secret`. The payloads are the docs' three examples; the signatures
// are computed.

const SECRET = '12345abcde';

function delivery(payload: object, secret = SECRET) {
	const body = JSON.stringify(payload);
	return {
		body,
		headers: {
			'content-type': 'application/json',
			authorization: createHmac('sha256', secret).update(body).digest('hex'),
		},
	};
}

const RUN = {
	jobId: '123',
	jobName: 'Daily Job (dbt build)',
	runId: '12345',
	environmentId: '1234',
	environmentName: 'Production',
	dbtVersion: '1.0.0',
	projectName: 'Snowflake Github Demo',
	projectId: '167194',
	runReason: 'Kicked off from the UI by test@test.com',
	runStartedAt: '2023-01-31T19:28:07Z',
};

const STARTED = {
	accountId: 1,
	webhookId: 'wsu_12345abcde',
	eventId: 'wev_2L6Z3l8uPedXKPq9D2nWbPIip7Z',
	timestamp: '2023-01-31T19:28:15.742843678Z',
	eventType: 'job.run.started',
	webhookName: 'test',
	data: {
		...RUN,
		runStatus: 'Running',
		runStatusCode: 3,
		runStatusMessage: 'None',
	},
};

const COMPLETED = {
	accountId: 1,
	webhookId: 'wsu_12345abcde',
	eventId: 'wev_2L6ZDoilyiWzKkSA59Gmc2d7FDD',
	timestamp: '2023-01-31T19:29:35.789265936Z',
	eventType: 'job.run.completed',
	webhookName: 'test',
	data: {
		...RUN,
		runStatus: 'Success',
		runStatusCode: 10,
		runStatusMessage: 'None',
		runFinishedAt: '2023-01-31T19:29:32Z',
	},
};

const ERRORED = {
	accountId: 1,
	webhookId: 'wsu_12345abcde',
	eventId: 'wev_2L6m5BggBw9uPNuSmtg4MUiW4Re',
	timestamp: '2023-01-31T21:15:20.419714619Z',
	eventType: 'job.run.errored',
	webhookName: 'test',
	data: {
		...RUN,
		jobName: 'dbt Vault',
		environmentName: 'dbt Vault Demo',
		runStatus: 'Errored',
		runStatusCode: 20,
		runStatusMessage: 'None',
		runStartedAt: '2023-01-31T21:14:41Z',
		runErroredAt: '2023-01-31T21:15:20Z',
	},
};

describe('signature', () => {
	it('accepts the hex HMAC-SHA256 of the raw body under the stored secret, used whole (Y90)', () => {
		const { body, headers } = delivery(COMPLETED);
		const signature = headers.authorization;
		expect(verifyDbtcloudSignature(body, signature, SECRET)).toBe(true);
		expect(verifyDbtcloudSignature(body, signature.toUpperCase(), SECRET)).toBe(
			true,
		);
		// A secret is never split on spaces.
		expect(
			verifyDbtcloudSignature(body, signature, `old-secret ${SECRET}`),
		).toBe(false);
		expect(verifyDbtcloudSignature(body, signature, 'another-secret')).toBe(
			false,
		);
		expect(verifyDbtcloudSignature(`${body} `, signature, SECRET)).toBe(false);
		expect(verifyDbtcloudSignature(body, `sha256=${signature}`, SECRET)).toBe(
			false,
		);
		expect(verifyDbtcloudSignature(body, undefined, SECRET)).toBe(false);
		expect(verifyDbtcloudSignature(body, signature, '')).toBe(false);
	});
});

describe('matching', () => {
	it('knows a dbt Cloud delivery by its signed job event body', () => {
		const { headers, body } = delivery(STARTED);
		expect(matchDbtcloudWebhook({ headers, body })).toBe(true);
		// No signature header, or a body that is not a dbt job event: not dbt.
		expect(matchDbtcloudWebhook({ headers: {}, body })).toBe(false);
		expect(
			matchDbtcloudWebhook({
				headers,
				body: JSON.stringify({ ...STARTED, webhookId: 'd3cf26b3' }),
			}),
		).toBe(false);
		expect(
			matchDbtcloudWebhook({
				headers,
				body: JSON.stringify({ ...STARTED, accountId: '1' }),
			}),
		).toBe(false);
	});

	it('names the event from the body', () => {
		expect(dbtcloudEventOf({ rawBody: JSON.stringify(COMPLETED) })).toBe(
			'job.run.completed',
		);
		expect(dbtcloudEventOf({ payload: ERRORED })).toBe('job.run.errored');
		expect(dbtcloudEventOf({ rawBody: '{}' })).toBeUndefined();
		expect(dbtcloudEventOf({ rawBody: 'not json' })).toBeUndefined();
	});

	it('routes a delivery by the dbt Cloud account it names', () => {
		expect(matchDbtcloudTenantWebhook(delivery(COMPLETED))).toEqual({
			linkType: 'account_id',
			externalId: '1',
		});
		expect(
			matchDbtcloudTenantWebhook(delivery({ ...COMPLETED, accountId: -4 })),
		).toBeNull();
		expect(
			matchDbtcloudTenantWebhook({
				headers: {},
				body: JSON.stringify(COMPLETED),
			}),
		).toBeNull();
	});
});

describe('processWebhook', () => {
	const corsair = () =>
		createCorsair({ plugins: [dbtcloud({ webhookSecret: SECRET })] });

	it.each([
		['jobs.runStarted', STARTED],
		['jobs.runCompleted', COMPLETED],
		['jobs.runErrored', ERRORED],
	] as const)('accepts a signed %s delivery', async (action, payload) => {
		const { headers, body } = delivery(payload);
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			plugin: 'dbtcloud',
			action,
			response: { success: true },
		});
	});

	it('parses the documented payload fields', async () => {
		const { headers, body } = delivery(ERRORED);
		const parsed = await dbtcloudWebhooks.jobs.runErrored.handler(
			{ key: SECRET } as never,
			{ headers, body: ERRORED, rawBody: body } as never,
		);
		expect(parsed).toMatchObject({
			success: true,
			data: {
				accountId: 1,
				eventType: 'job.run.errored',
				data: {
					jobId: '123',
					runId: '12345',
					runStatus: 'Errored',
					runStatusCode: 20,
					runErroredAt: '2023-01-31T21:15:20Z',
				},
			},
		});
	});

	it('takes a delivery Hub verified, and matches a Hub retry stored without the Authorization header (X49)', async () => {
		const { body } = delivery(COMPLETED);
		const retried = { headers: { 'content-type': 'application/json' }, body };
		const hook = dbtcloudWebhooks.jobs.runCompleted;
		// Hub stores deliveries without signature headers; the event still matches on the body.
		expect(hook.match(retried as never)).toBe(true);
		await expect(
			hook.handler(
				{ key: '' } as never,
				{
					...retried,
					rawBody: body,
					hubVerified: true,
				} as never,
			),
		).resolves.toMatchObject({ success: true });
		// Without Hub's check, the unsigned retry is refused.
		await expect(
			hook.handler(
				{ key: SECRET } as never,
				{
					...retried,
					rawBody: body,
				} as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 401 });
	});

	it('answers 503 when no secret is stored, so dbt retries (Y96)', async () => {
		const { headers, body } = delivery(COMPLETED);
		await expect(
			dbtcloudWebhooks.jobs.runCompleted.handler(
				{ key: '' } as never,
				{
					headers,
					body,
					rawBody: body,
				} as never,
			),
		).resolves.toMatchObject({ success: false, statusCode: 503 });
	});

	it('refuses a delivery signed with another secret', async () => {
		const { headers, body } = delivery(COMPLETED, 'not-the-secret');
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 401 },
		});
	});

	it('refuses a signed delivery whose body does not match the payload', async () => {
		const { headers, body } = delivery({
			...COMPLETED,
			data: { jobName: 'Daily Job (dbt build)' },
		});
		await expect(
			processWebhook(corsair(), headers, body),
		).resolves.toMatchObject({
			response: { success: false, statusCode: 400 },
		});
	});
});
