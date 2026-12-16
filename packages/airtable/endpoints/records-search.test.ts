import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { airtable } from '../index';

const testDb = createTestDatabase();
const { api, db } = createCorsair({
	plugins: [airtable({ key: 'pat-test' })],
	database: testDb.db,
	kek: 'test-kek',
}).airtable;
beforeAll(() => createIntegrationAndAccount(testDb.db, 'airtable', 'default'));
afterAll(() => testDb.cleanup());
afterEach(() => {
	jest.restoreAllMocks();
});
it('encodes fields and sort the way the Airtable list records API expects', async () => {
	const record = {
		id: 'rec1',
		createdTime: '2026-01-01T00:00:00Z',
		fields: { Name: 'Ada', Status: 'Open', Owner: 'Team' },
	};
	const request = jest
		.spyOn(global, 'fetch')
		.mockResolvedValueOnce(
			Response.json({
				records: [{ ...record, fields: { Name: 'Ada', Status: 'Open' } }],
			}),
		)
		.mockResolvedValueOnce(Response.json({ records: [record] }));
	await api.records.search({
		baseId: 'appBase',
		tableIdOrName: 'tblTable',
		fields: ['Name', 'Status'],
		sort: [
			{ field: 'Name', direction: 'asc' },
			{ field: 'Status', direction: 'desc' },
		],
	});

	const params = new URL(String(request.mock.calls[0]?.[0])).searchParams;
	expect(params.getAll('fields[]')).toEqual(['Name', 'Status']);
	expect(params.get('fields')).toBeNull();
	expect(params.get('sort[0][field]')).toBe('Name');
	expect(params.get('sort[0][direction]')).toBe('asc');
	expect(params.get('sort[1][field]')).toBe('Status');
	expect(params.get('sort[1][direction]')).toBe('desc');

	expect(params.has('baseId')).toBe(false);
	expect(params.has('tableIdOrName')).toBe(false);
	expect(await db.records.findByEntityId(record.id)).toBeNull();

	await api.records.search({
		baseId: 'appBase',
		tableIdOrName: 'tblTable',
		view: 'Active',
	});
	expect((await db.records.findByEntityId(record.id))?.data.fields).toEqual(
		record.fields,
	);
});
