// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomUUID } from 'node:crypto';
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { operations } from './endpoints';
import { examples } from './examples';
import {
	cognitoforms,
	cognitoformsEndpointInputSchemas,
	cognitoformsEndpointOutputSchemas,
	cognitoformsEndpointSchemas,
} from './index';

const key = randomUUID();
const plugin = cognitoforms({ key });
const {
	cognitoforms: { api },
} = createCorsair({ plugins: [plugin] });
const mock = () =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
afterEach(() => jest.restoreAllMocks());
const formId = '1',
	entryId = '1-42';
const ref = { formId, entryId };
const file = {
	base64: 'TmFtZQpBdmEK',
	filename: 'rows.csv',
	contentType: 'text/csv',
};
const data = {
	Entry: { Action: 'Submit', Role: 'Public' },
	Topics: ['Work'],
	Name: { First: 'Sam' },
};
const saved = { Id: entryId, ...data };
const report = { Id: 'job$1', Status: 'Processing', TotalEntries: 4 };
const schema = { type: 'object', properties: { Topics: { type: 'array' } } };
const update = { Start: '2027-01-01T00:00:00Z', Message: 'Closed' };
const base = 'forms/1/entries/1-42';
const grid = 'odata/Forms(1)/Views(2)/Entries';
const fileId = examples['files.upload'].Id;
const cases: [
	keyof typeof operations,
	() => Promise<unknown>,
	string,
	string,
	unknown,
	object?,
][] = [
	[
		'forms.list',
		() => api.forms.list({}),
		'GET',
		'forms',
		examples['forms.list'],
	],
	[
		'forms.schema',
		() => api.forms.schema({ formId, input: true, includeLinks: false }),
		'GET',
		'forms/1/schema?input=true&includeLinks=false',
		schema,
	],
	[
		'forms.setAvailability',
		() => api.forms.setAvailability({ formId, ...update }),
		'POST',
		'forms/1/public-link-availability',
		examples['forms.setAvailability'],
		update,
	],
	['entries.get', () => api.entries.get(ref), 'GET', base, saved],
	[
		'entries.create',
		() => api.entries.create({ formId, data }),
		'POST',
		'forms/1/entries',
		saved,
		data,
	],
	[
		'entries.update',
		() => api.entries.update({ ...ref, data: { Topics: [] } }),
		'PATCH',
		base,
		saved,
		{ Topics: [] },
	],
	['entries.delete', () => api.entries.delete(ref), 'DELETE', base, null],
	[
		'files.get',
		() => api.files.get({ ...ref, fileId }),
		'GET',
		base + '/files/' + encodeURIComponent(fileId),
		examples['files.get'],
	],
	[
		'documents.get',
		() => api.documents.get({ ...ref, templateId: 2 }),
		'GET',
		base + '/documents/2',
		examples['documents.get'],
	],
	[
		'files.upload',
		() => api.files.upload({ file }),
		'POST',
		'files',
		examples['files.upload'],
	],
	[
		'imports.create',
		() =>
			api.imports.create({
				formId,
				file,
				ImportMode: 'UpdateExisting',
				MatchEntriesUsing: 'Name',
			}),
		'POST',
		'forms/1/import-entries',
		report,
	],
	[
		'imports.get',
		() => api.imports.get({ formId, importId: 'job$1' }),
		'GET',
		'forms/1/import-status/job%241',
		report,
	],
	[
		'odata.listForms',
		() => api.odata.listForms({ count: true }),
		'GET',
		'odata/Forms?%24count=true',
		examples['odata.listForms'],
	],
	[
		'odata.getForm',
		() => api.odata.getForm({ formId: 1 }),
		'GET',
		'odata/Forms(1)',
		examples['odata.getForm'],
	],
	[
		'odata.listEntries',
		() =>
			api.odata.listEntries({
				formId: 1,
				viewId: 2,
				count: false,
				select: 'Id',
			}),
		'GET',
		grid + '?%24count=false&%24select=Id',
		examples['odata.listEntries'],
	],
	[
		'odata.getEntry',
		() => api.odata.getEntry({ formId: 1, viewId: 2, entryId: 4 }),
		'GET',
		grid + '(4)',
		{ Id: 4 },
	],
];
it('covers each API call', () =>
	expect(cases.map(([id]) => id).sort()).toEqual(
		Object.keys(operations).sort(),
	));
it.each(cases)('%s through createCorsair', async (...row) => {
	const [id, call, method, path, result, body] = row;
	const send = mock().mockResolvedValueOnce(
		result === null
			? new Response(null, { status: 204 })
			: Response.json(result),
	);
	expect(await call()).toEqual(result);
	expect(send).toHaveBeenCalledTimes(1);
	const [url, init] = send.mock.calls[0]!;
	expect(String(url)).toBe('https://www.cognitoforms.com/api/' + path);
	expect(init).toMatchObject({
		method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization') === 'Bearer ' + key).toBe(true);
	if (id === 'files.upload' || id === 'imports.create') {
		expect(headers.get('Content-Type')).toBeNull();
		const form = init?.body as FormData;
		const part = form.get('File') as File;
		expect(part.name).toBe('rows.csv');
		expect(await part.text()).toBe('Name\nAva\n');
		if (id === 'imports.create') {
			expect(form.get('ImportMode')).toBe('UpdateExisting');
			expect(form.get('MatchEntriesUsing')).toBe('Name');
		}
	} else expect(init?.body).toBe(body ? JSON.stringify(body) : undefined);
});
it('removes bearer links and credential echoes', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({
				...saved,
				Entry: {
					AdminLink: 'https://example.org/link',
					Document1: 'https://example.org/view?token=x',
				},
				extra: key,
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				...examples['files.get'],
				File: 'https://example.org/file?token=x',
			}),
		);
	expect(await api.entries.get(ref)).toEqual({ ...saved, Entry: {} });
	expect(await api.files.get({ ...ref, fileId })).toEqual(
		examples['files.get'],
	);
});
it('blocks path injection, empty patches, malformed files and invalid ranges before transport', async () => {
	const send = mock();
	await expect(api.entries.get({ formId, entryId: '..' })).rejects.toThrow();
	await expect(api.entries.update({ ...ref, data: {} })).rejects.toThrow();
	await expect(
		api.files.upload({ file: { ...file, base64: '?' } }),
	).rejects.toThrow();
	await expect(
		api.forms.setAvailability({
			formId,
			...update,
			End: '2026-01-01T00:00:00Z',
		}),
	).rejects.toThrow();
	expect(send).not.toHaveBeenCalled();
});
it('rejects malformed, ambiguous and redirected responses with no replay', async () => {
	const send = mock()
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(new Response('<html>'))
		.mockResolvedValueOnce(new Response(null, { status: 307 }))
		.mockResolvedValueOnce(Response.json(null));
	for (let i = 0; i < 3; i++)
		await expect(api.entries.create({ formId, data })).rejects.toThrow();
	await expect(api.entries.delete(ref)).rejects.toThrow();
	expect(send).toHaveBeenCalledTimes(4);
});
it('preserves Retry-After and drops provider diagnostics', async () => {
	const send = mock().mockResolvedValueOnce(
		new Response(key, { status: 429, headers: { 'Retry-After': '3' } }),
	);
	const error = await api.forms.list({}).catch((e: unknown) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 429, retryAfter: 3000 });
	expect(JSON.stringify(error).includes(key)).toBe(false);
	expect(send).toHaveBeenCalledTimes(1);
});
it('isolates stored tenant keys and the default fallback', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'cognitoforms', 'team');
		const client = createCorsair({
			plugins: [plugin],
			database: db,
			kek: Buffer.alloc(32, 2).toString('base64'),
			multiTenancy: true,
		});
		const team = client.withTenant('team').cognitoforms;
		const send = mock().mockResolvedValueOnce(Response.json([]));
		await expect(team.api.forms.list({})).rejects.toBeInstanceOf(
			AuthMissingError,
		);
		await expect(
			client
				.withTenant('default', { accounts: { cognitoforms: 'missing' } })
				.cognitoforms.api.forms.list({}),
		).rejects.toThrow();
		expect(send).not.toHaveBeenCalled();
		await team.keys.issue_new_dek();
		const stored = randomUUID();
		await team.keys.set_api_key(stored);
		await team.api.forms.list({});
		expect(
			new Headers(send.mock.calls[0]?.[1]?.headers).get('authorization') ===
				'Bearer ' + stored,
		).toBe(true);
	} finally {
		cleanup();
	}
});

it('keeps customer links in entries and OData while omitting role, document and tokenized URLs', async () => {
	const publicUrl = 'https://example.org/info';
	const record = {
		Id: entryId,
		WebsiteLink: publicUrl,
		Authorization: 'On file',
		api_key: 'part number',
		Customer: { access_token: 'access requested', refresh_token: 'weekly' },
		Section: { ProfileLink: publicUrl, Entry: { WebsiteLink: publicUrl } },
		Inventory: { Id: 'sku', Name: 'part', Size: 'M', File: 'paper' },
		Entry: { Status: 'Submitted' },
	};
	const wire = {
		...record,
		Entry: {
			...record.Entry,
			AdminLink: publicUrl,
			ReviewerLink: publicUrl,
			CustomRoleLink: publicUrl,
			Document2: publicUrl,
		},
		AttachmentLink: publicUrl + '?sig=private',
		access_token: key,
		refresh_token: 'Bearer redacted',
		echo: key,
	};
	const next =
		'https://www.cognitoforms.com/api/odata/Forms(1)/Views(2)/Entries?skip=3';
	mock()
		.mockImplementation(async () => Response.json(wire))
		.mockResolvedValueOnce(
			Response.json({ value: [wire], '@odata.nextLink': next }),
		);
	await expect(
		api.odata.listEntries({ formId: 1, viewId: 2 }),
	).resolves.toEqual({ value: [record], '@odata.nextLink': next });
	await expect(
		api.odata.getEntry({ formId: 1, viewId: 2, entryId: 42 }),
	).resolves.toEqual(record);
	await expect(api.entries.get(ref)).resolves.toEqual(record);
	await expect(api.entries.create({ formId, data })).resolves.toEqual(record);
	await expect(api.entries.update({ ...ref, data })).resolves.toEqual(record);
});
it('removes provider file and import URLs without bearer parameters', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({
				...examples['files.get'],
				File: 'https://example.org/file',
			}),
		)
		.mockResolvedValueOnce(
			Response.json({
				...report,
				ImportLink: 'https://example.org/import',
				ErrorMessage: 'private',
			}),
		);
	await expect(api.files.get({ ...ref, fileId })).resolves.toEqual(
		examples['files.get'],
	);
	await expect(
		api.imports.get({ formId, importId: report.Id }),
	).resolves.toEqual(report);
});

it('keeps file and link definitions in the form schema', async () => {
	const field = { type: 'string' };
	const definition = {
		properties: {
			Id: field,
			Name: field,
			Size: field,
			File: field,
			Entry: { AdminLink: field },
		},
	};
	mock().mockResolvedValueOnce(Response.json(definition));
	await expect(api.forms.schema({ formId })).resolves.toEqual(definition);
});
it('retains the exact schema for each operation in all three maps', () => {
	// These assignments also catch widening a schema to a union at compile time.
	const create: (typeof operations)['entries.create']['input'] =
		cognitoformsEndpointInputSchemas['entries.create'];
	const remove: (typeof operations)['entries.delete']['output'] =
		cognitoformsEndpointOutputSchemas['entries.delete'];
	const pair: (typeof operations)['entries.create']['schemas'] =
		cognitoformsEndpointSchemas['entries.create'];
	expect(pair.input).toBe(create);
	expect(create.safeParse({}).success).toBe(false);
	expect(remove.parse(null)).toBeNull();
});

it('keeps customer schema keys and ordinary plan labels without echoing the configured credential', async () => {
	const properties = {
		api_key: { type: 'string' },
		Authorization: { type: 'string' },
		nested: { properties: { access_token: { type: 'string' } } },
	};
	mock()
		.mockResolvedValueOnce(Response.json({ type: 'object', properties }))
		.mockResolvedValueOnce(
			Response.json({
				Id: entryId,
				Plan: 'Basic plan',
				Description: 'Bearer bonds',
				Secret: 'Bearer ' + key,
			}),
		);
	await expect(api.forms.schema({ formId })).resolves.toEqual({
		type: 'object',
		properties,
	});
	await expect(api.entries.get(ref)).resolves.toEqual({
		Id: entryId,
		Plan: 'Basic plan',
		Description: 'Bearer bonds',
	});
});

it('keeps form names that resemble auth schemes while removing credential fields and key echoes', async () => {
	const forms = [
		{ Id: 1, Name: 'Basic plan' },
		{ Id: 2, Name: 'Bearer bonds' },
	];
	mock().mockResolvedValueOnce(
		Response.json([
			{ ...forms[0], Authorization: 'Basic redacted', extra: key },
			{ ...forms[1], api_key: 'private', note: 'Bearer ' + key },
		]),
	);
	await expect(api.forms.list({})).resolves.toEqual(forms);
});
