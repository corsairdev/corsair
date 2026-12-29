import { request } from 'corsair/http';
import { Contacts } from './index';

jest.mock('corsair/core', () => ({
	logEventFromContext: jest.fn().mockResolvedValue(null),
}));

jest.mock('corsair/http', () => ({
	...jest.requireActual('corsair/http'),
	request: jest.fn(async () => ({})),
}));

const mockRequest = jest.mocked(request);
// The endpoints read only the key and the optional tables from the context.
const ctx = { key: 'test-token', db: {} } as never;

// The client forwards a DELETE body, and Intercom documents none for these two
// calls: the ids are in the path.
describe('contact deletes send no body', () => {
	beforeEach(() => mockRequest.mockClear());

	it('contacts.delete', async () => {
		await Contacts.delete(ctx, { id: 'contact-1' });

		const options = mockRequest.mock.calls[0]?.[1];
		expect(options).toMatchObject({
			method: 'DELETE',
			url: 'contacts/contact-1',
		});
		expect(options?.body).toBeUndefined();
	});

	it('contacts.detachFromCompany', async () => {
		await Contacts.detachFromCompany(ctx, {
			contact_id: 'contact-1',
			company_id: 'company-1',
		});

		const options = mockRequest.mock.calls[0]?.[1];
		expect(options).toMatchObject({
			method: 'DELETE',
			url: 'contacts/contact-1/companies/company-1',
		});
		expect(options?.body).toBeUndefined();
	});
});
