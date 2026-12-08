import { createCorsair } from 'corsair/core';
import { ApiError, FILE_OUTPUT_MAX_BYTES } from 'corsair/http';
import { errorHandlers } from './error-handlers';
import { deepl } from './index';

const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

function api(key = 'fixture-api-key') {
	return createCorsair({ plugins: [deepl({ key })] }).deepl.api;
}

const memory = {
	translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
	name: 'Greetings',
	source_language: 'de',
	target_languages: ['en'],
	segment_count: 42,
};

it('requests the next numbered page of translation memories', async () => {
	const urls: string[] = [];
	global.fetch = jest.fn(async (input, init) => {
		expect(init?.method).toBe('GET');
		urls.push(String(input));
		return Response.json(
			urls.length === 1
				? { translation_memories: [memory], total_count: 2 }
				: { translation_memories: [], total_count: 2 },
		);
	});
	const list = api().translationMemories.list;
	const first = await list({ page: 1, page_size: 1 });
	expect(first).toEqual({ translation_memories: [memory], total_count: 2 });
	await expect(list({ page: 2, page_size: 1 })).resolves.toEqual({
		translation_memories: [],
		total_count: 2,
	});
	expect(urls).toEqual([
		'https://api.deepl.com/v3/translation_memories?page=1&page_size=1',
		'https://api.deepl.com/v3/translation_memories?page=2&page_size=1',
	]);
});

it('preserves the DeepL error reason and maps the status', async () => {
	const body = { message: "Value for 'target_lang' not supported." };
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.deepl.com/v2/translate');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			text: ['Hallo Welt!'],
			target_lang: 'EN',
		});
		return Response.json(body, { status: 400 });
	});
	const failure: unknown = await api()
		.text.translate({ text: ['Hallo Welt!'], target_lang: 'EN' })
		.catch((cause: unknown) => cause);
	expect(failure).toBeInstanceOf(ApiError);
	expect(failure).toMatchObject({
		status: 400,
		body,
		message: "DeepL 400: Value for 'target_lang' not supported.",
	});
	expect(errorHandlers.BAD_REQUEST_ERROR.match(failure as ApiError)).toBe(true);
});

it('sends the documented translation memory request body', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api.deepl.com/v2/translate');
		expect(init?.method).toBe('POST');
		expect(JSON.parse(String(init?.body))).toEqual({
			text: ['Hallo Welt!'],
			target_lang: 'EN',
			translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
		});
		return Response.json({
			translations: [
				{ detected_source_language: 'DE', text: 'Hello everyone!' },
			],
		});
	});
	await expect(
		api().text.translate({
			text: ['Hallo Welt!'],
			target_lang: 'EN',
			translation_memory_id: 'a74d88fb-ed2a-4943-a664-a4512398b994',
		}),
	).resolves.toEqual({
		translations: [{ detected_source_language: 'DE', text: 'Hello everyone!' }],
	});
});

it('deletes a multilingual glossary and accepts the documented 204', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe(
			'https://api.deepl.com/v3/glossaries/def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
		);
		expect(init?.method).toBe('DELETE');
		expect(init?.body).toBeUndefined();
		return new Response(null, { status: 204 });
	});
	await expect(
		api().glossaries.delete({
			glossary_id: 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7',
		}),
	).resolves.toEqual({ success: true });
});

it('routes a Free key to api-free with the DeepL-Auth-Key scheme', async () => {
	global.fetch = jest.fn(async (input, init) => {
		expect(String(input)).toBe('https://api-free.deepl.com/v2/usage');
		expect(init?.method).toBe('GET');
		expect(new Headers(init?.headers).get('authorization')).toBe(
			'DeepL-Auth-Key fixture-api-key:fx',
		);
		return Response.json({ character_count: 180118, character_limit: 1250000 });
	});
	await expect(api('fixture-api-key:fx').usage.get({})).resolves.toEqual({
		character_count: 180118,
		character_limit: 1250000,
	});
});

it('downloads translated HTML served as the documented binary file type', async () => {
	const html = '<!doctype html><html lang="en">Translated</html>';
	global.fetch = jest.fn(
		async () =>
			new Response(html, {
				headers: { 'content-type': 'application/octet-stream' },
			}),
	);
	await expect(
		api().documents.download({
			document_id: 'fixture-document',
			document_key: 'fixture-document-key',
		}),
	).resolves.toMatchObject({
		contentBase64: Buffer.from(html).toString('base64'),
	});
});

it('retains a reporting error reason without returning the submitted reporting tag', async () => {
	global.fetch = jest.fn(async (_url, init) => {
		const tag = new Headers(init?.headers).get('x-deepl-reporting-tag');
		expect(tag).toBe('customer-fixture-123');
		return Response.json(
			{ message: `Invalid reporting tag ${tag}` },
			{ status: 400 },
		);
	});
	const failure: unknown = await api()
		.text.translate({
			text: ['Hallo'],
			target_lang: 'EN',
			'X-DeepL-Reporting-Tag': '  customer-fixture-123  ',
		})
		.catch((cause: unknown) => cause);
	expect(failure).toMatchObject({
		status: 400,
		message: 'DeepL 400: Invalid reporting tag [REDACTED]',
	});
	expect(JSON.stringify(failure)).not.toContain('customer-fixture-123');
});

it('keeps the error reason when the reporting tag matches a response key', async () => {
	global.fetch = jest.fn(async () =>
		Response.json({ message: 'Invalid reporting tag' }, { status: 400 }),
	);
	await expect(
		api().text.translate({
			text: ['Hallo'],
			target_lang: 'EN',
			'X-DeepL-Reporting-Tag': 'message',
		}),
	).rejects.toMatchObject({
		body: { '[REDACTED]#0': 'Invalid reporting tag' },
		message: 'DeepL 400: Invalid reporting tag',
	});
});

it('validates individual multipart memory IDs and redacts echoed IDs', async () => {
	const firstId = 'a74d88fb-ed2a-4943-a664-a4512398b994';
	const secondId = 'def3a26b-3e84-45b3-84ae-0c0aaf3525f7';
	const submittedIds = `${firstId},${secondId}`;
	const fetch = jest.fn(async (url, init) => {
		expect(String(url)).toBe('https://api.deepl.com/v2/document');
		expect(init?.method).toBe('POST');
		expect((init?.body as FormData).getAll('translation_memory_ids')).toEqual([
			submittedIds,
		]);
		return Response.json(
			{ message: `Invalid memory ID ${firstId}` },
			{ status: 400 },
		);
	});
	global.fetch = fetch;
	const translate = api().documents.translate;
	const input = {
		file: {
			base64: 'SGFsbG8=',
			filename: 'test.txt',
			contentType: 'text/plain',
		},
		target_lang: 'EN' as const,
	};
	await expect(
		translate({ ...input, translation_memory_ids: [submittedIds] }),
	).rejects.toThrow('translation_memory_ids.0');
	expect(fetch).not.toHaveBeenCalled();
	await expect(
		translate({ ...input, translation_memory_ids: [firstId, secondId] }),
	).rejects.toMatchObject({
		body: { message: 'Invalid memory ID [REDACTED]' },
		message: 'DeepL 400: Invalid memory ID [REDACTED]',
	});
});

it('explains what happened if Corsair cannot retain a one-time download', async () => {
	global.fetch = jest.fn(
		async () =>
			new Response(new Uint8Array(FILE_OUTPUT_MAX_BYTES + 1), {
				headers: { 'content-type': 'application/octet-stream' },
			}),
	);
	await expect(
		api().documents.download({
			document_id: 'fixture-document',
			document_key: 'fixture-document-key',
		}),
	).rejects.toThrow('Restore file storage and start a new translation.');
});
