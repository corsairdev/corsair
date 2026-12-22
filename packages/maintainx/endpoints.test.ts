import * as corsairCore from 'corsair/core';
import * as client from './client';
import {
	MaintainxEndpointInputSchemas,
	MaintainxOperationFixtures,
	MaintainxOperations,
	MaintainxRoutes,
} from './endpoints';
import type { MaintainxContext } from './index';

jest.mock('corsair/core', () => ({
	...jest.requireActual<typeof import('corsair/core')>('corsair/core'),
	logEventFromContext: jest.fn(),
}));
jest.mock('./client', () => ({ makeMaintainxRequest: jest.fn() }));

const mockedRequest = jest.mocked(client.makeMaintainxRequest);
const mockedLogEvent = jest.mocked(corsairCore.logEventFromContext);
const TEST_KEY = 'test-maintainx-key';

type Ctx = Parameters<(typeof MaintainxOperations)['assets.create']>[0];
function buildContext(): Ctx {
	const context: MaintainxContext = {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: TEST_KEY,
		options: {},
		keys: {
			get_dek: () => Promise.resolve('test-dek'),
			issue_new_dek: () => Promise.resolve('test-dek'),
			get_api_key: () => Promise.resolve(TEST_KEY),
			set_api_key: () => Promise.resolve(),
			get_webhook_signature: () => Promise.resolve(null),
			set_webhook_signature: () => Promise.resolve(),
		},
		db: {},
	};
	return context;
}

const ctx = buildContext();

beforeEach(() => {
	mockedRequest.mockReset();
	mockedLogEvent.mockReset();
});
describe('MaintainX documented endpoint contracts', () => {
	it('assets.create sends the documented POST /assets request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.create'];
		const route = MaintainxRoutes['assets.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.create',
			{ operation: 'assets.create' },
			'completed',
		);
	});

	it('assets.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.list sends the documented GET /assets request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.list'];
		const route = MaintainxRoutes['assets.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.list'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.list',
			{ operation: 'assets.list' },
			'completed',
		);
	});

	it('assets.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['assets.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.list validates custom-field labels and non-empty scalar value lists', () => {
		const result = MaintainxEndpointInputSchemas['assets.list'].safeParse({
			query: {
				customFields: {
					Industry: ['Construction', null],
				},
			},
		});
		expect(result.success).toBe(false);
	});

	it('assets.getByExternalId sends the documented GET /assets/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.getByExternalId'];
		const route = MaintainxRoutes['assets.getByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.getByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.getByExternalId',
			{ operation: 'assets.getByExternalId' },
			'completed',
		);
	});

	it('assets.getByExternalId rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.getByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.getByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.upsertByExternalId sends the documented PATCH /assets/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.upsertByExternalId'];
		const route = MaintainxRoutes['assets.upsertByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.upsertByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.upsertByExternalId',
			{ operation: 'assets.upsertByExternalId' },
			'completed',
		);
	});

	it('assets.upsertByExternalId rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.upsertByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.upsertByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.deleteByExternalId sends the documented DELETE /assets/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.deleteByExternalId'];
		const route = MaintainxRoutes['assets.deleteByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.deleteByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.deleteByExternalId',
			{ operation: 'assets.deleteByExternalId' },
			'completed',
		);
	});

	it('assets.deleteByExternalId rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.deleteByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.deleteByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.get sends the documented GET /assets/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.get'];
		const route = MaintainxRoutes['assets.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.get'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.get',
			{ operation: 'assets.get' },
			'completed',
		);
	});

	it('assets.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.update sends the documented PATCH /assets/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.update'];
		const route = MaintainxRoutes['assets.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.update',
			{ operation: 'assets.update' },
			'completed',
		);
	});

	it('assets.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.delete sends the documented DELETE /assets/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.delete'];
		const route = MaintainxRoutes['assets.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.delete',
			{ operation: 'assets.delete' },
			'completed',
		);
	});

	it('assets.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.updateAttachment sends the documented PUT /assets/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.updateAttachment'];
		const route = MaintainxRoutes['assets.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.updateAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.updateAttachment',
			{ operation: 'assets.updateAttachment' },
			'completed',
		);
	});

	it('assets.updateAttachment rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.updateAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.updateAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.removeAttachment sends the documented DELETE /assets/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.removeAttachment'];
		const route = MaintainxRoutes['assets.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.removeAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.removeAttachment',
			{ operation: 'assets.removeAttachment' },
			'completed',
		);
	});

	it('assets.removeAttachment rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.removeAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.removeAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.updateThumbnail sends the documented PUT /assets/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.updateThumbnail'];
		const route = MaintainxRoutes['assets.updateThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.updateThumbnail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.updateThumbnail',
			{ operation: 'assets.updateThumbnail' },
			'completed',
		);
	});

	it('assets.updateThumbnail rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.updateThumbnail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.updateThumbnail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assets.createStatus sends the documented POST /assets/{assetId}/status request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assets.createStatus'];
		const route = MaintainxRoutes['assets.createStatus'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assets.createStatus'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assets.createStatus',
			{ operation: 'assets.createStatus' },
			'completed',
		);
	});

	it('assets.createStatus rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assets.createStatus'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assets.createStatus'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetStatuses.list sends the documented GET /assetstatuses request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetStatuses.list'];
		const route = MaintainxRoutes['assetStatuses.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetStatuses.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetStatuses.list',
			{ operation: 'assetStatuses.list' },
			'completed',
		);
	});

	it('assetStatuses.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assetStatuses.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['assetStatuses.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetStatuses.update sends the documented PATCH /assetstatuses/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetStatuses.update'];
		const route = MaintainxRoutes['assetStatuses.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetStatuses.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetStatuses.update',
			{ operation: 'assetStatuses.update' },
			'completed',
		);
	});

	it('assetStatuses.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assetStatuses.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assetStatuses.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetCriticalities.list sends the documented GET /assetcriticalities request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetCriticalities.list'];
		const route = MaintainxRoutes['assetCriticalities.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetCriticalities.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetCriticalities.list',
			{ operation: 'assetCriticalities.list' },
			'completed',
		);
	});

	it('assetCriticalities.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assetCriticalities.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['assetCriticalities.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetCriticalities.get sends the documented GET /assetcriticalities/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetCriticalities.get'];
		const route = MaintainxRoutes['assetCriticalities.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetCriticalities.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetCriticalities.get',
			{ operation: 'assetCriticalities.get' },
			'completed',
		);
	});

	it('assetCriticalities.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assetCriticalities.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assetCriticalities.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetCustomStatuses.createAssetCustomStatusType sends the documented POST /assetcustomstatuses request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures[
				'assetCustomStatuses.createAssetCustomStatusType'
			];
		const route =
			MaintainxRoutes['assetCustomStatuses.createAssetCustomStatusType'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'assetCustomStatuses.createAssetCustomStatusType'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetCustomStatuses.createAssetCustomStatusType',
			{ operation: 'assetCustomStatuses.createAssetCustomStatusType' },
			'completed',
		);
	});

	it('assetCustomStatuses.createAssetCustomStatusType rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures[
				'assetCustomStatuses.createAssetCustomStatusType'
			].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assetCustomStatuses.createAssetCustomStatusType'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetCustomStatuses.list sends the documented GET /assetcustomstatuses request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetCustomStatuses.list'];
		const route = MaintainxRoutes['assetCustomStatuses.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetCustomStatuses.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetCustomStatuses.list',
			{ operation: 'assetCustomStatuses.list' },
			'completed',
		);
	});

	it('assetCustomStatuses.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assetCustomStatuses.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['assetCustomStatuses.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetCustomStatuses.get sends the documented GET /assetcustomstatuses/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetCustomStatuses.get'];
		const route = MaintainxRoutes['assetCustomStatuses.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetCustomStatuses.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetCustomStatuses.get',
			{ operation: 'assetCustomStatuses.get' },
			'completed',
		);
	});

	it('assetCustomStatuses.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['assetCustomStatuses.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assetCustomStatuses.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetCustomStatuses.update sends the documented PATCH /assetcustomstatuses/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetCustomStatuses.update'];
		const route = MaintainxRoutes['assetCustomStatuses.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetCustomStatuses.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetCustomStatuses.update',
			{ operation: 'assetCustomStatuses.update' },
			'completed',
		);
	});

	it('assetCustomStatuses.update rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['assetCustomStatuses.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assetCustomStatuses.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('assetCustomStatuses.delete sends the documented DELETE /assetcustomstatuses/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['assetCustomStatuses.delete'];
		const route = MaintainxRoutes['assetCustomStatuses.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['assetCustomStatuses.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.assetCustomStatuses.delete',
			{ operation: 'assetCustomStatuses.delete' },
			'completed',
		);
	});

	it('assetCustomStatuses.delete rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['assetCustomStatuses.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['assetCustomStatuses.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('categories.create sends the documented POST /categories request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['categories.create'];
		const route = MaintainxRoutes['categories.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['categories.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.categories.create',
			{ operation: 'categories.create' },
			'completed',
		);
	});

	it('categories.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['categories.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['categories.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('categories.list sends the documented GET /categories request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['categories.list'];
		const route = MaintainxRoutes['categories.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['categories.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.categories.list',
			{ operation: 'categories.list' },
			'completed',
		);
	});

	it('categories.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['categories.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['categories.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('categories.get sends the documented GET /categories/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['categories.get'];
		const route = MaintainxRoutes['categories.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['categories.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.categories.get',
			{ operation: 'categories.get' },
			'completed',
		);
	});

	it('categories.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['categories.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['categories.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('categories.update sends the documented PATCH /categories/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['categories.update'];
		const route = MaintainxRoutes['categories.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['categories.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.categories.update',
			{ operation: 'categories.update' },
			'completed',
		);
	});

	it('categories.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['categories.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['categories.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('categories.delete sends the documented DELETE /categories/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['categories.delete'];
		const route = MaintainxRoutes['categories.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['categories.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.categories.delete',
			{ operation: 'categories.delete' },
			'completed',
		);
	});

	it('categories.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['categories.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['categories.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('conversations.list sends the documented GET /conversations request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['conversations.list'];
		const route = MaintainxRoutes['conversations.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['conversations.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.conversations.list',
			{ operation: 'conversations.list' },
			'completed',
		);
	});

	it('conversations.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['conversations.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['conversations.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('conversations.listMembers sends the documented GET /conversations/{id}/members request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['conversations.listMembers'];
		const route = MaintainxRoutes['conversations.listMembers'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['conversations.listMembers'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.conversations.listMembers',
			{ operation: 'conversations.listMembers' },
			'completed',
		);
	});

	it('conversations.listMembers rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['conversations.listMembers'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['conversations.listMembers'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('conversations.createMessageInConversation sends the documented POST /conversations/{id}/messages request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['conversations.createMessageInConversation'];
		const route = MaintainxRoutes['conversations.createMessageInConversation'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'conversations.createMessageInConversation'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.conversations.createMessageInConversation',
			{ operation: 'conversations.createMessageInConversation' },
			'completed',
		);
	});

	it('conversations.createMessageInConversation rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['conversations.createMessageInConversation']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['conversations.createMessageInConversation'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('versions.list sends the documented GET /versions request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['versions.list'];
		const route = MaintainxRoutes['versions.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['versions.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.baseUrl).toBe('https://api.getmaintainx.com');
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toBeUndefined();
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.versions.list',
			{ operation: 'versions.list' },
			'completed',
		);
	});

	it('versions.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['versions.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['versions.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.create sends the documented POST /locations request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.create'];
		const route = MaintainxRoutes['locations.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.create',
			{ operation: 'locations.create' },
			'completed',
		);
	});

	it('locations.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['locations.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.list sends the documented GET /locations request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.list'];
		const route = MaintainxRoutes['locations.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.list',
			{ operation: 'locations.list' },
			'completed',
		);
	});

	it('locations.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['locations.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['locations.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.getByExternalId sends the documented GET /locations/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.getByExternalId'];
		const route = MaintainxRoutes['locations.getByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.getByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.getByExternalId',
			{ operation: 'locations.getByExternalId' },
			'completed',
		);
	});

	it('locations.getByExternalId rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['locations.getByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.getByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.upsertByExternalId sends the documented PATCH /locations/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.upsertByExternalId'];
		const route = MaintainxRoutes['locations.upsertByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.upsertByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.upsertByExternalId',
			{ operation: 'locations.upsertByExternalId' },
			'completed',
		);
	});

	it('locations.upsertByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['locations.upsertByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.upsertByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.deleteByExternalId sends the documented DELETE /locations/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.deleteByExternalId'];
		const route = MaintainxRoutes['locations.deleteByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.deleteByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.deleteByExternalId',
			{ operation: 'locations.deleteByExternalId' },
			'completed',
		);
	});

	it('locations.deleteByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['locations.deleteByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.deleteByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.get sends the documented GET /locations/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.get'];
		const route = MaintainxRoutes['locations.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.get',
			{ operation: 'locations.get' },
			'completed',
		);
	});

	it('locations.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['locations.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.update sends the documented PATCH /locations/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.update'];
		const route = MaintainxRoutes['locations.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.update',
			{ operation: 'locations.update' },
			'completed',
		);
	});

	it('locations.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['locations.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.delete sends the documented DELETE /locations/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.delete'];
		const route = MaintainxRoutes['locations.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.delete',
			{ operation: 'locations.delete' },
			'completed',
		);
	});

	it('locations.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['locations.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.updateAttachment sends the documented PUT /locations/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.updateAttachment'];
		const route = MaintainxRoutes['locations.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.updateAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.updateAttachment',
			{ operation: 'locations.updateAttachment' },
			'completed',
		);
	});

	it('locations.updateAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['locations.updateAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.updateAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.removeAttachment sends the documented DELETE /locations/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.removeAttachment'];
		const route = MaintainxRoutes['locations.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.removeAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.removeAttachment',
			{ operation: 'locations.removeAttachment' },
			'completed',
		);
	});

	it('locations.removeAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['locations.removeAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.removeAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('locations.updateThumbnail sends the documented PUT /locations/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['locations.updateThumbnail'];
		const route = MaintainxRoutes['locations.updateThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['locations.updateThumbnail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.locations.updateThumbnail',
			{ operation: 'locations.updateThumbnail' },
			'completed',
		);
	});

	it('locations.updateThumbnail rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['locations.updateThumbnail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['locations.updateThumbnail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('maintenancePlans.create sends the documented POST /maintenanceplans request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['maintenancePlans.create'];
		const route = MaintainxRoutes['maintenancePlans.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['maintenancePlans.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.maintenancePlans.create',
			{ operation: 'maintenancePlans.create' },
			'completed',
		);
	});

	it('maintenancePlans.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['maintenancePlans.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['maintenancePlans.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('maintenancePlans.list sends the documented GET /maintenanceplans request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['maintenancePlans.list'];
		const route = MaintainxRoutes['maintenancePlans.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['maintenancePlans.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.maintenancePlans.list',
			{ operation: 'maintenancePlans.list' },
			'completed',
		);
	});

	it('maintenancePlans.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['maintenancePlans.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['maintenancePlans.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('maintenancePlans.createWorkOrderBlueprint sends the documented POST /maintenanceplans/workorderblueprints request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['maintenancePlans.createWorkOrderBlueprint'];
		const route = MaintainxRoutes['maintenancePlans.createWorkOrderBlueprint'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'maintenancePlans.createWorkOrderBlueprint'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.maintenancePlans.createWorkOrderBlueprint',
			{ operation: 'maintenancePlans.createWorkOrderBlueprint' },
			'completed',
		);
	});

	it('maintenancePlans.createWorkOrderBlueprint rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['maintenancePlans.createWorkOrderBlueprint']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['maintenancePlans.createWorkOrderBlueprint'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('maintenancePlans.get sends the documented GET /maintenanceplans/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['maintenancePlans.get'];
		const route = MaintainxRoutes['maintenancePlans.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['maintenancePlans.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.maintenancePlans.get',
			{ operation: 'maintenancePlans.get' },
			'completed',
		);
	});

	it('maintenancePlans.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['maintenancePlans.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['maintenancePlans.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('maintenancePlans.update sends the documented PATCH /maintenanceplans/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['maintenancePlans.update'];
		const route = MaintainxRoutes['maintenancePlans.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['maintenancePlans.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.maintenancePlans.update',
			{ operation: 'maintenancePlans.update' },
			'completed',
		);
	});

	it('maintenancePlans.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['maintenancePlans.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['maintenancePlans.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('maintenancePlans.delete sends the documented DELETE /maintenanceplans/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['maintenancePlans.delete'];
		const route = MaintainxRoutes['maintenancePlans.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['maintenancePlans.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.maintenancePlans.delete',
			{ operation: 'maintenancePlans.delete' },
			'completed',
		);
	});

	it('maintenancePlans.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['maintenancePlans.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['maintenancePlans.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterReadings.batchCreateMeterReadings sends the documented POST /meterreadings request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['meterReadings.batchCreateMeterReadings'];
		const route = MaintainxRoutes['meterReadings.batchCreateMeterReadings'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'meterReadings.batchCreateMeterReadings'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterReadings.batchCreateMeterReadings',
			{ operation: 'meterReadings.batchCreateMeterReadings' },
			'completed',
		);
	});

	it('meterReadings.batchCreateMeterReadings rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['meterReadings.batchCreateMeterReadings']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterReadings.batchCreateMeterReadings'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterReadings.get sends the documented GET /meterreadings/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meterReadings.get'];
		const route = MaintainxRoutes['meterReadings.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meterReadings.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterReadings.get',
			{ operation: 'meterReadings.get' },
			'completed',
		);
	});

	it('meterReadings.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meterReadings.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterReadings.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meters.create sends the documented POST /meters request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meters.create'];
		const route = MaintainxRoutes['meters.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meters.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meters.create',
			{ operation: 'meters.create' },
			'completed',
		);
	});

	it('meters.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meters.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meters.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meters.list sends the documented GET /meters request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meters.list'];
		const route = MaintainxRoutes['meters.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meters.list'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meters.list',
			{ operation: 'meters.list' },
			'completed',
		);
	});

	it('meters.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meters.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['meters.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meters.get sends the documented GET /meters/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meters.get'];
		const route = MaintainxRoutes['meters.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meters.get'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meters.get',
			{ operation: 'meters.get' },
			'completed',
		);
	});

	it('meters.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meters.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meters.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meters.update sends the documented PATCH /meters/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meters.update'];
		const route = MaintainxRoutes['meters.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meters.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meters.update',
			{ operation: 'meters.update' },
			'completed',
		);
	});

	it('meters.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meters.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meters.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meters.delete sends the documented DELETE /meters/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meters.delete'];
		const route = MaintainxRoutes['meters.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meters.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meters.delete',
			{ operation: 'meters.delete' },
			'completed',
		);
	});

	it('meters.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meters.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meters.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.create sends the documented POST /metertriggers request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meterTriggers.create'];
		const route = MaintainxRoutes['meterTriggers.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meterTriggers.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.create',
			{ operation: 'meterTriggers.create' },
			'completed',
		);
	});

	it('meterTriggers.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meterTriggers.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.list sends the documented GET /metertriggers request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meterTriggers.list'];
		const route = MaintainxRoutes['meterTriggers.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meterTriggers.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.list',
			{ operation: 'meterTriggers.list' },
			'completed',
		);
	});

	it('meterTriggers.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meterTriggers.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['meterTriggers.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.get sends the documented GET /metertriggers/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meterTriggers.get'];
		const route = MaintainxRoutes['meterTriggers.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meterTriggers.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.get',
			{ operation: 'meterTriggers.get' },
			'completed',
		);
	});

	it('meterTriggers.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meterTriggers.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.update sends the documented PATCH /metertriggers/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meterTriggers.update'];
		const route = MaintainxRoutes['meterTriggers.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meterTriggers.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.update',
			{ operation: 'meterTriggers.update' },
			'completed',
		);
	});

	it('meterTriggers.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meterTriggers.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.delete sends the documented DELETE /metertriggers/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['meterTriggers.delete'];
		const route = MaintainxRoutes['meterTriggers.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['meterTriggers.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.delete',
			{ operation: 'meterTriggers.delete' },
			'completed',
		);
	});

	it('meterTriggers.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['meterTriggers.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.updateWorkOrderTemplatesThumbnail sends the documented PUT /metertriggers/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures[
				'meterTriggers.updateWorkOrderTemplatesThumbnail'
			];
		const route =
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplatesThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'meterTriggers.updateWorkOrderTemplatesThumbnail'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.updateWorkOrderTemplatesThumbnail',
			{ operation: 'meterTriggers.updateWorkOrderTemplatesThumbnail' },
			'completed',
		);
	});

	it('meterTriggers.updateWorkOrderTemplatesThumbnail rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures[
				'meterTriggers.updateWorkOrderTemplatesThumbnail'
			].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.updateWorkOrderTemplatesThumbnail'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.updateWorkOrderTemplate sends the documented PATCH /metertriggers/{id}/workordertemplates request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['meterTriggers.updateWorkOrderTemplate'];
		const route = MaintainxRoutes['meterTriggers.updateWorkOrderTemplate'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'meterTriggers.updateWorkOrderTemplate'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.updateWorkOrderTemplate',
			{ operation: 'meterTriggers.updateWorkOrderTemplate' },
			'completed',
		);
	});

	it('meterTriggers.updateWorkOrderTemplate rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['meterTriggers.updateWorkOrderTemplate'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.updateWorkOrderTemplate'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.updateWorkOrderTemplateAttachment sends the documented PUT /metertriggers/{id}/workordertemplates/attachments/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures[
				'meterTriggers.updateWorkOrderTemplateAttachment'
			];
		const route =
			MaintainxRoutes['meterTriggers.updateWorkOrderTemplateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'meterTriggers.updateWorkOrderTemplateAttachment'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.updateWorkOrderTemplateAttachment',
			{ operation: 'meterTriggers.updateWorkOrderTemplateAttachment' },
			'completed',
		);
	});

	it('meterTriggers.updateWorkOrderTemplateAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures[
				'meterTriggers.updateWorkOrderTemplateAttachment'
			].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.updateWorkOrderTemplateAttachment'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('meterTriggers.removeWorkOrderTemplateAttachment sends the documented DELETE /metertriggers/{id}/workordertemplates/attachments/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures[
				'meterTriggers.removeWorkOrderTemplateAttachment'
			];
		const route =
			MaintainxRoutes['meterTriggers.removeWorkOrderTemplateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'meterTriggers.removeWorkOrderTemplateAttachment'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.meterTriggers.removeWorkOrderTemplateAttachment',
			{ operation: 'meterTriggers.removeWorkOrderTemplateAttachment' },
			'completed',
		);
	});

	it('meterTriggers.removeWorkOrderTemplateAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures[
				'meterTriggers.removeWorkOrderTemplateAttachment'
			].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['meterTriggers.removeWorkOrderTemplateAttachment'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('manufacturers.list sends the documented GET /manufacturers request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['manufacturers.list'];
		const route = MaintainxRoutes['manufacturers.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['manufacturers.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.manufacturers.list',
			{ operation: 'manufacturers.list' },
			'completed',
		);
	});

	it('manufacturers.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['manufacturers.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['manufacturers.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('manufacturers.create sends the documented POST /manufacturers request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['manufacturers.create'];
		const route = MaintainxRoutes['manufacturers.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['manufacturers.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.manufacturers.create',
			{ operation: 'manufacturers.create' },
			'completed',
		);
	});

	it('manufacturers.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['manufacturers.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['manufacturers.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('manufacturers.get sends the documented GET /manufacturers/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['manufacturers.get'];
		const route = MaintainxRoutes['manufacturers.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['manufacturers.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.manufacturers.get',
			{ operation: 'manufacturers.get' },
			'completed',
		);
	});

	it('manufacturers.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['manufacturers.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['manufacturers.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('manufacturers.listModels sends the documented GET /models request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['manufacturers.listModels'];
		const route = MaintainxRoutes['manufacturers.listModels'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['manufacturers.listModels'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.manufacturers.listModels',
			{ operation: 'manufacturers.listModels' },
			'completed',
		);
	});

	it('manufacturers.listModels rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['manufacturers.listModels'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['manufacturers.listModels'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('manufacturers.createModel sends the documented POST /models request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['manufacturers.createModel'];
		const route = MaintainxRoutes['manufacturers.createModel'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['manufacturers.createModel'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.manufacturers.createModel',
			{ operation: 'manufacturers.createModel' },
			'completed',
		);
	});

	it('manufacturers.createModel rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['manufacturers.createModel'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['manufacturers.createModel'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('manufacturers.getModel sends the documented GET /models/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['manufacturers.getModel'];
		const route = MaintainxRoutes['manufacturers.getModel'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['manufacturers.getModel'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.manufacturers.getModel',
			{ operation: 'manufacturers.getModel' },
			'completed',
		);
	});

	it('manufacturers.getModel rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['manufacturers.getModel'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['manufacturers.getModel'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('organizations.list sends the documented GET /organizations request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['organizations.list'];
		const route = MaintainxRoutes['organizations.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['organizations.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.organizations.list',
			{ operation: 'organizations.list' },
			'completed',
		);
	});

	it('organizations.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['organizations.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['organizations.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.create sends the documented POST /parts request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.create'];
		const route = MaintainxRoutes['parts.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.create',
			{ operation: 'parts.create' },
			'completed',
		);
	});

	it('parts.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.list sends the documented GET /parts request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.list'];
		const route = MaintainxRoutes['parts.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.list'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.list',
			{ operation: 'parts.list' },
			'completed',
		);
	});

	it('parts.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['parts.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.getByExternalId sends the documented GET /parts/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.getByExternalId'];
		const route = MaintainxRoutes['parts.getByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.getByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.getByExternalId',
			{ operation: 'parts.getByExternalId' },
			'completed',
		);
	});

	it('parts.getByExternalId rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.getByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.getByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.upsertByExternalId sends the documented PATCH /parts/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.upsertByExternalId'];
		const route = MaintainxRoutes['parts.upsertByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.upsertByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.upsertByExternalId',
			{ operation: 'parts.upsertByExternalId' },
			'completed',
		);
	});

	it('parts.upsertByExternalId rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.upsertByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.upsertByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.deleteByExternalId sends the documented DELETE /parts/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.deleteByExternalId'];
		const route = MaintainxRoutes['parts.deleteByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.deleteByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.deleteByExternalId',
			{ operation: 'parts.deleteByExternalId' },
			'completed',
		);
	});

	it('parts.deleteByExternalId rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.deleteByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.deleteByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.get sends the documented GET /parts/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.get'];
		const route = MaintainxRoutes['parts.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.get'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.get',
			{ operation: 'parts.get' },
			'completed',
		);
	});

	it('parts.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.update sends the documented PATCH /parts/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.update'];
		const route = MaintainxRoutes['parts.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.update',
			{ operation: 'parts.update' },
			'completed',
		);
	});

	it('parts.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.delete sends the documented DELETE /parts/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.delete'];
		const route = MaintainxRoutes['parts.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.delete',
			{ operation: 'parts.delete' },
			'completed',
		);
	});

	it('parts.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.updateAttachment sends the documented PUT /parts/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.updateAttachment'];
		const route = MaintainxRoutes['parts.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.updateAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.updateAttachment',
			{ operation: 'parts.updateAttachment' },
			'completed',
		);
	});

	it('parts.updateAttachment rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.updateAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.updateAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.removeAttachment sends the documented DELETE /parts/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.removeAttachment'];
		const route = MaintainxRoutes['parts.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.removeAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.removeAttachment',
			{ operation: 'parts.removeAttachment' },
			'completed',
		);
	});

	it('parts.removeAttachment rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.removeAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.removeAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('parts.updateThumbnail sends the documented PUT /parts/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['parts.updateThumbnail'];
		const route = MaintainxRoutes['parts.updateThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['parts.updateThumbnail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.parts.updateThumbnail',
			{ operation: 'parts.updateThumbnail' },
			'completed',
		);
	});

	it('parts.updateThumbnail rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['parts.updateThumbnail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['parts.updateThumbnail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('partTransferRequests.create sends the documented POST /parttransferrequests request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['partTransferRequests.create'];
		const route = MaintainxRoutes['partTransferRequests.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['partTransferRequests.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.partTransferRequests.create',
			{ operation: 'partTransferRequests.create' },
			'completed',
		);
	});

	it('partTransferRequests.create rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['partTransferRequests.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['partTransferRequests.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('partTransferRequests.list sends the documented GET /parttransferrequests request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['partTransferRequests.list'];
		const route = MaintainxRoutes['partTransferRequests.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['partTransferRequests.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.partTransferRequests.list',
			{ operation: 'partTransferRequests.list' },
			'completed',
		);
	});

	it('partTransferRequests.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['partTransferRequests.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['partTransferRequests.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('partTransferRequests.get sends the documented GET /parttransferrequests/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['partTransferRequests.get'];
		const route = MaintainxRoutes['partTransferRequests.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['partTransferRequests.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.partTransferRequests.get',
			{ operation: 'partTransferRequests.get' },
			'completed',
		);
	});

	it('partTransferRequests.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['partTransferRequests.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['partTransferRequests.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('partTransferRequests.update sends the documented PATCH /parttransferrequests/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['partTransferRequests.update'];
		const route = MaintainxRoutes['partTransferRequests.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['partTransferRequests.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.partTransferRequests.update',
			{ operation: 'partTransferRequests.update' },
			'completed',
		);
	});

	it('partTransferRequests.update rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['partTransferRequests.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['partTransferRequests.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.create sends the documented POST /purchaseorders request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.create'];
		const route = MaintainxRoutes['purchaseOrders.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.create',
			{ operation: 'purchaseOrders.create' },
			'completed',
		);
	});

	it('purchaseOrders.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['purchaseOrders.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.list sends the documented GET /purchaseorders request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.list'];
		const route = MaintainxRoutes['purchaseOrders.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.list',
			{ operation: 'purchaseOrders.list' },
			'completed',
		);
	});

	it('purchaseOrders.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['purchaseOrders.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['purchaseOrders.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.get sends the documented GET /purchaseorders/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.get'];
		const route = MaintainxRoutes['purchaseOrders.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.get',
			{ operation: 'purchaseOrders.get' },
			'completed',
		);
	});

	it('purchaseOrders.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['purchaseOrders.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.update sends the documented PATCH /purchaseorders/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.update'];
		const route = MaintainxRoutes['purchaseOrders.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.update',
			{ operation: 'purchaseOrders.update' },
			'completed',
		);
	});

	it('purchaseOrders.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['purchaseOrders.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.delete sends the documented DELETE /purchaseorders/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.delete'];
		const route = MaintainxRoutes['purchaseOrders.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.delete',
			{ operation: 'purchaseOrders.delete' },
			'completed',
		);
	});

	it('purchaseOrders.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['purchaseOrders.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.updateAttachment sends the documented PUT /purchaseorders/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['purchaseOrders.updateAttachment'];
		const route = MaintainxRoutes['purchaseOrders.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.updateAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.updateAttachment',
			{ operation: 'purchaseOrders.updateAttachment' },
			'completed',
		);
	});

	it('purchaseOrders.updateAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.updateAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.updateAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.removeAttachment sends the documented DELETE /purchaseorders/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['purchaseOrders.removeAttachment'];
		const route = MaintainxRoutes['purchaseOrders.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.removeAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.removeAttachment',
			{ operation: 'purchaseOrders.removeAttachment' },
			'completed',
		);
	});

	it('purchaseOrders.removeAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.removeAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.removeAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.createCommentOnPurchaseOrder sends the documented POST /purchaseorders/{id}/comments request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['purchaseOrders.createCommentOnPurchaseOrder'];
		const route =
			MaintainxRoutes['purchaseOrders.createCommentOnPurchaseOrder'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'purchaseOrders.createCommentOnPurchaseOrder'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.createCommentOnPurchaseOrder',
			{ operation: 'purchaseOrders.createCommentOnPurchaseOrder' },
			'completed',
		);
	});

	it('purchaseOrders.createCommentOnPurchaseOrder rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.createCommentOnPurchaseOrder']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.createCommentOnPurchaseOrder'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.listComments sends the documented GET /purchaseorders/{id}/comments request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.listComments'];
		const route = MaintainxRoutes['purchaseOrders.listComments'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.listComments'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.listComments',
			{ operation: 'purchaseOrders.listComments' },
			'completed',
		);
	});

	it('purchaseOrders.listComments rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.listComments'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.listComments'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.sendAsEmail sends the documented POST /purchaseorders/{id}/emails request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.sendAsEmail'];
		const route = MaintainxRoutes['purchaseOrders.sendAsEmail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.sendAsEmail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.sendAsEmail',
			{ operation: 'purchaseOrders.sendAsEmail' },
			'completed',
		);
	});

	it('purchaseOrders.sendAsEmail rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.sendAsEmail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.sendAsEmail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.fulfillFulfillment sends the documented PATCH /purchaseorders/{id}/fulfillment request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['purchaseOrders.fulfillFulfillment'];
		const route = MaintainxRoutes['purchaseOrders.fulfillFulfillment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'purchaseOrders.fulfillFulfillment'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.fulfillFulfillment',
			{ operation: 'purchaseOrders.fulfillFulfillment' },
			'completed',
		);
	});

	it('purchaseOrders.fulfillFulfillment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.fulfillFulfillment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.fulfillFulfillment'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.updateStatus sends the documented PATCH /purchaseorders/{id}/status request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['purchaseOrders.updateStatus'];
		const route = MaintainxRoutes['purchaseOrders.updateStatus'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.updateStatus'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.updateStatus',
			{ operation: 'purchaseOrders.updateStatus' },
			'completed',
		);
	});

	it('purchaseOrders.updateStatus rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.updateStatus'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.updateStatus'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('purchaseOrders.updateThumbnail sends the documented PUT /purchaseorders/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['purchaseOrders.updateThumbnail'];
		const route = MaintainxRoutes['purchaseOrders.updateThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['purchaseOrders.updateThumbnail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.purchaseOrders.updateThumbnail',
			{ operation: 'purchaseOrders.updateThumbnail' },
			'completed',
		);
	});

	it('purchaseOrders.updateThumbnail rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['purchaseOrders.updateThumbnail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['purchaseOrders.updateThumbnail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplates.create sends the documented POST /proceduretemplates request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['procedureTemplates.create'];
		const route = MaintainxRoutes['procedureTemplates.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['procedureTemplates.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplates.create',
			{ operation: 'procedureTemplates.create' },
			'completed',
		);
	});

	it('procedureTemplates.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['procedureTemplates.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplates.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplates.list sends the documented GET /proceduretemplates request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['procedureTemplates.list'];
		const route = MaintainxRoutes['procedureTemplates.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['procedureTemplates.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplates.list',
			{ operation: 'procedureTemplates.list' },
			'completed',
		);
	});

	it('procedureTemplates.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['procedureTemplates.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['procedureTemplates.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplates.get sends the documented GET /proceduretemplates/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['procedureTemplates.get'];
		const route = MaintainxRoutes['procedureTemplates.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['procedureTemplates.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplates.get',
			{ operation: 'procedureTemplates.get' },
			'completed',
		);
	});

	it('procedureTemplates.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['procedureTemplates.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplates.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplates.update sends the documented PATCH /proceduretemplates/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['procedureTemplates.update'];
		const route = MaintainxRoutes['procedureTemplates.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['procedureTemplates.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplates.update',
			{ operation: 'procedureTemplates.update' },
			'completed',
		);
	});

	it('procedureTemplates.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['procedureTemplates.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplates.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplates.delete sends the documented DELETE /proceduretemplates/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['procedureTemplates.delete'];
		const route = MaintainxRoutes['procedureTemplates.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['procedureTemplates.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplates.delete',
			{ operation: 'procedureTemplates.delete' },
			'completed',
		);
	});

	it('procedureTemplates.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['procedureTemplates.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplates.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplateRows.update sends the documented PATCH /proceduretemplaterows/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['procedureTemplateRows.update'];
		const route = MaintainxRoutes['procedureTemplateRows.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['procedureTemplateRows.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplateRows.update',
			{ operation: 'procedureTemplateRows.update' },
			'completed',
		);
	});

	it('procedureTemplateRows.update rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['procedureTemplateRows.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplateRows.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplateRows.delete sends the documented DELETE /proceduretemplaterows/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['procedureTemplateRows.delete'];
		const route = MaintainxRoutes['procedureTemplateRows.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['procedureTemplateRows.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplateRows.delete',
			{ operation: 'procedureTemplateRows.delete' },
			'completed',
		);
	});

	it('procedureTemplateRows.delete rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['procedureTemplateRows.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplateRows.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplateRows.removeAttachment sends the documented DELETE /proceduretemplaterows/{id}/attachments request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['procedureTemplateRows.removeAttachment'];
		const route = MaintainxRoutes['procedureTemplateRows.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'procedureTemplateRows.removeAttachment'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplateRows.removeAttachment',
			{ operation: 'procedureTemplateRows.removeAttachment' },
			'completed',
		);
	});

	it('procedureTemplateRows.removeAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['procedureTemplateRows.removeAttachment']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplateRows.removeAttachment'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('procedureTemplateRows.updateAttachment sends the documented PUT /proceduretemplaterows/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['procedureTemplateRows.updateAttachment'];
		const route = MaintainxRoutes['procedureTemplateRows.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'procedureTemplateRows.updateAttachment'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.procedureTemplateRows.updateAttachment',
			{ operation: 'procedureTemplateRows.updateAttachment' },
			'completed',
		);
	});

	it('procedureTemplateRows.updateAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['procedureTemplateRows.updateAttachment']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['procedureTemplateRows.updateAttachment'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('subscriptionsWebhooks.createSubscription sends the documented POST /subscriptions request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['subscriptionsWebhooks.createSubscription'];
		const route = MaintainxRoutes['subscriptionsWebhooks.createSubscription'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'subscriptionsWebhooks.createSubscription'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.subscriptionsWebhooks.createSubscription',
			{ operation: 'subscriptionsWebhooks.createSubscription' },
			'completed',
		);
	});

	it('subscriptionsWebhooks.createSubscription rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['subscriptionsWebhooks.createSubscription']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['subscriptionsWebhooks.createSubscription'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('subscriptionsWebhooks.getSubscription sends the documented GET /subscriptions/{id} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['subscriptionsWebhooks.getSubscription'];
		const route = MaintainxRoutes['subscriptionsWebhooks.getSubscription'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'subscriptionsWebhooks.getSubscription'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.subscriptionsWebhooks.getSubscription',
			{ operation: 'subscriptionsWebhooks.getSubscription' },
			'completed',
		);
	});

	it('subscriptionsWebhooks.getSubscription rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['subscriptionsWebhooks.getSubscription'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['subscriptionsWebhooks.getSubscription'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('subscriptionsWebhooks.updateSubscription sends the documented PATCH /subscriptions/{id} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['subscriptionsWebhooks.updateSubscription'];
		const route = MaintainxRoutes['subscriptionsWebhooks.updateSubscription'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'subscriptionsWebhooks.updateSubscription'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.subscriptionsWebhooks.updateSubscription',
			{ operation: 'subscriptionsWebhooks.updateSubscription' },
			'completed',
		);
	});

	it('subscriptionsWebhooks.updateSubscription rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['subscriptionsWebhooks.updateSubscription']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['subscriptionsWebhooks.updateSubscription'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('subscriptionsWebhooks.removeSubscription sends the documented DELETE /subscriptions/{id} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['subscriptionsWebhooks.removeSubscription'];
		const route = MaintainxRoutes['subscriptionsWebhooks.removeSubscription'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'subscriptionsWebhooks.removeSubscription'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.subscriptionsWebhooks.removeSubscription',
			{ operation: 'subscriptionsWebhooks.removeSubscription' },
			'completed',
		);
	});

	it('subscriptionsWebhooks.removeSubscription rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['subscriptionsWebhooks.removeSubscription']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['subscriptionsWebhooks.removeSubscription'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('subscriptionsWebhooks.getSecretInformation sends the documented GET /subscriptions/{id}/secret request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['subscriptionsWebhooks.getSecretInformation'];
		const route = MaintainxRoutes['subscriptionsWebhooks.getSecretInformation'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'subscriptionsWebhooks.getSecretInformation'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.subscriptionsWebhooks.getSecretInformation',
			{ operation: 'subscriptionsWebhooks.getSecretInformation' },
			'completed',
		);
	});

	it('subscriptionsWebhooks.getSecretInformation rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['subscriptionsWebhooks.getSecretInformation']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['subscriptionsWebhooks.getSecretInformation'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.create sends the documented POST /teams request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.create'];
		const route = MaintainxRoutes['teams.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.create',
			{ operation: 'teams.create' },
			'completed',
		);
	});

	it('teams.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.list sends the documented GET /teams request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.list'];
		const route = MaintainxRoutes['teams.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.list'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.list',
			{ operation: 'teams.list' },
			'completed',
		);
	});

	it('teams.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['teams.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.get sends the documented GET /teams/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.get'];
		const route = MaintainxRoutes['teams.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.get'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.get',
			{ operation: 'teams.get' },
			'completed',
		);
	});

	it('teams.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.update sends the documented PATCH /teams/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.update'];
		const route = MaintainxRoutes['teams.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.update',
			{ operation: 'teams.update' },
			'completed',
		);
	});

	it('teams.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.delete sends the documented DELETE /teams/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.delete'];
		const route = MaintainxRoutes['teams.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.delete',
			{ operation: 'teams.delete' },
			'completed',
		);
	});

	it('teams.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.addUserToTeam sends the documented POST /teams/{id}/members request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.addUserToTeam'];
		const route = MaintainxRoutes['teams.addUserToTeam'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.addUserToTeam'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.addUserToTeam',
			{ operation: 'teams.addUserToTeam' },
			'completed',
		);
	});

	it('teams.addUserToTeam rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.addUserToTeam'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.addUserToTeam'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.listMembers sends the documented GET /teams/{id}/members request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.listMembers'];
		const route = MaintainxRoutes['teams.listMembers'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.listMembers'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.listMembers',
			{ operation: 'teams.listMembers' },
			'completed',
		);
	});

	it('teams.listMembers rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.listMembers'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.listMembers'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.updateMember sends the documented PATCH /teams/{teamId}/members/{userId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.updateMember'];
		const route = MaintainxRoutes['teams.updateMember'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.updateMember'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.updateMember',
			{ operation: 'teams.updateMember' },
			'completed',
		);
	});

	it('teams.updateMember rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.updateMember'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.updateMember'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('teams.removeUserFromTeam sends the documented DELETE /teams/{teamId}/members/{userId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['teams.removeUserFromTeam'];
		const route = MaintainxRoutes['teams.removeUserFromTeam'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['teams.removeUserFromTeam'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.teams.removeUserFromTeam',
			{ operation: 'teams.removeUserFromTeam' },
			'completed',
		);
	});

	it('teams.removeUserFromTeam rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['teams.removeUserFromTeam'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['teams.removeUserFromTeam'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('users.create sends the documented POST /users request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['users.create'];
		const route = MaintainxRoutes['users.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['users.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.users.create',
			{ operation: 'users.create' },
			'completed',
		);
	});

	it('users.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['users.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['users.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('users.list sends the documented GET /users request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['users.list'];
		const route = MaintainxRoutes['users.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['users.list'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.users.list',
			{ operation: 'users.list' },
			'completed',
		);
	});

	it('users.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['users.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['users.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('users.get sends the documented GET /users/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['users.get'];
		const route = MaintainxRoutes['users.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['users.get'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.users.get',
			{ operation: 'users.get' },
			'completed',
		);
	});

	it('users.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['users.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['users.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('users.update sends the documented PATCH /users/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['users.update'];
		const route = MaintainxRoutes['users.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['users.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.users.update',
			{ operation: 'users.update' },
			'completed',
		);
	});

	it('users.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['users.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['users.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('users.delete sends the documented DELETE /users/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['users.delete'];
		const route = MaintainxRoutes['users.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['users.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.users.delete',
			{ operation: 'users.delete' },
			'completed',
		);
	});

	it('users.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['users.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['users.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('users.createDirectMessageToUser sends the documented POST /users/{id}/messages request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['users.createDirectMessageToUser'];
		const route = MaintainxRoutes['users.createDirectMessageToUser'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['users.createDirectMessageToUser'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.users.createDirectMessageToUser',
			{ operation: 'users.createDirectMessageToUser' },
			'completed',
		);
	});

	it('users.createDirectMessageToUser rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['users.createDirectMessageToUser'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['users.createDirectMessageToUser'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.create sends the documented POST /vendors request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.create'];
		const route = MaintainxRoutes['vendors.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.create',
			{ operation: 'vendors.create' },
			'completed',
		);
	});

	it('vendors.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.list sends the documented GET /vendors request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.list'];
		const route = MaintainxRoutes['vendors.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.list',
			{ operation: 'vendors.list' },
			'completed',
		);
	});

	it('vendors.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['vendors.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.get sends the documented GET /vendors/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.get'];
		const route = MaintainxRoutes['vendors.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.get'](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.get',
			{ operation: 'vendors.get' },
			'completed',
		);
	});

	it('vendors.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.update sends the documented PATCH /vendors/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.update'];
		const route = MaintainxRoutes['vendors.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.update',
			{ operation: 'vendors.update' },
			'completed',
		);
	});

	it('vendors.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.delete sends the documented DELETE /vendors/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.delete'];
		const route = MaintainxRoutes['vendors.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.delete',
			{ operation: 'vendors.delete' },
			'completed',
		);
	});

	it('vendors.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.updateAttachment sends the documented PUT /vendors/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.updateAttachment'];
		const route = MaintainxRoutes['vendors.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.updateAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.updateAttachment',
			{ operation: 'vendors.updateAttachment' },
			'completed',
		);
	});

	it('vendors.updateAttachment rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.updateAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.updateAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.removeAttachment sends the documented DELETE /vendors/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.removeAttachment'];
		const route = MaintainxRoutes['vendors.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.removeAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.removeAttachment',
			{ operation: 'vendors.removeAttachment' },
			'completed',
		);
	});

	it('vendors.removeAttachment rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.removeAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.removeAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.createContact sends the documented POST /vendors/{id}/contacts request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.createContact'];
		const route = MaintainxRoutes['vendors.createContact'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.createContact'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.createContact',
			{ operation: 'vendors.createContact' },
			'completed',
		);
	});

	it('vendors.createContact rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.createContact'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.createContact'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.listContacts sends the documented GET /vendors/{id}/contacts request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.listContacts'];
		const route = MaintainxRoutes['vendors.listContacts'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.listContacts'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.listContacts',
			{ operation: 'vendors.listContacts' },
			'completed',
		);
	});

	it('vendors.listContacts rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.listContacts'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.listContacts'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.getContact sends the documented GET /vendors/{id}/contacts/{contactId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.getContact'];
		const route = MaintainxRoutes['vendors.getContact'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.getContact'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.getContact',
			{ operation: 'vendors.getContact' },
			'completed',
		);
	});

	it('vendors.getContact rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.getContact'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.getContact'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.updateContact sends the documented PATCH /vendors/{id}/contacts/{contactId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.updateContact'];
		const route = MaintainxRoutes['vendors.updateContact'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.updateContact'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.updateContact',
			{ operation: 'vendors.updateContact' },
			'completed',
		);
	});

	it('vendors.updateContact rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.updateContact'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.updateContact'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.deleteContact sends the documented DELETE /vendors/{id}/contacts/{contactId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.deleteContact'];
		const route = MaintainxRoutes['vendors.deleteContact'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.deleteContact'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.deleteContact',
			{ operation: 'vendors.deleteContact' },
			'completed',
		);
	});

	it('vendors.deleteContact rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.deleteContact'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.deleteContact'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('vendors.updateThumbnail sends the documented PUT /vendors/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['vendors.updateThumbnail'];
		const route = MaintainxRoutes['vendors.updateThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['vendors.updateThumbnail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.vendors.updateThumbnail',
			{ operation: 'vendors.updateThumbnail' },
			'completed',
		);
	});

	it('vendors.updateThumbnail rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['vendors.updateThumbnail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['vendors.updateThumbnail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.create sends the documented POST /workorders request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.create'];
		const route = MaintainxRoutes['workOrders.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.create',
			{ operation: 'workOrders.create' },
			'completed',
		);
	});

	it('workOrders.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.list sends the documented GET /workorders request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.list'];
		const route = MaintainxRoutes['workOrders.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.list',
			{ operation: 'workOrders.list' },
			'completed',
		);
	});

	it('workOrders.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['workOrders.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.getByExternalId sends the documented GET /workorders/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.getByExternalId'];
		const route = MaintainxRoutes['workOrders.getByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.getByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.getByExternalId',
			{ operation: 'workOrders.getByExternalId' },
			'completed',
		);
	});

	it('workOrders.getByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.getByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.getByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.upsertByExternalId sends the documented PATCH /workorders/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.upsertByExternalId'];
		const route = MaintainxRoutes['workOrders.upsertByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.upsertByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.upsertByExternalId',
			{ operation: 'workOrders.upsertByExternalId' },
			'completed',
		);
	});

	it('workOrders.upsertByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.upsertByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.upsertByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.deleteByExternalId sends the documented DELETE /workorders/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.deleteByExternalId'];
		const route = MaintainxRoutes['workOrders.deleteByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.deleteByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.deleteByExternalId',
			{ operation: 'workOrders.deleteByExternalId' },
			'completed',
		);
	});

	it('workOrders.deleteByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.deleteByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.deleteByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.get sends the documented GET /workorders/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.get'];
		const route = MaintainxRoutes['workOrders.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.get',
			{ operation: 'workOrders.get' },
			'completed',
		);
	});

	it('workOrders.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.update sends the documented PATCH /workorders/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.update'];
		const route = MaintainxRoutes['workOrders.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.update',
			{ operation: 'workOrders.update' },
			'completed',
		);
	});

	it('workOrders.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.delete sends the documented DELETE /workorders/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.delete'];
		const route = MaintainxRoutes['workOrders.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.delete',
			{ operation: 'workOrders.delete' },
			'completed',
		);
	});

	it('workOrders.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.updateAttachment sends the documented PUT /workorders/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.updateAttachment'];
		const route = MaintainxRoutes['workOrders.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.updateAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.updateAttachment',
			{ operation: 'workOrders.updateAttachment' },
			'completed',
		);
	});

	it('workOrders.updateAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.updateAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.updateAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.removeAttachment sends the documented DELETE /workorders/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.removeAttachment'];
		const route = MaintainxRoutes['workOrders.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.removeAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.removeAttachment',
			{ operation: 'workOrders.removeAttachment' },
			'completed',
		);
	});

	it('workOrders.removeAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.removeAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.removeAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.createCommentOnWorkOrder sends the documented POST /workorders/{id}/comments request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workOrders.createCommentOnWorkOrder'];
		const route = MaintainxRoutes['workOrders.createCommentOnWorkOrder'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'workOrders.createCommentOnWorkOrder'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.createCommentOnWorkOrder',
			{ operation: 'workOrders.createCommentOnWorkOrder' },
			'completed',
		);
	});

	it('workOrders.createCommentOnWorkOrder rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.createCommentOnWorkOrder'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.createCommentOnWorkOrder'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.listComments sends the documented GET /workorders/{id}/comments request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.listComments'];
		const route = MaintainxRoutes['workOrders.listComments'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.listComments'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.listComments',
			{ operation: 'workOrders.listComments' },
			'completed',
		);
	});

	it('workOrders.listComments rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.listComments'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.listComments'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.createCostOnWorkOrder sends the documented POST /workorders/{id}/costs request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workOrders.createCostOnWorkOrder'];
		const route = MaintainxRoutes['workOrders.createCostOnWorkOrder'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'workOrders.createCostOnWorkOrder'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.createCostOnWorkOrder',
			{ operation: 'workOrders.createCostOnWorkOrder' },
			'completed',
		);
	});

	it('workOrders.createCostOnWorkOrder rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.createCostOnWorkOrder'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.createCostOnWorkOrder'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.getCostsInformation sends the documented GET /workorders/{id}/costs request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workOrders.getCostsInformation'];
		const route = MaintainxRoutes['workOrders.getCostsInformation'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.getCostsInformation'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.getCostsInformation',
			{ operation: 'workOrders.getCostsInformation' },
			'completed',
		);
	});

	it('workOrders.getCostsInformation rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.getCostsInformation'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.getCostsInformation'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.sendAsEmail sends the documented POST /workorders/{id}/emails request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.sendAsEmail'];
		const route = MaintainxRoutes['workOrders.sendAsEmail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.sendAsEmail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.sendAsEmail',
			{ operation: 'workOrders.sendAsEmail' },
			'completed',
		);
	});

	it('workOrders.sendAsEmail rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.sendAsEmail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.sendAsEmail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.updatePartStatus sends the documented PATCH /workorders/{id}/partStatus request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.updatePartStatus'];
		const route = MaintainxRoutes['workOrders.updatePartStatus'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.updatePartStatus'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.updatePartStatus',
			{ operation: 'workOrders.updatePartStatus' },
			'completed',
		);
	});

	it('workOrders.updatePartStatus rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.updatePartStatus'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.updatePartStatus'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.detachProcedureFromWorkOrder sends the documented DELETE /workorders/{id}/procedure request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workOrders.detachProcedureFromWorkOrder'];
		const route = MaintainxRoutes['workOrders.detachProcedureFromWorkOrder'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'workOrders.detachProcedureFromWorkOrder'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.detachProcedureFromWorkOrder',
			{ operation: 'workOrders.detachProcedureFromWorkOrder' },
			'completed',
		);
	});

	it('workOrders.detachProcedureFromWorkOrder rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.detachProcedureFromWorkOrder']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.detachProcedureFromWorkOrder'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.deleteProcedureFieldAttachment sends the documented DELETE /workorders/{id}/procedure/fields/{index}/attachment request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workOrders.deleteProcedureFieldAttachment'];
		const route = MaintainxRoutes['workOrders.deleteProcedureFieldAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'workOrders.deleteProcedureFieldAttachment'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.deleteProcedureFieldAttachment',
			{ operation: 'workOrders.deleteProcedureFieldAttachment' },
			'completed',
		);
	});

	it('workOrders.deleteProcedureFieldAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.deleteProcedureFieldAttachment']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.deleteProcedureFieldAttachment'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.updateProcedureFieldAttachment sends the documented PUT /workorders/{id}/procedure/fields/{index}/attachment/{filename} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workOrders.updateProcedureFieldAttachment'];
		const route = MaintainxRoutes['workOrders.updateProcedureFieldAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'workOrders.updateProcedureFieldAttachment'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.updateProcedureFieldAttachment',
			{ operation: 'workOrders.updateProcedureFieldAttachment' },
			'completed',
		);
	});

	it('workOrders.updateProcedureFieldAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.updateProcedureFieldAttachment']
				.input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.updateProcedureFieldAttachment'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.updateStatus sends the documented PATCH /workorders/{id}/status request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.updateStatus'];
		const route = MaintainxRoutes['workOrders.updateStatus'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.updateStatus'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.updateStatus',
			{ operation: 'workOrders.updateStatus' },
			'completed',
		);
	});

	it('workOrders.updateStatus rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workOrders.updateStatus'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.updateStatus'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.listSubWorkOrders sends the documented GET /workorders/{id}/subworkorders request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.listSubWorkOrders'];
		const route = MaintainxRoutes['workOrders.listSubWorkOrders'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.listSubWorkOrders'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.listSubWorkOrders',
			{ operation: 'workOrders.listSubWorkOrders' },
			'completed',
		);
	});

	it('workOrders.listSubWorkOrders rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.listSubWorkOrders'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.listSubWorkOrders'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workOrders.updateThumbnail sends the documented PUT /workorders/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workOrders.updateThumbnail'];
		const route = MaintainxRoutes['workOrders.updateThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workOrders.updateThumbnail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workOrders.updateThumbnail',
			{ operation: 'workOrders.updateThumbnail' },
			'completed',
		);
	});

	it('workOrders.updateThumbnail rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workOrders.updateThumbnail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workOrders.updateThumbnail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workPermits.sign sends the documented POST /workPermits/{id}/sign request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workPermits.sign'];
		const route = MaintainxRoutes['workPermits.sign'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workPermits.sign'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toBeUndefined();
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workPermits.sign',
			{ operation: 'workPermits.sign' },
			'completed',
		);
	});

	it('workPermits.sign rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workPermits.sign'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workPermits.sign'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.create sends the documented POST /workrequests request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.create'];
		const route = MaintainxRoutes['workRequests.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.create',
			{ operation: 'workRequests.create' },
			'completed',
		);
	});

	it('workRequests.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequests.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.list sends the documented GET /workrequests request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.list'];
		const route = MaintainxRoutes['workRequests.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.list',
			{ operation: 'workRequests.list' },
			'completed',
		);
	});

	it('workRequests.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequests.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['workRequests.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.getByExternalId sends the documented GET /workrequests/external/{externalId} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.getByExternalId'];
		const route = MaintainxRoutes['workRequests.getByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.getByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.getByExternalId',
			{ operation: 'workRequests.getByExternalId' },
			'completed',
		);
	});

	it('workRequests.getByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workRequests.getByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.getByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.upsertByExternalId sends the documented PATCH /workrequests/external/{externalId} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workRequests.upsertByExternalId'];
		const route = MaintainxRoutes['workRequests.upsertByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.upsertByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.upsertByExternalId',
			{ operation: 'workRequests.upsertByExternalId' },
			'completed',
		);
	});

	it('workRequests.upsertByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workRequests.upsertByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.upsertByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.deleteByExternalId sends the documented DELETE /workrequests/external/{externalId} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['workRequests.deleteByExternalId'];
		const route = MaintainxRoutes['workRequests.deleteByExternalId'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.deleteByExternalId'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.deleteByExternalId',
			{ operation: 'workRequests.deleteByExternalId' },
			'completed',
		);
	});

	it('workRequests.deleteByExternalId rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workRequests.deleteByExternalId'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.deleteByExternalId'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.get sends the documented GET /workrequests/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.get'];
		const route = MaintainxRoutes['workRequests.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.get',
			{ operation: 'workRequests.get' },
			'completed',
		);
	});

	it('workRequests.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequests.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.delete sends the documented DELETE /workrequests/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.delete'];
		const route = MaintainxRoutes['workRequests.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.delete',
			{ operation: 'workRequests.delete' },
			'completed',
		);
	});

	it('workRequests.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequests.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.update sends the documented PATCH /workrequests/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.update'];
		const route = MaintainxRoutes['workRequests.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.update',
			{ operation: 'workRequests.update' },
			'completed',
		);
	});

	it('workRequests.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequests.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.updateAttachment sends the documented PUT /workrequests/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.updateAttachment'];
		const route = MaintainxRoutes['workRequests.updateAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.updateAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.updateAttachment',
			{ operation: 'workRequests.updateAttachment' },
			'completed',
		);
	});

	it('workRequests.updateAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workRequests.updateAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.updateAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.removeAttachment sends the documented DELETE /workrequests/{id}/attachments/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.removeAttachment'];
		const route = MaintainxRoutes['workRequests.removeAttachment'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.removeAttachment'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.removeAttachment',
			{ operation: 'workRequests.removeAttachment' },
			'completed',
		);
	});

	it('workRequests.removeAttachment rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workRequests.removeAttachment'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.removeAttachment'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequests.updateThumbnail sends the documented PUT /workrequests/{id}/thumbnail/{filename} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequests.updateThumbnail'];
		const route = MaintainxRoutes['workRequests.updateThumbnail'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequests.updateThumbnail'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeInstanceOf(File);
		expect(requestOptions?.mediaType).toBe(route.contentTypes[0]);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequests.updateThumbnail',
			{ operation: 'workRequests.updateThumbnail' },
			'completed',
		);
	});

	it('workRequests.updateThumbnail rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['workRequests.updateThumbnail'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequests.updateThumbnail'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('users.setWorkShifts sends the documented POST /work-shifts request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['users.setWorkShifts'];
		const route = MaintainxRoutes['users.setWorkShifts'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['users.setWorkShifts'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.users.setWorkShifts',
			{ operation: 'users.setWorkShifts' },
			'completed',
		);
	});

	it('users.setWorkShifts rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['users.setWorkShifts'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['users.setWorkShifts'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customFields.create sends the documented POST /customfields/{entity} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['customFields.create'];
		const route = MaintainxRoutes['customFields.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['customFields.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customFields.create',
			{ operation: 'customFields.create' },
			'completed',
		);
	});

	it('customFields.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['customFields.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['customFields.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customFields.get sends the documented GET /customfields/{entity} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['customFields.get'];
		const route = MaintainxRoutes['customFields.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['customFields.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customFields.get',
			{ operation: 'customFields.get' },
			'completed',
		);
	});

	it('customFields.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['customFields.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['customFields.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customFields.updateEditCustomField sends the documented PATCH /customfields/{entity}/{id} request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['customFields.updateEditCustomField'];
		const route = MaintainxRoutes['customFields.updateEditCustomField'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'customFields.updateEditCustomField'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customFields.updateEditCustomField',
			{ operation: 'customFields.updateEditCustomField' },
			'completed',
		);
	});

	it('customFields.updateEditCustomField rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['customFields.updateEditCustomField'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['customFields.updateEditCustomField'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customFields.delete sends the documented DELETE /customfields/{entity}/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['customFields.delete'];
		const route = MaintainxRoutes['customFields.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['customFields.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customFields.delete',
			{ operation: 'customFields.delete' },
			'completed',
		);
	});

	it('customFields.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['customFields.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['customFields.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rootCauseAnalysisReports.list sends the documented GET /rootcauseanalysisreports request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['rootCauseAnalysisReports.list'];
		const route = MaintainxRoutes['rootCauseAnalysisReports.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['rootCauseAnalysisReports.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rootCauseAnalysisReports.list',
			{ operation: 'rootCauseAnalysisReports.list' },
			'completed',
		);
	});

	it('rootCauseAnalysisReports.list rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['rootCauseAnalysisReports.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['rootCauseAnalysisReports.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rootCauseAnalysisReports.get sends the documented GET /rootcauseanalysisreports/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['rootCauseAnalysisReports.get'];
		const route = MaintainxRoutes['rootCauseAnalysisReports.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['rootCauseAnalysisReports.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rootCauseAnalysisReports.get',
			{ operation: 'rootCauseAnalysisReports.get' },
			'completed',
		);
	});

	it('rootCauseAnalysisReports.get rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['rootCauseAnalysisReports.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['rootCauseAnalysisReports.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rotationSchedules.list sends the documented GET /rotationschedules request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['rotationSchedules.list'];
		const route = MaintainxRoutes['rotationSchedules.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['rotationSchedules.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rotationSchedules.list',
			{ operation: 'rotationSchedules.list' },
			'completed',
		);
	});

	it('rotationSchedules.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['rotationSchedules.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['rotationSchedules.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rotationSchedules.create sends the documented POST /rotationschedules request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['rotationSchedules.create'];
		const route = MaintainxRoutes['rotationSchedules.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['rotationSchedules.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rotationSchedules.create',
			{ operation: 'rotationSchedules.create' },
			'completed',
		);
	});

	it('rotationSchedules.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['rotationSchedules.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['rotationSchedules.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rotationSchedules.get sends the documented GET /rotationschedules/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['rotationSchedules.get'];
		const route = MaintainxRoutes['rotationSchedules.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['rotationSchedules.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rotationSchedules.get',
			{ operation: 'rotationSchedules.get' },
			'completed',
		);
	});

	it('rotationSchedules.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['rotationSchedules.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['rotationSchedules.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rotationSchedules.delete sends the documented DELETE /rotationschedules/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['rotationSchedules.delete'];
		const route = MaintainxRoutes['rotationSchedules.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['rotationSchedules.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rotationSchedules.delete',
			{ operation: 'rotationSchedules.delete' },
			'completed',
		);
	});

	it('rotationSchedules.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['rotationSchedules.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['rotationSchedules.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rotationSchedules.update sends the documented PATCH /rotationschedules/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['rotationSchedules.update'];
		const route = MaintainxRoutes['rotationSchedules.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['rotationSchedules.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rotationSchedules.update',
			{ operation: 'rotationSchedules.update' },
			'completed',
		);
	});

	it('rotationSchedules.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['rotationSchedules.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['rotationSchedules.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('rotationSchedules.listAssignedUsers sends the documented GET /rotationschedules/{id}/assignedusers request and validates its response', async () => {
		const fixture =
			MaintainxOperationFixtures['rotationSchedules.listAssignedUsers'];
		const route = MaintainxRoutes['rotationSchedules.listAssignedUsers'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations[
			'rotationSchedules.listAssignedUsers'
		](ctx, fixture.input);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.rotationSchedules.listAssignedUsers',
			{ operation: 'rotationSchedules.listAssignedUsers' },
			'completed',
		);
	});

	it('rotationSchedules.listAssignedUsers rejects undocumented input before network I/O', async () => {
		const input =
			MaintainxOperationFixtures['rotationSchedules.listAssignedUsers'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['rotationSchedules.listAssignedUsers'](
				ctx,
				invalidInput,
			),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequestPortals.create sends the documented POST /workrequestportals request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequestPortals.create'];
		const route = MaintainxRoutes['workRequestPortals.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequestPortals.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequestPortals.create',
			{ operation: 'workRequestPortals.create' },
			'completed',
		);
	});

	it('workRequestPortals.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequestPortals.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequestPortals.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequestPortals.list sends the documented GET /workrequestportals request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequestPortals.list'];
		const route = MaintainxRoutes['workRequestPortals.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequestPortals.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequestPortals.list',
			{ operation: 'workRequestPortals.list' },
			'completed',
		);
	});

	it('workRequestPortals.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequestPortals.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['workRequestPortals.list'].safeParse(
				invalidInput,
			).success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequestPortals.get sends the documented GET /workrequestportals/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequestPortals.get'];
		const route = MaintainxRoutes['workRequestPortals.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequestPortals.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequestPortals.get',
			{ operation: 'workRequestPortals.get' },
			'completed',
		);
	});

	it('workRequestPortals.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequestPortals.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequestPortals.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequestPortals.update sends the documented PATCH /workrequestportals/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequestPortals.update'];
		const route = MaintainxRoutes['workRequestPortals.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequestPortals.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequestPortals.update',
			{ operation: 'workRequestPortals.update' },
			'completed',
		);
	});

	it('workRequestPortals.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequestPortals.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequestPortals.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('workRequestPortals.delete sends the documented DELETE /workrequestportals/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['workRequestPortals.delete'];
		const route = MaintainxRoutes['workRequestPortals.delete'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['workRequestPortals.delete'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.workRequestPortals.delete',
			{ operation: 'workRequestPortals.delete' },
			'completed',
		);
	});

	it('workRequestPortals.delete rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['workRequestPortals.delete'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['workRequestPortals.delete'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customers.list sends the documented GET /customers request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['customers.list'];
		const route = MaintainxRoutes['customers.list'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['customers.list'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toEqual(fixture.input.query);
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-ids': '1,2' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customers.list',
			{ operation: 'customers.list' },
			'completed',
		);
	});

	it('customers.list rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['customers.list'].input;
		const invalidInput = { ...input, undocumented: true };
		expect(
			MaintainxEndpointInputSchemas['customers.list'].safeParse(invalidInput)
				.success,
		).toBe(false);
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customers.create sends the documented POST /customers request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['customers.create'];
		const route = MaintainxRoutes['customers.create'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['customers.create'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toBeUndefined();
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customers.create',
			{ operation: 'customers.create' },
			'completed',
		);
	});

	it('customers.create rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['customers.create'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['customers.create'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customers.get sends the documented GET /customers/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['customers.get'];
		const route = MaintainxRoutes['customers.get'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['customers.get'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toBeUndefined();
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customers.get',
			{ operation: 'customers.get' },
			'completed',
		);
	});

	it('customers.get rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['customers.get'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['customers.get'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});

	it('customers.update sends the documented PATCH /customers/{id} request and validates its response', async () => {
		const fixture = MaintainxOperationFixtures['customers.update'];
		const route = MaintainxRoutes['customers.update'];
		mockedRequest.mockResolvedValue(fixture.output);
		const result = await MaintainxOperations['customers.update'](
			ctx,
			fixture.input,
		);
		expect(result).toEqual(fixture.output);
		expect(mockedRequest).toHaveBeenCalledTimes(1);
		expect(mockedRequest.mock.calls[0]?.[0]).toBe(route.path);
		expect(mockedRequest.mock.calls[0]?.[1]).toBe(
			route.authRequired ? TEST_KEY : undefined,
		);
		const requestOptions = mockedRequest.mock.calls[0]?.[2];
		expect(requestOptions?.method).toBe(route.method);
		expect(requestOptions?.path).toEqual(fixture.input.path);
		expect(requestOptions?.query).toBeUndefined();
		expect(requestOptions?.body).toEqual(fixture.input.body);
		expect(requestOptions?.headers).toEqual({ 'x-organization-id': '1' });
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'maintainx.customers.update',
			{ operation: 'customers.update' },
			'completed',
		);
	});

	it('customers.update rejects undocumented input before network I/O', async () => {
		const input = MaintainxOperationFixtures['customers.update'].input;
		const invalidInput = { ...input, undocumented: true };
		await expect(
			MaintainxOperations['customers.update'](ctx, invalidInput),
		).rejects.toThrow('documented endpoint schema');
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});
