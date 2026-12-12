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

	it('sends body on POST/PUT/PATCH/DELETE, never on GET', async () => {
		await makeIntercomRequest('/contacts', 'test-token', {
			method: 'GET',
			body: { id: '123' },
		});
		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({ method: 'GET', body: undefined }),
		);

		jest.clearAllMocks();
		await makeIntercomRequest('/contacts/123', 'test-token', {
			method: 'DELETE',
			body: { id: '123' },
		});
		expect(mockRequest).toHaveBeenCalledWith(
			expect.anything(),
			expect.objectContaining({
				method: 'DELETE',
				body: { id: '123' },
			}),
		);
	});
});
