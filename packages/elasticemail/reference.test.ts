import { ApiError } from 'corsair/http';
import { createElasticEmailOperation } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { ElasticEmailContext } from './index';

const documented = {
	events: {
		state: 'Complete',
		data: [
			{
				TransactionId: '00000000-0000-0000-0000-000000000000',
				MessageId: 'abc1234',
				From: 'hello@yourdomain.com',
				To: 'anna@example.com',
				Subject: 'string',
				Type: 'Submission',
				Date: '2026-01-01T12:00:00Z',
				ChannelName: 'string',
				MessageCategory: 'Unknown',
				NextTryOn: '2026-01-01T12:00:00Z',
				Message: 'string',
				IpAddress: 'string',
				PoolName: 'string',
			},
		],
		blockers: [],
		next_steps: [],
		agent_notes: [],
		page: {
			limit: 100,
			offset: 0,
			has_more: false,
		},
		locale: 'en',
		meta: {
			request_id: '0HNQAT5CIDAOV:00000001',
		},
	},
	send: {
		state: 'Pending',
		data: {
			TransactionId: '00000000-0000-0000-0000-000000000000',
			MessageId: 'abc1234',
		},
		blockers: [],
		next_steps: [],
		agent_notes: [],
		locale: 'en',
		meta: {
			request_id: '0HNQAT5CIDAOV:00000001',
		},
	},
	deletedDomain: {
		state: 'Complete',
		data: {
			Name: 'example',
			IsDefault: true,
			RequiresVerification: true,
			HasEverBeenVerified: true,
			Dns: {
				Spf: true,
				Dkim: true,
				Mx: true,
				Dmarc: true,
			},
			DkimRecord: {
				Selector: 'string',
				HostName: 'string',
				RecordValue: 'string',
			},
			Tracking: {
				Type: 'None',
				RequestedType: 'None',
				IsDomainValid: true,
				Status: 'Validated',
				Certificate: {
					Status: 'NotSet',
					ExpiresAt: '2026-01-01T12:00:00Z',
					Error: 'string',
				},
			},
			Bounces: {
				UsesVerp: true,
				CustomDomain: 'string',
				IsCustomDomainDefault: true,
			},
			IsMarkedForDeletion: true,
		},
		blockers: [],
		next_steps: [],
		agent_notes: [],
		locale: 'en',
		meta: {
			request_id: '0HNQAT5CIDAOV:00000001',
		},
	},
	list: {
		ListName: 'My List 1',
		PublicListID: 'E33EBA7A-C20D-4D3D-8F2F-5EEF42F58E6F',
		DateAdded: '2001-01-01T12:00:00',
		AllowUnsubscribe: true,
	},
};

const key = 'fixture-bound-key';
const ctx = {
	key,
	options: { key: 'unused-fixture-key' },
	$getAccountId: async () => 'fixture',
} as ElasticEmailContext;

function reply(status: number, body: unknown) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'Content-Type': 'application/json' },
	});
}

function expectCall(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	auth: string,
	body?: unknown,
) {
	const call = fetch.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get(auth)).toBe(key);
	expect(call?.[1]?.body).toBe(
		body === undefined ? undefined : JSON.stringify(body),
	);
}

afterEach(() => jest.restoreAllMocks());

it('follows the documented event-list page offset', async () => {
	const first = {
		...documented.events,
		page: { limit: 100, offset: 0, has_more: true },
	};
	const last = {
		...documented.events,
		page: { limit: 100, offset: 100, has_more: false },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const list = createElasticEmailOperation('events.list');
	const result = await list(ctx, { limit: 100, offset: 0 });
	expect(result).toEqual(first);
	const page = result.page;
	if (!page?.has_more || page.offset == null || page.limit == null)
		throw new Error('Expected another vendor page');
	await expect(
		list(ctx, { limit: page.limit, offset: page.offset + page.limit }),
	).resolves.toEqual(last);
	expectCall(
		fetch,
		0,
		'GET',
		'https://api.elasticemail.com/v5/events?limit=100&offset=0',
		'X-Auth-Token',
	);
	expectCall(
		fetch,
		1,
		'GET',
		'https://api.elasticemail.com/v5/events?limit=100&offset=100',
		'X-Auth-Token',
	);
});

it('sends a transactional message using the documented body and idempotency header', async () => {
	const body = {
		Recipients: { To: ['recipient@example.com'] },
		Content: {
			From: 'Acme <hello@yourdomain.com>',
			Subject: 'Hello from Elastic Email',
			Body: [
				{ ContentType: 'Html' as const, Content: '<p>Hello!</p>' },
				{ ContentType: 'PlainText' as const, Content: 'Hello!' },
			],
		},
	};
	const idempotencyKey = '6f1c2a7e-3b4d-4e8f-9a1b-2c3d4e5f6a7b';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(202, documented.send));
	await expect(
		createElasticEmailOperation('emails.sendTransactional')(ctx, {
			...body,
			idempotencyKey,
		}),
	).resolves.toEqual(documented.send);
	expectCall(
		fetch,
		0,
		'POST',
		'https://api.elasticemail.com/v5/emails/transactional',
		'X-Auth-Token',
		body,
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('Idempotency-Key'),
	).toBe(idempotencyKey);
});

it('deletes a domain using its documented v5 URL', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented.deletedDomain));
	await expect(
		createElasticEmailOperation('domains.delete')(ctx, {
			domain: 'example.com',
		}),
	).resolves.toEqual(documented.deletedDomain);
	expectCall(
		fetch,
		0,
		'DELETE',
		'https://api.elasticemail.com/v5/domains/example.com',
		'X-Auth-Token',
	);
});

it('uses the v4 header and list creation payload for contacts and lists', async () => {
	const body = { ListName: 'Newsletter', AllowUnsubscribe: true };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(201, documented.list));
	await expect(
		createElasticEmailOperation('lists.create')(ctx, body),
	).resolves.toEqual(documented.list);
	expectCall(
		fetch,
		0,
		'POST',
		'https://api.elasticemail.com/v4/lists',
		'X-ElasticEmail-ApiKey',
		body,
	);
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).has('X-Auth-Token'),
	).toBe(false);
});

it('recognizes the documented v4 expired-key body as an auth error', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(400, { Error: 'APIKey Expired' }));
	const error = await createElasticEmailOperation('accounts.list')(
		ctx,
		{},
	).catch((err: unknown) => err);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 400,
		message: 'Elastic Email 400: APIKey Expired',
	});
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	expectCall(
		fetch,
		0,
		'GET',
		'https://api.elasticemail.com/v4/accounts',
		'X-ElasticEmail-ApiKey',
	);
});

it('keeps provider codes and redacts the impersonation header echoed in an error', async () => {
	const email = 'account@northwind.test';
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(403, {
				code: 'account_access_denied',
				detail: `No access to ${email}`,
			}),
		);
	const error = await createElasticEmailOperation('domains.list')(ctx, {
		impersonateAs: email,
	}).catch((value: unknown) => value);
	expect(error).toMatchObject({
		status: 403,
		message:
			'Elastic Email 403 [account_access_denied]: No access to [REDACTED]',
		body: { code: 'account_access_denied', detail: 'No access to [REDACTED]' },
	});
	expect(JSON.stringify(error)).not.toContain(email);
});
