import { logEventFromContext } from 'corsair/core';
import * as client from './client';
import {
	AccessToken,
	Account,
	Archiving,
	Board,
	Enterprise,
	Exclusions,
	Export,
	IndexRateAlert,
	Investigations,
	Keys,
	Members,
	ParsingTemplates,
	Roles,
	Screens,
	ServiceAccounts,
	Suspensions,
	Usage,
	Users,
} from './endpoints';
import type { MezmoContext } from './index';
import { validInputs, validOutputs } from './test-fixtures';

jest.mock('corsair/core', () => {
	const actual =
		jest.requireActual<typeof import('corsair/core')>('corsair/core');
	return { ...actual, logEventFromContext: jest.fn() };
});

jest.mock('./client', () => {
	const actual = jest.requireActual<typeof import('./client')>('./client');
	return { ...actual, makeMezmoRequest: jest.fn() };
});

const mockedRequest = jest.mocked(client.makeMezmoRequest);
const mockedLogEvent = jest.mocked(logEventFromContext);

const ctx: MezmoContext = {
	endpoints: {},
	$getAccountId: () => Promise.resolve('test-account'),
	key: 'synthetic-access-token',
	options: { delegateAccountId: 'delegate-account-id' },
	keys: {
		get_dek: () => Promise.resolve('synthetic-dek'),
		issue_new_dek: () => Promise.resolve('synthetic-dek'),
		get_api_key: () => Promise.resolve('synthetic-access-token'),
		set_api_key: () => Promise.resolve(),
		get_webhook_signature: () => Promise.resolve(null),
		set_webhook_signature: () => Promise.resolve(),
	},
	db: {},
};

beforeEach(() => {
	mockedRequest.mockReset();
	mockedLogEvent.mockReset();
});

afterEach(() => {
	if (mockedLogEvent.mock.calls.length > 0) {
		expect(mockedLogEvent.mock.calls).toEqual([
			[
				ctx,
				expect.stringMatching(/^mezmo\./),
				{ operation: expect.any(String) },
				'completed',
			],
		]);
	}
});

describe('accessToken.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['accessToken.list']);
		const result = await AccessToken.list(ctx, validInputs['accessToken.list']);
		expect(result).toEqual(validOutputs['accessToken.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/token', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.accessToken.list',
			{ operation: 'accessToken.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['accessToken.list'], {
			undocumented_field: true,
		});
		await expect(AccessToken.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('accessToken.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['accessToken.create']);
		const input = {
			...validInputs['accessToken.create'],
			body: {
				...validInputs['accessToken.create'].body,
				expire_at: null,
				permissions: {
					account: {
						read: undefined,
						write: false,
					},
				},
			},
		};
		const result = await AccessToken.create(ctx, input);
		expect(result).toEqual(validOutputs['accessToken.create']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/token', ctx.key, {
			method: 'POST',
			body: {
				name: 'xxx',
				expire_at: null,
				permissions: {
					account: {
						write: false,
					},
				},
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.accessToken.create',
			{ operation: 'accessToken.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['accessToken.create'], {
			undocumented_field: true,
		});
		await expect(AccessToken.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('accessToken.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['accessToken.update']);
		const result = await AccessToken.update(
			ctx,
			validInputs['accessToken.update'],
		);
		expect(result).toEqual(validOutputs['accessToken.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/token/{token_id}',
			ctx.key,
			{
				method: 'PATCH',
				path: {
					token_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				body: {
					name: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.accessToken.update',
			{ operation: 'accessToken.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['accessToken.update'], {
			undocumented_field: true,
		});
		await expect(AccessToken.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('accessToken.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['accessToken.delete']);
		const result = await AccessToken.delete(
			ctx,
			validInputs['accessToken.delete'],
		);
		expect(result).toEqual(validOutputs['accessToken.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/token/{token_id}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					token_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.accessToken.delete',
			{ operation: 'accessToken.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['accessToken.delete'], {
			undocumented_field: true,
		});
		await expect(AccessToken.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('account.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['account.list']);
		const result = await Account.list(ctx, validInputs['account.list']);
		expect(result).toEqual(validOutputs['account.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/account', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.account.list',
			{ operation: 'account.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['account.list'], {
			undocumented_field: true,
		});
		await expect(Account.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('account.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['account.get']);
		const result = await Account.get(ctx, validInputs['account.get']);
		expect(result).toEqual(validOutputs['account.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/account/{account_id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					account_id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.account.get',
			{ operation: 'account.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['account.get'], {
			undocumented_field: true,
		});
		await expect(Account.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('archiving.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['archiving.get']);
		const result = await Archiving.get(ctx, validInputs['archiving.get']);
		expect(result).toEqual(validOutputs['archiving.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/archiving',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.archiving.get',
			{ operation: 'archiving.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['archiving.get'], {
			undocumented_field: true,
		});
		await expect(Archiving.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('archiving.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['archiving.create']);
		const result = await Archiving.create(ctx, validInputs['archiving.create']);
		expect(result).toEqual(validOutputs['archiving.create']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/archiving',
			ctx.key,
			{
				method: 'POST',
				body: {},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.archiving.create',
			{ operation: 'archiving.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['archiving.create'], {
			undocumented_field: true,
		});
		await expect(Archiving.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('archiving.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['archiving.update']);
		const result = await Archiving.update(ctx, validInputs['archiving.update']);
		expect(result).toEqual(validOutputs['archiving.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/archiving',
			ctx.key,
			{
				method: 'PUT',
				body: {},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.archiving.update',
			{ operation: 'archiving.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['archiving.update'], {
			undocumented_field: true,
		});
		await expect(Archiving.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('archiving.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['archiving.delete']);
		const result = await Archiving.delete(ctx, validInputs['archiving.delete']);
		expect(result).toEqual(validOutputs['archiving.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/archiving',
			ctx.key,
			{
				method: 'DELETE',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.archiving.delete',
			{ operation: 'archiving.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['archiving.delete'], {
			undocumented_field: true,
		});
		await expect(Archiving.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('board.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['board.list']);
		const result = await Board.list(ctx, validInputs['board.list']);
		expect(result).toEqual(validOutputs['board.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/config/board', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.board.list',
			{ operation: 'board.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['board.list'], {
			undocumented_field: true,
		});
		await expect(Board.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['enterprise.get']);
		const result = await Enterprise.get(ctx, validInputs['enterprise.get']);
		expect(result).toEqual(validOutputs['enterprise.get']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/enterprise', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.get',
			{ operation: 'enterprise.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['enterprise.get'], {
			undocumented_field: true,
		});
		await expect(Enterprise.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.accounts.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['enterprise.accounts.create']);
		const result = await Enterprise.accounts.create(
			ctx,
			validInputs['enterprise.accounts.create'],
		);
		expect(result).toEqual(validOutputs['enterprise.accounts.create']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/enterprise/account',
			ctx.key,
			{
				method: 'POST',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.accounts.create',
			{ operation: 'enterprise.accounts.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['enterprise.accounts.create'],
			{ undocumented_field: true },
		);
		await expect(
			Enterprise.accounts.create(ctx, invalidInput),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.accounts.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['enterprise.accounts.get']);
		const result = await Enterprise.accounts.get(
			ctx,
			validInputs['enterprise.accounts.get'],
		);
		expect(result).toEqual(validOutputs['enterprise.accounts.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/enterprise/account/{account_id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					account_id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.accounts.get',
			{ operation: 'enterprise.accounts.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['enterprise.accounts.get'],
			{ undocumented_field: true },
		);
		await expect(Enterprise.accounts.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.accounts.attach', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['enterprise.accounts.attach']);
		const result = await Enterprise.accounts.attach(
			ctx,
			validInputs['enterprise.accounts.attach'],
		);
		expect(result).toEqual(validOutputs['enterprise.accounts.attach']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/enterprise/account/{account_id}/attach',
			ctx.key,
			{
				method: 'PATCH',
				path: {
					account_id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.accounts.attach',
			{ operation: 'enterprise.accounts.attach' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['enterprise.accounts.attach'],
			{ undocumented_field: true },
		);
		await expect(
			Enterprise.accounts.attach(ctx, invalidInput),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.accounts.detach', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['enterprise.accounts.detach']);
		const result = await Enterprise.accounts.detach(
			ctx,
			validInputs['enterprise.accounts.detach'],
		);
		expect(result).toEqual(validOutputs['enterprise.accounts.detach']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/enterprise/account/{account_id}/detach',
			ctx.key,
			{
				method: 'PATCH',
				path: {
					account_id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.accounts.detach',
			{ operation: 'enterprise.accounts.detach' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['enterprise.accounts.detach'],
			{ undocumented_field: true },
		);
		await expect(
			Enterprise.accounts.detach(ctx, invalidInput),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.pipelines.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['enterprise.pipelines.list']);
		const result = await Enterprise.pipelines.list(
			ctx,
			validInputs['enterprise.pipelines.list'],
		);
		expect(result).toEqual(validOutputs['enterprise.pipelines.list']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/enterprise/pipeline',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.pipelines.list',
			{ operation: 'enterprise.pipelines.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['enterprise.pipelines.list'],
			{ undocumented_field: true },
		);
		await expect(
			Enterprise.pipelines.list(ctx, invalidInput),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.pipelines.usageMetrics', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(
			validOutputs['enterprise.pipelines.usageMetrics'],
		);
		const result = await Enterprise.pipelines.usageMetrics(
			ctx,
			validInputs['enterprise.pipelines.usageMetrics'],
		);
		expect(result).toEqual(validOutputs['enterprise.pipelines.usageMetrics']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/enterprise/pipeline/metric/usage',
			ctx.key,
			{
				method: 'GET',
				query: {
					from: '2024-01-01T00:00:00.000Z',
					to: '2024-01-01T00:00:00.000Z',
					bucket: 1,
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.pipelines.usageMetrics',
			{ operation: 'enterprise.pipelines.usageMetrics' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['enterprise.pipelines.usageMetrics'],
			{ undocumented_field: true },
		);
		await expect(
			Enterprise.pipelines.usageMetrics(ctx, invalidInput),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('enterprise.pipelines.listNodes', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(
			validOutputs['enterprise.pipelines.listNodes'],
		);
		const result = await Enterprise.pipelines.listNodes(
			ctx,
			validInputs['enterprise.pipelines.listNodes'],
		);
		expect(result).toEqual(validOutputs['enterprise.pipelines.listNodes']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/enterprise/pipeline/node',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.enterprise.pipelines.listNodes',
			{ operation: 'enterprise.pipelines.listNodes' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['enterprise.pipelines.listNodes'],
			{ undocumented_field: true },
		);
		await expect(
			Enterprise.pipelines.listNodes(ctx, invalidInput),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('exclusions.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['exclusions.list']);
		const result = await Exclusions.list(ctx, validInputs['exclusions.list']);
		expect(result).toEqual(validOutputs['exclusions.list']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/exclusions',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.exclusions.list',
			{ operation: 'exclusions.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['exclusions.list'], {
			undocumented_field: true,
		});
		await expect(Exclusions.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('exclusions.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['exclusions.create']);
		const result = await Exclusions.create(
			ctx,
			validInputs['exclusions.create'],
		);
		expect(result).toEqual(validOutputs['exclusions.create']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/exclusions',
			ctx.key,
			{
				method: 'POST',
				body: {
					title: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.exclusions.create',
			{ operation: 'exclusions.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['exclusions.create'], {
			undocumented_field: true,
		});
		await expect(Exclusions.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('exclusions.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['exclusions.get']);
		const result = await Exclusions.get(ctx, validInputs['exclusions.get']);
		expect(result).toEqual(validOutputs['exclusions.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/exclusions/{id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.exclusions.get',
			{ operation: 'exclusions.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['exclusions.get'], {
			undocumented_field: true,
		});
		await expect(Exclusions.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('exclusions.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['exclusions.update']);
		const result = await Exclusions.update(
			ctx,
			validInputs['exclusions.update'],
		);
		expect(result).toEqual(validOutputs['exclusions.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/exclusions/{id}',
			ctx.key,
			{
				method: 'PATCH',
				path: {
					id: 'xxx',
				},
				body: {
					title: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.exclusions.update',
			{ operation: 'exclusions.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['exclusions.update'], {
			undocumented_field: true,
		});
		await expect(Exclusions.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('exclusions.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['exclusions.delete']);
		const result = await Exclusions.delete(
			ctx,
			validInputs['exclusions.delete'],
		);
		expect(result).toEqual(validOutputs['exclusions.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/exclusions/{id}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.exclusions.delete',
			{ operation: 'exclusions.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['exclusions.delete'], {
			undocumented_field: true,
		});
		await expect(Exclusions.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('export.v2', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['export.v2']);
		const result = await Export.v2(ctx, validInputs['export.v2']);
		expect(result).toEqual(validOutputs['export.v2']);
		expect(mockedRequest).toHaveBeenCalledWith('/v2/export', ctx.key, {
			method: 'GET',
			query: {
				from: '1704067200',
				to: '1704070800',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.export.v2',
			{ operation: 'export.v2' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['export.v2'], {
			undocumented_field: true,
		});
		await expect(Export.v2(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('indexRateAlert.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['indexRateAlert.get']);
		const result = await IndexRateAlert.get(
			ctx,
			validInputs['indexRateAlert.get'],
		);
		expect(result).toEqual(validOutputs['indexRateAlert.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/index-rate',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.indexRateAlert.get',
			{ operation: 'indexRateAlert.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['indexRateAlert.get'], {
			undocumented_field: true,
		});
		await expect(IndexRateAlert.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('indexRateAlert.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['indexRateAlert.update']);
		const result = await IndexRateAlert.update(
			ctx,
			validInputs['indexRateAlert.update'],
		);
		expect(result).toEqual(validOutputs['indexRateAlert.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/index-rate',
			ctx.key,
			{
				method: 'PUT',
				body: {},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.indexRateAlert.update',
			{ operation: 'indexRateAlert.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['indexRateAlert.update'],
			{ undocumented_field: true },
		);
		await expect(IndexRateAlert.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('investigations.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['investigations.list']);
		const result = await Investigations.list(
			ctx,
			validInputs['investigations.list'],
		);
		expect(result).toEqual(validOutputs['investigations.list']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/ai-history/investigation',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.investigations.list',
			{ operation: 'investigations.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['investigations.list'], {
			undocumented_field: true,
		});
		await expect(Investigations.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('investigations.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['investigations.get']);
		const result = await Investigations.get(
			ctx,
			validInputs['investigations.get'],
		);
		expect(result).toEqual(validOutputs['investigations.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/ai-history/investigation/{investigation_id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					investigation_id: 'xxxxxxxxxxxxxxxxxxxxxxxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.investigations.get',
			{ operation: 'investigations.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['investigations.get'], {
			undocumented_field: true,
		});
		await expect(Investigations.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('keys.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['keys.list']);
		const result = await Keys.list(ctx, validInputs['keys.list']);
		expect(result).toEqual(validOutputs['keys.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/config/keys', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.keys.list',
			{ operation: 'keys.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['keys.list'], {
			undocumented_field: true,
		});
		await expect(Keys.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('keys.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['keys.create']);
		const result = await Keys.create(ctx, validInputs['keys.create']);
		expect(result).toEqual(validOutputs['keys.create']);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/config/keys', ctx.key, {
			method: 'POST',
			query: {
				type: 'ingestion',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.keys.create',
			{ operation: 'keys.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['keys.create'], {
			undocumented_field: true,
		});
		await expect(Keys.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('keys.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['keys.get']);
		const result = await Keys.get(ctx, validInputs['keys.get']);
		expect(result).toEqual(validOutputs['keys.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/keys/{id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.keys.get',
			{ operation: 'keys.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['keys.get'], {
			undocumented_field: true,
		});
		await expect(Keys.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('keys.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['keys.update']);
		const result = await Keys.update(ctx, validInputs['keys.update']);
		expect(result).toEqual(validOutputs['keys.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/keys/{id}',
			ctx.key,
			{
				method: 'PUT',
				path: {
					id: 'xxx',
				},
				body: {},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.keys.update',
			{ operation: 'keys.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['keys.update'], {
			undocumented_field: true,
		});
		await expect(Keys.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('keys.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['keys.delete']);
		const result = await Keys.delete(ctx, validInputs['keys.delete']);
		expect(result).toEqual(validOutputs['keys.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/keys/{id}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.keys.delete',
			{ operation: 'keys.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['keys.delete'], {
			undocumented_field: true,
		});
		await expect(Keys.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('members.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['members.list']);
		const result = await Members.list(ctx, validInputs['members.list']);
		expect(result).toEqual(validOutputs['members.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/config/members', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.members.list',
			{ operation: 'members.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['members.list'], {
			undocumented_field: true,
		});
		await expect(Members.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('members.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['members.create']);
		const result = await Members.create(ctx, validInputs['members.create']);
		expect(result).toEqual(validOutputs['members.create']);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/config/members', ctx.key, {
			method: 'POST',
			body: {
				email: 'operator@invalid.test',
				role: 'admin',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.members.create',
			{ operation: 'members.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['members.create'], {
			undocumented_field: true,
		});
		await expect(Members.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('members.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['members.get']);
		const result = await Members.get(ctx, validInputs['members.get']);
		expect(result).toEqual(validOutputs['members.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/members/{email}',
			ctx.key,
			{
				method: 'GET',
				path: {
					email: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.members.get',
			{ operation: 'members.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['members.get'], {
			undocumented_field: true,
		});
		await expect(Members.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('members.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['members.update']);
		const result = await Members.update(ctx, validInputs['members.update']);
		expect(result).toEqual(validOutputs['members.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/members/{email}',
			ctx.key,
			{
				method: 'PUT',
				path: {
					email: 'xxx',
				},
				body: {},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.members.update',
			{ operation: 'members.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['members.update'], {
			undocumented_field: true,
		});
		await expect(Members.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('members.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['members.delete']);
		const result = await Members.delete(ctx, validInputs['members.delete']);
		expect(result).toEqual(validOutputs['members.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/members/{email}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					email: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.members.delete',
			{ operation: 'members.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['members.delete'], {
			undocumented_field: true,
		});
		await expect(Members.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('parsingTemplates.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['parsingTemplates.list']);
		const result = await ParsingTemplates.list(
			ctx,
			validInputs['parsingTemplates.list'],
		);
		expect(result).toEqual(validOutputs['parsingTemplates.list']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/parsing-template',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.parsingTemplates.list',
			{ operation: 'parsingTemplates.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['parsingTemplates.list'],
			{ undocumented_field: true },
		);
		await expect(ParsingTemplates.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('parsingTemplates.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['parsingTemplates.get']);
		const result = await ParsingTemplates.get(
			ctx,
			validInputs['parsingTemplates.get'],
		);
		expect(result).toEqual(validOutputs['parsingTemplates.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/parsing-template/{templateId}',
			ctx.key,
			{
				method: 'GET',
				path: {
					templateId: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.parsingTemplates.get',
			{ operation: 'parsingTemplates.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['parsingTemplates.get'],
			{ undocumented_field: true },
		);
		await expect(ParsingTemplates.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('roles.permissions', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['roles.permissions']);
		const result = await Roles.permissions(
			ctx,
			validInputs['roles.permissions'],
		);
		expect(result).toEqual(validOutputs['roles.permissions']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/permission', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.roles.permissions',
			{ operation: 'roles.permissions' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['roles.permissions'], {
			undocumented_field: true,
		});
		await expect(Roles.permissions(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('roles.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['roles.list']);
		const result = await Roles.list(ctx, validInputs['roles.list']);
		expect(result).toEqual(validOutputs['roles.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/role', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.roles.list',
			{ operation: 'roles.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['roles.list'], {
			undocumented_field: true,
		});
		await expect(Roles.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('roles.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['roles.create']);
		const result = await Roles.create(ctx, validInputs['roles.create']);
		expect(result).toEqual(validOutputs['roles.create']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/role', ctx.key, {
			method: 'POST',
			body: {
				name: 'xxx',
				roles: [],
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.roles.create',
			{ operation: 'roles.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['roles.create'], {
			undocumented_field: true,
		});
		await expect(Roles.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('roles.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['roles.get']);
		const result = await Roles.get(ctx, validInputs['roles.get']);
		expect(result).toEqual(validOutputs['roles.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/role/{role_id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.roles.get',
			{ operation: 'roles.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['roles.get'], {
			undocumented_field: true,
		});
		await expect(Roles.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('roles.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['roles.update']);
		const result = await Roles.update(ctx, validInputs['roles.update']);
		expect(result).toEqual(validOutputs['roles.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/role/{role_id}',
			ctx.key,
			{
				method: 'PUT',
				path: {
					role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				body: {
					name: 'xxx',
					roles: [],
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.roles.update',
			{ operation: 'roles.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['roles.update'], {
			undocumented_field: true,
		});
		await expect(Roles.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('roles.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['roles.delete']);
		const result = await Roles.delete(ctx, validInputs['roles.delete']);
		expect(result).toEqual(validOutputs['roles.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/role/{role_id}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.roles.delete',
			{ operation: 'roles.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['roles.delete'], {
			undocumented_field: true,
		});
		await expect(Roles.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('roles.users', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['roles.users']);
		const result = await Roles.users(ctx, validInputs['roles.users']);
		expect(result).toEqual(validOutputs['roles.users']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/role/{role_id}/user',
			ctx.key,
			{
				method: 'GET',
				path: {
					role_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.roles.users',
			{ operation: 'roles.users' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['roles.users'], {
			undocumented_field: true,
		});
		await expect(Roles.users(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('screens.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['screens.list']);
		const result = await Screens.list(ctx, validInputs['screens.list']);
		expect(result).toEqual(validOutputs['screens.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/config/screen', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.screens.list',
			{ operation: 'screens.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['screens.list'], {
			undocumented_field: true,
		});
		await expect(Screens.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('screens.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['screens.create']);
		const result = await Screens.create(ctx, validInputs['screens.create']);
		expect(result).toEqual(validOutputs['screens.create']);
		expect(mockedRequest).toHaveBeenCalledWith('/v1/config/screen', ctx.key, {
			method: 'POST',
			body: {
				title: 'xxx',
				ratio: '3:2',
				rotate90Degrees: false,
				background: 'dark',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.screens.create',
			{ operation: 'screens.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['screens.create'], {
			undocumented_field: true,
		});
		await expect(Screens.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('screens.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['screens.get']);
		const result = await Screens.get(ctx, validInputs['screens.get']);
		expect(result).toEqual(validOutputs['screens.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/screen/{id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.screens.get',
			{ operation: 'screens.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['screens.get'], {
			undocumented_field: true,
		});
		await expect(Screens.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('screens.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['screens.delete']);
		const result = await Screens.delete(ctx, validInputs['screens.delete']);
		expect(result).toEqual(validOutputs['screens.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/screen/{id}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.screens.delete',
			{ operation: 'screens.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['screens.delete'], {
			undocumented_field: true,
		});
		await expect(Screens.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('serviceAccounts.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['serviceAccounts.list']);
		const result = await ServiceAccounts.list(
			ctx,
			validInputs['serviceAccounts.list'],
		);
		expect(result).toEqual(validOutputs['serviceAccounts.list']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/service-account',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.serviceAccounts.list',
			{ operation: 'serviceAccounts.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['serviceAccounts.list'],
			{ undocumented_field: true },
		);
		await expect(ServiceAccounts.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('serviceAccounts.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['serviceAccounts.create']);
		const result = await ServiceAccounts.create(
			ctx,
			validInputs['serviceAccounts.create'],
		);
		expect(result).toEqual(validOutputs['serviceAccounts.create']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/service-account',
			ctx.key,
			{
				method: 'POST',
				body: {
					name: 'Synthetic_Resource-1',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.serviceAccounts.create',
			{ operation: 'serviceAccounts.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['serviceAccounts.create'],
			{ undocumented_field: true },
		);
		await expect(ServiceAccounts.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('serviceAccounts.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['serviceAccounts.get']);
		const result = await ServiceAccounts.get(
			ctx,
			validInputs['serviceAccounts.get'],
		);
		expect(result).toEqual(validOutputs['serviceAccounts.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/service-account/{service_account_id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.serviceAccounts.get',
			{ operation: 'serviceAccounts.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['serviceAccounts.get'], {
			undocumented_field: true,
		});
		await expect(ServiceAccounts.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('serviceAccounts.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['serviceAccounts.update']);
		const result = await ServiceAccounts.update(
			ctx,
			validInputs['serviceAccounts.update'],
		);
		expect(result).toEqual(validOutputs['serviceAccounts.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/service-account/{service_account_id}',
			ctx.key,
			{
				method: 'PUT',
				path: {
					service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				body: {
					name: 'Synthetic_Resource-1',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.serviceAccounts.update',
			{ operation: 'serviceAccounts.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['serviceAccounts.update'],
			{ undocumented_field: true },
		);
		await expect(ServiceAccounts.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('serviceAccounts.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['serviceAccounts.delete']);
		const result = await ServiceAccounts.delete(
			ctx,
			validInputs['serviceAccounts.delete'],
		);
		expect(result).toEqual(validOutputs['serviceAccounts.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/service-account/{service_account_id}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.serviceAccounts.delete',
			{ operation: 'serviceAccounts.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['serviceAccounts.delete'],
			{ undocumented_field: true },
		);
		await expect(ServiceAccounts.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('serviceAccounts.roles', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['serviceAccounts.roles']);
		const result = await ServiceAccounts.roles(
			ctx,
			validInputs['serviceAccounts.roles'],
		);
		expect(result).toEqual(validOutputs['serviceAccounts.roles']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/service-account/{service_account_id}/role',
			ctx.key,
			{
				method: 'GET',
				path: {
					service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.serviceAccounts.roles',
			{ operation: 'serviceAccounts.roles' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['serviceAccounts.roles'],
			{ undocumented_field: true },
		);
		await expect(ServiceAccounts.roles(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('serviceAccounts.rotateKey', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['serviceAccounts.rotateKey']);
		const result = await ServiceAccounts.rotateKey(
			ctx,
			validInputs['serviceAccounts.rotateKey'],
		);
		expect(result).toEqual(validOutputs['serviceAccounts.rotateKey']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/service-account/{service_account_id}/rotate',
			ctx.key,
			{
				method: 'PATCH',
				path: {
					service_account_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.serviceAccounts.rotateKey',
			{ operation: 'serviceAccounts.rotateKey' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['serviceAccounts.rotateKey'],
			{ undocumented_field: true },
		);
		await expect(
			ServiceAccounts.rotateKey(ctx, invalidInput),
		).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('suspensions.getStatus', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['suspensions.getStatus']);
		const result = await Suspensions.getStatus(
			ctx,
			validInputs['suspensions.getStatus'],
		);
		expect(result).toEqual(validOutputs['suspensions.getStatus']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/status',
			ctx.key,
			{
				method: 'GET',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.suspensions.getStatus',
			{ operation: 'suspensions.getStatus' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign(
			{},
			validInputs['suspensions.getStatus'],
			{ undocumented_field: true },
		);
		await expect(Suspensions.getStatus(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('suspensions.begin', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['suspensions.begin']);
		const result = await Suspensions.begin(
			ctx,
			validInputs['suspensions.begin'],
		);
		expect(result).toEqual(validOutputs['suspensions.begin']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/suspend',
			ctx.key,
			{
				method: 'POST',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.suspensions.begin',
			{ operation: 'suspensions.begin' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['suspensions.begin'], {
			undocumented_field: true,
		});
		await expect(Suspensions.begin(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('suspensions.confirm', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['suspensions.confirm']);
		const result = await Suspensions.confirm(
			ctx,
			validInputs['suspensions.confirm'],
		);
		expect(result).toEqual(validOutputs['suspensions.confirm']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/suspend/confirm',
			ctx.key,
			{
				method: 'POST',
				body: {
					token: '00000000-0000-4000-8000-000000000001',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.suspensions.confirm',
			{ operation: 'suspensions.confirm' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['suspensions.confirm'], {
			undocumented_field: true,
		});
		await expect(Suspensions.confirm(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('suspensions.resume', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['suspensions.resume']);
		const result = await Suspensions.resume(
			ctx,
			validInputs['suspensions.resume'],
		);
		expect(result).toEqual(validOutputs['suspensions.resume']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v1/config/ingestion/resume',
			ctx.key,
			{
				method: 'POST',
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.suspensions.resume',
			{ operation: 'suspensions.resume' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['suspensions.resume'], {
			undocumented_field: true,
		});
		await expect(Suspensions.resume(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('usage.totals', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['usage.totals']);
		const result = await Usage.totals(ctx, validInputs['usage.totals']);
		expect(result).toEqual(validOutputs['usage.totals']);
		expect(mockedRequest).toHaveBeenCalledWith('/v2/usage', ctx.key, {
			method: 'GET',
			query: {
				from: '2024-01-01T00:00:00.000Z',
				to: '2024-01-01T00:00:00.000Z',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.usage.totals',
			{ operation: 'usage.totals' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['usage.totals'], {
			undocumented_field: true,
		});
		await expect(Usage.totals(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('usage.apps.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['usage.apps.list']);
		const result = await Usage.apps.list(ctx, validInputs['usage.apps.list']);
		expect(result).toEqual(validOutputs['usage.apps.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v2/usage/apps', ctx.key, {
			method: 'GET',
			query: {
				from: '2024-01-01T00:00:00.000Z',
				to: '2024-01-01T00:00:00.000Z',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.usage.apps.list',
			{ operation: 'usage.apps.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['usage.apps.list'], {
			undocumented_field: true,
		});
		await expect(Usage.apps.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('usage.apps.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['usage.apps.get']);
		const result = await Usage.apps.get(ctx, validInputs['usage.apps.get']);
		expect(result).toEqual(validOutputs['usage.apps.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v2/usage/apps/{name}',
			ctx.key,
			{
				method: 'GET',
				path: {
					name: 'xxx',
				},
				query: {
					from: '2024-01-01T00:00:00.000Z',
					to: '2024-01-01T00:00:00.000Z',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.usage.apps.get',
			{ operation: 'usage.apps.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['usage.apps.get'], {
			undocumented_field: true,
		});
		await expect(Usage.apps.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('usage.hosts.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['usage.hosts.list']);
		const result = await Usage.hosts.list(ctx, validInputs['usage.hosts.list']);
		expect(result).toEqual(validOutputs['usage.hosts.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v2/usage/hosts', ctx.key, {
			method: 'GET',
			query: {
				from: '2024-01-01T00:00:00.000Z',
				to: '2024-01-01T00:00:00.000Z',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.usage.hosts.list',
			{ operation: 'usage.hosts.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['usage.hosts.list'], {
			undocumented_field: true,
		});
		await expect(Usage.hosts.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('usage.hosts.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['usage.hosts.get']);
		const result = await Usage.hosts.get(ctx, validInputs['usage.hosts.get']);
		expect(result).toEqual(validOutputs['usage.hosts.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v2/usage/hosts/{name}',
			ctx.key,
			{
				method: 'GET',
				path: {
					name: 'xxx',
				},
				query: {
					from: '2024-01-01T00:00:00.000Z',
					to: '2024-01-01T00:00:00.000Z',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.usage.hosts.get',
			{ operation: 'usage.hosts.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['usage.hosts.get'], {
			undocumented_field: true,
		});
		await expect(Usage.hosts.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('usage.tags.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['usage.tags.list']);
		const result = await Usage.tags.list(ctx, validInputs['usage.tags.list']);
		expect(result).toEqual(validOutputs['usage.tags.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v2/usage/tags', ctx.key, {
			method: 'GET',
			query: {
				from: '2024-01-01T00:00:00.000Z',
				to: '2024-01-01T00:00:00.000Z',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.usage.tags.list',
			{ operation: 'usage.tags.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['usage.tags.list'], {
			undocumented_field: true,
		});
		await expect(Usage.tags.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('usage.tags.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['usage.tags.get']);
		const result = await Usage.tags.get(ctx, validInputs['usage.tags.get']);
		expect(result).toEqual(validOutputs['usage.tags.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v2/usage/tags/{name}',
			ctx.key,
			{
				method: 'GET',
				path: {
					name: 'xxx',
				},
				query: {
					from: '2024-01-01T00:00:00.000Z',
					to: '2024-01-01T00:00:00.000Z',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.usage.tags.get',
			{ operation: 'usage.tags.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['usage.tags.get'], {
			undocumented_field: true,
		});
		await expect(Usage.tags.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.list', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['users.list']);
		const result = await Users.list(ctx, validInputs['users.list']);
		expect(result).toEqual(validOutputs['users.list']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/user', ctx.key, {
			method: 'GET',
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.users.list',
			{ operation: 'users.list' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['users.list'], {
			undocumented_field: true,
		});
		await expect(Users.list(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.create', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['users.create']);
		const result = await Users.create(ctx, validInputs['users.create']);
		expect(result).toEqual(validOutputs['users.create']);
		expect(mockedRequest).toHaveBeenCalledWith('/v3/auth/user', ctx.key, {
			method: 'POST',
			body: {
				email: 'operator@invalid.test',
			},
			delegateAccountId: 'delegate-account-id',
		});
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.users.create',
			{ operation: 'users.create' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['users.create'], {
			undocumented_field: true,
		});
		await expect(Users.create(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.get', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['users.get']);
		const result = await Users.get(ctx, validInputs['users.get']);
		expect(result).toEqual(validOutputs['users.get']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/user/{user_id}',
			ctx.key,
			{
				method: 'GET',
				path: {
					user_id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.users.get',
			{ operation: 'users.get' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['users.get'], {
			undocumented_field: true,
		});
		await expect(Users.get(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.update', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['users.update']);
		const result = await Users.update(ctx, validInputs['users.update']);
		expect(result).toEqual(validOutputs['users.update']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/user/{user_id}',
			ctx.key,
			{
				method: 'PATCH',
				path: {
					user_id: 'xxx',
				},
				body: {},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.users.update',
			{ operation: 'users.update' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['users.update'], {
			undocumented_field: true,
		});
		await expect(Users.update(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.delete', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['users.delete']);
		const result = await Users.delete(ctx, validInputs['users.delete']);
		expect(result).toEqual(validOutputs['users.delete']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/user/{user_id}',
			ctx.key,
			{
				method: 'DELETE',
				path: {
					user_id: 'xxx',
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.users.delete',
			{ operation: 'users.delete' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['users.delete'], {
			undocumented_field: true,
		});
		await expect(Users.delete(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});

describe('users.replaceRoles', () => {
	it('sends the documented request and parses its response', async () => {
		mockedRequest.mockResolvedValue(validOutputs['users.replaceRoles']);
		const result = await Users.replaceRoles(
			ctx,
			validInputs['users.replaceRoles'],
		);
		expect(result).toEqual(validOutputs['users.replaceRoles']);
		expect(mockedRequest).toHaveBeenCalledWith(
			'/v3/auth/user/{user_id}/role',
			ctx.key,
			{
				method: 'PUT',
				path: {
					user_id: 'aaaaaaaaaaaaaaaaaaaaaaaa',
				},
				body: {
					roles: [],
				},
				delegateAccountId: 'delegate-account-id',
			},
		);
		expect(mockedLogEvent).toHaveBeenCalledWith(
			ctx,
			'mezmo.users.replaceRoles',
			{ operation: 'users.replaceRoles' },
			'completed',
		);
		expect(JSON.stringify(mockedLogEvent.mock.calls[0]?.[2])).not.toContain(
			'synthetic-access-token',
		);
	});

	it('rejects undocumented input before making a request', async () => {
		const invalidInput = Object.assign({}, validInputs['users.replaceRoles'], {
			undocumented_field: true,
		});
		await expect(Users.replaceRoles(ctx, invalidInput)).rejects.toThrow();
		expect(mockedRequest).not.toHaveBeenCalled();
		expect(mockedLogEvent).not.toHaveBeenCalled();
	});
});
