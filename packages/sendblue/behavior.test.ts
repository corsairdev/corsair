import { createCorsair } from 'corsair/core';
import type { Unchecked } from './client';
import { sendblue } from './index';

const api = createCorsair({
	plugins: [
		sendblue({ keyId: 'id', key: 'secret', permissions: { mode: 'open' } }),
	],
}).sendblue.api;
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const sent = (n = 0) => {
	const [url, init] = mock.mock.calls[n]!;
	return {
		url: new URL(String(url)),
		headers: new Headers(init?.headers),
		body: init?.body,
	};
};
const line = '+14155551234';
const person = '+14155559876';

it('sends the idempotency key as a header, never in the message', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ status: 'QUEUED', message_handle: 'm1' }),
	);
	await api.messages.send({
		number: person,
		from_number: line,
		content: 'Hello',
		idempotency_key: 'order-42',
	});
	expect(sent().headers.get('Idempotency-Key')).toBe('order-42');
	expect(JSON.parse(String(sent().body))).toEqual({
		number: person,
		from_number: line,
		content: 'Hello',
	});
});

it('names the rule that stopped a message, also when the refusal comes with HTTP 200', async () => {
	const declined = {
		status: 'DECLINED',
		message_handle: 'm1',
		error_code: 4007,
		error_key: 'PRE_REPLY_CONTENT_BLOCKED',
		error_reason: 'private',
	};
	for (const status of [400, 200]) {
		mock.mockResolvedValueOnce(Response.json(declined, { status }));
		const refused = api.messages.send({ number: person, content: 'x.com' });
		await expect(refused).rejects.toThrow('(400, PRE_REPLY_CONTENT_BLOCKED)');
		await expect(refused).rejects.not.toThrow('private');
	}
	mock.mockResolvedValueOnce(
		Response.json({
			status: 'ERROR',
			status_code: 503,
			error_message: 'private',
		}),
	);
	const typing = api.messages.setTyping({ number: person, from_number: line });
	await expect(typing).rejects.toMatchObject({ status: 503 });
});

it('reports a refused lookup, also when it comes with HTTP 200', async () => {
	const answer = {
		status: 'ERROR',
		error_code: 5000,
		error_message: 'private',
	};
	for (const run of [
		() => api.lookups.checkCapabilities({ number: person }),
		() => api.locations.get({ number: person, from_number: line }),
	]) {
		mock.mockResolvedValueOnce(Response.json(answer));
		const refused = run();
		await expect(refused).rejects.toThrow('(400, 5000)');
		await expect(refused).rejects.not.toThrow('private');
	}
});

it('still reads a message that failed to arrive', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ status: 'ERROR', error_code: 5000, message_handle: 'm1' }),
	);
	expect(await api.messages.getStatus({ handle: 'm1' })).toMatchObject({
		status: 'ERROR',
		error_code: 5000,
	});
});

it('pages through contacts with the cursor unchanged', async () => {
	const cursor = 'eyJhIjoxfQ+/==';
	mock.mockResolvedValueOnce(
		Response.json({ status: 'OK', contacts: [], next_cursor: cursor }),
	);
	mock.mockResolvedValueOnce(
		Response.json({ status: 'OK', contacts: [], next_cursor: null }),
	);
	const first = await api.contacts.list({ limit: 2 });
	await api.contacts.list({ limit: 2, cursor: first.next_cursor ?? undefined });
	expect(Object.fromEntries(sent(1).url.searchParams)).toEqual({
		pagination: 'cursor',
		limit: '2',
		cursor,
	});
});

it('reads the next page of phone checks from the address Sendblue gives', async () => {
	const next =
		'https://api.sendblue.com/api/v2/verify/services?page=1&token=a%2Bb';
	const meta = { page: 0, page_size: 1, next_page_url: next };
	mock.mockImplementation(async () => Response.json({ services: [], meta }));
	const first = await api.verifyServices.list({});
	await api.verifyServices.list({
		next_page_url: first.meta?.next_page_url ?? '',
	});
	expect(sent().url.search).toBe('');
	expect(sent(1).url.href).toBe(next);
	await expect(
		api.verifyServices.list({ next_page_url: 'https://other.example/?page=1' }),
	).rejects.toThrow('next_page_url');
	expect(mock).toHaveBeenCalledTimes(2);
});

it('keeps consent out of a contact update', async () => {
	await expect(
		api.contacts.update({
			phone_number: person,
			// @ts-expect-error consent has its own operation
			opt_out: false,
		}),
	).rejects.toThrow('opt_out');
	expect(mock).not.toHaveBeenCalled();
});

it('hides signing secrets when it lists or adds webhooks', async () => {
	const reply = {
		status: 'OK',
		webhooks: {
			receive: [
				'https://a.example',
				{ url: 'https://b.example', secret: 'hush' },
			],
			globalSecret: 'hush',
			secret: 'hush',
			signingMode: 'raw_body_sha256',
		},
	};
	mock.mockImplementation(async () => Response.json(reply));
	const shown = await api.webhooks.list({});
	expect(shown.webhooks).toEqual({
		receive: ['https://a.example', { url: 'https://b.example' }],
		signingMode: 'raw_body_sha256',
	});
	const made = await api.webhooks.create({
		type: 'receive',
		webhooks: [{ url: 'https://b.example', secret: 'hush' }],
	});
	expect(JSON.stringify(made)).not.toContain('hush');
});

it('uploads a file as form data', async () => {
	mock.mockResolvedValueOnce(
		Response.json(
			{ status: 'OK', media_url: 'https://cdn.example/a.txt' },
			{ status: 201 },
		),
	);
	const made = await api.media.upload({
		file: {
			filename: 'a.txt',
			contentType: 'text/plain',
			base64: 'aGk=',
		},
	});
	expect(made.media_url).toBe('https://cdn.example/a.txt');
	const { url, headers, body } = sent();
	expect(url.pathname).toBe('/api/upload-file');
	expect(headers.get('Content-Type')).toBeNull();
	const file = (body as FormData).get('file') as File;
	expect([file.name, await file.text()]).toEqual(['a.txt', 'hi']);
});

it('stops a sandbox command before the request itself gives up', async () => {
	await expect(
		api.sandboxes.runCommand({
			sandbox_id: 'sbx_1',
			command: 'sleep 90',
			timeout_ms: 90_000,
		}),
	).rejects.toThrow('timeout_ms');
});

const refusesUnapproved = async (
	run: (careful: typeof api) => Promise<Unchecked>,
) => {
	const { api: careful } = createCorsair({
		plugins: [
			sendblue({
				keyId: 'id',
				key: 'secret',
				permissions: { mode: 'cautious' },
			}),
		],
	}).sendblue;
	mock.mockClear();
	await expect(run(careful)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
};

it('replaces tags only in an operation of its own that needs approval', async () => {
	const contact = { phone_number: person, tags: ['VIP'] };
	const loose: Record<string, Unchecked> = contact;
	// The type has no tags, so the wrong call is written loosely.
	await expect(
		api.contacts.update(loose as { phone_number: string }),
	).rejects.toThrow('tags');
	expect(mock).not.toHaveBeenCalled();
	await refusesUnapproved((careful) => careful.contacts.setTags(contact));
	mock.mockResolvedValueOnce(Response.json({ status: 'OK', contact: {} }));
	await api.contacts.setTags(contact);
	expect(sent().url.pathname).toBe('/api/v2/contacts/%2B14155559876');
	expect(JSON.parse(String(sent().body))).toEqual({ tags: ['VIP'] });
	// These two can also change contacts that exist, tags included.
	await refusesUnapproved((careful) =>
		careful.contacts.createMany({
			contacts: [{ phone: person, tags: ['VIP'] }],
		}),
	);
	const upsert: Record<string, Unchecked> = {
		number: person,
		tags: ['VIP'],
		update_if_exists: true,
	};
	mock.mockClear();
	await expect(
		api.contacts.create(upsert as { number: string }),
	).rejects.toThrow('update_if_exists');
	expect(mock).not.toHaveBeenCalled();
});
