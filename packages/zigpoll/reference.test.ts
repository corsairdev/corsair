import { createCorsair } from 'corsair/core';
import fixtures from './fixtures.json';
import { zigpoll, zigpollEndpointSchemas } from './index';
import { cleanVendorOutput, errorRedactor } from './privacy';

const key = 'zigpoll-unit-only';
const api = () => createCorsair({ plugins: [zigpoll({ key })] }).zigpoll.api;

it.each(fixtures)(
	'parses the published $name example and sends the documented request',
	async (fixture) => {
		const name = fixture.name as keyof typeof zigpollEndpointSchemas;
		expect(
			zigpollEndpointSchemas[name].input.safeParse(fixture.args).success,
		).toBe(true);
		expect(
			zigpollEndpointSchemas[name].output.safeParse(fixture.reply).success,
		).toBe(true);
		jest.mocked(fetch).mockResolvedValueOnce(Response.json(fixture.reply));
		const [group, action] = name.split('.') as [string, string];
		const invoke = (
			api() as unknown as Record<
				string,
				Record<string, (args: unknown) => Promise<unknown>>
			>
		)[group]?.[action];
		const result = await invoke?.(fixture.args);
		expect(result).toBeDefined();
		const call = jest.mocked(fetch).mock.lastCall;
		expect(String(call?.[0])).toBe(fixture.url);
		expect(call?.[1]).toMatchObject({
			method: fixture.method,
			redirect: 'manual',
		});
		const headers = new Headers(call?.[1]?.headers);
		expect(headers.get('Authorization')).toBe(key);
		if (fixture.body === null) expect(call?.[1]?.body).toBeUndefined();
		else expect(JSON.parse(String(call?.[1]?.body))).toEqual(fixture.body);
	},
);

it('uses the exploded filter and cursor, and keeps distinct response and answer counts', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ data: [{ _id: 'response-next', response: 'Blue' }] }),
		);
	const result = await api().responses.list({
		pollId: 'poll-first',
		startCursor: 'response-last',
		order: 'oldest',
		limit: 25,
	});
	expect(result).toEqual({
		data: [{ _id: 'response-next', response: 'Blue' }],
	});
	const url = new URL(String(jest.mocked(fetch).mock.lastCall?.[0]));
	expect(Object.fromEntries(url.searchParams)).toEqual({
		pollId: 'poll-first',
		startCursor: 'response-last',
		order: 'oldest',
		limit: '25',
	});
	await expect(
		api().responses.list({ accountId: 'a', pollId: 'b' }),
	).rejects.toThrow('exactly one');
});

it('keeps the documented plan error and sends a charged invitation only once on a server error', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json(
			{
				error:
					"This account's plan does not include API access. Please upgrade to the Premium plan or higher.",
			},
			{ status: 403 },
		),
	);
	await expect(api().accounts.list({})).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining('Premium plan or higher'),
	});
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json(
				{ error: 'Unable to send to survey-recipient@example.com' },
				{ status: 500 },
			),
		);
	await expect(
		api().invitations.sendEmail({
			body: {
				pollId: 'poll-first',
				recipients: ['survey-recipient@example.com'],
			},
		}),
	).rejects.toMatchObject({
		status: 500,
		message: expect.stringContaining('Unable to send to [REDACTED]'),
	});
	expect(fetch).toHaveBeenCalledTimes(2);
});

it('accepts draft question previews without a survey and rejects unstaged missing survey IDs', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(
			Response.json({ _id: 'preview', title: 'How did delivery go?' }),
		);
	await expect(
		api().questions.create({
			body: { type: 'question', dryRun: true, title: 'How did delivery go?' },
		}),
	).resolves.toMatchObject({ _id: 'preview' });
	await expect(
		api().questions.create({ body: { type: 'question' } }),
	).rejects.toThrow('pollId is required');
});

it('creates an authenticated webhook without disclosing the one-time signing secret', async () => {
	const signingSecret = 'test-only-secret';
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			data: { key: 'hook-id', pollId: 'poll-first', signingSecret },
		}),
	);
	const result = await api().webhookSubscriptions.create({
		body: { pollId: 'poll-first', endpoint: 'https://example.com/hooks' },
	});
	expect(result).toEqual({ data: { key: 'hook-id', pollId: 'poll-first' } });
});

it('keeps the email value when a caller explicitly requests the survey email export', async () => {
	jest.mocked(fetch).mockResolvedValueOnce(
		Response.json({
			data: [
				{
					_id: 'email-1',
					email: 'response@example.com',
					ipAddress: '192.0.2.1',
				},
			],
		}),
	);
	await expect(api().emails.list({ pollId: 'poll-first' })).resolves.toEqual({
		data: [{ _id: 'email-1', email: 'response@example.com' }],
	});
});

it('redacts numeric and punctuation-only secrets from vendor text and numeric echoes', () => {
	const scrub = errorRedactor(['87654'], {
		options: { PIN: 63214, password: '!?%', limit: 42 },
	});
	expect(scrub('87654 63214 !?% %21%3F%25 42')).toBe(
		'[REDACTED] [REDACTED] [REDACTED] [REDACTED] 42',
	);
	expect(scrub('echo=' + encodeURIComponent('!?%'))).toBe('echo=[REDACTED]');
	expect(cleanVendorOutput({ result: 87654, count: 42 }, ['87654'])).toEqual({
		result: '[REDACTED]',
		count: 42,
	});
});

it('redacts the complete submitted text before rewriting URLs', () => {
	const value =
		'Appointment request for Test Person https://example.com/?token=opaque';
	const scrub = errorRedactor([], { content: value });
	expect(scrub('Invalid text: ' + value)).toBe('Invalid text: [REDACTED]');
	expect(scrub('See https://example.com/?token=opaque')).toBe(
		'See https://example.com/?token=[REDACTED]',
	);
});

it('preserves query credential redaction when a submitted field matches the parameter name', () => {
	const ambiguous = errorRedactor([], { description: 'token' });
	expect(ambiguous('See https://example.com/?token=secret-value')).toBe(
		'See https://example.com/?[REDACTED]=[REDACTED]',
	);
	const encoded = errorRedactor(['!?%'], {});
	expect(encoded('Reflected %21%3f%25')).toBe('Reflected [REDACTED]');
});

it('sends matrix limits and the documented field-removal sentinel', async () => {
	jest
		.mocked(fetch)
		.mockResolvedValueOnce(Response.json({ _id: 'slide-42' }))
		.mockResolvedValueOnce(Response.json({ _id: 'slide-42' }));
	const body = {
		pollId: 'poll-42',
		type: 'matrix' as const,
		settings: { matrixType: 'multiple' },
		responseLimit: 2,
		responseLimitType: 'exactly' as const,
	};
	await api().questions.create({ body });
	expect(
		JSON.parse(String(jest.mocked(fetch).mock.lastCall?.[1]?.body)),
	).toEqual(body);
	const patch = { slideId: 'slide-42', subtitle: -1 as const };
	await api().questions.update({ body: patch });
	expect(
		JSON.parse(String(jest.mocked(fetch).mock.lastCall?.[1]?.body)),
	).toEqual(patch);
});

it('masks caller-owned settings map keys in errors before reaching the vendor', async () => {
	await expect(
		api().surveys.create({
			body: {
				accountId: 'account-1',
				title: 'Test survey',
				displaySettings: { 'test@example.com': undefined } as never,
			},
		}),
	).rejects.toThrow('displaySettings.*');
	expect(fetch).not.toHaveBeenCalled();
});
