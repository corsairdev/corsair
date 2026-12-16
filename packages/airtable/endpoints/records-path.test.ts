import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { airtable } from '../index';

const testDb = createTestDatabase();
const { api } = createCorsair({
	plugins: [airtable({ key: 'pat-test' })],
	database: testDb.db,
	kek: 'test-kek',
}).airtable;
beforeAll(() => createIntegrationAndAccount(testDb.db, 'airtable', 'default'));
afterAll(() => testDb.cleanup());
afterEach(() => {
	jest.restoreAllMocks();
});

it('encodes each record route exactly once, including reserved characters in IDs', async () => {
	const table = { baseId: 'appBase', tableIdOrName: 'Sales/Leads #2?' };
	const fields = { Name: 'Ada' };
	const recordId = 'rec/1?#%';
	const record = { id: recordId, fields, createdTime: '2026-01-01T00:00:00Z' };
	const request = jest
		.spyOn(global, 'fetch')
		.mockImplementation(async () => Response.json({ records: [record] }));
	await api.records.create({ ...table, fields });
	await api.records.createOrUpdate({
		...table,
		fields,
		fieldsToMergeOn: ['Name'],
	});
	await api.records.search(table);
	await api.records.update({ ...table, recordId, fields });
	request.mockResolvedValueOnce(Response.json(record));
	await api.records.get({ ...table, recordId });
	request.mockResolvedValueOnce(Response.json({ id: recordId, deleted: true }));
	await api.records.delete({ ...table, recordId });
	const path = '/v0/appBase/Sales%2FLeads%20%232%3F';
	const recordPath = path + '/rec%2F1%3F%23%25';
	expect(request).toHaveBeenCalledTimes(6);
	for (const [i, [url]] of request.mock.calls.entries()) {
		expect(new URL(String(url)).pathname).toBe(i < 4 ? path : recordPath);
	}
});
