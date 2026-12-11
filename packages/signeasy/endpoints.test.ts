import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { signeasyEndpointsNested } from './endpoints/catalog';
import { signeasyOperations } from './endpoints/manifest';
import type { SigneasyContext } from './index';
import { signeasy } from './index';

const token = 'signeasy-mock-bearer';
const base = 'https://api.signeasy.com';
const api = createCorsair({ plugins: [signeasy({ key: token })] }).signeasy.api;
const pdf = Buffer.from('%PDF-1.4\n%%EOF\n');
const file = {
	base64: pdf.toString('base64'),
	filename: 'agreement.pdf',
	contentType: 'application/pdf',
};
const args = { name: file.filename, file, rename_if_exists: true };

function reply(body: unknown, status = 200) {
	return jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body === undefined ? null : JSON.stringify(body), {
			status,
			headers: { 'Content-Type': 'application/json' },
		}),
	);
}

it.each([
	['/v3/original', api.originals.upload, 201],
	['/v3/template', api.templates.upload, 200],
] as const)(
	'posts the actual PDF bytes in the %s multipart request',
	async (path, upload, status) => {
		const posted = reply(
			{
				created_time: 1590751553,
				id: 23188790,
				last_modified_time: 1590751553,
				name: 'IT Contract - Employee (Jane Doe).pdf',
			},
			status,
		);
		await expect(upload(args)).resolves.toMatchObject({ id: 23188790 });
		const [target, request] = posted.mock.calls[0] ?? [];
		expect(target).toBe(base + path);
		expect(request?.method).toBe('POST');
		expect(new Headers(request?.headers).has('Content-Type')).toBe(false);
		const form = request?.body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect(form.get('name')).toBe('agreement.pdf');
		expect(form.get('rename_if_exists')).toBe('true');
		const uploaded = form.get('file') as File;
		expect(uploaded.name).toBe('agreement.pdf');
		expect(uploaded.type).toBe('application/pdf');
		expect(Buffer.from(await uploaded.arrayBuffer())).toEqual(pdf);
	},
);

it('downloads a merged envelope as a file with the documented PDF media type', async () => {
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(new Uint8Array(pdf), {
			headers: { 'Content-Type': 'application/pdf' },
		}),
	);
	await expect(
		api.envelopes.downloadMerged({ pending_file_id: 3000000 }),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		contentBase64: pdf.toString('base64'),
		byteLength: pdf.length,
	});
	expect(sent).toHaveBeenCalledWith(
		`${base}/v3/rs/envelope/3000000/download/merged`,
		expect.objectContaining({ method: 'GET', redirect: 'manual' }),
	);
});

it('sends offset paging and preserves page count and has_more', async () => {
	const sent = reply({ count: 1, has_more: true, files: [{ id: 3000000 }] });
	await expect(
		api.envelopes.list({
			size: 50,
			offset: 100,
			order: 'asc',
			include_expired: true,
		}),
	).resolves.toMatchObject({
		count: 1,
		has_more: true,
		files: [{ id: 3000000 }],
	});
	const url = new URL(String(sent.mock.calls[0]?.[0]));
	expect(url.origin + url.pathname).toBe(`${base}/v3/rs/envelope`);
	expect(Object.fromEntries(url.searchParams)).toEqual({
		size: '50',
		offset: '100',
		order: 'asc',
		include_expired: 'true',
	});
});

it('sends the envelope body with nested sources and recipients', async () => {
	const sent = reply({
		id: 3000000,
		recipients: [
			{
				recipient_id: '1',
				email: 'signer@example.com',
				first_name: 'Jane',
				last_name: 'Doe',
			},
		],
	});
	const body = {
		embedded_signing: false,
		is_ordered: false,
		sources: [{ id: 23190242, type: 'original' as const, source_id: 1 }],
		recipients: [
			{
				email: 'signer@example.com',
				first_name: 'Jane',
				last_name: 'Doe',
				recipient_id: 1,
			},
		],
	};
	await expect(api.envelopes.create(body)).resolves.toMatchObject({
		id: 3000000,
	});
	expect(sent).toHaveBeenCalledWith(
		`${base}/v3/rs/envelope`,
		expect.objectContaining({ method: 'POST', body: JSON.stringify(body) }),
	);
	await expect(
		api.envelopes.create({
			...body,
			sources: [{ ...body.sources[0]!, ...{ typo: true } }],
		}),
	).rejects.toThrow(/unknown field/);
});

it('sends the array body when updating envelope signers', async () => {
	const sent = reply({}, 201);
	const signers = [
		{
			old_email: 'original@example.com',
			new_email: 'replacement@example.com',
			old_name: 'Original Signer',
			new_name: 'Replacement Signer',
		},
	];
	await api.envelopes.updateSigners({ pending_file_id: 3000000, signers });
	expect(sent).toHaveBeenCalledWith(
		`${base}/v3/rs/envelope/3000000/edit`,
		expect.objectContaining({ method: 'POST', body: JSON.stringify(signers) }),
	);
});

it.each(['', '  ', '!'])(
	'preserves the vendor JSON reason after passing %j',
	async (message) => {
		const errorBody = {
			code: 400,
			message: 'One or more parameters are invalid.',
		};
		reply(errorBody, 400);
		const error = await api.envelopes
			.create({
				embedded_signing: false,
				is_ordered: false,
				message,
				sources: [{ id: 23190242, type: 'original', source_id: 1 }],
				recipients: [
					{ email: 'signer@example.com', first_name: 'Jane', recipient_id: 1 },
				],
			})
			.catch((failure: unknown) => failure);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).message).toContain(errorBody.message);
	},
);

it('keeps envelope metadata while scrubbing signing links', async () => {
	reply({
		id: 3000000,
		name: 'Agreement',
		public_link: 'https://signeasy.com/sign/private',
		recipients: [
			{
				email: 'signer@example.com',
				signing_url: 'https://example.com/signed?token=opaque',
			},
		],
	});
	const record = await api.envelopes.get({ pending_file_id: 3000000 });
	expect(record).toMatchObject({ id: 3000000, name: 'Agreement' });
	expect(JSON.stringify(record)).not.toMatch(/\/sign\/private|token=opaque/);
});

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const ctx = { key: token, options: {}, endpoints: {} } as SigneasyContext;
type Operation = (
	ctx: SigneasyContext,
	args: Record<string, unknown>,
) => Promise<unknown>;
function endpointFor(id: string): Operation {
	let current: unknown = signeasyEndpointsNested;
	for (const part of id.split('.'))
		current = (current as Record<string, unknown>)[part];
	if (typeof current !== 'function') throw new Error(`Missing operation ${id}`);
	return current as Operation;
}

it.each(
	signeasyOperations.map((definition) => [definition.id, definition] as const),
)('sends the documented %s route', async (id, definition) => {
	const body =
		definition.response === 'file'
			? new Uint8Array(pdf)
			: definition.response === 'empty'
				? null
				: id === 'templates.list'
					? '[]'
					: '{}';
	const contentType =
		definition.response === 'file'
			? (definition.fileTypes?.[0] ?? 'application/pdf')
			: 'application/json';
	const sent = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(body, {
			status: body === null ? 204 : 200,
			headers: { 'Content-Type': contentType },
		}),
	);
	const input = docs.apiExamples[id]?.args ?? {};
	const result = await endpointFor(id)(ctx, input);
	const [target, request] = sent.mock.calls[0] ?? [];
	const url = new URL(String(target));
	const path = definition.path.replace(/\{(\w+)\}/g, (_, name: string) =>
		encodeURIComponent(String(input[name])),
	);
	expect(url.origin + url.pathname).toBe(base + path);
	expect(request?.method).toBe(definition.method);
	expect(new Headers(request?.headers).get('authorization')).toBe(
		`Bearer ${token}`,
	);
	if (definition.response === 'empty')
		expect(result).toEqual({ success: true, status: 204 });
	if (definition.response === 'file')
		expect(result).toMatchObject({ contentType, byteLength: pdf.length });
});

it('uses a configured credential with an empty vault and the stored credential after connection', async () => {
	const { createCorsair } = await import('corsair/core');
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { signeasy } = await import('./index');
	const testDb = createTestDatabase();
	try {
		await createIntegrationAndAccount(testDb.db, 'signeasy', 'default');
		const corsair = createCorsair({
			plugins: [signeasy({ key: 'mock-options-credential' })],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const response = () =>
			new Response(JSON.stringify({ id: 1 }), {
				headers: { 'content-type': 'application/json' },
			});
		const outgoing = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(response())
			.mockResolvedValueOnce(response());
		await corsair.signeasy.api.users.me({});
		const keys = corsair.signeasy.keys;
		await keys.issue_new_dek();

		await keys.set_api_key('mock-stored-credential');
		await corsair.signeasy.api.users.me({});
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

it('sends documented numeric page and radio selection values unchanged', async () => {
	const fields = [
		{
			recipient_id: 1,
			source_id: 1,
			type: 'radio' as const,
			required: true,
			page_number: 1,
			radio_positions: [
				{
					mode: 'fixed',
					x: 10,
					y: 20,
					width: 15,
					height: 15,
					selected: 1 as const,
				},
			],
		},
	];
	const sent = reply({ pending_file: { id: 10000348 } }, 201);
	await api.envelopes.create({
		embedded_signing: true,
		is_ordered: false,
		sources: [{ id: 10001, type: 'original', source_id: 1 }],
		recipients: [
			{
				email: 'reviewer@example.com',
				first_name: 'Reviewer',
				recipient_id: 1,
			},
		],
		fields_payload: fields,
	});
	expect(
		JSON.parse(String(sent.mock.calls[0]?.[1]?.body)).fields_payload,
	).toEqual(fields);
});
