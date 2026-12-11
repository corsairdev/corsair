import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { withoutRequestData } from './client';
import { guru } from './index';

const username = 'author@example.com';
const token = 'guru-jest-user-token';

function api() {
	return createCorsair({ plugins: [guru({ username, key: token })] }).guru.api;
}
function json(
	body: unknown,
	status = 200,
	headers: Record<string, string> = {},
) {
	return new Response(JSON.stringify(body), {
		status,
		headers: { 'content-type': 'application/json', ...headers },
	});
}

it('uses Basic auth for the documented teams request', async () => {
	const team = [
		{
			status: 'ACTIVE',
			id: 'b6109be3-9b86-4fb3-ae1a-5faa94b4fc97',
			dateCreated: '2025-01-01T00:00:00.000+0000',
			name: 'My Guru Team',
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json(team));
	await expect(api().teams.list({})).resolves.toEqual({
		data: team,
		nextPageToken: null,
	});
	const [url, init] = wire.mock.calls[0] ?? [];
	expect(url).toBe('https://api.getguru.com/api/v1/teams');
	expect(init?.method).toBe('GET');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		`Basic ${Buffer.from(`${username}:${token}`).toString('base64')}`,
	);
});

it('follows the Guru next-page Link with its opaque token', async () => {
	const first = [
		{
			id: '64753163-9817-4500-9651-96177c32e3d1',
			preferredPhrase: 'My New Card',
		},
	];
	const pageToken = 'xsfwsgsgi248rhfn2oir987kjowidjf9w87et9w8etwt';
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json(first, 200, {
				Link: `< https://api.getguru.com/api/v1/search/query?token=${pageToken} >; rel="next-page"`,
			}),
		)
		.mockResolvedValueOnce(json([]));
	const source = api();
	const result = await source.cards.search({});
	expect(result).toEqual({ data: first, nextPageToken: pageToken });
	if (!('nextPageToken' in result) || !result.nextPageToken)
		throw new Error('Missing Guru continuation');
	await expect(
		source.cards.search({ token: result.nextPageToken }),
	).resolves.toEqual({ data: [], nextPageToken: null });
	expect(wire.mock.calls[0]?.[0]).toBe(
		'https://api.getguru.com/api/v1/search/query',
	);
	expect(wire.mock.calls[1]?.[0]).toBe(
		`https://api.getguru.com/api/v1/search/query?token=${pageToken}`,
	);
});

it('sends preferredPhrase as the title field when creating a card', async () => {
	const body = {
		preferredPhrase: 'My New Card',
		content: "Here's some **awesome content**",
		shareStatus: 'TEAM' as const,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ id: '64753163-9817-4500-9651-96177c32e3d1', ...body }),
		);
	await expect(api().cards.create(body)).resolves.toMatchObject({
		id: '64753163-9817-4500-9651-96177c32e3d1',
	});
	const [url, init] = wire.mock.calls[0] ?? [];
	expect(url).toBe('https://api.getguru.com/api/v1/cards/extended');
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual(body);
});

it('deletes a card at its resource URL and reports the 204 status', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(
		api().cards.delete({ cardId: '64753163-9817-4500-9651-96177c32e3d1' }),
	).resolves.toEqual({ success: true, status: 204 });
	expect(wire.mock.calls[0]?.[0]).toBe(
		'https://api.getguru.com/api/v1/cards/64753163-9817-4500-9651-96177c32e3d1',
	);
	expect(wire.mock.calls[0]?.[1]?.method).toBe('DELETE');
});

it.each(['', ' ', '-'])(
	'keeps the Guru 400 reason with an empty or punctuation-only value (%j)',
	async (input) => {
		const statusText = 'Invalid/Incomplete Request';
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 400, statusText }));
		const issue = await api()
			.cards.create({ preferredPhrase: 'My New Card', content: input })
			.catch((error: unknown) => error);
		expect(issue).toMatchObject({
			status: 400,
			message: `Guru 400: ${statusText}`,
		});
		const error = new ApiError(
			{
				url: '/api/v1/cards/extended',
				method: 'POST',
				body: { authorization: input },
			},
			{
				url: 'https://api.getguru.com/api/v1/cards/extended',
				ok: false,
				status: 400,
				statusText,
				body: null,
			},
			'Invalid request',
		);
		expect(
			withoutRequestData(error, token, 'https://api.getguru.com').message,
		).toBe(`Guru 400: ${statusText}`);
	},
);

it('rejects undocumented nested fields before writing a card', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	const collection = { name: 'Engineering', typo: true };
	await expect(
		api().cards.create({
			preferredPhrase: 'My New Card',
			content: '<p>Onboarding</p>',
			collection,
		}),
	).rejects.toThrow(/collection:.*unknown field/);
	expect(wire).not.toHaveBeenCalled();
});

it('preserves success with a masked raw response after a card write', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		json(
			[
				{
					token: 'mock-token',
					url: 'https://app.getguru.com/download?token=mock-token',
				},
			],
			201,
		),
	);
	await expect(
		api().cards.create({
			preferredPhrase: 'My New Card',
			content: '<p>Onboarding</p>',
		}),
	).resolves.toEqual({
		success: true,
		status: 201,
		body: [{ url: '[REDACTED]' }],
	});
});

it('uses the returned thread and turn IDs to poll a pending answer', async () => {
	const pending = {
		chatThreadId: '205aa72d-e884-4142-b977-884980354a15',
		turnId: '9bdcf221-7b40-455d-94dd-f3903ea1c551',
		status: 'PENDING',
	};
	const complete = {
		...pending,
		status: 'COMPLETE',
		answerId: '4b085b98-0fd3-453f-90bf-fd50dcb90e08',
		answer: 'Refunds are processed within 30 days of purchase...',
		classification: 'ANSWERED',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(json(pending, 202))
		.mockResolvedValueOnce(json(complete));
	const source = api();
	await expect(
		source.questions.ask({ question: 'What is our refund policy?' }),
	).resolves.toMatchObject(pending);
	await expect(
		source.questions.getResult({
			threadId: pending.chatThreadId,
			turnId: pending.turnId,
		}),
	).resolves.toMatchObject(complete);
	expect(wire.mock.calls[0]?.[0]).toBe(
		'https://api.getguru.com/api/v1/chat/ask-async',
	);
	expect(wire.mock.calls[0]?.[1]?.method).toBe('POST');
	expect(wire.mock.calls[0]?.[1]?.body).toBe(
		'{"question":"What is our refund policy?"}',
	);
	expect(wire.mock.calls[1]?.[0]).toBe(
		'https://api.getguru.com/api/v1/chat/ask-async/205aa72d-e884-4142-b977-884980354a15/9bdcf221-7b40-455d-94dd-f3903ea1c551',
	);
	expect(wire.mock.calls[1]?.[1]?.method).toBe('GET');
});

it('returns PDF bytes from the folder export', async () => {
	const bytes = Buffer.from('%PDF-1.7\n');
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(bytes, { headers: { 'content-type': 'application/pdf' } }),
		);
	await expect(
		api().folders.exportPdf({
			folderId: '0d765ec1-72c8-4443-970a-459faa3e5aa2',
		}),
	).resolves.toMatchObject({
		contentType: 'application/pdf',
		contentBase64: bytes.toString('base64'),
	});
	expect(wire.mock.calls[0]?.[0]).toBe(
		'https://api.getguru.com/api/v1/folders/0d765ec1-72c8-4443-970a-459faa3e5aa2/pdf',
	);
});

it('surfaces a gateway 429 and its Retry-After without waiting 180 seconds', async () => {
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			json({ message: 'Too Many Requests' }, 429, { 'Retry-After': '180' }),
		);
	const start = Date.now();
	await expect(api().teams.list({})).rejects.toMatchObject({
		status: 429,
		retryAfter: 180_000,
	});
	expect(wire).toHaveBeenCalledTimes(1);
	expect(Date.now() - start).toBeLessThan(process.env.CI ? 10_000 : 2_000);
});
