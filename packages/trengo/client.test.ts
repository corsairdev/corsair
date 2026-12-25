import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { trengo } from './index';

const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const { api } = createCorsair({
	plugins: [trengo({ key: 'fixture-token', permissions: { mode: 'open' } })],
}).trengo;
const body = () => JSON.parse(String(mock.mock.calls[0]![1]!.body));

test('reports a wrong key as a failed sign-in', async () => {
	// What https://app.trengo.com/api/v2/reporting/users answers without a key: 401 and no body.
	mock.mockResolvedValueOnce(
		new Response('', { status: 401, headers: { 'Content-Type': 'text/html' } }),
	);
	const error = await api.users.list({ take: 1 }).catch((e: Error) => e);
	expect(error).toBeInstanceOf(ApiError);
	expect(error).toMatchObject({ status: 401 });
	expect(String(error)).toContain('the API key was not accepted');
});

test('names the fields that were refused, without their text', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ message: 'private', errors: { channel_id: ['private'] } },
			{ status: 422 },
		),
	);
	const error = await api.tickets
		.create({ channel_id: 1, contact_id: 2 })
		.catch((e: Error) => e);
	expect(String(error)).toContain('Check channel_id');
	expect(String(error)).not.toContain('private');
});

test('a message and a note always say which one they are', async () => {
	const answer = { message: { id: 1, message: 'Hello', ticket: { id: 1 } } };
	mock.mockResolvedValueOnce(Response.json(answer));
	await api.messages.send({ ticket_id: 1, message: 'Hello' });
	expect(body()).toEqual({ message: 'Hello', internal_note: false });
	mock.mockClear().mockResolvedValueOnce(Response.json(answer));
	await api.messages.addNote({ ticket_id: 1, message: 'Hello' });
	expect(body()).toEqual({ message: 'Hello', internal_note: true });
	mock.mockClear();
	// The caller cannot turn a note into a message.
	await expect(
		api.messages.addNote({
			ticket_id: 1,
			message: 'Hello',
			internal_note: false,
		} as never),
	).rejects.toThrow('internal_note');
	expect(mock).not.toHaveBeenCalled();
});

test('sends no key to the host of the journeys', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ status: 200, message: 'Run aborted successfully' }),
	);
	await api.journeys.abortRun({ journey_id: 'a', journey_run_id: 'b' });
	const [address, init] = mock.mock.calls[0]!;
	expect(String(address)).toBe(
		'https://api.workflows.trengo.com/capture/a/runs/b/abort',
	);
	expect(JSON.stringify(init)).not.toContain('fixture-token');
});

test('leaves the password of a voice channel out', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ data: [{ id: 1, title: 'Main', password: 'private' }] }),
	);
	const reply = await api.channels.listVoice({});
	expect(JSON.stringify(reply)).toBe('{"data":[{"id":1,"title":"Main"}]}');
});

test('refuses choices that do not fit together', async () => {
	// Calls of different operations in one list.
	const bad: Promise<unknown>[] = [
		api.tickets.assign({ ticket_id: 1, type: 'user' }),
		api.tickets.assign({ ticket_id: 1, type: 'team', user_id: 1 }),
		api.tickets.assign({ ticket_id: 1, type: 'user', user_id: 1, team_id: 1 }),
		api.whatsapp.sendTemplate({ hsm_id: 1 }),
		api.whatsapp.sendTemplate({
			hsm_id: 1,
			ticket_id: 1,
			recipient_phone_number: '+31620000000',
		}),
		api.boards.updateCard({ boardId: 1, cardId: 1 }),
		api.contacts.update({ id: 1 }),
		api.whatsapp.createTemplate({
			title: 'a',
			slug: 'a',
			channel_id: 1,
			language: 'en',
			category: 'UTILITY',
		}),
		api.reports.listAgents({ start_date: '2027-06-01T00:00:00Z' }),
		api.reports.listAgents({
			start_date: '2027-02-30T00:00:00Z',
			end_date: '2027-03-01T00:00:00Z',
		}),
		// An empty list would go out as no filter.
		api.tickets.list({ labels: [] }),
	];
	for (const call of bad) await expect(call).rejects.toThrow('Invalid Trengo');
	expect(mock).not.toHaveBeenCalled();
});
