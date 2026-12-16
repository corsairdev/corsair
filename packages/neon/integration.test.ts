import { createCorsair } from 'corsair/core';
import { request } from 'corsair/http';
import { createCorsairOrm } from 'corsair/orm';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { neon } from './index';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = request as jest.Mock;

describe('Neon plugin integration', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('logs events and caches project entities', async () => {
		mockRequest.mockResolvedValue({
			projects: [
				{
					id: 'summer-sound-12345678',
					name: 'Demo Project',
					region_id: 'aws-us-east-2',
					pg_version: 17,
				},
			],
		});

		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'neon');

		const corsair = createCorsair({
			plugins: [neon({ key: 'test-token' })],
			database: testDb.db,
			kek: 'mock-kek-32-chars-long-mock-kek-3',
		});

		await corsair.neon.api.projects.listProjects({});

		const project = await corsair.neon.db.projects.findByEntityId(
			'summer-sound-12345678',
		);
		expect(project?.data.name).toBe('Demo Project');

		const orm = createCorsairOrm(testDb.database);
		const events = await orm.events.findMany({
			where: { event_type: 'neon.projects.listProjects' },
		});
		expect(events.length).toBeGreaterThan(0);

		testDb.cleanup();
	});

	it('accepts the flat input and the old body/query wrappers through the typed client', async () => {
		mockRequest.mockResolvedValue({ databases: [], projects: [] });
		const testDb = createTestDatabase();
		await createIntegrationAndAccount(testDb.db, 'neon');
		const corsair = createCorsair({
			plugins: [neon({ key: 'test-token' })],
			database: testDb.db,
			kek: 'mock-kek-32-chars-long-mock-kek-3',
		});

		// The runtime path through the typed client; that both shapes compile
		// is checked by endpoints/legacy-input-check.ts in the package typecheck.
		await corsair.neon.api.databases.createProjectBranchDatabase({
			project_id: 'proj-1',
			branch_id: 'br-1',
			database: { name: 'app', owner_name: 'app_owner' },
		});
		await corsair.neon.api.databases.createProjectBranchDatabase({
			project_id: 'proj-1',
			branch_id: 'br-1',
			body: { database: { name: 'app', owner_name: 'app_owner' } },
		});
		await corsair.neon.api.projects.listProjects({ query: { limit: 3 } });

		const bodies = mockRequest.mock.calls.map(([, options]) => options.body);
		expect(bodies[0]).toEqual(bodies[1]);
		expect(mockRequest.mock.calls[2]?.[1].query).toEqual({ limit: 3 });
		testDb.cleanup();
	});
});
