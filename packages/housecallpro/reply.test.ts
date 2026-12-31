import { createCorsair } from 'corsair/core';
import { housecallpro } from './index';

const api = createCorsair({ plugins: [housecallpro({ key: 'fixture' })] })
	.housecallpro.api;
const answer = (body: object, status = 200) =>
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(body, { status }));

const usual = {
	id: 'job_1',
	invoice_number: '101',
	work_status: 'scheduled',
	total_amount: 12500,
	customer: { id: 'cus_1', first_name: 'Ada', email: 'ada@example.com' },
	address: { id: 'adr_1', street: '1 Example Ave' },
};
/** Every optional field in a form the docs don't have. */
const odd = {
	id: 'job_2',
	invoice_number: { number: 102 },
	work_status: 7,
	description: ['Panel'],
	total_amount: '1,250.00',
	customer: { id: null, first_name: 5, email: false },
	address: { id: null, street: null, city: 9 },
};
const page = { page: 1, page_size: 10, total_pages: 1, total_items: 2 };

describe('replies that differ from the docs', () => {
	it('returns every job when one of them is unusual', async () => {
		const body = { ...page, jobs: [usual, odd] };
		answer(body);
		await expect(api.jobs.list({ page_size: 10 })).resolves.toEqual(body);
	});

	it('returns the unusual job itself', async () => {
		answer(odd);
		await expect(api.jobs.get({ id: 'job_2' })).resolves.toEqual(odd);
	});

	// The price book documents one record where its lists hold several.
	it.each([
		['a list', [{ uuid: 'mat_1', name: 7 }]],
		['one record', { uuid: 'mat_1', name: 7 }],
	])('returns price book entries sent as %s', async (_, data) => {
		const body = { page: 1, page_size: 10, data };
		answer(body);
		await expect(
			api.materials.list({ material_category_uuid: 'cat_1' }),
		).resolves.toEqual(body);
		answer(body);
		await expect(api.materialCategories.list({})).resolves.toEqual(body);
	});

	it.each([
		['a list', [{ name: 'Breaker' }]],
		['one record', { name: 'Breaker' }],
		['text', 'Breaker'],
	])('refuses price book entries with no ID, sent as %s', async (_, data) => {
		answer({ page: 1, page_size: 10, data });
		await expect(api.materialCategories.list({})).rejects.toThrow('at data.');
	});

	it('does not report a job as failed after Housecall Pro created it', async () => {
		answer(odd, 201);
		await expect(
			api.jobs.create({ body: { customer_id: 'cus_1', address_id: 'adr_1' } }),
		).resolves.toEqual(odd);
	});

	it.each([
		['the list is missing', { ...page }, 'at jobs.'],
		['the list has another form', { ...page, jobs: {} }, 'at jobs.'],
		[
			'a job has no ID',
			{ ...page, jobs: [usual, { id: null }] },
			'at jobs.id.',
		],
		['a row is not a job', { ...page, jobs: ['job_1'] }, 'at jobs.'],
		['it is not an object', [usual], 'at the reply itself.'],
	])('refuses a reply when %s, and names the place', async (_, body, place) => {
		answer(body);
		await expect(api.jobs.list({})).rejects.toThrow(
			`Invalid Housecall Pro response ${place}`,
		);
	});

	it('names the field and never the value', async () => {
		answer({ id: { secret: 'private-value' } });
		const error = await api.jobs.get({ id: 'job_1' }).catch((e: Error) => e);
		expect(String(error)).toContain('at id.');
		expect(String(error)).not.toContain('private-value');
	});
});
