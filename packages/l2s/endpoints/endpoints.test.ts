import { AuthMissingError, logEventFromContext } from 'corsair/core';
import { makeL2sRequest } from '../client';
import type { L2sContext } from '../index';
import { get, list, shorten } from './urls';
import { settings } from './user';

jest.mock('../client', () => {
	const actual = jest.requireActual('../client');
	return { ...actual, makeL2sRequest: jest.fn() };
});

jest.mock('corsair/core', () => {
	const actual = jest.requireActual('corsair/core');
	return {
		...actual,
		logEventFromContext: jest.fn().mockResolvedValue(null),
	};
});

const mockRequest = makeL2sRequest as jest.MockedFunction<
	typeof makeL2sRequest
>;
const mockLog = logEventFromContext as jest.MockedFunction<
	typeof logEventFromContext
>;

const SUCCESS = {
	ok: true as const,
	response: {
		message: 'Operation successful',
		data: { id: 'link-1' },
	},
};

function makeCtx(overrides: Partial<L2sContext> = {}): L2sContext {
	return {
		key: 'test-key',
		options: {},
		...overrides,
	} as never;
}

beforeEach(() => {
	mockRequest.mockReset();
	mockLog.mockClear();
});

describe('urls.shorten', () => {
	it('throws AuthMissingError when no key is on the context', async () => {
		await expect(
			shorten(makeCtx({ key: undefined }), { url: 'https://example.com' }),
		).rejects.toBeInstanceOf(AuthMissingError);
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('posts the destination and optional alias without logging the URL', async () => {
		mockRequest.mockResolvedValue(SUCCESS);

		const result = await shorten(makeCtx(), {
			url: 'https://example.com/very/long',
			customKey: 'hello',
			tags: ['news'],
		});

		expect(mockRequest).toHaveBeenCalledWith('/url', 'test-key', {
			method: 'POST',
			body: {
				url: 'https://example.com/very/long',
				customKey: 'hello',
				tags: ['news'],
			},
		});
		expect(result.ok).toBe(true);
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'l2s.urls.shorten',
			{},
			'completed',
		);
	});

	it('rejects a destination that is not a URL', async () => {
		await expect(shorten(makeCtx(), { url: 'not a url' })).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});
});

describe('urls.get', () => {
	it('encodes the id into the path', async () => {
		mockRequest.mockResolvedValue(SUCCESS);

		await get(makeCtx(), { id: 'abc/def' });

		expect(mockRequest).toHaveBeenCalledWith('/url/abc%2Fdef', 'test-key');
	});
});

describe('urls.list', () => {
	it('sends page and page_size when pagination is requested', async () => {
		mockRequest.mockResolvedValue(SUCCESS);

		await list(makeCtx(), { page: 2, pageSize: 20 });

		expect(mockRequest).toHaveBeenCalledWith('/url', 'test-key', {
			query: { page: 2, page_size: 20 },
		});
	});
});

describe('user.settings', () => {
	it('reads settings and does not log the response body', async () => {
		mockRequest.mockResolvedValue(SUCCESS);

		const result = await settings(makeCtx(), {});

		expect(mockRequest).toHaveBeenCalledWith('/user/setting', 'test-key');
		expect(result.response?.data).toEqual({ id: 'link-1' });
		expect(mockLog).toHaveBeenCalledWith(
			expect.anything(),
			'l2s.user.settings',
			{},
			'completed',
		);
	});
});
