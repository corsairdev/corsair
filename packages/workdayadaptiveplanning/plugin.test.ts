import { AuthMissingError } from 'corsair/core';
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
