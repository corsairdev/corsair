import { ApiError } from 'corsair/http';
import { createCallRailOperation, getCallRailInputSchema } from './endpoints';
import { errorHandlers } from './error-handlers';
import type { CallRailContext } from './index';

const documented = {
	accounts: {
		page: 1,
		per_page: 100,
		total_pages: 1,
		total_records: 2,
		accounts: [
			{
				id: 'ACC8154748ae6bd4e278a7cddd38a662f4f',
				name: 'Last Mile Metrics',
				outbound_recording_enabled: true,
				hipaa_account: false,
			},
			{
				id: 'ACC8154748ae6bd4e278a7cddd38a662d4d',
				name: 'CallRail',
				outbound_recording_enabled: true,
				hipaa_account: false,
			},
		],
	},
	tag: {
		id: '1234569',
		name: 'Existing Customer',
		tag_level: 'company',
		color: 'gray1',
		background_color: 'gray1',
		company_id: 'COM8154748ae6bd4e278a7cddd38a662f4f',
		status: 'enabled',
		created_at: '2014-06-06T12:11:02.964-04:00',
	},
};

const account = 'ACC8154748ae6bd4e278a7cddd38a662f4f';
const company = 'COM8154748ae6bd4e278a7cddd38a662f4f';
const context = {
	key: 'fixture-api-key',
	options: { key: 'unused-key' },
	$getAccountId: async () => 'fixture',
} as CallRailContext;

function reply(status: number, body?: unknown) {
	return new Response(body === undefined ? null : JSON.stringify(body), {
		status,
		headers:
			body === undefined ? undefined : { 'content-type': 'application/json' },
	});
}
function expectRequest(
	fetch: jest.SpyInstance,
	index: number,
	method: string,
	url: string,
	body?: unknown,
) {
	const call = fetch.mock.calls[index];
	expect(String(call?.[0])).toBe(url);
	expect(call?.[1]?.method).toBe(method);
	expect(new Headers(call?.[1]?.headers).get('authorization')).toBe(
		'Token token="fixture-api-key"',
	);
	expect(call?.[1]?.body).toBe(
		body === undefined ? undefined : JSON.stringify(body),
	);
}
afterEach(() => jest.restoreAllMocks());

it('follows the documented CallRail account page number', async () => {
	const first = { ...documented.accounts, total_pages: 2 };
	const last = {
		...documented.accounts,
		page: 2,
		total_pages: 2,
		accounts: [],
	};
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, first))
		.mockResolvedValueOnce(reply(200, last));
	const list = createCallRailOperation('accounts.list');
	const result = await list(context, { page: 1, per_page: 100 });
	expect(result).toEqual(first);
	await expect(
		list(context, { page: (result.page ?? 0) + 1, per_page: 100 }),
	).resolves.toEqual(last);
	expectRequest(
		fetch,
		0,
		'GET',
		'https://api.callrail.com/v3/a.json?page=1&per_page=100',
	);
	expectRequest(
		fetch,
		1,
		'GET',
		'https://api.callrail.com/v3/a.json?page=2&per_page=100',
	);
});

it('authenticates the account list using the user-scoped API key', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, documented.accounts));
	await expect(
		createCallRailOperation('accounts.list')(context, {}),
	).resolves.toEqual(documented.accounts);
	expectRequest(fetch, 0, 'GET', 'https://api.callrail.com/v3/a.json');
});

it('maps CallRail’s unauthorized response to an auth failure', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(401, { error: 'Unauthorized' }));
	const error = await createCallRailOperation('accounts.list')(
		context,
		{},
	).catch((error: unknown) => error);
	expect(error).toBeInstanceOf(ApiError);
	if (!(error instanceof ApiError)) throw error;
	expect(error).toMatchObject({
		status: 401,
		message: 'CallRail 401: Unauthorized',
	});
	expect(errorHandlers.AUTH_ERROR.match(error)).toBe(true);
	expectRequest(fetch, 0, 'GET', 'https://api.callrail.com/v3/a.json');
});

it('creates a tag using the documented company and name fields', async () => {
	const body = { name: 'New Lead', company_id: company };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(201, documented.tag));
	await expect(
		createCallRailOperation('tags.create')(context, {
			account_id: account,
			...body,
		}),
	).resolves.toEqual(documented.tag);
	expectRequest(
		fetch,
		0,
		'POST',
		'https://api.callrail.com/v3/a/ACC8154748ae6bd4e278a7cddd38a662f4f/tags.json',
		body,
	);
});

it('accepts the documented empty response after deleting a tag', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(204));
	await expect(
		createCallRailOperation('tags.delete')(context, {
			account_id: account,
			tag_id: 'TAG123',
		}),
	).resolves.toEqual({ success: true });
	expectRequest(
		fetch,
		0,
		'DELETE',
		'https://api.callrail.com/v3/a/ACC8154748ae6bd4e278a7cddd38a662f4f/tags/TAG123.json',
	);
});

it('follows a relative calls page only within the same CallRail account', async () => {
	const next =
		'https://api.callrail.com/v3/a/ACC8154748ae6bd4e278a7cddd38a662f4f/calls?action=index&api_sort%5B%5D=start_time&offset=1&relative_pagination=true';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply(200, { calls: [], has_next_page: true, next_page: next }),
		)
		.mockResolvedValueOnce(
			reply(200, { calls: [], has_next_page: false, next_page: null }),
		);
	const list = createCallRailOperation('calls.list');
	const first = await list(context, {
		account_id: account,
		relative_pagination: true,
	});
	expect(first.next_page).toBe(next);
	await expect(
		list(context, { account_id: account, nextPageUrl: next }),
	).resolves.toMatchObject({ has_next_page: false });
	expectRequest(fetch, 1, 'GET', next);
	await expect(
		list(context, {
			account_id: account,
			nextPageUrl: 'https://example.com/calls',
		}),
	).rejects.toThrow('Invalid CallRail next page URL');
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('uses multipart for CallRail MMS uploads', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, { id: 'fixture-conversation' }));
	await createCallRailOperation('messages.send')(context, {
		account_id: account,
		company_id: company,
		tracking_number: '2025550159',
		customer_phone_number: '2025550143',
		content: 'A test image',
		media_file: {
			base64: 'aW1hZ2U=',
			filename: 'image.png',
			contentType: 'image/png',
		},
	});
	const call = fetch.mock.calls[0];
	expect(String(call?.[0])).toBe(
		'https://api.callrail.com/v3/a/ACC8154748ae6bd4e278a7cddd38a662f4f/text-messages.json',
	);
	expect(call?.[1]?.method).toBe('POST');
	const body = call?.[1]?.body;
	expect(body).toBeInstanceOf(FormData);
	if (!(body instanceof FormData)) throw new Error('Expected multipart form');
	expect(body.get('tracking_number')).toBe('2025550159');
	const file = body.get('media_file');
	expect(file).toBeInstanceOf(Blob);
	if (!(file instanceof Blob)) throw new Error('Expected uploaded media');
	expect(file.type).toBe('image/png');
});

it('sends CallRail tracker filters as repeated bracket keys with date bounds', async () => {
	const response = { total_calls: 0, time_series: [] };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, response));
	await createCallRailOperation('calls.getTimeSeries')(context, {
		account_id: account,
		start_date: '2016-10-01',
		end_date: '2016-10-04',
		tracker_ids: [
			'TRK8154748ae6bd4e278a7cddd38a662f4f',
			'TRK8154748ae6bd4e278a7cddd38a662d5d',
		],
	});
	const req = fetch.mock.calls[0];
	const url = new URL(String(req?.[0]));
	expect(req?.[1]?.method).toBe('GET');
	expect(url.origin + url.pathname).toBe(
		'https://api.callrail.com/v3/a/ACC8154748ae6bd4e278a7cddd38a662f4f/calls/timeseries.json',
	);
	expect(url.searchParams.get('start_date')).toBe('2016-10-01');
	expect(url.searchParams.get('end_date')).toBe('2016-10-04');
	expect(url.searchParams.getAll('tracker_ids[]')).toEqual([
		'TRK8154748ae6bd4e278a7cddd38a662f4f',
		'TRK8154748ae6bd4e278a7cddd38a662d5d',
	]);
});

it('lists notifications with filters in the query and no GET body', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(reply(200, { notifications: [] }));
	await createCallRailOperation('notifications.list')(context, {
		account_id: account,
		user_id: 'USR8154748ae6bd4e278a7cddd38a662f4f',
		per_page: 10,
	});
	expectRequest(
		fetch,
		0,
		'GET',
		'https://api.callrail.com/v3/a/ACC8154748ae6bd4e278a7cddd38a662f4f/notifications.json?per_page=10&user_id=USR8154748ae6bd4e278a7cddd38a662f4f',
	);
});

it('requires the form session or all three attribution fields', () => {
	const schema = getCallRailInputSchema('formSubmissions.create');
	const form = {
		account_id: account,
		company_id: company,
		form_url: 'https://northwind.test/contact',
		form_data: { name: 'Jane Doe' },
	};
	expect(schema.safeParse(form).success).toBe(false);
	expect(
		schema.safeParse({
			...form,
			session_id: '1cae9c89-38e8-41dc-94c6-fb2955b616fb',
		}).success,
	).toBe(true);
	expect(
		schema.safeParse({ ...form, referrer: 'https://northwind.test' }).success,
	).toBe(false);
	expect(
		schema.safeParse({
			...form,
			referrer: 'https://northwind.test',
			referring_url: 'https://northwind.test',
			landing_page_url: 'https://northwind.test/contact',
		}).success,
	).toBe(true);
});
