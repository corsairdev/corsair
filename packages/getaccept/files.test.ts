import { endpoints } from './endpoints';

// The handlers read the key alone from the bound context.
const ctx = { key: 'mock-access' } as never;
const mock = () => jest.spyOn(globalThis, 'fetch');
const file = {
	base64: Buffer.from('%PDF-1.4').toString('base64'),
	filename: 'proposal.pdf',
	contentType: 'application/pdf',
};
async function form(call?: Parameters<typeof fetch>) {
	const sent: Record<string, string> = {};
	const body = call?.[1]?.body as FormData;
	for (const [key, value] of body.entries())
		sent[key] = typeof value === 'string' ? value : await value.text();
	return sent;
}

// The replies are the examples in GetAccept's reference.
it.each([
	[
		'files',
		'upload',
		'/v1/upload',
		{ file_id: 'pvmhqx9n.pdf', file_status: 'file.uploaded' },
	],
	[
		'attachments',
		'upload',
		'/v1/upload/attachment',
		{ status: 1, id: 'pvmhqx9n', file_id: '3f9c1ab77de42', type: 'file' },
	],
	[
		'videos',
		'upload',
		'/v1/upload/video',
		{ status: 1, id: 'pvmhqx9n', job_id: 'pvmhqx9n', video_id: 'pvmhqx9n' },
	],
] as const)('%s.%s sends one file', async (group, action, path, reply) => {
	const spy = mock().mockResolvedValueOnce(Response.json(reply));
	// The table picks the operation, so its type is only known at run time.
	const run = (
		endpoints[group] as unknown as Record<
			string,
			(ctx: never, args: object) => Promise<object | null>
		>
	)[action]!;
	expect(await run(ctx, { file })).toEqual(reply);
	const [url, init] = spy.mock.calls[0]!;
	expect(String(url)).toBe('https://api.getaccept.com' + path);
	expect(new Headers(init?.headers).get('Content-Type')).toBeNull();
	expect(await form(spy.mock.calls[0])).toEqual({
		file_name: 'proposal.pdf',
		file: '%PDF-1.4',
	});
});
it('archives a signed document with its details', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json({ document: { id: 'xy45za9', name: 'The big proposal' } }),
	);
	const out = await endpoints.documents.archiveSigned(ctx, {
		file,
		name: 'The big proposal',
		value: 8400,
		sign_date: '2026-01-15',
	});
	expect(out?.document?.id).toBe('xy45za9');
	expect(await form(spy.mock.calls[0])).toMatchObject({
		name: 'The big proposal',
		value: '8400',
		sign_date: '2026-01-15',
	});
});
it('takes the empty reply for an attachment slot, and only there', async () => {
	const spy = mock().mockImplementation(
		async () => new Response(null, { status: 204 }),
	);
	const slot = { documentId: 'd1', documentAttachmentId: 'a1', file };
	expect(await endpoints.attachments.uploadToDocument(ctx, slot)).toBeNull();
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://api.getaccept.com/v1/documents/d1/attachments/a1/upload',
	);
	expect(await form(spy.mock.calls[0])).not.toHaveProperty('documentId');
	await expect(endpoints.files.upload(ctx, { file })).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('downloads a document as a PDF', async () => {
	const spy = mock().mockResolvedValueOnce(new Response('%PDF-1.7 signed'));
	expect(
		await endpoints.documents.download(ctx, { id: 'xy45za9' }),
	).toMatchObject({
		filename: 'document-xy45za9.pdf',
		contentType: 'application/pdf',
	});
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://api.getaccept.com/v1/documents/xy45za9/download?direct=true',
	);
	mock().mockResolvedValueOnce(Response.json({ document_url: 'https://x' }));
	await expect(
		endpoints.documents.download(ctx, { id: 'xy45za9' }),
	).rejects.toThrow('Invalid or empty');
});
it('always says whether to send when it creates something', async () => {
	const spy = mock().mockImplementation(async () =>
		Response.json({ id: 'xy45za9' }),
	);
	const body = { name: 'Offer', template_id: 't1' };
	await endpoints.documents.create(ctx, { body });
	await endpoints.documents.createAndSend(ctx, { body });
	const [draft, sent] = spy.mock.calls.map(([, init]) =>
		JSON.parse(String(init?.body)),
	);
	expect(draft).toEqual({
		...body,
		is_automatic_sending: false,
		is_scheduled_sending: false,
	});
	expect(sent).toEqual({ ...body, is_automatic_sending: true });
	for (const extra of [
		{ is_automatic_sending: true },
		{ scheduled_sending_time: '2026-01-15' },
	])
		await expect(
			// The compiler refuses these too. This checks the schema an agent's call meets.
			endpoints.documents.create(ctx, { body: { ...body, ...extra } } as never),
		).rejects.toThrow('Invalid GetAccept documents.create input');
	expect(spy).toHaveBeenCalledTimes(2);
});
it('needs an event for a webhook, because GetAccept deletes one without it', async () => {
	const spy = mock();
	await expect(
		endpoints.subscriptions.create(ctx, {
			body: { target_url: 'https://example.org' },
		} as never),
	).rejects.toThrow('body.event');
	await expect(
		endpoints.subscriptions.replace(ctx, {
			id: 's1',
			body: {
				event: 'document.signed',
				target_url: 'https://example.org',
				payload: '***',
			},
		}),
	).rejects.toThrow('body.payload');
	expect(spy).not.toHaveBeenCalled();
});
it('reads the empty answer of a company without tags', async () => {
	mock().mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(await endpoints.tags.list(ctx, {})).toBeNull();
	mock().mockResolvedValueOnce(Response.json({}));
	await expect(endpoints.documents.listPages(ctx, { documentId: 'd1' }))
		.rejects // a page list without pages is malformed
		.toThrow('Invalid or empty');
});
it('returns the text of a template as it was written', async () => {
	const code =
		'<a href="https://example.com/reset-password/{{token}}?token=abc">your code is 123456</a>';
	const spy = mock()
		.mockResolvedValueOnce(Response.json({ id: 't1', name: 'Welcome', code }))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const read = await endpoints.emailTemplates.get(ctx, {
		emailTemplateId: 't1',
	});
	expect(JSON.stringify(read)).toContain('reset-password/{{token}}?token=abc');
	await endpoints.emailTemplates.update(ctx, {
		emailTemplateId: 't1',
		body: { code },
	});
	expect(JSON.parse(String(spy.mock.calls[1]![1]?.body))).toEqual({ code });
});

it('asks for the job of an uploaded video', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ status: 1, id: 'pvmhqx9n', video_id: 'pvmhqx9n' }),
	);
	await expect(endpoints.videos.upload(ctx, { file })).rejects.toThrow(
		'GetAccept accepted videos.upload, but its reply was unexpected',
	);
});

// GetAccept leaves these lists out when they are empty.
it.each([
	[
		'envelopes',
		'get',
		{ envelopeId: 'e1' },
		{
			id: 'e1',
			document_ids: ['d1'],
			documents: [{ id: 'd1' }],
			recipients: [{ id: 'r1' }],
		},
	],
	['templates', 'listFieldRoles', { templateId: 't1' }, { roles: [] }],
	['folders', 'list', {}, { current: null }],
	['folders', 'get', { id: 'f1' }, { current: { id: 'f1' } }],
	['messageTemplates', 'get', { communicationTemplateId: 'm1' }, { id: 'm1' }],
] as const)(
	'%s.%s takes a reply without its list',
	async (group, action, args, reply) => {
		mock().mockResolvedValueOnce(Response.json(reply));
		// The table picks the operation, so its type is only known at run time.
		const run = (
			endpoints[group] as unknown as Record<
				string,
				(ctx: never, args: object) => Promise<object>
			>
		)[action]!;
		expect(await run(ctx, args)).toEqual(reply);
	},
);
it('leaves the support chat hashes out of a session', async () => {
	const plain = { user_hash: 'a1', entity_hash: 'b2' };
	const proofs = { iio_hash: 'x', iio_hash_ios: 'y', iio_hash_android: 'z' };
	mock().mockResolvedValueOnce(
		Response.json({ user: { ...plain, ...proofs }, ...plain, ...proofs }),
	);
	const session = await endpoints.users.getSession(ctx, { id: 'u1' });
	expect(session).toEqual({ user: plain, ...plain });
});
