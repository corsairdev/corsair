import { FigmaAPIError, makeFigmaRequest } from '../client';
import { extractPrototypeInteractions } from './design-tools';

jest.mock('corsair/core', () => {
	const original = jest.requireActual('corsair/core');
	return {
		...original,
		logEventFromContext: jest.fn().mockResolvedValue(undefined),
	};
});

jest.mock('../client', () => {
	const original = jest.requireActual('../client');
	return {
		...original,
		makeFigmaRequest: jest.fn(),
	};
});

const mockRequest = jest.mocked(makeFigmaRequest);

// `as never`: extractPrototypeInteractions reads ctx.key and
// ctx.options.authType, and passes ctx to the mocked logEventFromContext.
const ctx = { key: 'token', options: { authType: 'oauth_2' } } as never;

describe('figma designTools.extractPrototypeInteractions', () => {
	beforeEach(() => {
		mockRequest.mockReset();
	});

	it('lets a refused token through so core can refresh it and retry', async () => {
		mockRequest.mockRejectedValue(new FigmaAPIError('Invalid token', 401));

		await expect(
			extractPrototypeInteractions(ctx, { file_key: 'file-1' }),
		).rejects.toMatchObject({ status: 401 });
	});

	it('still answers with empty results when Figma fails another way', async () => {
		mockRequest.mockRejectedValue(new FigmaAPIError('Server error', 500));
		const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

		await expect(
			extractPrototypeInteractions(ctx, { file_key: 'file-1' }),
		).resolves.toMatchObject({ interactions: [], flows: [] });

		warn.mockRestore();
	});
});
