import { request } from 'corsair/http';
import { makeIntercomRequest } from './client';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(async () => ({})),
}));

const mockRequest = jest.mocked(request);

describe('makeIntercomRequest body forwarding', () => {
	beforeEach(() => mockRequest.mockClear());

	it.each(['POST', 'PUT', 'PATCH', 'DELETE'] as const)(
		'sends the body on %s',
		async (method) => {
			const body = { id: 'contact-1' };
			await makeIntercomRequest('contacts/contact-1', 'token', {
				method,
				body,
			});

			expect(mockRequest.mock.calls[0]?.[1]).toMatchObject({ method, body });
		},
	);

	it('does not send a body on GET', async () => {
		await makeIntercomRequest('contacts', 'token', {
			method: 'GET',
			body: { a: 1 },
		});

		expect(mockRequest.mock.calls[0]?.[1].body).toBeUndefined();
	});
});
