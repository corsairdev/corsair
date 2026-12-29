import { request } from 'corsair/http';
import { IntercomAPIError, makeIntercomRequest } from './client';

jest.mock('corsair/http', () => {
	const original = jest.requireActual('corsair/http');
	return {
		...original,
		request: jest.fn(),
	};
});

const mockRequest = jest.mocked(request);

describe('Intercom API client', () => {
	beforeEach(() => {
		jest.clearAllMocks();
		mockRequest.mockResolvedValue({ ok: true });
	});

	it('forwards body on DELETE, POST, PUT, and PATCH, and drops body on GET', async () => {
		await makeIntercomRequest('/contacts/123', 'token', {
			method: 'GET',
			body: { reason: 'cleanup' },
		});
		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ method: 'GET', body: undefined }),
		);

		for (const method of ['POST', 'PUT', 'PATCH', 'DELETE'] as const) {
			jest.clearAllMocks();
			await makeIntercomRequest('/contacts/123', 'token', {
				method,
				body: { reason: 'cleanup' },
			});
			expect(mockRequest).toHaveBeenCalledWith(
				expect.anything(),
				expect.objectContaining({
					method,
					body: { reason: 'cleanup' },
				}),
			);
		}
	});

	it('wraps errors in IntercomAPIError', async () => {
		mockRequest.mockRejectedValueOnce(new Error('boom'));
		await expect(makeIntercomRequest('/contacts/123', 'token')).rejects.toThrow(
			IntercomAPIError,
		);
	});
});
