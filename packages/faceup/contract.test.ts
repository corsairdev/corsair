import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { faceupEndpointMeta } from './endpoints/catalog';
import type { FaceupContext } from './index';
import { createFaceupOperation, faceup } from './index';

const token = 'mock-faceup-api-key';
const region = 'eu-west-1';
const ctx = { key: JSON.stringify([region, token]) } as FaceupContext;
const url = 'https://www.api.faceup.com/graphql';
const employee = {
	name: 'Sample Employee',
	email: 'member@example.invalid',
	status: 'Inactive' as const,
};

function reply(body: object, status = 200) {
	return new Response(JSON.stringify(body), { status });
}

it('encodes GraphQL strings, typed filters and selected aggregates', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply({
			data: {
				publicStatistics: {
					openReportsCount: 0,
					reportsCountChange: null,
					unselected: 'irrelevant',
				},
			},
		}),
	);
	const tag = 'Quote" ) { __typename }';
	const statistics = await createFaceupOperation('statistics.get')(ctx, {
		tag,
		dateFrom: '2026-12-01',
		statuses: ['Open'],
		rating: 4,
		fields: ['openReportsCount', 'reportsCountChange', 'openReportsCount'],
	});
	expect(statistics).toEqual({ openReportsCount: 0, reportsCountChange: null });
	const [target, init] = fetch.mock.calls[0] ?? [];
	expect(target).toBe(url);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('error');
	const headers = new Headers(init?.headers);
	expect(headers.get('Authorization')).toBe(token);
	expect(headers.get('X-Region')).toBe(region);
	expect(JSON.parse(String(init?.body))).toEqual({
		query:
			'query Statistics { publicStatistics(dateFrom: "2026-12-01", tag: ' +
			JSON.stringify(tag) +
			', rating: 4, statuses: [Open]) { openReportsCount reportsCountChange } }',
	});
});

it('sends employee attributes as GraphQL variables and requires destructive permission', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply({
			data: { syncEmployees: { success: true } },
		}),
	);
	await expect(
		createFaceupOperation('employees.sync')(ctx, {
			employees: [{ ...employee, supervisor: null }],
		}),
	).resolves.toEqual({ success: true });
	const [, init] = fetch.mock.calls[0] ?? [];
	expect(JSON.parse(String(init?.body))).toEqual({
		query:
			'mutation SyncEmployees($input: SyncEmployeesInput!) { syncEmployees(input: $input) { success } }',
		variables: { input: { employees: [{ ...employee, supervisor: null }] } },
	});
	expect(faceupEndpointMeta['employees.sync'].riskLevel).toBe('destructive');
});

it('rejects invalid dates, empty or oversized batches, and unsupported metric names before sending', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	const get = createFaceupOperation('statistics.get');
	const sync = createFaceupOperation('employees.sync');
	await expect(get(ctx, { dateFrom: '2026-02-31' })).rejects.toThrow(
		'Invalid FaceUp statistics filters',
	);
	await expect(get(ctx, { fields: ['getReport'] as never })).rejects.toThrow(
		'Invalid FaceUp statistics filters',
	);
	await expect(sync(ctx, { employees: [] })).rejects.toThrow(
		'Invalid FaceUp employee batch',
	);
	await expect(
		sync(ctx, { employees: Array.from({ length: 1001 }, () => employee) }),
	).rejects.toThrow('Invalid FaceUp employee batch');
	expect(fetch).not.toHaveBeenCalled();
});

it.each(['964571', '--..'])(
	'keeps API and employee data out of GraphQL diagnostics',
	async (credential) => {
		const key = JSON.stringify([region, credential]);
		const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			reply({
				errors: [
					{ message: `Invalid value ${credential} for ${employee.email}` },
				],
			}),
		);
		await expect(
			createFaceupOperation('employees.sync')({ key } as FaceupContext, {
				employees: [employee],
			}),
		).rejects.toMatchObject({
			message: 'FaceUp did not confirm syncEmployees',
			status: 200,
		});
		expect(fetch).toHaveBeenCalledTimes(1);
	},
);

it('keeps only documented aggregate fields and removes credential-shaped keys', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		reply({
			data: {
				publicStatistics: {
					reportsByLabel: { [token]: 1, Resolved: 2 },
					secret: 'unexpected',
				},
			},
		}),
	);
	await expect(
		createFaceupOperation('statistics.get')(ctx, {
			fields: ['reportsByLabel'],
		}),
	).resolves.toEqual({ reportsByLabel: { Resolved: 2 } });
});

it('rejects an unsuccessful mutation and a missing selected metric', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			reply({ data: { syncEmployees: { success: false } } }),
		)
		.mockResolvedValueOnce(reply({ data: { publicStatistics: {} } }));
	await expect(
		createFaceupOperation('employees.sync')(ctx, { employees: [employee] }),
	).rejects.toThrow('FaceUp did not confirm the employee sync');
	await expect(
		createFaceupOperation('statistics.get')(ctx, { fields: ['reportsCount'] }),
	).rejects.toThrow('Invalid FaceUp statistics response');
});

it('uses stored region and token together, with options for a default connection without storage', async () => {
	const database = createTestDatabase();
	try {
		await createIntegrationAndAccount(database.db, 'faceup', 'default');
		const corsair = createCorsair({
			plugins: [faceup({ key: token, region })],
			database: database.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const result = { data: { publicStatistics: { reportsCount: 5 } } };
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(reply(result))
			.mockResolvedValueOnce(reply(result));
		await corsair.faceup.api.statistics.get({ fields: ['reportsCount'] });
		await corsair.faceup.keys.issue_new_dek();
		await corsair.faceup.keys.set_api_key('stored-faceup-key');
		await corsair.faceup.keys.set_region('us-east-1');
		await corsair.faceup.api.statistics.get({ fields: ['reportsCount'] });
		expect(
			fetch.mock.calls.map(([, init]) => {
				const headers = new Headers(init?.headers);
				return [headers.get('Authorization'), headers.get('X-Region')];
			}),
		).toEqual([
			[token, region],
			['stored-faceup-key', 'us-east-1'],
		]);
	} finally {
		database.cleanup();
	}
});
