import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createHarvestTokenResolver } from './auth';
import { createGreenhouseOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { GreenhouseContext } from './index';
import { greenhouse } from './index';
import {
	greenhouseActions,
	greenhouseWebhooksNested,
	matchGreenhouseWebhook,
} from './webhooks';

const secret = 'fixture-signing-secret';

afterEach(() => jest.restoreAllMocks());

function context(key: string): GreenhouseContext {
	return {
		key,
		options: {},
		db: {},
		$getAccountId: async () => '',
	} as GreenhouseContext;
}

describe('Harvest client credentials', () => {
	it('shares an exchange across concurrent requests for one tenant', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response(
					JSON.stringify({
						access_token: 'fixture-access',
						expires_in: 3600,
					}),
				),
		);
		const getToken = createHarvestTokenResolver();
		const credential = {
			clientId: 'fixture-client',
			clientSecret: 'fixture-secret',
			userId: '42',
		};
		expect(
			await Promise.all([
				getToken('tenant', credential),
				getToken('tenant', credential),
			]),
		).toEqual(['fixture-access', 'fixture-access']);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0] ?? [];
		expect(url).toBe('https://auth.greenhouse.io/token');
		expect(init?.method).toBe('POST');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			`Basic ${Buffer.from('fixture-client:fixture-secret').toString('base64')}`,
		);
		expect(String(init?.body)).toBe('grant_type=client_credentials&sub=42');
	});

	it('selects the Job Board key independently of Harvest credentials', async () => {
		const plugin = greenhouse({
			key: 'fixture-harvest',
			jobBoardKey: 'fixture-board',
		});
		const resolve = plugin.keyBuilder as unknown as (
			ctx: { meteredOperationId: string },
			source: 'endpoint',
		) => Promise<string>;
		expect(
			await resolve(
				{ meteredOperationId: 'boardApplications.submit' },
				'endpoint',
			),
		).toBe('fixture-board');
		expect(
			await resolve({ meteredOperationId: 'boardJobs.list' }, 'endpoint'),
		).toBe('');
	});
});

describe('Harvest pagination', () => {
	it('extracts the next token and encodes filters and comma-separated ids', async () => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockImplementation(
			async () =>
				new Response('[{"id":42}]', {
					headers: {
						Link: '<https://harvest.greenhouse.io/v3/jobs?cursor=next%2Btoken>; rel="next"',
					},
				}),
		);
		const list = createGreenhouseOperation('jobs.list');
		const ctx = context('fixture-access');
		const result = await list(ctx, {
			ids: [42, 99],
			created_at: { gte: '2026-01-01T00:00:00Z' },
			per_page: 2,
		});
		expect(result).toEqual({ items: [{ id: 42 }], nextCursor: 'next+token' });
		const first = new URL(String(fetcher.mock.calls[0]?.[0]));
		expect(first.origin + first.pathname).toBe(
			'https://harvest.greenhouse.io/v3/jobs',
		);
		expect(fetcher.mock.calls[0]?.[1]?.method).toBe('GET');
		expect(
			new Headers(fetcher.mock.calls[0]?.[1]?.headers).get('authorization'),
		).toBe('Bearer fixture-access');
		expect(first.searchParams.get('ids')).toBe('42,99');
		expect(first.searchParams.get('created_at[gte]')).toBe(
			'2026-01-01T00:00:00Z',
		);
		await list(ctx, { cursor: result.nextCursor ?? undefined });
		expect(new URL(String(fetcher.mock.calls[1]?.[0])).search).toBe(
			'?cursor=next%2Btoken',
		);
		await expect(
			list(ctx, { cursor: 'next+token', per_page: 2 }),
		).rejects.toThrow(/only query parameter/);
		expect(fetcher).toHaveBeenCalledTimes(2);
	});

	it('follows Link until the last page of the documented jobs response', async () => {
		const job = {
			id: 1,
			name: 'My Hiring Plan',
			requisition_id: null,
			notes: null,
			confidential: false,
			created_at: '2024-01-01T00:00:00.000Z',
			updated_at: '2024-01-01T00:00:00.000Z',
			is_template: null,
			copied_from_id: null,
			opened_at: '2024-01-01T00:00:00.000Z',
			closed_at: null,
			status: 'draft',
			office_ids: [],
			department_id: null,
			external_department_id: null,
			external_office_ids: [],
			custom_fields: {
				custom_field_15: {
					name: 'Custom Field 15',
					type: 'short_text',
					value: null,
				},
				multi_select: {
					name: 'Multi-Select',
					type: 'multi_select',
					value: null,
				},
			},
		};
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json([job], {
					headers: {
						Link: '<https://harvest.greenhouse.io/v3/jobs?cursor=received_cursor_string>; rel="next"',
					},
				}),
			)
			.mockResolvedValueOnce(Response.json([]));
		const list = createGreenhouseOperation('jobs.list');
		const ctx = context('fixture-access');
		const firstPage = await list(ctx, { per_page: 2 });
		expect(fetcher).toHaveBeenNthCalledWith(
			1,
			'https://harvest.greenhouse.io/v3/jobs?per_page=2',
			expect.objectContaining({ method: 'GET' }),
		);
		expect(firstPage).toEqual({
			items: [job],
			nextCursor: 'received_cursor_string',
		});
		expect(
			await list(ctx, { cursor: firstPage.nextCursor ?? undefined }),
		).toEqual({ items: [], nextCursor: null });
		expect(fetcher).toHaveBeenNthCalledWith(
			2,
			'https://harvest.greenhouse.io/v3/jobs?cursor=received_cursor_string',
			expect.objectContaining({ method: 'GET' }),
		);
	});
});

describe('Harvest writes and errors', () => {
	it('patches the candidate with the documented snake-case JSON fields', async () => {
		const reply = {
			id: 1,
			first_name: 'Updated First Name',
			last_name: 'Updated Last Name',
		};
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(reply));
		const update = createGreenhouseOperation('candidates.update');
		expect(
			await update(context('fixture-access'), {
				id: 1,
				first_name: 'Updated First Name',
				last_name: 'Updated Last Name',
			}),
		).toMatchObject(reply);
		expect(fetcher).toHaveBeenCalledWith(
			'https://harvest.greenhouse.io/v3/candidates/1',
			expect.objectContaining({ method: 'PATCH' }),
		);
		const init = fetcher.mock.calls[0]?.[1];
		expect(JSON.parse(String(init?.body))).toEqual({
			first_name: 'Updated First Name',
			last_name: 'Updated Last Name',
		});
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'Bearer fixture-access',
		);
	});

	it('deletes candidate education by ID with no request body', async () => {
		const reply = { message: 'Candidate Education 1 deleted successfully' };
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(Response.json(reply));
		expect(
			await createGreenhouseOperation('candidateEducations.delete')(
				context('fixture-access'),
				{ id: '1' },
			),
		).toEqual(reply);
		expect(fetcher).toHaveBeenCalledWith(
			'https://harvest.greenhouse.io/v3/candidate_educations/1',
			expect.objectContaining({ method: 'DELETE' }),
		);
		expect(fetcher.mock.calls[0]?.[1]?.body).toBeUndefined();
	});

	it('preserves the documented interview kit error without exposing the body', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(
				Response.json(
					{ message: 'Resource not found', errors: 'Interview Kit not found' },
					{ status: 404 },
				),
			);
		const error = await createGreenhouseOperation('interviewKits.update')(
			context('fixture-access'),
			{ id: 1 },
		).catch((failure: unknown) => failure);
		expect(fetcher).toHaveBeenCalledWith(
			'https://harvest.greenhouse.io/v3/interview_kits/1',
			expect.objectContaining({ method: 'PATCH' }),
		);
		expect(error).toMatchObject({
			status: 404,
			message: 'Interview Kit not found (Greenhouse HTTP 404)',
			body: {},
		});
		expect(errorHandlers.NOT_FOUND_ERROR.match(error as Error)).toBe(true);
	});
});

describe('Greenhouse Recruiting webhooks', () => {
	it('accepts Hub-verified deliveries and registration pings without a signing key', async () => {
		const { webhooks } = createCorsair({ plugins: [greenhouse()] }).greenhouse;
		const action = greenhouseActions.candidateHired;
		const payload = { action, payload: { candidate: { id: 1354 } } };
		await expect(
			webhooks.recruiting.candidateHired.handler({
				hubVerified: true,
				headers: {
					'Greenhouse-Event-ID': '83a3559a-7d5a-4dd0-a0f3-41a20ae98db9',
				},
				payload,
			}),
		).resolves.toEqual({ success: true, data: payload });
		await expect(
			webhooks.registration.ping.handler({
				hubVerified: true,
				headers: {},
				payload: { action: 'ping' },
			}),
		).resolves.toEqual({ success: true, statusCode: 200 });
	});

	it.each(Object.entries(greenhouseActions))(
		'%s verifies raw bytes and preserves the provider payload',
		async (name, action) => {
			const rawBody = `{"action":"${action}","payload":{"note":"\\u003cprivate\\u003e","candidate":{"email":"private@example.test"}}}`;
			const signature = createHmac('sha256', secret)
				.update(rawBody, 'utf8')
				.digest('hex');
			const headers = {
				'Greenhouse-Event-ID': 'fixture-delivery',
				Signature: `sha256 ${signature}`,
			};
			const webhook =
				greenhouseWebhooksNested.recruiting[
					name as keyof typeof greenhouseActions
				];
			const payload = JSON.parse(rawBody);
			expect(matchGreenhouseWebhook({ headers, body: rawBody })).toBe(true);
			expect(webhook.match?.({ headers, body: payload })).toBe(true);
			expect(
				await webhook.handler(context(secret), { headers, rawBody, payload }),
			).toEqual({
				success: true,
				data: payload,
			});
			expect(
				await webhook.handler(context(secret), {
					headers,
					rawBody: JSON.stringify(payload),
					payload,
				}),
			).toMatchObject({ success: false, statusCode: 401 });
		},
	);

	it('acknowledges a signed registration ping and rejects a different tenant secret', async () => {
		const rawBody =
			'{"action":"ping","payload":{"name":"Recruiting delivery"}}';
		const signature = createHmac('sha256', secret)
			.update(rawBody)
			.digest('hex');
		const headers = { Signature: `sha256 ${signature}` };
		const payload: unknown = JSON.parse(rawBody);
		const { ping } = greenhouseWebhooksNested.registration;
		expect(matchGreenhouseWebhook({ headers, body: rawBody })).toBe(true);
		expect(ping.match({ headers, body: rawBody })).toBe(true);
		expect(
			await ping.handler(context(secret), { headers, rawBody, payload }),
		).toEqual({ success: true, statusCode: 200 });
		expect(
			await ping.handler(context('other-tenant'), {
				headers,
				rawBody,
				payload,
			}),
		).toMatchObject({ success: false, statusCode: 401 });
	});
});

it('uses the configured user when the Harvest credentials are stored', async () => {
	const token = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (url, input) => {
			expect(String(url)).toBe('https://auth.greenhouse.io/token');
			expect(new URLSearchParams(String(input?.body)).get('sub')).toBe('42');
			return Response.json({
				access_token: 'fixture-access',
				expires_in: 3600,
			});
		});
	const plugin = greenhouse({ userId: '42' });
	const resolve = plugin.keyBuilder as unknown as (
		ctx: object,
		source: 'endpoint',
	) => Promise<string>;
	await expect(
		resolve(
			{
				keys: {
					get_client_id: async () => 'fixture-client',
					get_client_secret: async () => 'fixture-secret',
					get_user_id: async () => '23',
					get_api_key: async () => null,
				},
			},
			'endpoint',
		),
	).resolves.toBe('fixture-access');
	expect(token).toHaveBeenCalledTimes(1);
});

it('returns board job metadata as an array of exposed fields', async () => {
	const page = {
		jobs: [
			{
				id: 42,
				metadata: [
					{ id: 7, name: 'Level', value_type: 'text', value: 'Senior' },
				],
			},
		],
		meta: { total: 1 },
	};
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(page));
	await expect(
		createGreenhouseOperation('boardJobs.list')(context(''), {
			board_token: 'fixture',
		}),
	).resolves.toEqual(page);
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://boards-api.greenhouse.io/v1/boards/fixture/jobs',
	);
});

it('forwards a custom question attachment and its filename', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({}));
	const questions = {
		question_12345_content: 'Zml4dHVyZQ==',
		question_12345_content_filename: 'fixture.txt',
	};
	await createGreenhouseOperation('boardApplications.submit')(
		context('fixture-board'),
		{
			board_token: 'fixture',
			id: 42,
			first_name: 'Taylor',
			last_name: 'Jordan',
			email: 'candidate@example.test',
			questions,
		},
	);
	expect(fetcher.mock.calls[0]?.[0]).toBe(
		'https://boards-api.greenhouse.io/v1/boards/fixture/jobs/42',
	);
	expect(JSON.parse(String(fetcher.mock.calls[0]?.[1]?.body))).toEqual({
		first_name: 'Taylor',
		last_name: 'Jordan',
		email: 'candidate@example.test',
		...questions,
	});
});
