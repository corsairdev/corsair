import { processWebhook } from 'corsair';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { vincere } from './index';

const options = {
	key: 'mock-vincere-key',
	tenant: 'zenith',
	clientId: 'mock-vincere-client',
	refreshToken: 'mock-vincere-refresh',
};

function tokenReply() {
	return Response.json({
		access_token: 'mock-unused-access',
		id_token: 'mock-vincere-id',
		token_type: 'Bearer',
		expires_in: 3600,
	});
}

it('refreshes an ID token and sends it separately from the API key on the tenant CRM URL', async () => {
	const corsair = createCorsair({ plugins: [vincere(options)] });
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenReply())
		.mockResolvedValueOnce(
			Response.json({ id: 12344, first_name: 'John', last_name: 'Smith' }),
		);
	await expect(
		corsair.vincere.api.candidates.get({ id: 12344 }),
	).resolves.toMatchObject({ id: 12344 });
	expect(fetch.mock.calls[0]?.[0]).toBe('https://id.vincere.io/oauth2/token');
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(
		Object.fromEntries(
			new URLSearchParams(String(fetch.mock.calls[0]?.[1]?.body)),
		),
	).toEqual({
		grant_type: 'refresh_token',
		client_id: 'mock-vincere-client',
		refresh_token: 'mock-vincere-refresh',
	});
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://zenith.vincere.io/api/v2/candidate/12344',
	);
	expect(fetch.mock.calls[1]?.[1]).toMatchObject({
		method: 'GET',
		redirect: 'manual',
	});
	const headers = new Headers(fetch.mock.calls[1]?.[1]?.headers);
	expect(headers.get('x-api-key')).toBe('mock-vincere-key');
	expect(headers.get('id-token')).toBe('mock-vincere-id');
});

it('sends the documented candidate write and archive bodies and retains their returned fields', async () => {
	const corsair = createCorsair({ plugins: [vincere(options)] });
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenReply())
		.mockResolvedValueOnce(Response.json({ id: 0 }))
		.mockResolvedValueOnce(
			Response.json({
				status: 'SUCCEEDED',
				errors: ['No errors for succeeded'],
			}),
		);
	await expect(
		corsair.vincere.api.candidates.create({
			first_name: 'John',
			last_name: 'Smith',
			candidate_source_id: 9999,
			email: 'john.smith@example.com',
			registration_date: '2018-04-05T00:00:00.000Z',
		}),
	).resolves.toMatchObject({ id: 0 });
	await expect(
		corsair.vincere.api.candidates.archive({
			id: 12344,
			reason: 'Redundant',
		}),
	).resolves.toMatchObject({ status: 'SUCCEEDED' });
	const sent = fetch.mock.calls
		.slice(1)
		.map(([url, init]) => [url, init?.method, JSON.parse(String(init?.body))]);
	expect(sent).toEqual([
		[
			'https://zenith.vincere.io/api/v2/candidate',
			'POST',
			{
				first_name: 'John',
				last_name: 'Smith',
				candidate_source_id: 9999,
				email: 'john.smith@example.com',
				registration_date: '2018-04-05T00:00:00.000Z',
			},
		],
		[
			'https://zenith.vincere.io/api/v2/candidate/12344',
			'DELETE',
			{ reason: 'Redundant' },
		],
	]);
});

it('keeps the provider validation error with empty and punctuation-only candidate fields', async () => {
	const corsair = createCorsair({ plugins: [vincere(options)] });
	const validation = {
		status: 'FAILED',
		httpStatus: '404',
		errorId: 'e96297f1-304a-4dd1-8bd8-18c3fcc2e877',
		errors: ['Data is invalid'],
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenReply())
		.mockImplementationOnce(async () =>
			Response.json(validation, { status: 404 }),
		)
		.mockImplementationOnce(async () =>
			Response.json(validation, { status: 404 }),
		);
	for (const value of ['', ' ']) {
		await expect(
			corsair.vincere.api.candidates.update({
				id: 12344,
				first_name: value,
				affiliations: value,
			}),
		).rejects.toMatchObject({
			status: 404,
			message: 'Vincere 404: Data is invalid',
		});
	}
});

it('uses default connection options with an empty store and saved values after configuration', async () => {
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'vincere', 'default');
		const corsair = createCorsair({
			plugins: [vincere(options)],
			database: db.db,
			kek: Buffer.alloc(32, 47).toString('base64'),
		});
		await corsair.keys.vincere.issue_new_dek();
		const account = corsair.vincere;
		await account.keys.issue_new_dek();
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementationOnce(async () => tokenReply())
			.mockResolvedValueOnce(Response.json({ id: 12344 }))
			.mockResolvedValueOnce(Response.json({ id: 12344 }))
			.mockImplementationOnce(async () => tokenReply())
			.mockResolvedValueOnce(Response.json({ id: 12344 }));
		await account.api.candidates.get({ id: 12344 });
		await account.keys.set_api_key('mock-saved-key');
		// A stored API key can still use the configured account and OAuth values.
		fetch.mockReset();
		fetch
			.mockImplementationOnce(async () => tokenReply())
			.mockResolvedValueOnce(Response.json({ id: 12344 }))
			.mockImplementationOnce(async () => tokenReply())
			.mockResolvedValueOnce(Response.json({ id: 12344 }));
		await account.api.candidates.get({ id: 12344 });
		await account.keys.set_vincere_tenant('harbor');
		await account.keys.set_oauth_client_id('mock-saved-client');
		await account.keys.set_oauth_refresh_token('mock-saved-refresh');
		await account.api.candidates.get({ id: 12344 });
		expect(fetch.mock.calls[1]?.[0]).toBe(
			'https://zenith.vincere.io/api/v2/candidate/12344',
		);
		expect(
			new Headers(fetch.mock.calls[1]?.[1]?.headers).get('x-api-key'),
		).toBe('mock-saved-key');
		expect(fetch.mock.calls[3]?.[0]).toBe(
			'https://harbor.vincere.io/api/v2/candidate/12344',
		);
		expect(
			Object.fromEntries(
				new URLSearchParams(String(fetch.mock.calls[2]?.[1]?.body)),
			),
		).toMatchObject({
			client_id: 'mock-saved-client',
			refresh_token: 'mock-saved-refresh',
		});
	} finally {
		db.cleanup();
	}
});

it('matches a Hub retry from the SNS body with no stripped credentials', async () => {
	const corsair = createCorsair({ plugins: [vincere()] });
	const body = {
		Type: 'Notification',
		MessageId: '63a3f6b6-d533-4a47-aef9-fcfcc21c8f55',
		TopicArn: 'arn:aws:sns:us-east-2:111122223333:VincereJobs',
		Timestamp: '2026-01-01T00:00:00Z',
		Message: JSON.stringify({
			entity_type: 'JOB',
			action_type: 'UPDATE',
			tenant: 'zenith',
			timestamp: 1767225600,
			entity_id: 12344,
		}),
	};
	await expect(
		processWebhook(corsair, {}, body, undefined, {
			plugin: 'vincere',
			hubVerified: true,
		}),
	).resolves.toMatchObject({
		plugin: 'vincere',
		action: 'events.notification',
		response: { success: true },
	});
	await expect(processWebhook(corsair, {}, body)).resolves.toMatchObject({
		plugin: 'vincere',
		response: { success: false, statusCode: 401 },
	});
});

it('routes signed SNS notifications through their stored topics and rejects altered content', async () => {
	const { default: fixture } = await import('./webhooks/signed-fixtures.json');
	const db = createTestDatabase();
	try {
		await createIntegrationAndAccount(db.db, 'vincere', 'zenith');
		const now = new Date();
		await db.db
			.insertInto('corsair_accounts')
			.values({
				id: 'vincere-account-harbor',
				tenant_id: 'harbor',
				integration_id: 'vincere-integration',
				config: {},
				created_at: now,
				updated_at: now,
			} as never)
			.execute();
		const corsair = createCorsair({
			plugins: [vincere()],
			database: db.db,
			kek: Buffer.alloc(32, 25).toString('base64'),
			multiTenancy: true,
		});
		await corsair.keys.vincere.issue_new_dek();
		const entries = [
			['zenith', fixture.envelopes.job],
			['harbor', fixture.envelopes.contact],
		] as const;
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => new Response(fixture.certificate));
		for (const [tenant, envelope] of entries) {
			const keys = corsair.withTenant(tenant).vincere.keys;
			await keys.issue_new_dek();
			await keys.set_sns_topic_arn(envelope.TopicArn);
			await expect(
				processWebhook(corsair, {}, envelope),
			).resolves.toMatchObject({
				plugin: 'vincere',
				action: 'events.notification',
				response: { success: true },
			});
		}
		const altered = {
			...fixture.envelopes.job,
			Message: fixture.envelopes.contact.Message,
		};
		await expect(processWebhook(corsair, {}, altered)).resolves.toMatchObject({
			plugin: 'vincere',
			response: { success: false, statusCode: 401 },
		});
		const count = fetch.mock.calls.length;
		const forged = {
			...fixture.envelopes.job,
			SigningCertURL:
				'https://sns.us-east-2.amazonaws.com.invalid.example/cert.pem',
		};
		await expect(processWebhook(corsair, {}, forged)).resolves.toMatchObject({
			plugin: 'vincere',
			response: { success: false, statusCode: 401 },
		});
		expect(fetch).toHaveBeenCalledTimes(count);
	} finally {
		db.cleanup();
	}
});

it('sends a second applications slice, email queries, and a bare list of contact expertise IDs', async () => {
	const corsair = createCorsair({ plugins: [vincere(options)] });
	const client = corsair.vincere.api;
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenReply())
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json(true))
		.mockImplementation(async () => Response.json({}));
	await client.candidates.applications.list({ id: 42, index: 1 });
	await client.users.exists.list({ email: 'member@example.test' });
	await client.users.list({ email: 'member@example.test' });
	await client.contacts.functionalexpertises.update({ id: 42, ids: [18, 22] });
	expect(
		fetch.mock.calls
			.slice(1)
			.map(([url, init]) => [url, init?.method, init?.body]),
	).toEqual([
		[
			'https://zenith.vincere.io/api/v2/candidate/42/applications?index=1',
			'GET',
			undefined,
		],
		[
			'https://zenith.vincere.io/api/v2/user/exists?email=member%40example.test',
			'GET',
			undefined,
		],
		[
			'https://zenith.vincere.io/api/v2/user?email=member%40example.test',
			'GET',
			undefined,
		],
		[
			'https://zenith.vincere.io/api/v2/contact/42/functionalexpertises',
			'PUT',
			'[18,22]',
		],
	]);
});

it('allows the activities search in a read-only scope', async () => {
	const corsair = createCorsair({
		plugins: [vincere({ ...options, permissions: { mode: 'readonly' } })],
	});
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenReply())
		.mockResolvedValueOnce(Response.json({}));
	await corsair.vincere.api.activities.activities.create({ index: 0 });
	expect(fetch.mock.calls[1]?.[0]).toBe(
		'https://zenith.vincere.io/api/v2/activities?index=0',
	);
	expect(fetch.mock.calls[1]?.[1]?.method).toBe('POST');
});

it('redacts salary numbers from provider error objects and prose', async () => {
	const corsair = createCorsair({ plugins: [vincere(options)] });
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(tokenReply())
		.mockResolvedValueOnce(
			Response.json(
				{
					current_salary: 94283,
					message: 'Invalid salary 94283',
				},
				{ status: 422 },
			),
		);
	const error = await corsair.vincere.api.candidates
		.create({
			first_name: 'Casey',
			last_name: 'Jones',
			current_salary: 94283,
			email: 'casey@example.test',
			candidate_source_id: 99,
			registration_date: '2026-01-15T00:00:00.000Z',
		})
		.catch((error: unknown) => error);
	expect(error).toMatchObject({
		status: 422,
		body: { current_salary: '[REDACTED]' },
	});
	expect(JSON.stringify(error)).not.toContain('94283');
});

it('runs notification hooks only for verified metadata and omits the event record', async () => {
	const after = jest.fn();
	const corsair = createCorsair({
		plugins: [
			vincere({
				webhookHooks: { events: { notification: { after } } },
			}),
		],
	});
	const body = {
		Type: 'Notification',
		MessageId: '63a3f6b6-d533-4a47-aef9-fcfcc21c8f55',
		TopicArn: 'arn:aws:sns:us-east-2:111122223333:Fixture',
		Timestamp: '2026-01-01T00:00:00Z',
		Message: JSON.stringify({
			entity_type: 'CONTACT',
			action_type: 'UPDATE',
			tenant: 'fixture',
			timestamp: 1767225600,
			entity_id: 42,
			data: { email: 'private@example.test' },
		}),
	};
	await expect(processWebhook(corsair, {}, body)).resolves.toMatchObject({
		response: { statusCode: 401 },
	});
	expect(after).not.toHaveBeenCalled();
	await processWebhook(corsair, {}, body, undefined, {
		plugin: 'vincere',
		hubVerified: true,
	});
	expect(after).toHaveBeenCalledTimes(1);
	expect(after.mock.calls[0]?.[1]?.data).toEqual({
		entity_type: 'CONTACT',
		action_type: 'UPDATE',
		tenant: 'fixture',
		timestamp: 1767225600,
		entity_id: 42,
	});
});
