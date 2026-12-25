import type { McpCaller } from 'corsair/http';
import type { StandInAnswer, StandInCall } from 'corsair/tests';
import { createMcpStandIn } from 'corsair/tests';
import { gmail, gmailEndpointMeta, gmailEndpointSchemas } from '../index';
import { remoteTools } from './coverage';
import { gmailmcp } from './index';
import * as ops from './operations';
import { tools } from './stand-in-tools';

const realFetch = globalThis.fetch;
afterEach(() => {
	globalThis.fetch = realFetch;
});

// unknown: each tool's answer, checked by the stand-in against Google's schema.
type Answers = Record<
	string,
	| StandInAnswer
	| Record<string, unknown>
	| ((call: StandInCall) => StandInAnswer)
>;

const KINDS = ['result', 'ask', 'error', 'http'];

/** Google's Gmail server, answering from `answers`; a plain object is a result. */
function google(answers: Answers) {
	const server = createMcpStandIn(tools, (call) => {
		const answer = answers[call.tool];
		if (!answer) throw new Error(`Nothing prepared for ${call.tool}`);
		if (typeof answer === 'function') return answer(call);
		return KINDS.some((k) => k in answer)
			? (answer as StandInAnswer)
			: { result: answer };
	});
	globalThis.fetch = server.fetch;
	return server;
}
const ctx: McpCaller = { key: 'good-token' };
const text = (data?: string) => Buffer.from(data ?? '', 'base64url').toString();
const failure = (p: Promise<unknown>) =>
	p.then(
		() => undefined,
		(e) => e,
	);

const ROOTS = [
	'From: Ada Lovelace <ada@example.com>',
	'To: dana@example.com',
	'Subject: =?UTF-8?Q?Caf=C3=A9?=',
	'Message-ID: <abc@mail.example.com>',
	'List-Unsubscribe: <https://example.com/u>',
];
const SIMPLE = [
	...ROOTS,
	'Content-Type: multipart/alternative; boundary="b1"',
	'',
	'--b1',
	'Content-Type: text/plain; charset="UTF-8"',
	'Content-Transfer-Encoding: quoted-printable',
	'',
	'Hi caf=C3=A9, a long =',
	'line',
	'--b1',
	'Content-Type: text/html; charset="UTF-8"',
	'Content-Transfer-Encoding: base64',
	'',
	Buffer.from('<p>Hi</p>').toString('base64'),
	'--b1--',
	'',
].join('\r\n');
const WITH_FILE = {
	id: 'm1',
	threadId: 't1',
	labelIds: ['INBOX'],
	snippet: 'See attached',
	date: '2026-12-01T10:00:00Z',
	subject: 'Report',
	sender: 'ada@example.com',
	toRecipients: ['dana@example.com', 'sam@example.com'],
	addressDisplayNames: [
		{ displayName: 'Ada Lovelace', emailAddress: 'ada@example.com' },
	],
	plaintextBody: 'See attached',
	htmlBody: '<p>See attached</p>',
	attachments: [
		{
			id: 'att-1',
			filename: 'q3.pdf',
			mimeType: 'application/pdf',
			partId: '1',
		},
	],
};
const NO_RAW: StandInAnswer = {
	error: { text: 'RAW is not supported for this message', code: 400 },
};
const byFormat = (formats: Record<string, StandInAnswer>) => (c: StandInCall) =>
	formats[String(c.args.messageFormat)] as StandInAnswer;

describe('gmailmcp mirrors gmail', () => {
	it('says for every gmail operation what it becomes, and offers exactly the ones Google has a tool for', () => {
		expect(Object.keys(remoteTools.operations).sort()).toEqual(
			Object.keys(gmailEndpointMeta).sort(),
		);
		const plugin = gmailmcp();
		const offered = Object.entries(plugin.endpoints ?? {})
			.flatMap(([group, node]) =>
				Object.keys(node as object).map((op) => `${group}.${op}`),
			)
			.sort();
		const covered = Object.keys(remoteTools.operations)
			.filter((op) => remoteTools.operations[op]?.tool)
			.sort();
		expect(offered).toEqual(covered);
		expect(Object.keys(plugin.endpointMeta ?? {}).sort()).toEqual(covered);
	});

	it('keeps gmail’s risk level and schema for each', () => {
		const plugin = gmailmcp();
		for (const [op, meta] of Object.entries(plugin.endpointMeta ?? {})) {
			const key = op as keyof typeof gmailEndpointMeta;
			expect(meta.riskLevel).toBe(gmailEndpointMeta[key].riskLevel);
			expect(plugin.endpointSchemas?.[op]).toBe(gmailEndpointSchemas[key]);
		}
	});

	it('names only tools Google publishes', () => {
		for (const { tool } of Object.values(remoteTools.operations)) {
			for (const name of tool?.split(', ') ?? [])
				expect(Object.keys(tools)).toContain(name);
		}
	});

	it('asks for the permission gmail asks for', () => {
		expect(gmailmcp().oauthConfig?.scopes).toEqual(gmail().oauthConfig?.scopes);
	});
});

describe('messages.list', () => {
	const threads = [
		{
			id: 't1',
			messages: [
				{ id: 'a', date: '2026-12-01T10:00:00Z' },
				{ id: 'b', date: '2026-12-03T10:00:00Z' },
			],
		},
		{ id: 't2', messages: [{ id: 'c', date: '2026-12-02T10:00:00Z' }] },
	];

	it('returns messages newest first, with the query the normal plugin builds', async () => {
		const server = google({
			search_threads: { threads, resultCountEstimate: '3' },
		});
		await expect(
			ops.messagesList(ctx, { from: ['ada'], isUnread: true, maxResults: 10 }),
		).resolves.toEqual({
			messages: [
				{ id: 'b', threadId: 't1' },
				{ id: 'c', threadId: 't2' },
				{ id: 'a', threadId: 't1' },
			],
			resultSizeEstimate: 3,
		});
		expect(server.calls[0]?.args).toEqual({
			query: 'from:ada is:unread',
			pageSize: 10,
			view: 'THREAD_VIEW_METADATA_ONLY',
		});
	});

	it('never returns more than asked, and loses nothing across pages', async () => {
		google({
			search_threads: (c) => ({
				result: c.args.pageToken
					? { threads: [{ id: 't3', messages: [{ id: 'd' }] }] }
					: { threads, nextPageToken: 'g2' },
			}),
		});
		const seen: (string | undefined)[] = [];
		let pageToken: string | undefined;
		do {
			const page = await ops.messagesList(ctx, { maxResults: 2, pageToken });
			expect(page.messages?.length).toBeLessThanOrEqual(2);
			seen.push(...(page.messages ?? []).map((m) => m.id));
			pageToken = page.nextPageToken;
		} while (pageToken);
		expect(seen).toEqual(['b', 'a', 'c', 'd']);
	});

	it('reads one page when no number is given: each costs ten requests of the day', async () => {
		const server = google({ search_threads: { threads, nextPageToken: 'g2' } });
		const page = await ops.messagesList(ctx, {});
		expect(server.calls).toHaveLength(1);
		expect(page.nextPageToken).toBe('mcp.50..g2');
	});

	it('turns label ids into Google’s search terms', async () => {
		const server = google({
			search_threads: {},
			list_labels: { labels: [{ labelId: 'Label_7', name: 'Work/Q3 plan' }] },
		});
		await ops.messagesList(ctx, {
			q: 'a OR b',
			labelIds: ['INBOX', 'CATEGORY_PROMOTIONS', 'Label_7'],
		});
		expect(server.calls.at(-1)?.args.query).toBe(
			'(a OR b) in:inbox category:promotions label:Work-Q3-plan',
		);
	});

	it('adds up what Google held back, over every page it read', async () => {
		const held = (omittedCount: number, reason: string) => ({
			omittedContent: { omittedReasonCounts: [{ omittedCount, reason }] },
		});
		google({
			search_threads: (c) => ({
				result: c.args.pageToken
					? held(1, 'CONFIDENTIAL')
					: { ...held(2, 'CONFIDENTIAL'), nextPageToken: 'g2' },
			}),
		});
		await expect(ops.messagesList(ctx, { maxResults: 5 })).resolves.toEqual({
			messages: [],
			...held(3, 'CONFIDENTIAL'),
		});
	});

	const labelled = (...labels: string[][]) => ({
		threads: [
			{
				id: 't1',
				messages: labels.map((labelIds, i) => ({
					id: `m${i}`,
					date: `2026-12-0${9 - i}T10:00:00Z`,
					labelIds,
				})),
			},
		],
	});

	it.each([
		[{ isUnread: true }, ['m0', 'm3']],
		[{ isUnread: false }, ['m1', 'm2']],
		[{ q: 'subject:"is:read" in:inbox is:unread' }, ['m0']],
		[{ labelIds: ['SENT'] }, ['m2']],
		[{ isUnread: true, from: ['ada', 'sam'] }, ['m0', 'm3']],
		[{ isUnread: true, subject: 'two words' }, ['m0', 'm3']],
		[{ isUnread: true, q: 'from:ada newer_than:7d' }, ['m0', 'm3']],
		[{ q: 'is:unread (from:ada in:inbox)', hasAttachment: true }, ['m0']],
		[{ q: '(is:unread OR from:ada) in:inbox' }, ['m0', 'm1']],
		[{ q: '-(is:unread from:ada)' }, ['m0', 'm1', 'm2', 'm3']],
		// One of the two is enough here, so nothing can be told apart.
		[{ q: 'is:unread OR from:ada' }, ['m0', 'm1', 'm2', 'm3']],
	])('leaves out the rest of a conversation for %o', async (input, ids) => {
		google({
			search_threads: labelled(
				['INBOX', 'UNREAD'],
				['INBOX'],
				['SENT'],
				['UNREAD', 'Label_1'],
			),
		});
		const { messages } = await ops.messagesList(ctx, input);
		expect(messages?.map((m) => m.id)).toEqual(ids);
	});

	it.each([
		// [conversation, message, day, unread]
		['one gone', 't1 m1 9, t2 m2 8, t2 m3 8, t4 m4 6'],
		[
			'one that moves up a page',
			't1 m0 9 read, t1 m1 3, t2 m2 8, t2 m3 2, t3 m4 7, t4 m5 6',
		],
	])(
		'loses none when each page is marked read before the next: %s',
		async (_what, list) => {
			const mail = list.split(', ').map((line) => {
				const [thread, id, day, read] = line.split(' ');
				return { thread, id, day, read: Boolean(read) };
			});
			const unread = mail.filter((m) => !m.read).map((m) => m.id);
			google({
				search_threads: () => {
					// As Google: a conversation comes back whole while one message matches.
					const threads = [...new Set(mail.map((m) => m.thread))].filter((t) =>
						mail.some((m) => m.thread === t && !m.read),
					);
					return {
						result: {
							threads: threads.slice(0, 2).map((t) => ({
								id: t,
								messages: mail
									.filter((m) => m.thread === t)
									.map((m) => ({
										id: m.id,
										date: `2026-12-0${m.day}T10:00:00Z`,
										labelIds: m.read ? [] : ['UNREAD'],
									})),
							})),
							...(threads.length > 2 ? { nextPageToken: 'g2' } : {}),
						},
					};
				},
			});
			const seen: (string | undefined)[] = [];
			let pageToken: string | undefined;
			for (let n = 0; n < 10; n++) {
				const page = await ops.messagesList(ctx, {
					isUnread: true,
					maxResults: 2,
					pageToken,
				});
				for (const { id } of page.messages ?? []) {
					seen.push(id);
					for (const m of mail) if (m.id === id) m.read = true;
				}
				pageToken = page.nextPageToken;
				if (!pageToken) break;
			}
			expect([...seen].sort()).toEqual([...unread].sort());
		},
	);

	it('loses none when what it returned stops matching before the next page', async () => {
		const unread = ['UNREAD'];
		google({ search_threads: labelled(unread, unread, unread) });
		const first = await ops.messagesList(ctx, {
			isUnread: true,
			maxResults: 2,
		});
		expect(first.messages?.map((m) => m.id)).toEqual(['m0', 'm1']);
		google({ search_threads: labelled([], [], unread) });
		const rest = await ops.messagesList(ctx, {
			isUnread: true,
			maxResults: 2,
			pageToken: first.nextPageToken,
		});
		expect(rest.messages?.map((m) => m.id)).toEqual(['m2']);
	});
});

describe('messages.get', () => {
	it('returns every header and both bodies of a message without files', async () => {
		const server = google({
			get_message: byFormat({
				RAW: {
					result: {
						id: 'm1',
						threadId: 't1',
						labelIds: ['INBOX'],
						raw: SIMPLE,
					},
				},
			}),
		});
		const { payload, ...rest } = await ops.messagesGet(ctx, { id: 'm1' });
		expect(server.calls).toHaveLength(1);
		expect(rest).toEqual({ id: 'm1', threadId: 't1', labelIds: ['INBOX'] });
		const header = (name: string) =>
			payload?.headers?.find((h) => h.name === name)?.value;
		expect(header('Message-ID')).toBe('<abc@mail.example.com>');
		expect(header('List-Unsubscribe')).toBe('<https://example.com/u>');
		expect(header('Subject')).toBe('Café');
		expect(payload?.mimeType).toBe('multipart/alternative');
		expect(payload?.parts?.map((p) => [p.partId, p.mimeType])).toEqual([
			['0', 'text/plain'],
			['1', 'text/html'],
		]);
		expect(text(payload?.parts?.[0]?.body?.data)).toBe('Hi café, a long line');
		expect(text(payload?.parts?.[1]?.body?.data)).toBe('<p>Hi</p>');
	});

	it.each([
		['=?UTF-8?B?w6k=?= =?UTF-8?B?w6k=?=', 'éé'],
		// One letter cut between two words.
		['=?UTF-8?Q?a_=C3?= =?UTF-8?Q?=A9?=', 'a é'],
		[
			'=?ISO-8859-1?Q?Andr=E9?= <andre@example.com>',
			'André <andre@example.com>',
		],
		['Re: =?utf-8?b?w6k=?= and =?utf-8?q?=C3=A9?=', 'Re: é and é'],
		['a =? b ?= c', 'a =? b ?= c'],
		['=?UTF-8?Q?a=0D=0ABcc:_x?=', 'a Bcc: x'],
	])('reads the subject %s', async (sent, read) => {
		google({
			get_message: { labelIds: [], raw: `Subject: ${sent}\r\n\r\nHi` },
		});
		const { payload } = await ops.messagesGet(ctx, { id: 'm1' });
		expect(payload?.headers).toEqual([{ name: 'Subject', value: read }]);
	});

	it('keeps a name with a comma one name, so a reply goes to one person', async () => {
		const sent = '=?UTF-8?Q?boss=40corp.com=2C_Jane?= <jane@example.com>';
		const server = google({
			get_message: { labelIds: [], raw: `From: ${sent}\r\n\r\nHi` },
			send_message: { id: 'm2', threadId: 't1' },
		});
		const { payload } = await ops.messagesGet(ctx, { id: 'm1' });
		const from = payload?.headers?.[0]?.value;
		expect(from).toBe('"boss@corp.com, Jane" <jane@example.com>');
		await ops.messagesSend(ctx, { to: from, text: 'Hi' });
		expect(server.calls.at(-1)?.args.to).toEqual(['jane@example.com']);
		google({
			get_message: {
				labelIds: [],
				raw: 'From: "=?UTF-8?Q?M=C3=BCller=2C_Jan?=" <jan@example.com>\r\n\r\nHi',
			},
		});
		const again = await ops.messagesGet(ctx, { id: 'm1' });
		expect(again.payload?.headers?.[0]?.value).toBe(
			'"Müller, Jan" <jan@example.com>',
		);
	});

	it.each([
		['as base64url', Buffer.from(SIMPLE).toString('base64url')],
		['as the email itself', SIMPLE],
	])('takes the raw email %s', async (_how, raw) => {
		google({ get_message: { labelIds: [], raw } });
		const got = await ops.messagesGet(ctx, { id: 'm1', format: 'raw' });
		expect(text(got.raw)).toBe(SIMPLE);
	});

	it('fills in labels and snippet when Google leaves them out of a raw answer', async () => {
		google({
			get_message: byFormat({
				RAW: { result: { id: 'm1', raw: SIMPLE } },
				MINIMAL: { result: { labelIds: ['UNREAD'], snippet: 'Hi' } },
			}),
		});
		await expect(ops.messagesGet(ctx, { id: 'm1' })).resolves.toMatchObject({
			labelIds: ['UNREAD'],
			snippet: 'Hi',
		});
	});

	it('rebuilds a message with a file: names, bodies, and the file’s part', async () => {
		google({
			get_message: byFormat({
				RAW: NO_RAW,
				FULL_CONTENT: { result: WITH_FILE },
			}),
		});
		const got = await ops.messagesGet(ctx, { id: 'm1' });
		expect(got.internalDate).toBe(String(Date.parse('2026-12-01T10:00:00Z')));
		expect(got.payload?.headers).toEqual([
			{ name: 'From', value: '"Ada Lovelace" <ada@example.com>' },
			{ name: 'To', value: 'dana@example.com, sam@example.com' },
			{ name: 'Subject', value: 'Report' },
			{ name: 'Date', value: 'Tue, 01 Dec 2026 10:00:00 GMT' },
		]);
		const [body, file] = got.payload?.parts ?? [];
		expect(body?.parts?.map((p) => p.partId)).toEqual(['0.0', '0.1']);
		expect(text(body?.parts?.[0]?.body?.data)).toBe('See attached');
		expect(file).toEqual({
			partId: '1',
			mimeType: 'application/pdf',
			filename: 'q3.pdf',
			body: { attachmentId: 'att-1' },
		});
	});

	it('refuses the raw form of a message with a file instead of a part of it', async () => {
		google({ get_message: NO_RAW });
		await expect(
			failure(ops.messagesGet(ctx, { id: 'm1', format: 'raw' })),
		).resolves.toMatchObject({ name: 'NotCoveredError', status: 422 });
	});

	it('returns only the headers asked for', async () => {
		google({ get_message: WITH_FILE });
		const got = await ops.messagesGet(ctx, {
			id: 'm1',
			format: 'metadata',
			metadataHeaders: ['subject'],
		});
		expect(got.payload?.headers).toEqual([
			{ name: 'Subject', value: 'Report' },
		]);
	});

	it('reads a large message', async () => {
		const plaintextBody = 'x'.repeat(3_000_000);
		google({
			get_message: byFormat({
				RAW: NO_RAW,
				FULL_CONTENT: { result: { id: 'm1', plaintextBody } },
			}),
		});
		const got = await ops.messagesGet(ctx, { id: 'm1' });
		expect(got.payload?.body?.size).toBe(3_000_000);
	});
});

describe('sending', () => {
	const file = {
		base64: Buffer.from('%PDF-').toString('base64'),
		filename: 'q3.pdf',
		contentType: 'application/pdf',
	};

	it('sends an email with a file, addresses without names', async () => {
		const server = google({ send_message: { id: 'm9', threadId: 't9' } });
		await expect(
			ops.messagesSend(ctx, {
				to: ['"Lovelace, Ada" <ada@example.com>', 'sam@example.com'],
				cc: 'Kim <kim@example.com>, lee@example.com',
				subject: 'Report',
				text: 'See attached',
				attachments: [file],
			}),
		).resolves.toEqual({ id: 'm9', threadId: 't9' });
		expect(server.calls[0]?.args).toEqual({
			to: ['ada@example.com', 'sam@example.com'],
			cc: ['kim@example.com', 'lee@example.com'],
			subject: 'Report',
			body: 'See attached',
			attachments: [
				{
					content: file.base64,
					filename: 'q3.pdf',
					mimeType: 'application/pdf',
				},
			],
		});
	});

	it('waits for the person, then sends once with their choice', async () => {
		const server = google({
			send_message: {
				ask: { message: '**To:** ada', question: 'Allow Corsair to use it?' },
				result: { id: 'm9', threadId: 't9' },
			},
		});
		const email = { to: 'ada@example.com', subject: 'Hi', text: 'Hi' };
		const held = await failure(ops.messagesSend(ctx, email));
		expect(held).toMatchObject({ name: 'ProviderApprovalRequiredError' });
		await expect(
			ops.messagesSend(
				{
					...ctx,
					approvalAnswers: [
						{ choice: 'ALLOW_ONCE', resume: held.request.resume },
					],
				},
				email,
			),
		).resolves.toMatchObject({ id: 'm9' });
		expect(server.calls.map((c) => c.choice)).toEqual([
			undefined,
			'ALLOW_ONCE',
		]);
	});

	it('answers in the conversation, found by the Message-ID when that is all there is', async () => {
		const server = google({
			search_threads: { threads: [{ id: 't1' }] },
			send_message: { id: 'm9', threadId: 't1' },
		});
		const reply = { to: 'ada@example.com', subject: 'Re: Hi', text: 'Yes' };
		await ops.messagesSend(ctx, { ...reply, threadId: 't1' });
		expect(server.calls.at(-1)?.args.replyThreadId).toBe('t1');
		await ops.messagesSend(ctx, {
			...reply,
			inReplyTo: '<abc@mail.example.com>',
		});
		expect(server.calls[1]?.args.query).toBe(
			'rfc822msgid:abc@mail.example.com',
		);
		expect(server.calls.at(-1)?.args.replyThreadId).toBe('t1');
	});

	it('refreshes an expired sign-in once and goes on', async () => {
		const server = google({ send_message: { id: 'm9' } });
		const refresh = jest.fn(async () => 'good-token');
		await ops.draftsSend({ key: 'old', _refreshAuth: refresh }, { id: 'd1' });
		expect(refresh).toHaveBeenCalledTimes(1);
		expect(server.calls).toEqual([
			{ tool: 'send_message', args: { draftId: 'd1' } },
		]);
	});

	it('says when the day’s limit is reached', async () => {
		google({
			send_message: { error: { text: 'Quota exceeded', code: 429 } },
		});
		await expect(
			failure(ops.draftsSend(ctx, { id: 'd1' })),
		).resolves.toMatchObject({ status: 429, message: 'Quota exceeded' });
	});
});

describe('drafts', () => {
	it('answers the last message of the conversation', async () => {
		const server = google({
			get_thread: { id: 't1', messages: [{ id: 'm1' }, { id: 'm2' }] },
			create_draft: { id: 'd1', messageId: 'm3', threadId: 't1' },
		});
		await expect(
			ops.draftsCreate(ctx, {
				draft: {
					message: { to: 'ada@example.com', text: 'Hi', threadId: 't1' },
				},
			}),
		).resolves.toEqual({ id: 'd1', message: { id: 'm3', threadId: 't1' } });
		expect(server.calls.at(-1)?.args.replyToMessageId).toBe('m2');
	});

	it('refuses a draft whose files Google does not list', async () => {
		google({ get_draft: NO_RAW });
		await expect(
			failure(ops.draftsGet(ctx, { id: 'd1' })),
		).resolves.toMatchObject({ name: 'NotCoveredError' });
	});

	it.each([
		['cc', { cc: [] }],
		['bcc', { bcc: undefined }],
		['to', { to: undefined }],
		['subject', { subject: '' }],
		['text', { text: undefined }],
	])(
		'changes nothing when Google would keep the old %s',
		async (field, without) => {
			const server = google({
				get_draft: {
					id: 'd1',
					toRecipients: ['ada@example.com'],
					ccRecipients: ['boss@example.com'],
					bccRecipients: ['eve@example.com'],
					subject: 'Plan',
					plaintextBody: 'Hello',
				},
			});
			const message = {
				to: ['ada@example.com'],
				cc: ['dana@example.com'],
				bcc: ['eve@example.com'],
				subject: 'Plan',
				text: 'Hello',
				...without,
			};
			const error = await failure(
				ops.draftsUpdate(ctx, { id: 'd1', draft: { message } }),
			);
			expect(error).toMatchObject({ name: 'NotCoveredError' });
			expect(String(error)).toContain(`old ${field} when`);
			expect(server.calls.map((c) => c.tool)).toEqual(['get_draft']);
		},
	);

	it('lists and updates', async () => {
		const server = google({
			get_draft: { id: 'd1', subject: 'Old' },
			list_drafts: {
				drafts: [{ id: 'd1', messageId: 'm1', threadId: 't1' }],
				omittedContent: {
					omittedReasonCounts: [{ omittedCount: 1, reason: 'CONFIDENTIAL' }],
				},
			},
			update_draft: { id: 'd1', messageId: 'm2', threadId: 't1' },
		});
		await expect(ops.draftsList(ctx, { q: 'subject:hi' })).resolves.toEqual({
			drafts: [{ id: 'd1', message: { id: 'm1', threadId: 't1' } }],
			omittedContent: {
				omittedReasonCounts: [{ omittedCount: 1, reason: 'CONFIDENTIAL' }],
			},
		});
		await ops.draftsUpdate(ctx, {
			id: 'd1',
			draft: { message: { subject: 'New', html: '<p>x</p>' } },
		});
		expect(server.calls.at(-1)?.args).toEqual({
			draftId: 'd1',
			subject: 'New',
			htmlBody: '<p>x</p>',
		});
	});
});

describe('labels', () => {
	const labels = [
		{
			labelId: 'Label_1',
			name: 'Work',
			labelType: 'USER',
			labelListVisibility: 'LABEL_SHOW_IF_UNREAD',
			messageListVisibility: 'HIDE',
			threadsUnread: 2,
		},
	];

	it('names everything as gmail does', async () => {
		google({ list_labels: { labels } });
		await expect(ops.labelsGet(ctx, { id: 'Label_1' })).resolves.toEqual({
			id: 'Label_1',
			name: 'Work',
			type: 'user',
			labelListVisibility: 'labelShowIfUnread',
			messageListVisibility: 'hide',
			threadsUnread: 2,
		});
		await expect(
			failure(ops.labelsGet(ctx, { id: 'nope' })),
		).resolves.toMatchObject({ status: 404 });
	});

	it('creates one without making a parent on the side', async () => {
		const server = google({ create_label: labels[0] as object as never });
		await ops.labelsCreate(ctx, {
			label: { name: 'Work', labelListVisibility: 'labelHide' },
		});
		expect(server.calls[0]?.args).toEqual({
			displayName: 'Work',
			labelListVisibility: 'LABEL_HIDE',
			autoCreateParentLabels: false,
		});
	});

	it('changes labels in one call and moves to the trash in another', async () => {
		const server = google({
			update_message_labels: { messageId: 'm1', labelIds: ['STARRED'] },
			trash_message: {},
		});
		await expect(
			ops.messagesModify(ctx, {
				id: 'm1',
				addLabelIds: ['STARRED'],
				removeLabelIds: ['UNREAD'],
			}),
		).resolves.toEqual({ id: 'm1', labelIds: ['STARRED'] });
		await ops.messagesModify(ctx, { id: 'm1', addLabelIds: ['TRASH'] });
		expect(server.calls.map((c) => c.tool)).toEqual([
			'update_message_labels',
			'trash_message',
		]);
	});

	it('says how many of a batch were changed before it failed', async () => {
		google({
			update_message_labels: (c) =>
				c.args.messageId === 'm3'
					? { error: { text: 'Not found', code: 404 } }
					: { result: { messageId: String(c.args.messageId) } },
		});
		const error = await failure(
			ops.messagesBatchModify(ctx, {
				ids: ['m1', 'm2', 'm3'],
				addLabelIds: ['STARRED'],
			}),
		);
		expect(error).toMatchObject({ status: 404 });
		expect(error.message).toBe('2 of 3 messages were changed, then: Not found');
	});
});

describe('threads', () => {
	it('lists, reads and changes them', async () => {
		const server = google({
			search_threads: {
				threads: [{ id: 't1', messages: [{ id: 'm1', snippet: 'Hi' }] }],
			},
			get_thread: {
				id: 't1',
				messages: [{ ...WITH_FILE, threadId: undefined }],
			},
			label_thread: {},
			unlabel_thread: {},
			untrash_thread: {},
		});
		await expect(ops.threadsList(ctx, { q: 'hi' })).resolves.toEqual({
			threads: [{ id: 't1', snippet: 'Hi' }],
		});
		const thread = await ops.threadsGet(ctx, { id: 't1' });
		expect(thread.messages?.[0]).toMatchObject({ id: 'm1', threadId: 't1' });
		expect(thread.messages?.[0]?.payload?.parts).toHaveLength(2);
		await ops.threadsModify(ctx, {
			id: 't1',
			addLabelIds: ['STARRED'],
			removeLabelIds: ['UNREAD', 'TRASH'],
		});
		expect(server.calls.slice(2).map((c) => c.tool)).toEqual([
			'label_thread',
			'unlabel_thread',
			'untrash_thread',
		]);
	});
});

describe('covers', () => {
	it.each([
		['messages.getAttachment', { messageId: 'm1', partId: '1' }],
		['labels.delete', { id: 'Label_1' }],
		['drafts.delete', { id: 'd1' }],
		['messages.list', { in: 'spam' }],
		['messages.list', { q: 'in:anywhere invoice' }],
		['messages.list', { includeSpamTrash: true }],
		['messages.list', { label: 'spam' }],
		['messages.list', { q: 'invoice {is:spam from:ada}' }],
		['messages.list', { in: 'drafts' }],
		['threads.list', { q: 'in:draft' }],
		['threads.list', { labelIds: ['DRAFT'] }],
		['messages.list', { pageToken: '0912' }],
		['messages.list', { userId: 'other@example.com' }],
		['messages.get', { id: 'm1', metadataHeaders: ['Subject', 'Message-ID'] }],
		['messages.send', { raw: 'abc' }],
		['messages.send', { to: 'a@example.com', from: 'alias@example.com' }],
		['drafts.create', { draft: { message: { raw: 'abc' } } }],
		['drafts.send', { id: 'd1', message: { text: 'x' } }],
		['messages.batchModify', { ids: ['a', 'b'], addLabelIds: ['TRASH'] }],
		['messages.batchModify', { ids: ['a'], addLabelIds: ['TRASH', 'SPAM'] }],
		[
			'messages.modify',
			{ id: 'm1', addLabelIds: ['TRASH'], removeLabelIds: ['SPAM'] },
		],
		['messages.batchModify', { ids: Array.from({ length: 101 }, String) }],
	])('leaves %s %o to the normal plugin', (operation, input) => {
		expect(remoteTools.covers(operation, input)).toEqual(expect.any(String));
	});

	it.each([
		['messages.list', { userId: 'me', from: ['ada'], pageToken: 'mcp.50..g2' }],
		['messages.list', undefined],
		['messages.list', { q: '-in:spam label:drafts-2026 "in:drafts"' }],
		['messages.get', { id: 'm1', metadataHeaders: ['subject'] }],
		['messages.send', { to: 'a@example.com', text: 'Hi' }],
		['messages.batchModify', { ids: ['a', 'b'], addLabelIds: ['STARRED'] }],
	])('takes %s %o', (operation, input) => {
		expect(remoteTools.covers(operation, input)).toBeNull();
	});
});
