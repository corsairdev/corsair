import { request } from 'corsair/http';
import { makeOuraRequest } from './client';

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn().mockResolvedValue({}),
}));

const mockRequest = request as jest.MockedFunction<typeof request>;

const headersOf = () =>
	mockRequest.mock.calls[0]![0].HEADERS as Record<string, string>;

beforeEach(() => mockRequest.mockClear());

describe('makeOuraRequest headers', () => {
	it('sends the token as a bearer token', async () => {
		await makeOuraRequest('usercollection/personal_info', 'token');
		expect(headersOf().Authorization).toBe('Bearer token');
	});

	it('sends a User-Agent, which Oura requires', async () => {
		await makeOuraRequest('usercollection/personal_info', 'token');
		expect(headersOf()['User-Agent']).toBe('Corsair Oura integration');
	});
});
