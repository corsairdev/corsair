import {
	AuthMissingError,
	createCorsair as createCredentialTestClient,
} from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type {
	WorkdayAdaptivePlanningKeyBuilderContext,
	WorkdayAdaptivePlanningPluginOptions,
} from './index';

import { workdayadaptiveplanning } from './index';

describe('Workday Adaptive Planning key resolution', () => {
	it('isolates stored tenants from default credentials', async () => {
		const plugin =
			workdayadaptiveplanning<WorkdayAdaptivePlanningPluginOptions>({
				authType: 'api_key',
				key: 'mock-default-token',
			});
		const context = {
			tenantId: 'separate-tenant',
			keys: {
				get_api_key: () => Promise.resolve('mock-stored-token'),
				get_instance_code: () => Promise.resolve('TestInstance'),
				get_api_base_url: () => Promise.resolve(null),
			},
		} as unknown as WorkdayAdaptivePlanningKeyBuilderContext;
		const result = await plugin.keyBuilder?.(context, 'endpoint');
		expect(JSON.parse(String(result))).toEqual({
			token: 'mock-stored-token',
			instanceCode: 'TestInstance',
		});
	});

	it('requests connection when a complete credential is unavailable', async () => {
		const plugin =
			workdayadaptiveplanning<WorkdayAdaptivePlanningPluginOptions>({
				authType: 'api_key',
			});
		const missing = async () => {
			throw new Error('No DEK found');
		};
		const context = {
			tenantId: 'default',
			keys: {
				get_api_key: missing,
				get_instance_code: missing,
				get_api_base_url: missing,
				get_login: missing,
				get_password: missing,
			},
		} as unknown as WorkdayAdaptivePlanningKeyBuilderContext;
		await expect(
			plugin.keyBuilder?.(context, 'endpoint'),
		).rejects.toBeInstanceOf(AuthMissingError);
	});
});

it('falls back to option credentials with a database and prefers stored credentials when present', async () => {
	const db = createTestDatabase();
	const optionKey = 'mock-option-credential';
	const storedKey = 'mock-stored-credential';
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () => new Response('<response success="true"><output/></response>'),
		);
	try {
		await createIntegrationAndAccount(db.db, 'workdayadaptiveplanning');
		const c = createCredentialTestClient({
			plugins: [
				workdayadaptiveplanning({
					key: optionKey,
					instanceCode: 'mock-option-instance',
					baseUrl: 'https://planning.example.test',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.workdayadaptiveplanning;
		await keys.issue_new_dek();
		expect(await keys.get_api_key()).toBeNull();
		await c.workdayadaptiveplanning.api.versions.list({});
		await keys.set_api_key(storedKey);

		await c.workdayadaptiveplanning.api.versions.list({});
		expect(fetchMock).toHaveBeenCalledTimes(2);
		for (const [i, key] of [optionKey, storedKey].entries()) {
			const [url, init] = fetchMock.mock.calls[i] ?? [];
			expect(new URL(String(url)).hostname).toBe('planning.example.test');
			expect(String(init?.body)).toContain(
				'instanceCode="mock-option-instance"',
			);
			expect(String(init?.body)).toEqual(
				expect.stringContaining('token="' + key + '"'),
			);
		}
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});

it('uses the option login with a stored password until a login is stored', async () => {
	const db = createTestDatabase();
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(
			async () => new Response('<response success="true"><output/></response>'),
		);
	try {
		await createIntegrationAndAccount(db.db, 'workdayadaptiveplanning');
		const c = createCredentialTestClient({
			plugins: [
				workdayadaptiveplanning({
					login: 'mock-option-login',
					password: 'mock-option-password',
				}),
			],
			database: db.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const { keys } = c.workdayadaptiveplanning;
		await keys.issue_new_dek();
		await c.workdayadaptiveplanning.api.versions.list({});
		await keys.set_password('mock-stored-password');
		await c.workdayadaptiveplanning.api.versions.list({});
		await keys.set_login('mock-stored-login');
		await c.workdayadaptiveplanning.api.versions.list({});
		expect(fetchMock.mock.calls[0]?.[1]?.body).toEqual(
			expect.stringContaining(
				'login="mock-option-login" password="mock-option-password"',
			),
		);
		expect(fetchMock.mock.calls[1]?.[1]?.body).toEqual(
			expect.stringContaining(
				'login="mock-option-login" password="mock-stored-password"',
			),
		);
		expect(fetchMock.mock.calls[2]?.[1]?.body).toEqual(
			expect.stringContaining(
				'login="mock-stored-login" password="mock-stored-password"',
			),
		);
	} finally {
		fetchMock.mockRestore();
		db.cleanup();
	}
});
