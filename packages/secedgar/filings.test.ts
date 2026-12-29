import { createCorsair } from 'corsair/core';
import { errorHandlers } from './error-handlers';
import { secedgar } from './index';

function sdk(key?: string) {
	return createCorsair({
		plugins: [secedgar({ key, permissions: { mode: 'open' } })],
	}).secedgar.api;
}
const api = sdk('Corsair Tests fixture@corsair.dev');
function answer(body: object | string, init?: ResponseInit) {
	const text = typeof body === 'string' ? body : JSON.stringify(body);
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => new Response(text, init));
}
const address = (sent: jest.SpyInstance) =>
	new URL(String(sent.mock.calls[0]?.[0]));
afterEach(() => jest.restoreAllMocks());

describe('the contact', () => {
	it.each([
		undefined,
		'',
		'fixture@corsair.dev',
		'Corsair Tests',
		'Corsair\r\nX-Other: 1 fixture@corsair.dev',
		'Example Research admin@example.com',
		'Research admin@mail.example.org',
		'Research admin@shop.example',
		'Société Générale fixture@corsair.dev',
	])('makes no call with %j and says what to add', async (contact) => {
		const sent = answer({});
		const error = await sdk(contact)
			.companies.get({ cik: '320193' })
			.catch((e: Error) => e);
		expect(String(error)).toContain('The SEC asks every caller');
		if (contact?.includes('\n')) expect(String(error)).not.toContain('X-Other');
		expect(sent).not.toHaveBeenCalled();
	});
	it.each([
		'Corsair Tests fixture@example.corsair.dev',
		'Example Research fixture@corsair-example.com',
	])('can have the word example in it, as in %s', async (contact) => {
		answer({ cik: '1', name: 'A' });
		await expect(
			sdk(contact).companies.get({ cik: '1' }),
		).resolves.toMatchObject({
			name: 'A',
		});
	});
	it('goes into the User-Agent and nowhere else', async () => {
		const sent = answer({ cik: '1', name: 'A' });
		await sdk(' Smith & Sons, Inc. neil@corsair.dev ').companies.get({
			cik: '1',
		});
		expect(address(sent).href).not.toContain('corsair.dev');
		const headers = new Headers(sent.mock.calls[0]?.[1]?.headers);
		expect(headers.get('user-agent')).toBe(
			'Smith & Sons, Inc. neil@corsair.dev Corsair-SecEdgar/0.1.0',
		);
	});
	it('counts as wrong when the SEC does not accept it', async () => {
		answer(
			'<h1>Your Request Originates from an Undeclared Automated Tool</h1>',
			{
				status: 403,
			},
		);
		await expect(api.companies.get({ cik: '1' })).rejects.toMatchObject({
			status: 401,
			message: expect.stringContaining('did not accept the contact'),
		});
	});
});

const table = {
	accessionNumber: [
		'0000000001-24-000003',
		'0000000001-24-000002',
		'0000000001-23-000001',
	],
	form: ['8-K', '10-K', '10-K'],
	filingDate: ['2024-05-01', '2024-02-01', '2023-02-01'],
	primaryDocument: ['c.htm', 'b.htm', 'a.htm'],
	size: [3, 2, 1],
};
const older = {
	name: 'CIK0000000001-submissions-001.json',
	filingCount: 9,
	filingFrom: '1994-01-26',
	filingTo: '2015-03-11',
};

describe('filings.list', () => {
	it('filters by form and day, and links the documents', async () => {
		answer({ cik: '1', filings: { recent: table, files: [older] } });
		await expect(
			api.filings.list({
				cik: 'CIK0000000001',
				forms: ['10-k'],
				filed_from: '2024-01-01',
			}),
		).resolves.toEqual({
			total: 1,
			filings: [
				{
					accessionNumber: '0000000001-24-000002',
					form: '10-K',
					filingDate: '2024-02-01',
					primaryDocument: 'b.htm',
					size: 2,
					url: 'https://www.sec.gov/Archives/edgar/data/1/000000000124000002/b.htm',
				},
			],
			older_files: [older],
		});
	});
	it('says how many matched when it returns fewer', async () => {
		answer({ cik: '1', filings: { recent: table, files: [] } });
		const list = await api.filings.list({ cik: '1', limit: 1 });
		expect([list.total, list.filings.length]).toEqual([3, 1]);
	});
	it('reads page after page of the filings that match', async () => {
		answer({ cik: '1', filings: { recent: table, files: [] } });
		const read = async (offset?: number) => {
			const { total, filings, note } = await api.filings.list({
				cik: '1',
				forms: ['10-K'],
				limit: 1,
				offset,
			});
			return { total, note, days: filings.map((f) => f.filingDate) };
		};
		expect(await read()).toEqual({ total: 2, days: ['2024-02-01'] });
		expect(await read(1)).toEqual({ total: 2, days: ['2023-02-01'] });
		expect(await read(2)).toEqual({
			total: 2,
			days: [],
			note: expect.stringContaining('after the last filing'),
		});
	});
	it('reads an older file, only of the same company', async () => {
		const sent = answer(table);
		const list = await api.filings.list({ cik: '1', older_file: older.name });
		expect(address(sent).pathname).toBe(`/submissions/${older.name}`);
		expect(list.total).toBe(3);
		expect(list).not.toHaveProperty('older_files');
		await expect(
			api.filings.list({ cik: '2', older_file: older.name }),
		).rejects.toThrow('another cik');
	});
});

it('says that filings can be in another file', async () => {
	answer({ cik: '1', filings: { recent: table, files: [older] } });
	await expect(
		api.filings.list({ cik: '1', forms: ['10-K'], filed_from: '2005-01-01' }),
	).resolves.toMatchObject({
		total: 2,
		note: expect.stringContaining('goes back to 2023-02-01'),
	});
	await expect(
		api.filings.list({ cik: '1', forms: ['10K'] }),
	).resolves.toMatchObject({
		total: 0,
		note: expect.stringContaining('No filing in this file matches'),
	});
});
it('names the current 13G form when the old one finds nothing', async () => {
	const recent = { ...table, form: ['SCHEDULE 13G/A', '10-K', '10-K'] };
	answer({ cik: '1', filings: { recent, files: [] } });
	await expect(
		api.filings.list({ cik: '1', forms: ['SC 13G/A'] }),
	).resolves.toMatchObject({
		total: 0,
		note: expect.stringContaining('SCHEDULE 13G/A'),
	});
	await expect(
		api.filings.list({ cik: '1', forms: ['SCHEDULE 13G/A'] }),
	).resolves.toMatchObject({ total: 1 });
});
it.each([
	[
		'filed_to is before filed_from',
		{ filed_from: '2024-02-01', filed_to: '2024-01-01' },
	],
	['starts in 2001', { filed_from: '1999-01-01' }],
	['starts in 2001', { filed_to: '1999-01-01' }],
])('refuses dates that find nothing: %s %j', async (reason, days) => {
	const sent = answer({});
	await expect(api.filings.search({ text: 'x', ...days })).rejects.toThrow(
		reason,
	);
	expect(sent).not.toHaveBeenCalled();
});

describe('filings.search', () => {
	const page = { hits: { total: { value: 0 }, hits: [] } };
	it('says what to check when nothing matches', async () => {
		answer(page);
		await expect(api.filings.search({ text: 'x' })).resolves.toMatchObject({
			note: expect.stringContaining('No document matches every input'),
		});
	});
	it('closes an open range, which the SEC would ignore', async () => {
		const sent = answer(page);
		await api.filings.search({
			items: ['1.05'],
			filed_from: '2024-01-01',
			offset: 100,
		});
		const { q, dateRange, startdt, enddt, items, from } = Object.fromEntries(
			address(sent).searchParams,
		);
		expect({ q, dateRange, startdt, items, from }).toEqual({
			q: '',
			dateRange: 'custom',
			startdt: '2024-01-01',
			items: '1.05',
			from: '100',
		});
		expect(enddt).toBe(new Date().toISOString().slice(0, 10));
	});
	it('needs something to look for', async () => {
		const sent = answer(page);
		await expect(api.filings.search({ forms: ['10-K'] })).rejects.toThrow(
			'give text, items or ciks',
		);
		expect(sent).not.toHaveBeenCalled();
	});
	it('does not take an error inside a 200 for an empty result', async () => {
		answer({ errorType: 'ResponseError', errorMessage: 'secret query' });
		const error = await api.filings
			.search({ text: 'x' })
			.catch((e: Error) => e);
		expect(error).toMatchObject({ status: 400 });
		expect(String(error)).not.toContain('secret query');
	});
});

it('waits out a block instead of trying again', async () => {
	answer('<title>SEC.gov | Request Rate Threshold Exceeded</title>', {
		status: 403,
	});
	const error = await api.companies.get({ cik: '1' }).catch((e: Error) => e);
	expect(error).toMatchObject({ status: 429, retryAfter: 600_000 });
	expect(await errorHandlers.RATE_LIMIT_ERROR.handler(error as Error)).toEqual({
		maxRetries: 0,
	});
});
it.each(['../../index.json', 'a/b/c.htm', '..', 'a?x=1'])(
	'refuses the document name %s',
	async (document) => {
		const sent = answer('');
		await expect(
			api.filings.getDocument({
				cik: '1',
				accession_number: '0000000001-24-000003',
				document,
			}),
		).rejects.toThrow('Invalid');
		expect(sent).not.toHaveBeenCalled();
	},
);
it('puts an exact ticker first and says how many there are', async () => {
	answer({
		0: { cik_str: 1, ticker: 'AB', title: 'Alpha and Beta' },
		1: { cik_str: 2, ticker: 'A', title: 'Agilent' },
	});
	await expect(api.companies.find({ text: 'a', limit: 1 })).resolves.toEqual({
		total: 2,
		companies: [{ cik: 2, ticker: 'A', title: 'Agilent' }],
	});
});
it.each(['BRK.B', 'brk/b', 'BRK-B'])('finds the ticker %s', async (text) => {
	answer({
		0: { cik_str: 1067983, ticker: 'BRK-B', title: 'BERKSHIRE HATHAWAY INC' },
	});
	await expect(api.companies.find({ text })).resolves.toMatchObject({
		total: 1,
	});
});
it('does not take a missing ticker for a company without filings', async () => {
	answer({});
	await expect(api.companies.find({ text: 'twitter' })).resolves.toEqual({
		total: 0,
		companies: [],
		note: expect.stringContaining('filings.search finds'),
	});
});
it.each([320193, '320193', 'CIK0000320193'])(
	'takes the CIK %p',
	async (cik) => {
		const sent = answer({ cik: '320193', name: 'Apple Inc.' });
		await api.companies.get({ cik });
		expect(address(sent).pathname).toBe('/submissions/CIK0000320193.json');
	},
);
