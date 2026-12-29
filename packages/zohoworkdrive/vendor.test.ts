import { createHmac } from 'node:crypto';
import { createCorsair } from 'corsair';
import { errorHandlers } from './error-handlers';
import type { ZohoWorkDriveContext } from './index';
import { zohoworkdrive } from './index';
import { matchWebhookTenant, workflowEvent } from './webhooks';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

const media = 'application/vnd.api+json';
const folder = 'vliy1b942de68431c4b92994025adf85d53fa';
const api = () =>
	createCorsair({ plugins: [zohoworkdrive({ key: 'fixture-access-token' })] })
		.zohoworkdrive.api;
function response(payload: object, status = 200) {
	return new Response(JSON.stringify(payload), {
		status,
		headers: { 'content-type': media },
	});
}
afterEach(() => jest.restoreAllMocks());

test('passes the next cursor back to the same list route', async () => {
	const page = {
		data: [{ id: 'cjrrr1b298cf52cf44acebc713ab5b73bbd77', type: 'files' }],
		links: {
			cursor: {
				has_next: true,
				next: 'https://www.zohoapis.com/workdrive/api/v1/files/vliy1b942de68431c4b92994025adf85d53fa/files?page[next]=next-cursor',
			},
		},
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(response(page))
		.mockResolvedValueOnce(
			response({ data: [], links: { cursor: { has_next: false } } }),
		);
	const result = await api().files.listChildren({
		resource_id: folder,
		limit: 1,
	});
	expect(result).toEqual(page);
	const cursor =
		new URL(page.links.cursor.next).searchParams.get('page[next]') ?? undefined;
	await api().files.listChildren({ resource_id: folder, limit: 1, cursor });
	expect(
		fetch.mock.calls.map(([url, request]) => [url, request?.method]),
	).toEqual([
		[
			'https://www.zohoapis.com/workdrive/api/v1/files/vliy1b942de68431c4b92994025adf85d53fa/files?page%5Blimit%5D=1',
			'GET',
		],
		[
			'https://www.zohoapis.com/workdrive/api/v1/files/vliy1b942de68431c4b92994025adf85d53fa/files?page%5Blimit%5D=1&page%5Bnext%5D=next-cursor',
			'GET',
		],
	]);
});

test('returns the WorkDrive JSON:API error title', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(
			response({ errors: [{ id: 'F000', title: 'INVALID_SCOPE' }] }, 403),
		);
	const error = await api()
		.files.get({ resource_id: folder })
		.catch((reason: Error) => reason);
	expect(error).toMatchObject({
		status: 403,
		message: expect.stringContaining('INVALID_SCOPE'),
	});
	expect(error instanceof Error && errorHandlers.AUTH_ERROR.match(error)).toBe(
		true,
	);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/workdrive/api/v1/files/vliy1b942de68431c4b92994025adf85d53fa',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
});

test('posts the publisher example JSON:API folder envelope and headers', async () => {
	const data = {
		attributes: {
			parent_id: '0nk78318a1771da934f22939e4a00d8aab225',
			name: 'Collection',
		},
		type: 'files' as const,
	};
	const result = {
		data: { type: 'files', id: 'cjrrr1b298cf52cf44acebc713ab5b73bbd77' },
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(response(result));
	await expect(api().folders.create({ data })).resolves.toEqual(result);
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/workdrive/api/v1/files',
	);
	const request = fetch.mock.calls[0]?.[1];
	expect(request?.method).toBe('POST');
	expect(new Headers(request?.headers).get('content-type')).toBe(media);
	expect(new Headers(request?.headers).get('accept')).toBe(media);
	expect(JSON.parse(String(request?.body))).toEqual({ data });
});

test('revokes an external link and accepts the documented empty response', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(new Response(null, { status: 204 }));
	await expect(
		api().links.delete({ link_id: '7lse92d3ced8a860d4efca7ba1648f7e3f69d' }),
	).resolves.toEqual({ success: true });
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.com/workdrive/api/v1/links/7lse92d3ced8a860d4efca7ba1648f7e3f69d',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

test('uses the EU OAuth server and authenticates the team listing', async () => {
	const plugin = zohoworkdrive({ key: 'fixture-access-token', region: 'eu' });
	expect(plugin.oauthConfig?.tokenUrl).toBe(
		'https://accounts.zoho.eu/oauth/v2/token',
	);
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(response({ data: [] }));
	await createCorsair({ plugins: [plugin] }).zohoworkdrive.api.teams.list({
		zuid: '61184597',
	});
	expect(fetch.mock.calls[0]?.[0]).toBe(
		'https://www.zohoapis.eu/workdrive/api/v1/users/61184597/teams',
	);
	expect(fetch.mock.calls[0]?.[1]?.method).toBe('GET');
	expect(
		new Headers(fetch.mock.calls[0]?.[1]?.headers).get('authorization'),
	).toBe('Zoho-oauthtoken fixture-access-token');
});

test('authenticates the WorkDrive compact JWS and routes by webhook ID', async () => {
	const payload = {
		data: [
			{
				webhook_id: 'ep19987f95a0161684d8ea1b3161f16e41e38-839687000000335005',
				event_type: 'file_create',
				event_id: '839687000000338003',
				resource_info: {
					resource_id: 'ep19987f95a0161684d8ea1b3161f16e41e38',
					status: 1,
				},
			},
		],
	};
	const rawBody = JSON.stringify(payload);
	const head = Buffer.from('{"alg":"HS256","typ":"JWT"}').toString('base64url');
	const body = Buffer.from(rawBody).toString('base64url');
	const input = `${head}.${body}`;
	const key = 'fixture-workdrive-webhook-credential';
	const signature = createHmac('sha256', key).update(input).digest('base64url');
	const headers = { 'x-zwdwebhook-signature': `${input}.${signature}` };
	const ctx = { key } as ZohoWorkDriveContext;
	expect(matchWebhookTenant({ headers, body: payload })).toEqual({
		linkType: 'webhook_id',
		externalId: 'ep19987f95a0161684d8ea1b3161f16e41e38-839687000000335005',
	});
	await expect(
		workflowEvent.handler(ctx, { payload, rawBody, headers }),
	).resolves.toEqual({ success: true, data: payload });
	await expect(
		workflowEvent.handler(ctx, { payload, rawBody: rawBody + ' ', headers }),
	).resolves.toMatchObject({ success: false, statusCode: 401 });
});

test('forwards the configured workflow hook', () => {
	const after = jest.fn();
	const plugin = zohoworkdrive({
		webhookHooks: { workflows: { event: { after } } },
	});
	expect(plugin.webhookHooks?.workflows?.event?.after).toBe(after);
});

test('accepts a payload already verified by Hub without a local key', async () => {
	const payload = {
		data: [
			{ webhook_id: 'workdrive-fixture-webhook', event_type: 'file_create' },
		],
	};
	await expect(
		workflowEvent.handler({} as ZohoWorkDriveContext, {
			headers: {},
			payload,
			rawBody: JSON.stringify(payload),
			hubVerified: true,
		}),
	).resolves.toEqual({ success: true, data: payload });
});
