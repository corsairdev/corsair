import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { frameio } from './index';

const account = '340d4263-392a-4203-9300-85ea9e9f1088';
const folder = '3d13e79c-b31b-4df4-a381-30a6dea6dd8d';
const fileId = 'a34ca77c-97bb-40da-94f6-10890ec8c85d';
const key = 'jira-style-mock-ims-access-token';
const authorization = `Bearer ${key}`;

function setup(body: unknown, status = 200) {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body === undefined ? null : JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
	return {
		api: createCorsair({ plugins: [frameio({ key })] }).frameio.api,
		fetchMock,
	};
}

it('sends Adobe bearer auth and the opaque cursor, and keeps the next link', async () => {
	const item = {
		adobe_id: '2A3C1A3D66C621B20A494021@AdobeOrg',
		created_at: '2023-09-25T19:18:29.614189Z',
		display_name: 'Integration Account',
		id: '17b990f7-bc43-4ed3-80fd-7e203089490b',
		image:
			'https://picture.frame.io/image/convert/frameio-uploads-development/logo.png',
		roles: ['admin'],
		storage_limit: 300,
		storage_usage: 300,
		updated_at: '2024-02-07T16:44:41.986478Z',
		v4_migrated_at: '2025-02-02T16:44:41.986478Z',
	};
	const { api, fetchMock } = setup({
		data: [item],
		links: { next: '/v4/accounts?after=next%3D' },
		total_count: 10,
	});
	await expect(
		api.accounts.list({
			after: 'cursor=',
			sort: 'display_name_asc',
			page_size: 25,
		}),
	).resolves.toMatchObject({
		data: [{ id: item.id }],
		links: { next: '/v4/accounts?after=next%3D' },
	});
	const [url, options] = fetchMock.mock.calls[0] ?? [];
	const parsed = new URL(String(url));
	expect(parsed.origin + parsed.pathname).toBe(
		'https://api.frame.io/v4/accounts',
	);
	expect(Object.fromEntries(parsed.searchParams)).toEqual({
		after: 'cursor=',
		sort: 'display_name_asc',
		page_size: '25',
	});
	expect(new Headers(options?.headers).get('authorization')).toBe(
		authorization,
	);
});

it('creates a remote file with the documented data envelope and returns the status link', async () => {
	const data = {
		name: 'asset.png',
		source_url:
			'https://upload.wikimedia.org/wikipedia/commons/e/e1/White_Pixel_1x1.png',
	};
	const { api, fetchMock } = setup(
		{
			data: {
				adobe_id: 'urn:aaid:sc:US:a1b2c3d4-e5f6-7890-abcd-ef1234567890',
				adobe_version_id: '2',
				created_at: '2023-09-25T19:18:29.614189Z',
				file_size: 1137444,
				id: fileId,
				media_type: 'image/png',
				name: 'asset.png',
				parent_id: '2ab0e554-7d72-4ead-8ef4-35bc4019498e',
				project_id: '0426dfd1-e732-46af-b330-ee3a3938876f',
				status: 'created',
				type: 'file',
				updated_at: '2024-02-07T16:44:41.986478Z',
				view_url:
					'https://next.frame.io/project/d5e6011c-2bc9-4596-be05-77d562627112/view/5a89a9fb-0900-4b23-826b-127b90e4db4c',
			},
			links: { status: `/v4/accounts/${account}/files/${fileId}/status` },
		},
		202,
	);
	await expect(
		api.files.createRemoteUpload({
			account_id: account,
			folder_id: folder,
			data,
		}),
	).resolves.toMatchObject({
		data: { id: fileId, status: 'created' },
		links: { status: expect.stringMatching(/\/status$/) },
	});
	expect(fetchMock).toHaveBeenCalledWith(
		`https://api.frame.io/v4/accounts/${account}/folders/${folder}/files/remote_upload`,
		expect.objectContaining({
			method: 'POST',
			body: JSON.stringify({ data }),
			redirect: 'manual',
		}),
	);
});

it('writes the nested audit filter and required API version header', async () => {
	const { api, fetchMock } = setup({ data: [], links: { next: null } });
	await api.auditLogs.list({
		account_id: account,
		filters: { from_date: '2025-07-25', to_date: '2025-08-25' },
	});
	const [url, options] = fetchMock.mock.calls[0] ?? [];
	const parsed = new URL(String(url));
	expect(parsed.pathname).toBe(`/v4/accounts/${account}/audit_logs`);
	expect(parsed.searchParams.get('filters[from_date]')).toBe('2025-07-25');
	expect(parsed.searchParams.get('filters[to_date]')).toBe('2025-08-25');
	expect(new Headers(options?.headers).get('api-version')).toBe('4.0');
});

it('rejects extra nested fields and empty IDs before fetch', async () => {
	const api = createCorsair({ plugins: [frameio({ key })] }).frameio.api;
	await expect(
		api.files.createRemoteUpload({
			account_id: account,
			folder_id: folder,
			data: {
				name: 'asset.png',
				source_url: 'https://example.com/asset.png',
				...{ not_a_field: true },
			},
		}),
	).rejects.toThrow(/unknown field/);
	await expect(
		api.files.get({ account_id: account, file_id: '' }),
	).rejects.toThrow(/file_id/);
});

it('returns the 204 from a destructive operation', async () => {
	const { api, fetchMock } = setup(undefined, 204);
	await expect(
		api.files.delete({ account_id: account, file_id: fileId }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(fetchMock).toHaveBeenCalledWith(
		`https://api.frame.io/v4/accounts/${account}/files/${fileId}`,
		expect.objectContaining({ method: 'DELETE', body: undefined }),
	);
});

it.each(['', '  ', '!'])(
	'keeps documented errors after sending the value %j',
	async (label) => {
		const { api } = setup(
			{
				errors: [
					{
						detail: 'Unprocessable content',
						source: { pointer: '/after' },
						title: 'Invalid input',
					},
				],
			},
			422,
		);
		const error = await api.accounts
			.list({ after: label })
			.catch((caught: unknown) => caught);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(
			'/after: Unprocessable content',
		);
		expect((error as ApiError).body).toEqual({
			errors: [
				{
					detail: 'Unprocessable content',
					source: { pointer: '/after' },
					title: 'Invalid input',
				},
			],
		});
	},
);

it('keeps share metadata and masks embedded credentials and unlisted short links', async () => {
	const { api } = setup({
		data: {
			id: fileId,
			name: 'Review cut',
			passphrase: 'pass-for-this-share',
			short_url: 'https://f.io/GGa9wPw5',
			description: 'Use https://example.com/file?X-Amz-Signature=mock to view',
			links: { fallback: 'https://example.com/dl?Key-Pair-Id=auth' },
		},
	});
	const result = await api.shares.get({
		account_id: account,
		share_id: fileId,
	});
	expect(result).toMatchObject({
		data: {
			id: fileId,
			name: 'Review cut',
			description: 'Use [REDACTED] to view',
		},
	});
	const captured = JSON.stringify(result);
	for (const secret of [
		'pass-for-this-share',
		'GGa9wPw5',
		'X-Amz-Signature',
		'Key-Pair-Id',
	])
		expect(captured).not.toContain(secret);
});

it('uses a configured credential with an empty vault and the stored credential after connection', async () => {
	const { createCorsair } = await import('corsair/core');
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { frameio } = await import('./index');
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'frameio', 'default');
		const corsair = createCorsair({
			plugins: [frameio({ key: 'mock-options-credential' })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const response = () =>
			new Response(
				JSON.stringify({
					data: { id: 'd82372d2-aeb8-43ee-8d6c-b15454c6b19f' },
				}),
				{
					headers: { 'content-type': 'application/json' },
				},
			);
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.frameio.api.users.me({});
		const keys = corsair.frameio.keys;
		await keys.issue_new_dek();

		await keys.set_api_key('mock-stored-credential');
		await corsair.frameio.api.users.me({});
		const expected = (kind: 'options' | 'stored') =>
			'Bearer mock-' + kind + '-credential';
		expect(
			outgoing.mock.calls.map(([, init]) =>
				new Headers(init?.headers).get('authorization'),
			),
		).toEqual([expected('options'), expected('stored')]);
	} finally {
		testDb.cleanup();
	}
});
