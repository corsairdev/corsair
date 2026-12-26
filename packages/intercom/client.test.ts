import { request } from 'corsair/http';
import { makeIntercomRequest } from './client';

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

	it('forwards body on DELETE and drops body on GET', async () => {
		await makeIntercomRequest('/contacts/123', 'token', {
			method: 'GET',
			body: { reason: 'cleanup' },
		});
		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ method: 'GET', body: undefined }),
		);

		jest.clearAllMocks();
		await makeIntercomRequest('/contacts/123', 'token', {
			method: 'DELETE',
			body: { reason: 'cleanup' },
		});
		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				method: 'DELETE',
				body: { reason: 'cleanup' },
			}),
		);
	});
});
