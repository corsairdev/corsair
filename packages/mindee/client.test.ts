import { createCorsair } from 'corsair/core';
import { send } from './client';
import { mindee } from './index';

const origin = 'https://api-v2.mindee.net/v2';
const options = JSON.stringify({ key: 'md_long_key' });
// Mock replies have different shapes, so no single stricter body type fits them all.
const json = (body: unknown, status = 200) => Response.json(body, { status });
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset();
});
afterAll(() => {
	mock.mockRestore();
});
const app = () =>
	createCorsair({ plugins: [mindee({ key: 'md_long_key' })] }).mindee.api;
const model_id = 'afde5151-aa11-aa11-9289-fa04e50ca3b9';
const document_id = 'cc831599-c545-48b7-aa27-6d7ccd5b8d32';
const pdf = {
	base64: Buffer.from('%PDF-1.4 one').toString('base64'),
	filename: 'invoice.pdf',
	contentType: 'application/pdf',
};
const job = {
	job: {
		id: '12345678-1234-1234-1234-123456789ABC',
		status: 'Processing',
		result_url: null,
		webhooks: [],
		error: null,
	},
};
const asked = () => {
	const [url, init] = mock.mock.calls[0] ?? [];
	const form = init?.body;
	return {
		url: String(url),
		method: init?.method,
		headers: init?.headers,
		form:
			form instanceof FormData
				? [...form.entries()].map(([name, value]) => [
						name,
						typeof value === 'string' ? value : value.name,
					])
				: undefined,
		body: typeof form === 'string' ? JSON.parse(form) : undefined,
	};
};

test('sends a file with all its options', async () => {
	mock.mockResolvedValue(json(job, 202));
	const field = {
		title: 'Total',
		name: 'total',
		is_array: false,
		description: 'The amount to pay',
		type: 'number' as const,
	};
	const reply = await app().documents.extract({
		model_id,
		file: pdf,
		alias: 'A-1',
		webhook_ids: ['one', 'two'],
		replace_fields: { fields: [field] },
		raw_text: true,
		confidence: false,
		text_context: 'A receipt',
	});
	expect(reply).toEqual(job);
	const { url, method, headers, form } = asked();
	expect(`${method} ${url}`).toBe(`POST ${origin}/products/extraction/enqueue`);
	expect(headers).toEqual({
		Accept: 'application/json',
		Authorization: 'md_long_key',
	});
	expect(Object.fromEntries(form ?? [])).toEqual({
		model_id,
		file: 'invoice.pdf',
		alias: 'A-1',
		webhook_ids: 'one,two',
		data_schema: JSON.stringify({ replace: { fields: [field] } }),
		raw_text: 'true',
		confidence: 'false',
		text_context: 'A receipt',
	});
});

test.each([
	['documents.classify', 'classify', 'classification'],
	['documents.crop', 'crop', 'crop'],
	['documents.split', 'split', 'split'],
] as const)('%s takes other classes', async (_, name, product) => {
	mock.mockResolvedValue(json(job, 202));
	const classes = {
		classification_values: [{ name: 'invoice', chained_model_id: model_id }],
	};
	await app().documents[name]({
		model_id,
		file: pdf,
		replace_classes: classes,
		extraction_text_context: 'Shop receipts',
	});
	expect(asked().url).toBe(`${origin}/products/${product}/enqueue`);
	expect(asked().form).toEqual([
		['model_id', model_id],
		['file', 'invoice.pdf'],
		['extraction_text_context', 'Shop receipts'],
		['utility_configuration', JSON.stringify({ replace: classes })],
	]);
});

test('reads text with nothing but the file and the model', async () => {
	mock.mockResolvedValue(json(job, 202));
	await app().documents.readText({ model_id, file: pdf });
	expect(asked().form).toEqual([
		['model_id', model_id],
		['file', 'invoice.pdf'],
	]);
});

test('sends both sides of an identity document under one name', async () => {
	mock.mockResolvedValue(json(job, 202));
	const said = { surnames: 'Eriksson', date_of_birth: '1974-08-12' };
	await app().documents.verifyIdentity({
		model_id,
		files: [pdf, { ...pdf, filename: 'back.pdf' }],
		declarative_data: said,
	});
	expect(asked().form).toEqual([
		['model_id', model_id],
		['files', 'invoice.pdf'],
		['files', 'back.pdf'],
		['declarative_data', JSON.stringify(said)],
	]);
});

test('shows only the host of a webhook address', async () => {
	const hook = (url: string) => ({ id: model_id, name: 'Orders', url });
	// Webhooks as the server gives them, and odd ones.
	const model = (webhooks: unknown[]) => ({
		models: [{ id: model_id, name: 'A', model_type: 'ocr', webhooks }],
		pagination: { page: 1, per_page: 50, total_items: 1, total_pages: 1 },
	});
	mock.mockResolvedValue(
		json(
			model([
				hook('https://hooks.example.org/in/T0k3n?key=T0k3n'),
				hook('https://hooks.example.org'),
				hook('T0k3n'),
			]),
		),
	);
	const { models } = await app().models.list({});
	expect(models[0]?.webhooks?.map(({ url }) => url)).toEqual([
		'https://hooks.example.org/...',
		'https://hooks.example.org',
		'/...',
	]);
});

test('asks for a job without the redirect', async () => {
	mock.mockResolvedValue(json(job));
	await app().jobs.get({ job_id: job.job.id });
	expect(asked().url).toBe(`${origin}/jobs/${job.job.id}?redirect=false`);
});

test('gives a failed job as it is', async () => {
	const failed = {
		job: { ...job.job, status: 'Failed', error: { code: '422-001' } },
	};
	mock.mockResolvedValue(json(failed));
	await expect(app().jobs.get({ job_id: 'a' })).resolves.toEqual(failed);
});

test('uploads an example document', async () => {
	mock.mockResolvedValue(json({ id: document_id, status: 'Processing' }, 201));
	await app().ragDocuments.upload({ model_id, file: pdf });
	expect(asked().url).toBe(`${origin}/products/extraction/rag-documents`);
	expect(asked().form).toEqual([
		['model_id', model_id],
		['file', 'invoice.pdf'],
	]);
});

test('takes an annotation back as ragDocuments.get gave it', async () => {
	const annotation = {
		fields: {
			date: { value: '2019-11-02', selected: false, guidelines: null },
			locale: {
				fields: { country: { value: 'US' }, tags: { items: [{ value: 'a' }] } },
				selected: false,
				guidelines: null,
			},
			taxes: {
				items: [{ fields: { base: { value: 195 } } }],
				selected: true,
				guidelines: 'Only VAT',
			},
			notes: { items: [], selected: false, guidelines: null },
		},
	};
	mock.mockImplementation(async () => json({ id: document_id, annotation }));
	const got = await app().ragDocuments.get({ document_id });
	mock.mockClear();
	await app().ragDocuments.update({
		document_id,
		annotation: got.annotation as typeof annotation,
	});
	expect(mock.mock.calls.map(([, init]) => init?.method)).toEqual([
		'GET',
		'PATCH',
	]);
	expect(JSON.parse(String(mock.mock.calls[1]?.[1]?.body))).toEqual({
		annotation,
	});
	mock.mockClear();
	const { date, ...others } = annotation.fields;
	await expect(
		app().ragDocuments.update({
			document_id,
			annotation: { fields: { date } },
		}),
	).rejects.toThrow('Missing: locale, taxes, notes. Nothing was changed.');
	expect(Object.keys(others)).toHaveLength(3);
	mock.mockClear();
	const part = {
		fields: {
			...annotation.fields,
			locale: { ...annotation.fields.locale, fields: { tags: { items: [] } } },
		},
	};
	await expect(
		app().ragDocuments.update({ document_id, annotation: part } as never),
	).rejects.toThrow('Missing: locale.country. Nothing was changed.');
	expect(mock.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
});

test('takes rows of a list away or in another order, but none without its fields', async () => {
	const row = (base: number, rate: number) => ({
		fields: { base: { value: base }, rate: { value: rate } },
	});
	const taxes = (...items: object[]) => ({
		fields: { taxes: { items, selected: true, guidelines: null } },
	});
	// The rows that are missing a field do not fit the type.
	const update = (annotation: object) =>
		app().ragDocuments.update({ document_id, annotation } as never);
	mock.mockImplementation(async () =>
		json({ id: document_id, annotation: taxes(row(1, 10), row(2, 20)) }),
	);
	for (const items of [
		[row(2, 20), row(1, 10)],
		[row(2, 20)],
		[],
		[row(1, 10), row(2, 20), row(3, 30)],
	])
		await update(taxes(...items));
	expect(
		mock.mock.calls.filter(([, init]) => init?.method === 'PATCH'),
	).toHaveLength(4);
	mock.mockClear();
	for (const items of [
		[row(1, 10), { fields: { base: { value: 2 } } }],
		[{ fields: { base: { value: 2 } } }],
		[{ fields: {} }, { fields: { base: { value: 1 } } }],
	])
		await expect(update(taxes(...items))).rejects.toThrow(
			'taxes.rate. Nothing was changed.',
		);
	expect(mock.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
		true,
	);
});

test('changes no annotation when the stored one cannot be read', async () => {
	const annotation = {
		fields: { date: { value: '2019-11-02', selected: true, guidelines: null } },
	};
	for (const reply of [
		{},
		[],
		{ annotation: 'x' },
		{ annotation: {} },
		{ annotation: { fields: 'x' } },
	]) {
		mock.mockImplementation(async () => json(reply));
		await expect(
			app().ragDocuments.update({ document_id, annotation }),
		).rejects.toThrow(
			'the fields of the document could not be read. Nothing was changed.',
		);
	}
	expect(mock.mock.calls.every(([, init]) => init?.method === 'GET')).toBe(
		true,
	);
	mock.mockImplementation(async (_, init) =>
		json({
			id: document_id,
			annotation: init?.method === 'GET' ? null : annotation,
		}),
	);
	await app().ragDocuments.update({ document_id, annotation });
	expect(mock.mock.calls.at(-1)?.[1]?.method).toBe('PATCH');
});

test('switches an example document without reading it first', async () => {
	mock.mockResolvedValue(json({ id: document_id, status: 'Processing' }));
	await app().ragDocuments.update({ document_id, status: 'Active' });
	expect(asked().method).toBe('PATCH');
	expect(asked().body).toEqual({ status: 'Active' });
});

const kinds = [
	['getExtraction', { fields: { total: null } }],
	['getClassification', { classification: 7 }],
	['getCrops', { crops: null }],
	['getSplits', { splits: 'none' }],
	['getText', { pages: [null] }],
	['getIdentity', { checks: [null] }],
] as const;
test.each(kinds)(
	'results.%s gives a paid result with an odd field as it came',
	async (name, result) => {
		const reply = { inference: { id: 'a', result } };
		mock.mockImplementation(async () => json(reply));
		await expect(app().results[name]({ inference_id: 'a' })).resolves.toEqual(
			reply,
		);
		mock.mockImplementation(async () => json({ inference: { id: 'a' } }));
		await expect(app().results[name]({ inference_id: 'a' })).rejects.toThrow(
			'a shape this operation does not know',
		);
	},
);

test.each([
	['no file', () => app().documents.crop({ model_id } as never)],
	[
		'three files of one person',
		() => app().documents.verifyIdentity({ model_id, files: [pdf, pdf, pdf] }),
	],
	[
		'an empty list of classes',
		() =>
			app().documents.split({
				model_id,
				file: pdf,
				replace_classes: { classification_values: [] },
			}),
	],
	['nothing to change', () => app().ragDocuments.update({ document_id })],
	[
		'an annotation without fields',
		() =>
			app().ragDocuments.update({
				document_id,
				annotation: { fields: {} },
				status: 'Active',
			}),
	],
	[
		'a field that does not say whether it is used',
		() =>
			app().ragDocuments.update({
				document_id,
				annotation: { fields: { po_number: { value: '2412' } } } as never,
			}),
	],
	[
		'an empty list of fields',
		() =>
			app().documents.extract({
				model_id,
				file: pdf,
				replace_fields: { fields: [] },
			}),
	],
	[
		'a day that does not exist',
		() =>
			app().documents.verifyIdentity({
				model_id,
				files: [pdf],
				declarative_data: { date_of_birth: '2020-02-31' },
			}),
	],
])('refuses %s', async (_, ask) => {
	await expect(ask()).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

test.each([
	[
		'models.list',
		401,
		{ code: '401-001', detail: 'The key md_long_key is wrong', errors: [] },
		'(401 401-001): the API key was not accepted.',
	],
	[
		'documents.extract',
		422,
		{
			code: '422-009',
			errors: [{ pointer: '#/model_id' }, { pointer: '#/a/b' }, {}],
		},
		'(422 422-009): a value was not accepted. Check model_id, a.b.',
	],
	[
		'ragDocuments.update',
		422,
		{ code: '422-024', errors: [] },
		'at least one field is selected',
	],
	[
		'results.getText',
		404,
		{ code: '404-001' },
		'fetched or sent to a webhook once',
	],
	['models.list', 502, '<html>', '(502): the server had a fault'],
] as const)('explains %s %s', async (id, status, body, text) => {
	mock.mockImplementation(async () => json(body, status));
	const failure = send(options, id, {
		model_id,
		document_id,
		inference_id: 'a',
	});
	await expect(failure).rejects.toThrow(text);
	await expect(failure).rejects.not.toThrow('md_long_key');
});
