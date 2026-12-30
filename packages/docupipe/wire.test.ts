import { createCorsair } from 'corsair/core';
import { docupipe } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [docupipe({ key })] }).docupipe.api;

it('datasets.list sends the documented GET request', async () => {
	const fixture = { datasetNames: ['receipts'] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.datasets.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/dataset-names',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('datasets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.datasets.list({})).rejects.toThrow(/response/);
});

it('account.get sends the documented GET request', async () => {
	const fixture = {
		planName: 'Example',
		remainingCredits: 35,
		overageCredits: 0,
		renewalDate: null,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://app.docupipe.ai/account');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.get({})).rejects.toThrow(/response/);
});

it('classes.list sends the documented GET request', async () => {
	const fixture = [{ classId: 'cls_1', className: 'Receipt' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.classes.list({ include_unknown: true })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://app.docupipe.ai/classes');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		include_unknown: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('classes.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.classes.list({ include_unknown: true })).rejects.toThrow(
		/response/,
	);
});

it('jobs.list sends the documented GET request', async () => {
	const fixture = [{ jobId: 'job_1', jobType: 'upload', status: 'completed' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.jobs.list({ limit: 5, offset: 0, status: 'completed' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://app.docupipe.ai/jobs');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		status: 'completed',
	});
	expect(init?.body).toBeUndefined();
});
it('jobs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.list({ limit: 5, offset: 0, status: 'completed' }),
	).rejects.toThrow(/response/);
});

it('jobs.get sends the documented GET request', async () => {
	const fixture = { jobId: 'job_1', jobType: 'upload', status: 'completed' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.jobs.get({ job_id: 'job_1' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://app.docupipe.ai/job/job_1');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('jobs.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.jobs.get({ job_id: 'job_1' })).rejects.toThrow(/response/);
});

it('documents.list sends the documented GET request', async () => {
	const fixture = [
		{ documentId: 'doc_1', dataset: 'receipts', filename: 'example.pdf' },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.list({
			limit: 5,
			offset: 0,
			dataset: 'receipts',
			exclude_payload: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://app.docupipe.ai/documents');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		dataset: 'receipts',
		exclude_payload: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('documents.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.list({
			limit: 5,
			offset: 0,
			dataset: 'receipts',
			exclude_payload: true,
		}),
	).rejects.toThrow(/response/);
});

it('documents.search sends the documented GET request', async () => {
	const fixture = [
		{ documentId: 'doc_1', dataset: 'receipts', filename: 'example.pdf' },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.documents.search({ limit: 5, offset: 0, query: 'Receipt' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/documents/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		query: 'Receipt',
	});
	expect(init?.body).toBeUndefined();
});
it('documents.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.documents.search({ limit: 5, offset: 0, query: 'Receipt' }),
	).rejects.toThrow(/response/);
});

it('documents.get sends the documented GET request', async () => {
	const fixture = {
		documentId: 'doc_1',
		dataset: 'receipts',
		filename: 'example.pdf',
		result: { text: 'Example' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.documents.get({ document_id: 'doc_1' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/document/doc_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('documents.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.documents.get({ document_id: 'doc_1' })).rejects.toThrow(
		/response/,
	);
});

it('schemas.list sends the documented GET request', async () => {
	const fixture = [{ schemaId: 'sch_1', schemaName: 'Receipt' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.schemas.list({ limit: 5, offset: 0, exclude_payload: true }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://app.docupipe.ai/schemas');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		exclude_payload: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('schemas.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.schemas.list({ limit: 5, offset: 0, exclude_payload: true }),
	).rejects.toThrow(/response/);
});

it('schemas.search sends the documented GET request', async () => {
	const fixture = [{ schemaId: 'sch_1', schemaName: 'Receipt' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.schemas.search({ limit: 5, offset: 0, query: 'Receipt' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/schemas/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		query: 'Receipt',
	});
	expect(init?.body).toBeUndefined();
});
it('schemas.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.schemas.search({ limit: 5, offset: 0, query: 'Receipt' }),
	).rejects.toThrow(/response/);
});

it('schemas.get sends the documented GET request', async () => {
	const fixture = {
		schemaId: 'sch_1',
		schemaName: 'Receipt',
		jsonSchema: { type: 'object' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.schemas.get({ schema_id: 'sch_1' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/schema/sch_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('schemas.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.schemas.get({ schema_id: 'sch_1' })).rejects.toThrow(
		/response/,
	);
});

it('standardizations.list sends the documented GET request', async () => {
	const fixture = [{ standardizationId: 'std_1', documentId: 'doc_1' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.standardizations.list({
			limit: 5,
			offset: 0,
			document_id: 'doc_1',
			exclude_payload: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/standardizations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		document_id: 'doc_1',
		exclude_payload: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('standardizations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.standardizations.list({
			limit: 5,
			offset: 0,
			document_id: 'doc_1',
			exclude_payload: true,
		}),
	).rejects.toThrow(/response/);
});

it('standardizations.search sends the documented GET request', async () => {
	const fixture = [{ standardizationId: 'std_1', documentId: 'doc_1' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.standardizations.search({
			limit: 5,
			offset: 0,
			query: 'Receipt',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/standardizations/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		query: 'Receipt',
	});
	expect(init?.body).toBeUndefined();
});
it('standardizations.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.standardizations.search({ limit: 5, offset: 0, query: 'Receipt' }),
	).rejects.toThrow(/response/);
});

it('standardizations.get sends the documented GET request', async () => {
	const fixture = {
		standardizationId: 'std_1',
		documentId: 'doc_1',
		data: { total: 125 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.standardizations.get({ standardization_id: 'std_1' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/standardization/std_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('standardizations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.standardizations.get({ standardization_id: 'std_1' }),
	).rejects.toThrow(/response/);
});

it('reviews.list sends the documented GET request', async () => {
	const fixture = [
		{ standardizationId: 'std_1', documentId: 'doc_1', reviewId: 'rev_1' },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.reviews.list({ limit: 5, offset: 0, include_data: false }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://app.docupipe.ai/reviews');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		limit: '5',
		offset: '0',
		include_data: 'false',
	});
	expect(init?.body).toBeUndefined();
});
it('reviews.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.reviews.list({ limit: 5, offset: 0, include_data: false }),
	).rejects.toThrow(/response/);
});

it('reviews.get sends the documented GET request', async () => {
	const fixture = {
		standardizationId: 'std_1',
		documentId: 'doc_1',
		reviewId: 'rev_1',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.reviews.get({ review_id: 'rev_1' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://app.docupipe.ai/review/rev_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('X-API-Key')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('reviews.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.reviews.get({ review_id: 'rev_1' })).rejects.toThrow(
		/response/,
	);
});
