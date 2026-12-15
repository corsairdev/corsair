import type { ApiError } from 'corsair/http';
import { dromo } from './index';

const key = 'secretToken123';
const schemaId = '0631f213-ca91-41e0-9a88-7430c7d0ca28';
const importId = '94187d21-9820-420f-b08c-a80cbbf52604';

function calls() {
	const built = dromo({ key });
	if (!built.endpoints) throw new Error('plugin is incomplete');
	return built.endpoints;
}

function ctx() {
	return { key, options: { key } } as never;
}

function json(body: unknown, status = 200): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json' },
	});
}

describe('dromo endpoints', () => {
	const original = global.fetch;

	afterEach(() => {
		global.fetch = original;
	});

	it('sends the license key header', async () => {
		global.fetch = jest.fn(async () => json([])) as never;
		await calls().schemas.list({}, ctx());
		const [url, init] = (global.fetch as jest.Mock).mock.calls[0] as [
			string,
			RequestInit,
		];
		expect(url).toBe('https://app.dromo.io/api/v1/schemas/');
		expect(new Headers(init.headers).get('x-dromo-license-key')).toBe(key);
		expect(new Headers(init.headers).get('authorization')).toBeNull();
	});

	it('lists schema names without hooks', async () => {
		global.fetch = jest.fn(async () =>
			json([
				{
					id: schemaId,
					name: 'Contacts',
					fields: [{ key: 'email', type: 'email', label: 'Email' }],
					hooks: { rowHooks: ['(record) => record'] },
					settings: { webhookUrl: 'https://hooks.example/secret' },
				},
			]),
		) as never;
		await expect(calls().schemas.list({}, ctx())).resolves.toEqual({
			schemas: [{ id: schemaId, name: 'Contacts', fields: 1 }],
		});
	});

	it('lists uploads without account email', async () => {
		global.fetch = jest.fn(async () =>
			json({
				data: [
					{
						id: importId,
						upload_status: 'PROCESSED',
						total_num_rows: 3,
						raw_upload: { filename: 'contacts.csv', storage_key: 'secret-key' },
						user: { email: 'owner@example.com' },
					},
				],
			}),
		) as never;
		const result = await calls().uploads.list({}, ctx());
		expect(result).toEqual({
			uploads: [
				{
					id: importId,
					filename: 'contacts.csv',
					status: 'PROCESSED',
					rows: 3,
				},
			],
		});
		expect(JSON.stringify(result)).not.toContain('owner@example.com');
		expect(JSON.stringify(result)).not.toContain('secret-key');
	});

	it('drops the presigned upload url from a new import', async () => {
		global.fetch = jest.fn(async () =>
			json(
				{
					id: importId,
					status: 'AWAITING_UPLOAD',
					original_filename: 'contacts.csv',
					upload:
						'https://dromo-headless-imports-prod.s3.us-west-2.amazonaws.com/file?X-Amz-Signature=abc',
				},
				201,
			),
		) as never;
		const result = await calls().imports.create(
			{ schema_id: schemaId, filename: 'contacts.csv' },
			ctx(),
		);
		expect(result).toEqual({
			id: importId,
			status: 'AWAITING_UPLOAD',
			filename: 'contacts.csv',
		});
		expect(JSON.stringify(result)).not.toContain('amazonaws');
	});

	it('uploads file bytes to the Dromo storage host', async () => {
		const target =
			'https://dromo-headless-imports-prod.s3.us-west-2.amazonaws.com/file?X-Amz-Signature=abc';
		global.fetch = jest.fn(async (url: string) => {
			if (String(url).includes('/headless/imports/')) {
				return json({ id: importId, upload: target });
			}
			return new Response(null, { status: 200 });
		}) as never;
		await expect(
			calls().imports.upload(
				{ import_id: importId, file_base64: 'aGVsbG8=' },
				ctx(),
			),
		).resolves.toEqual({ ok: true });
		const second = (global.fetch as jest.Mock).mock.calls[1] as [
			string,
			RequestInit,
		];
		expect(second[0]).toBe(target);
		expect(second[1].method).toBe('PUT');
		expect(
			new Headers(second[1].headers).get('x-dromo-license-key'),
		).toBeNull();
		expect(JSON.stringify(second[1].headers ?? {})).not.toContain(key);
	});

	it('refuses an upload url outside Dromo storage', async () => {
		global.fetch = jest.fn(async () =>
			json({ upload: 'https://evil.example/file' }),
		) as never;
		await expect(
			calls().imports.upload(
				{ import_id: importId, file_base64: 'aGVsbG8=' },
				ctx(),
			),
		).rejects.toThrow('Dromo upload URL is invalid');
		expect((global.fetch as jest.Mock).mock.calls).toHaveLength(1);
	});

	it('strips the key from an HTTP error', async () => {
		global.fetch = jest.fn(
			async () => new Response('no', { status: 401 }),
		) as never;
		try {
			await calls().schemas.list({}, ctx());
			throw new Error('expected failure');
		} catch (error) {
			const api = error as ApiError;
			expect(api.message).toBe('Dromo HTTP 401');
			expect(api.url).not.toContain(key);
			expect(JSON.stringify(api.request)).not.toContain(key);
		}
	});
});
