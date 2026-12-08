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

function setup(stored: boolean) {
	const messages = {
		existsByEntityId: jest.fn(async () => stored),
		upsertByEntityId: jest.fn(),
	};
	return { messages, ctx: { db: { messages } } as never };
}

describe('messages.get write-through', () => {
	it.each(['metadata', 'minimal'] as const)(
		'%s get leaves a stored row intact',
		async (format) => {
			request.mockResolvedValueOnce(headersOnly as never);
			const { messages, ctx } = setup(true);
			await get(ctx, { id: 'm1', format });
			expect(messages.upsertByEntityId).not.toHaveBeenCalled();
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
