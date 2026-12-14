import type { ErrorContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { ZodError } from 'zod';
import { LovableAPIError, LovableNetworkError } from './client';
import { errorHandlers, mergeErrorHandlers } from './error-handlers';
import { lovable } from './index';

function context(error: Error): ErrorContext {
	return {
		pluginId: 'lovable',
		operation: 'workspaces.list',
		input: {},
		originalError: error,
	};
}

function apiError(
	status: number,
	code: string | undefined,
	method: 'GET' | 'POST' | 'PATCH' | 'DELETE' = 'GET',
) {
	return new LovableAPIError('failed', { status, code, method });
}

describe('Lovable error handlers', () => {
	it('does not retry plan, auth, permission, not found, or validation errors', async () => {
		const cases = [
			apiError(402, 'payment_required'),
			apiError(401, 'unauthorized'),
			apiError(403, 'insufficient_scope'),
			apiError(403, 'email_not_verified'),
			apiError(403, 'ip_restricted'),
			apiError(404, 'project_not_found'),
			apiError(400, 'invalid_request'),
			apiError(400, 'security_critical_findings', 'POST'),
			apiError(409, 'publish_visibility_requires_publish', 'PATCH'),
			apiError(410, 'retired_version'),
			apiError(406, 'not_acceptable'),
			new ZodError([]),
		];
		for (const error of cases) {
			const matched = Object.entries(errorHandlers).find(([, handler]) =>
				handler?.match(error, context(error)),
			);
			expect(matched?.[0]).not.toBe('DEFAULT');
			expect(matched?.[0]).not.toBe('SERVER_ERROR');
			await expect(
				matched?.[1]?.handler(error, context(error)),
			).resolves.toEqual({
				maxRetries: 0,
			});
		}
	});

	it('classifies a 402 before a 401, and a 403 as permission', () => {
		const plan = apiError(402, 'payment_required');
		const auth = apiError(401, 'unauthorized');
		const permission = apiError(403, 'forbidden');
		const ctx = context(plan);
		expect(errorHandlers.PLAN_ERROR?.match(plan, ctx)).toBe(true);
		expect(errorHandlers.AUTH_ERROR?.match(plan, ctx)).toBe(false);
		expect(errorHandlers.AUTH_ERROR?.match(auth, context(auth))).toBe(true);
		expect(
			errorHandlers.PERMISSION_ERROR?.match(permission, context(permission)),
		).toBe(true);
		expect(
			errorHandlers.AUTH_ERROR?.match(permission, context(permission)),
		).toBe(false);
	});

	it('leaves 429 retries to the HTTP client', async () => {
		const error = apiError(429, 'rate_limited', 'POST');
		expect(errorHandlers.RATE_LIMIT_ERROR?.match(error, context(error))).toBe(
			true,
		);
		await expect(
			errorHandlers.RATE_LIMIT_ERROR?.handler(error, context(error)),
		).resolves.toEqual({ maxRetries: 0 });
	});

	it('retries a GET 5xx or network error and not a POST 5xx', async () => {
		const read = apiError(503, 'request_timeout', 'GET');
		const network = new LovableNetworkError('socket hang up', {
			cause: new Error('socket hang up'),
			method: 'GET',
		});
		const networkWrite = new LovableNetworkError('socket hang up', {
			cause: new Error('socket hang up'),
			method: 'POST',
		});
		const write = apiError(503, 'request_timeout', 'POST');
		expect(errorHandlers.SERVER_ERROR?.match(read, context(read))).toBe(true);
		expect(errorHandlers.SERVER_ERROR?.match(network, context(network))).toBe(
			true,
		);
		expect(errorHandlers.SERVER_ERROR?.match(write, context(write))).toBe(
			false,
		);
		expect(
			errorHandlers.SERVER_ERROR?.match(networkWrite, context(networkWrite)),
		).toBe(false);
		await expect(
			errorHandlers.SERVER_ERROR?.handler(read, context(read)),
		).resolves.toMatchObject({ maxRetries: 2 });
	});

	it('keeps core ApiError identity so status-based handlers still match', () => {
		const error = apiError(429, 'rate_limited');
		expect(error).toBeInstanceOf(ApiError);
		expect(error.name).toBe('ApiError');
		expect(error.isRateLimitError()).toBe(true);
		const plainCoreError = new ApiError(
			{ method: 'GET', url: '/v1/token' },
			{
				url: '/v1/token',
				ok: false,
				status: 403,
				statusText: 'Forbidden',
				body: null,
			},
			'forbidden',
		);
		expect(
			errorHandlers.PERMISSION_ERROR?.match(
				plainCoreError,
				context(plainCoreError),
			),
		).toBe(true);
	});

	it('lets a caller replace a builtin and keeps DEFAULT last', () => {
		const plugin = lovable({
			errorHandlers: {
				RATE_LIMIT_ERROR: {
					match: () => false,
					handler: async () => ({ maxRetries: 9 }),
				},
				QUOTA_ERROR: {
					match: () => false,
					handler: async () => ({ maxRetries: 0 }),
				},
			},
		});
		const names = Object.keys(plugin.errorHandlers ?? {});
		expect(names[0]).toBe('RATE_LIMIT_ERROR');
		expect(names).toContain('QUOTA_ERROR');
		expect(names.at(-1)).toBe('DEFAULT');
		const error = apiError(429, 'rate_limited');
		expect(
			plugin.errorHandlers?.RATE_LIMIT_ERROR?.match(error, context(error)),
		).toBe(false);
		expect(mergeErrorHandlers(errorHandlers, undefined)).toBe(errorHandlers);
	});
});
