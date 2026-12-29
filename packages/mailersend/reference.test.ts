import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { mailersendErrorMessage, mailersendRetryWaitMs } from './client';
import { errorHandlers } from './error-handlers';
import {
	createMailerSendOperation,
	mailersend,
	mailersendEndpointSchemas,
} from './index';

// Literal requests and responses from MailerSend's API reference
// (developers.mailersend.com/llms-full.txt: "Send an email", "Send bulk
// emails", "Get a list of emails", "Rate limits", "Daily quota", the 422
// validation example), independent of the generated route table.
const originalFetch = global.fetch;
afterEach(() => {
	global.fetch = originalFetch;
});

const key = 'fixture-api-key';

type Call = { url: string; method?: string; headers: Headers; body?: string };
function record(response: (call: Call) => Response) {
	const calls: Call[] = [];
	global.fetch = jest.fn(async (input, init) => {
		const call = {
			url: String(input),
			method: init?.method,
			headers: new Headers(init?.headers),
			body: init?.body === undefined ? undefined : String(init.body),
		};
		calls.push(call);
		return response(call);
	});
	return calls;
}

const api = () =>
	createCorsair({ plugins: [mailersend({ key })] }).mailersend.api;

const failure = async (promise: Promise<unknown>) =>
	promise.then(
		() => undefined,
		(reason: Error) => reason,
	);

// The "Send an email" request body example.
const email = {
	from: { email: 'hello@mailersend.com', name: 'MailerSend' },
	to: [{ email: 'john@mailersend.com', name: 'John Mailer' }],
	subject: 'Hello from {{company}}!',
	text: 'This is just a friendly hello from your friends at {{company}}.',
	html: '<b>This is just a friendly hello from your friends at {{company}}.</b>',
	personalization: [
		{ email: 'john@mailersend.com', data: { company: 'MailerSend' } },
	],
};

const accepted = (headers: Record<string, string> = {}) =>
	new Response(null, {
		status: 202,
		headers: { 'x-message-id': '5e42957d51f1d94a1070a733', ...headers },
	});

describe('MailerSend requests', () => {
	it('sends the docs example and returns the message id from x-message-id', async () => {
		const calls = record(() => accepted());
		await expect(api().emails.send(email)).resolves.toEqual({
			success: true,
			message_id: '5e42957d51f1d94a1070a733',
		});
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('POST');
		expect(calls[0]?.url).toBe('https://api.mailersend.com/v1/email');
		expect(calls[0]?.headers.get('authorization')).toBe(`Bearer ${key}`);
		expect(calls[0]?.headers.get('content-type')).toBe('application/json');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual(email);
	});

	it('keeps the suppression warning and x-send-paused of a 202', async () => {
		// "Validation warning — some suppressed": 202 with a JSON body.
		const warning = {
			message: 'There are some warnings for your request.',
			warnings: [
				{
					type: 'SOME_SUPPRESSED',
					warning: 'Some of the recipients have been suppressed.',
					recipients: [
						{
							email: 'suppressed@recipient.com',
							name: 'Suppressed Recipient',
							reasons: ['blocklisted'],
						},
					],
				},
			],
		};
		record(
			() =>
				new Response(JSON.stringify(warning), {
					status: 202,
					headers: {
						'content-type': 'application/json',
						'x-message-id': '5e42957d51f1d94a1070a733',
						'x-send-paused': 'true',
					},
				}),
		);
		await expect(api().emails.send(email)).resolves.toEqual({
			...warning,
			success: true,
			message_id: '5e42957d51f1d94a1070a733',
			send_paused: true,
		});
	});

	it('refuses a 202 whose body is JSON but not an object', async () => {
		record(
			() =>
				new Response('[]', {
					status: 202,
					headers: {
						'content-type': 'application/json',
						'x-message-id': '5e42957d51f1d94a1070a733',
					},
				}),
		);
		await expect(api().emails.send(email)).rejects.toThrow(
			'MailerSend answered POST /email with a body that is not a JSON object; nothing confirms it was queued',
		);
	});

	it('returns the SMS id from X-SMS-Message-Id', async () => {
		const calls = record(
			() =>
				new Response(null, {
					status: 202,
					headers: {
						'Content-Type': 'text/plain; charset=utf-8',
						'X-SMS-Message-Id': '5e42957d51f1d94a1070a733',
						'X-SMS-Send-Paused': 'true',
					},
				}),
		);
		await expect(
			api().sms.send({
				from: '+18332647501',
				to: ['+12025550123'],
				text: 'This is just a friendly hello',
			}),
		).resolves.toEqual({
			success: true,
			sms_message_id: '5e42957d51f1d94a1070a733',
			send_paused: true,
		});
		expect(calls[0]?.url).toBe('https://api.mailersend.com/v1/sms');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			from: '+18332647501',
			to: ['+12025550123'],
			text: 'This is just a friendly hello',
		});
	});

	it('sends bulk emails as a bare array of email objects', async () => {
		const calls = record(() =>
			Response.json(
				{
					message: 'The bulk email is being processed.',
					bulk_email_id: '614470d1588b866d0454f3e2',
				},
				{ status: 202 },
			),
		);
		await expect(
			api().bulkEmails.send({ emails: [email, { ...email, subject: 'Hi' }] }),
		).resolves.toMatchObject({ bulk_email_id: '614470d1588b866d0454f3e2' });
		expect(calls[0]?.url).toBe('https://api.mailersend.com/v1/bulk-email');
		const body = JSON.parse(calls[0]?.body ?? '{}');
		expect(Array.isArray(body)).toBe(true);
		expect(body).toEqual([email, { ...email, subject: 'Hi' }]);
	});

	it('refuses more than 500 bulk emails before sending', async () => {
		const calls = record(() => Response.json({}, { status: 202 }));
		await expect(
			api().bulkEmails.send({
				emails: Array.from({ length: 501 }, () => email),
			}),
		).rejects.toThrow();
		expect(calls).toHaveLength(0);
	});

	it("takes a template's empty variables as MailerSend sends them: []", async () => {
		// The live run's templates.create answer (trimmed): PHP sends an empty
		// map as `[]`, where the docs show `{}`.
		const template = {
			id: 'z3m5jgr8emldpyo6',
			name: 'corsair-plugin-test',
			type: 'html',
			image_path: null,
			created_at: '2026-12-09T01:50:00.000000Z',
			updated_at: '2026-12-09T01:50:00.000000Z',
			variables: { variables: [], personalization: [] },
		};
		record(() => Response.json({ data: template }, { status: 201 }));
		await expect(
			api().templates.create({
				name: 'corsair-plugin-test',
				html: '<p>corsair-plugin-test</p>',
				text: 'corsair-plugin-test',
			}),
		).resolves.toMatchObject({ data: { variables: { variables: [] } } });
		record(() =>
			Response.json({
				data: {
					...template,
					variables: {
						variables: { name: '' },
						personalization: { company: '' },
					},
					// The docs write the rates as strings ("98"); the live run got numbers.
					template_stats: {
						total: 0,
						delivered: 0,
						delivery_rate: 0,
						open_rate: '50',
					},
				},
			}),
		);
		await expect(
			api().templates.get({ template_id: 'z3m5jgr8emldpyo6' }),
		).resolves.toMatchObject({
			data: { variables: { personalization: { company: '' } } },
		});
	});

	it('sends a list filter as repeated status[] keys', async () => {
		const calls = record(() =>
			Response.json({ data: [], links: {}, meta: { current_page: 1 } }),
		);
		await api().emails.list({
			domain_id: 'yv69oxl5kl785kw2',
			date_from: 1443651141,
			date_to: 1443661141,
			status: ['queued', 'sent'],
		});
		const url = new URL(calls[0]?.url ?? '');
		expect(url.origin + url.pathname).toBe(
			'https://api.mailersend.com/v1/emails',
		);
		expect(url.searchParams.getAll('status[]')).toEqual(['queued', 'sent']);
		expect(url.searchParams.get('domain_id')).toBe('yv69oxl5kl785kw2');
		expect(url.searchParams.get('date_from')).toBe('1443651141');
	});

	it('asks for page 2 with page and limit and returns that page', async () => {
		const calls = record(() =>
			Response.json({
				data: [{ id: 'jy7zpl9xw5l5vx6k', name: 'example.com' }],
				links: {
					first: 'https://api.mailersend.com/v1/domains?page=1',
					last: null,
					prev: 'https://api.mailersend.com/v1/domains?page=1',
					next: null,
				},
				meta: {
					current_page: 2,
					from: 26,
					path: 'https://api.mailersend.com/v1/domains',
					per_page: 25,
					to: 26,
				},
			}),
		);
		const page = await api().domains.list({ page: 2, limit: 25 });
		const url = new URL(calls[0]?.url ?? '');
		expect(url.origin + url.pathname).toBe(
			'https://api.mailersend.com/v1/domains',
		);
		expect(url.searchParams.get('page')).toBe('2');
		expect(url.searchParams.get('limit')).toBe('25');
		expect(page).toMatchObject({
			data: [{ id: 'jy7zpl9xw5l5vx6k' }],
			meta: { current_page: 2, per_page: 25 },
		});
	});

	it('deletes blocklist entries by id with the docs example body', async () => {
		const calls = record(() => Response.json([]));
		await api().suppressions.blocklist.deleteMany({
			ids: ['60f198790542d97fb66dfe52', '60f198790542d97fb66dfe53'],
		});
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		expect(calls[0]?.url).toBe(
			'https://api.mailersend.com/v1/suppressions/blocklist',
		);
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			ids: ['60f198790542d97fb66dfe52', '60f198790542d97fb66dfe53'],
		});
		// `all` belongs to deleteAll: deleteMany refuses it before sending.
		const refused = await failure(
			api().suppressions.blocklist.deleteMany({
				ids: ['60f198790542d97fb66dfe52'],
				all: true,
			} as unknown as { ids: string[] }),
		);
		expect(refused).toBeInstanceOf(Error);
		expect(calls).toHaveLength(1);
	});

	it('clears a whole suppression list only with all: true', async () => {
		const calls = record(() => Response.json([]));
		await api().suppressions.hardBounces.deleteAll({
			domain_id: 'yv69oxl5kl785kw2',
			all: true,
		});
		expect(calls[0]?.method).toBe('DELETE');
		expect(calls[0]?.url).toBe(
			'https://api.mailersend.com/v1/suppressions/hard-bounces',
		);
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			domain_id: 'yv69oxl5kl785kw2',
			all: true,
		});
		const refused = await failure(
			api().suppressions.hardBounces.deleteAll({
				all: false,
			} as unknown as { all: true }),
		);
		expect(refused).toBeInstanceOf(Error);
		expect(calls).toHaveLength(1);
	});

	it('deletes a domain: DELETE with no body, and a 204 with none back', async () => {
		const calls = record(() => new Response(null, { status: 204 }));
		await api().domains.delete({ domain_id: 'jy7zpl9xw5l5vx6k' });
		expect(calls).toHaveLength(1);
		expect(calls[0]?.method).toBe('DELETE');
		expect(calls[0]?.url).toBe(
			'https://api.mailersend.com/v1/domains/jy7zpl9xw5l5vx6k',
		);
		expect(calls[0]?.body).toBeUndefined();
	});

	it('renames a token without touching its status', async () => {
		const calls = record(() =>
			Response.json({
				data: {
					id: '4243a8ace27a2fd3e3a6c3e7ac',
					name: 'New token name',
					status: 'unpause',
				},
			}),
		);
		await api().tokens.rename({
			token_id: '4243a8ace27a2fd3e3a6c3e7ac',
			name: 'New token name',
		});
		expect(calls[0]?.method).toBe('PUT');
		expect(JSON.parse(calls[0]?.body ?? '{}')).toEqual({
			name: 'New token name',
		});
		const refused = await failure(
			api().tokens.rename({
				token_id: '4243a8ace27a2fd3e3a6c3e7ac',
				name: 'New token name',
				status: 'pause',
			} as unknown as { token_id: string; name: string }),
		);
		expect(refused).toBeInstanceOf(Error);
		expect(calls).toHaveLength(1);
	});
});

describe('MailerSend errors', () => {
	const invalid = {
		message: 'The given data was invalid.',
		errors: {
			'from.email': [
				'The from.email domain must be verified in your account to send emails. #MS42207',
			],
			'to.0.email': ['The to.0.email must be a valid email address.'],
		},
	};

	it('names the fields of a 422', () => {
		expect(mailersendErrorMessage(422, 'Unprocessable Entity', invalid)).toBe(
			'MailerSend 422: The given data was invalid. (from.email: The from.email domain must be verified in your account to send emails. #MS42207; to.0.email: The to.0.email must be a valid email address.)',
		);
	});

	it('names the fields of a 422 that has no message', () => {
		expect(
			mailersendErrorMessage(422, 'Unprocessable Entity', {
				errors: { 'from.email': ['Sender domain must be verified.'] },
			}),
		).toBe('MailerSend 422: from.email: Sender domain must be verified.');
	});

	it("names the field once when the message is that field's reason", () => {
		// GET /sms-webhooks without its number, as the live run answered.
		expect(
			mailersendErrorMessage(422, 'Unprocessable Entity', {
				message: 'The sms number id field is required. #MS42209',
				errors: {
					sms_number_id: ['The sms number id field is required. #MS42209'],
				},
			}),
		).toBe(
			'MailerSend 422: sms_number_id: The sms number id field is required. #MS42209',
		);
	});

	it('requires the SMS number when listing SMS webhooks', async () => {
		const calls = record(() => Response.json({ data: [] }));
		await expect(api().smsWebhooks.list({} as never)).rejects.toThrow();
		expect(calls).toHaveLength(0);
		await api().smsWebhooks.list({ sms_number_id: '7z3m5jgrogdpyo6n' });
		expect(new URL(calls[0]?.url ?? '').searchParams.get('sms_number_id')).toBe(
			'7z3m5jgrogdpyo6n',
		);
	});

	it('scrubs a one-character personalization value from an error', async () => {
		record(() =>
			Response.json(
				{ message: 'Variable firstName value 李 is not allowed.' },
				{ status: 422 },
			),
		);
		const error = await failure(
			api().emails.send({
				...email,
				personalization: [
					{ email: 'john@mailersend.com', data: { firstName: '李' } },
				],
			}),
		);
		if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
		// The variable name is the caller's own map key, so it goes too.
		expect(error.message).toBe(
			'MailerSend 422: Variable [REDACTED] value [REDACTED] is not allowed.',
		);
	});

	it('keeps the recipient out of a failed send', async () => {
		record(() =>
			Response.json(
				{
					...invalid,
					errors: {
						...invalid.errors,
						'to.0.email': ['john@mailersend.com is not allowed.'],
					},
				},
				{ status: 422 },
			),
		);
		const error = await failure(api().emails.send(email));
		if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(error.status).toBe(422);
		expect(error.message).toContain('from.email: The from.email domain');
		expect(error.message).not.toContain('john@mailersend.com');
		expect(JSON.stringify(error)).not.toContain(key);
		expect(error.request.body).toBe('[REDACTED]');
	});
});

describe('MailerSend rate limits', () => {
	const limited = (retryAfter: string, message: string) =>
		Response.json(
			{ message },
			{
				status: 429,
				headers: {
					'retry-after': retryAfter,
					'x-ratelimit-limit': '60',
					'x-ratelimit-remaining': '0',
				},
			},
		);
	const perMinute = (retryAfter: string) =>
		limited(
			retryAfter,
			'Your account reached its rate limit of 60 requests/min. Please wait before trying again. #MS42903',
		);
	const quota = () =>
		limited('59', 'Your account reached its API daily quota limit. #MS42901');

	it('never retries the daily quota, though it asks for 59 seconds', async () => {
		const calls = record(() => quota());
		const error = await failure(api().domains.list({}));
		expect(calls).toHaveLength(1);
		if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(error.status).toBe(429);
		expect(error.message).toContain('#MS42901');
		expect(errorHandlers.RATE_LIMIT_ERROR.match(error)).toBe(true);
	});

	it('never retries a send stopped by the daily quota', async () => {
		const calls = record(() => quota());
		const error = await failure(api().emails.send(email));
		expect(calls).toHaveLength(1);
		expect(error).toBeInstanceOf(ApiError);
	});

	it('returns a 429 at once when MailerSend asks to wait past a minute', async () => {
		const calls = record(() => perMinute('61'));
		const error = await failure(api().domains.list({}));
		expect(calls).toHaveLength(1);
		if (!(error instanceof ApiError)) throw new Error('Expected an ApiError');
		expect(error.retryAfter).toBe(61_000);
	});

	it('retries a per-minute 429 whose wait is short', async () => {
		let sent = 0;
		const calls = record(() =>
			sent++ === 0 ? perMinute('0') : Response.json({ data: [] }),
		);
		await expect(api().domains.list({})).resolves.toMatchObject({ data: [] });
		expect(calls).toHaveLength(2);
	});

	it('retries a send whose 429 wait is short, then returns its message id', async () => {
		let sent = 0;
		const calls = record(() => (sent++ === 0 ? perMinute('0') : accepted()));
		await expect(api().emails.send(email)).resolves.toMatchObject({
			message_id: '5e42957d51f1d94a1070a733',
		});
		expect(calls).toHaveLength(2);
	});

	it.each([
		[429, undefined, 'limit', 1, 1000],
		[429, undefined, 'limit', 3, 4000],
		[429, 59_000, 'limit', 2, 59_000],
		[429, 60_000, 'limit', 1, 60_000],
		[429, 61_000, 'limit', 1, undefined],
		[429, 1000, 'limit', 4, undefined],
		[429, 59_000, 'quota', 1, undefined],
		[503, undefined, 'limit', 1, undefined],
	] as const)(
		'waits for a %s (Retry-After %s ms, %s) on attempt %s: %s ms',
		(status, retryAfter, kind, attempt, wait) => {
			const error = new ApiError(
				{ method: 'GET', url: '/domains' },
				{
					url: 'https://api.mailersend.com/v1/domains',
					ok: false,
					status,
					statusText: '',
					body: {
						message:
							kind === 'quota'
								? 'Your account reached its API daily quota limit. #MS42901'
								: 'Too Many Attempts. #MS42903',
					},
				},
				`MailerSend ${status}`,
				{ retryAfter },
			);
			expect(mailersendRetryWaitMs(error, attempt)).toBe(wait);
		},
	);

	it('never retries an error that is not a MailerSend 429', () => {
		expect(mailersendRetryWaitMs(new Error('network down'), 1)).toBeUndefined();
	});
});

describe('MailerSend signing secrets (never returned)', () => {
	// "Create a webhook" and "Create an inbound route" answers, with the
	// secret MailerSend generates for each (llms-full.txt).
	const webhook = {
		id: '00m1qzwen4s4dzrp',
		url: 'https://www.yourdomain.com/webhook',
		events: ['activity.sent', 'activity.delivered'],
		name: 'Webhook',
		enabled: true,
		editable: false,
		secret: 'your-webhook-signing-secret',
		created_at: '2020-06-10 10:10:14',
		updated_at: '2020-06-10 10:10:14',
	};
	const inboundRoute = {
		id: 'v57gn2j67qlr6z4d',
		name: 'Test name',
		address: 'imxbbppzn7cbhak9lef5@inbound.mailersend.net',
		enabled: true,
		forwards: [
			{
				type: 'webhook',
				value: 'https://www.mailersend.com/hook',
				secret: 'jYhafQeTihgw0qWclkUA7cbqTG3Zfh2j',
			},
			{ type: 'email', value: 'support@yourdomain.com', secret: null },
		],
	};
	const json = (body: unknown, status = 200) =>
		new Response(JSON.stringify(body), {
			status,
			headers: { 'content-type': 'application/json' },
		});

	function tenant(stored: string | null, fail = false) {
		const set = jest.fn(async (_value: string) => {
			if (fail) throw new Error('store failed');
		});
		const ctx = {
			key,
			options: {},
			tenantId: 'northwind',
			keys: {
				get_api_key: async () => key,
				set_api_key: async () => {},
				get_webhook_signature: async () => stored,
				set_webhook_signature: set,
			},
			// `unknown` because a test context fills only what operations read.
		} as unknown as Parameters<ReturnType<typeof createMailerSendOperation>>[0];
		return { ctx, set };
	}
	// `unknown` because each operation takes and returns its own shapes.
	const run = (id: string, ctx: unknown, input: unknown) =>
		(
			createMailerSendOperation(id as 'webhooks.create') as unknown as (
				ctx: unknown,
				input: unknown,
			) => Promise<unknown>
		)(ctx, input);

	it("stores a new webhook's secret on the tenant and leaves it out of the answer", async () => {
		record(() => json({ data: webhook }, 201));
		const { ctx, set } = tenant('msws_existing');
		const result = await run('webhooks.create', ctx, {
			url: webhook.url,
			name: webhook.name,
			events: webhook.events,
			domain_id: 'yzx8ql9e5vpf7k8r',
		});
		expect(JSON.stringify(result)).not.toContain(webhook.secret);
		expect(result).toMatchObject({
			signing_secret_stored: true,
			data: { id: webhook.id },
		});
		expect(set).toHaveBeenCalledWith(`msws_existing ${webhook.secret}`);
	});

	it('stores a secret once, however often the webhook is updated', async () => {
		record(() => json({ data: webhook }));
		const { ctx, set } = tenant(`msws_existing ${webhook.secret}`);
		await expect(
			run('webhooks.update', ctx, { webhook_id: webhook.id, name: 'Renamed' }),
		).resolves.toMatchObject({ signing_secret_stored: true });
		expect(set).not.toHaveBeenCalled();
	});

	it('says so when the secret could not be stored, still without returning it', async () => {
		record(() => json({ data: webhook }, 201));
		const { ctx } = tenant(null, true);
		const result = await run('webhooks.create', ctx, {
			url: webhook.url,
			name: webhook.name,
			events: webhook.events,
			domain_id: 'yzx8ql9e5vpf7k8r',
		});
		expect(result).toMatchObject({ signing_secret_stored: false });
		expect(JSON.stringify(result)).not.toContain(webhook.secret);
	});

	it("stores an inbound route's webhook forward secret", async () => {
		record(() => json({ data: inboundRoute }, 201));
		const { ctx, set } = tenant(null);
		const result = await run('inboundRoutes.create', ctx, {
			domain_id: '7nxe3yjmeq28vp0k',
			name: 'Test name',
			domain_enabled: true,
			inbound_domain: 'test.mailersend.com',
			inbound_priority: 100,
			match_filter: { type: 'match_all' },
			forwards: [{ type: 'webhook', value: 'https://www.mailersend.com/hook' }],
		});
		expect(set).toHaveBeenCalledWith('jYhafQeTihgw0qWclkUA7cbqTG3Zfh2j');
		expect(result).toMatchObject({
			signing_secret_stored: true,
			data: {
				forwards: [
					{ type: 'webhook', value: 'https://www.mailersend.com/hook' },
					{ type: 'email', value: 'support@yourdomain.com' },
				],
			},
		});
		expect(JSON.stringify(result)).not.toContain('"secret"');
	});

	it.each([
		[
			'webhooks.list',
			{ domain_id: 'yzx8ql9e5vpf7k8r' },
			{ data: [webhook, { ...webhook, id: 'second' }] },
		],
		['webhooks.get', { webhook_id: webhook.id }, { data: webhook }],
		[
			'inboundRoutes.get',
			{ inbound_id: inboundRoute.id },
			{ data: inboundRoute },
		],
		[
			'smsInboundRoutes.get',
			{ sms_inbound_id: '7z3m5jgrogdpyo6n' },
			{
				data: {
					id: '7z3m5jgrogdpyo6n',
					name: 'Inbound',
					secret: 'jYhafQeTihgw0qWclkUA7cbqTG3Zfh2j',
				},
			},
		],
		[
			'smtpUsers.get',
			{ domain_id: '7nxe3yjmeq28vp0k', smtp_user_id: '7z3m5jgrogdpyo6n' },
			{
				data: {
					id: '7z3m5jgrogdpyo6n',
					username: 'MS_xxx@test.mlsender.net',
					password: 'smtp-password-value',
				},
			},
		],
	])('%s drops the secret and stores nothing', async (id, input, body) => {
		record(() => json(body));
		const { ctx, set } = tenant(null);
		const result = await run(id, ctx, input);
		const text = JSON.stringify(result);
		expect(text).not.toContain('"secret"');
		expect(text).not.toContain('"password"');
		expect(text).not.toContain('signing_secret_stored');
		expect(set).not.toHaveBeenCalled();
	});
});

describe('MailerSend risk levels', () => {
	it.each([
		['apiQuota.get', 'read'],
		['domains.list', 'read'],
		['emails.list', 'read'],
		['templates.create', 'write'],
		['domains.create', 'write'],
		// Each one sends to real recipients.
		['emails.send', 'destructive'],
		['bulkEmails.send', 'destructive'],
		['sms.send', 'destructive'],
		['whatsapp.send', 'destructive'],
		// Each one spends verification credits; verifyList is a GET.
		['emailVerification.verify', 'destructive'],
		['emailVerification.verifyAsync', 'destructive'],
		['emailVerification.verifyList', 'destructive'],
		['emailVerification.createList', 'destructive'],
		// Each one subscribes a caller-chosen URL to account events (X63).
		['webhooks.create', 'destructive'],
		['webhooks.update', 'destructive'],
		['smsWebhooks.create', 'destructive'],
		['inboundRoutes.create', 'destructive'],
		['smsInboundRoutes.create', 'destructive'],
		// A new token, or a revived one, can act for the account.
		['tokens.create', 'destructive'],
		['tokens.updateStatus', 'destructive'],
		// Only renames: pausing is tokens.updateStatus.
		['tokens.rename', 'write'],
		// Removing an unsubscribe lets email reach someone who opted out; an
		// SMS recipient set back to active does the same for SMS.
		['suppressions.unsubscribes.deleteMany', 'destructive'],
		['suppressions.unsubscribes.deleteAll', 'destructive'],
		['smsRecipients.update', 'destructive'],
		// Pausing or resuming a number or domain stops or restarts its sending.
		['smsNumbers.update', 'destructive'],
		['domains.updateSettings', 'destructive'],
		['suppressions.blocklist.add', 'destructive'],
	])('%s is %s', (path, risk) => {
		const meta = mailersend().endpointMeta as unknown as Record<
			string,
			{ riskLevel: string }
		>;
		expect(meta[path]?.riskLevel).toBe(risk);
	});
});

describe('MailerSend irreversible operations', () => {
	it.each([
		// A send, spent credits, or a record gone for good.
		['emails.send', true],
		['sms.send', true],
		['invites.resend', true],
		['emailVerification.verifyList', true],
		['emailVerification.createList', true],
		['domains.delete', true],
		['tokens.delete', true],
		['suppressions.blocklist.deleteAll', true],
		// The on-hold list has no add route to put an entry back.
		['suppressions.onHoldList.deleteMany', true],
		// Undone by another operation: a create by its delete, an add by
		// deleteMany, a pause by unpause, a removed favourite by addFavoriteIp.
		['suppressions.blocklist.deleteMany', false],
		['suppressions.blocklist.add', false],
		['tokens.create', false],
		['tokens.updateStatus', false],
		['smsNumbers.update', false],
		['domains.updateSettings', false],
		['dmarcMonitors.removeFavoriteIp', false],
		['webhooks.create', false],
		['users.create', false],
	])('%s irreversible: %s', (path, irreversible) => {
		const meta = mailersend().endpointMeta as unknown as Record<
			string,
			{ riskLevel: string; irreversible?: boolean }
		>;
		expect(meta[path]?.riskLevel).toBe('destructive');
		expect(meta[path]?.irreversible ?? false).toBe(irreversible);
	});
});

describe('MailerSend sends, retries and WhatsApp headers', () => {
	it('counts a send only on the documented 202', async () => {
		record(() => new Response(null, { status: 200 }));
		await expect(api().emails.send(email)).rejects.toThrow('not the 202');
		record(() => new Response(null, { status: 204 }));
		await expect(
			api().sms.send({
				from: '+18335550100',
				to: ['+12025550123'],
				text: 'corsair-plugin-test',
			}),
		).rejects.toThrow('not the 202');
	});

	it('retries getList after a 503 but not the paid verifyList GET', async () => {
		const failed = (url: string) =>
			new ApiError(
				{ method: 'GET', url },
				{
					url: `https://api.mailersend.com/v1${url}`,
					ok: false,
					status: 503,
					statusText: 'Service Unavailable',
					body: '',
				},
				'Service Unavailable',
			);
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				failed('/email-verification/{email_verification_id}/verify'),
			),
		).resolves.toEqual({ maxRetries: 0 });
		await expect(
			errorHandlers.SERVER_ERROR.handler(
				failed('/email-verification/{email_verification_id}'),
			),
		).resolves.toMatchObject({ maxRetries: 2 });
	});

	it("checks a WhatsApp media header's fields, and keeps text headers as lists", () => {
		const input = mailersendEndpointSchemas['whatsapp.send'].input;
		const send = (header: unknown) =>
			input.safeParse({
				from: '+18335550100',
				to: ['+12025550123'],
				template_id: 'x8emy5o5world01w',
				personalization: [{ to: '+12025550123', data: { header } }],
			}).success;
		expect(send({ link: 123 })).toBe(false);
		expect(
			send({ link: 'https://example.com/menu.pdf', filename: 'menu.pdf' }),
		).toBe(true);
		expect(send(['Dana', 'Friday'])).toBe(true);
	});
});
