import { makeAuthenticatedGmailRequest } from '../client';
import { get } from './messages';

jest.mock('../client', () => ({ makeAuthenticatedGmailRequest: jest.fn() }));
jest.mock('corsair/core', () => ({ logEventFromContext: jest.fn() }));

const request = jest.mocked(makeAuthenticatedGmailRequest);

const fullMessage = {
	id: 'm1',
	payload: {
		mimeType: 'text/plain',
		headers: [{ name: 'Subject', value: 'Hi' }],
		body: { data: Buffer.from('hello body').toString('base64url') },
	},
};
const headersOnly = {
	id: 'm1',
	payload: { headers: [{ name: 'Subject', value: 'Hi' }] },
};

const stored = {
	id: 'm1',
	subject: 'Hi',
	body: 'hello body',
	labelIds: ['INBOX', 'UNREAD'],
	snippet: 'old',
};

function setup(isStored: boolean) {
	const messages = {
		findByEntityId: jest.fn(async () => (isStored ? { data: stored } : null)),
		upsertByEntityId: jest.fn(),
	};
	return { messages, ctx: { db: { messages } } as never };
}

describe('messages.get write-through', () => {
	it.each([
		['metadata', headersOnly],
		['minimal', headersOnly],
		['raw', { id: 'm1', raw: 'abc', labelIds: ['INBOX'], snippet: 'new' }],
	] as const)(
		'%s get keeps the stored body and refreshes labels',
		async (format, response) => {
			request.mockResolvedValueOnce({
				...response,
				labelIds: ['INBOX'],
				snippet: 'new',
			} as never);
			const { messages, ctx } = setup(true);
			await get(ctx, { id: 'm1', format });
			expect(messages.upsertByEntityId).toHaveBeenCalledWith(
				'm1',
				expect.objectContaining({
					body: 'hello body',
					labelIds: ['INBOX'],
					snippet: 'new',
				}),
			);
		},
	);

	it('metadata get inserts a message that is not stored yet', async () => {
		request.mockResolvedValueOnce(headersOnly as never);
		const { messages, ctx } = setup(false);
		await get(ctx, { id: 'm1', format: 'metadata' });
		expect(messages.upsertByEntityId).toHaveBeenCalledTimes(1);
	});

	it.each([undefined, 'full'] as const)(
		'%s get still replaces a stored row',
		async (format) => {
			request.mockResolvedValueOnce(fullMessage as never);
			const { messages, ctx } = setup(true);
			await get(ctx, { id: 'm1', format });
			expect(messages.upsertByEntityId).toHaveBeenCalledWith(
				'm1',
				expect.objectContaining({ body: 'hello body' }),
			);
		},
	);
});
