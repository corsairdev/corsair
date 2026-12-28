import { endpoints } from './endpoints';

// The handler reads only the token and the renewal from the bound context.
const ctx = () => ({ key: 'mock-access' }) as never;
const API = 'https://api.marketcircle.net/v1';
const file = {
	base64: Buffer.from('proposal').toString('base64'),
	filename: 'proposal.pdf',
	contentType: 'application/pdf',
};
const mock = () => jest.spyOn(globalThis, 'fetch');
const ok = (status = 200) => Response.json({ result: 'ok' }, { status });
const sent = async (n: number) => {
	const [url, init] = mock().mock.calls[n]!;
	const body = init?.body;
	return {
		call: init?.method + ' ' + String(url).replace(API, ''),
		type: new Headers(init?.headers).get('Content-Type'),
		accept: new Headers(init?.headers).get('Accept'),
		body:
			body instanceof Blob
				? await body.text()
				: body && JSON.parse(String(body)),
	};
};

it('makes a file, links it and sends its bytes', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({ location: '/v1/files/5000' }, { status: 201 }),
		)
		.mockResolvedValueOnce(ok());
	expect(
		await endpoints.files.upload(ctx(), {
			file,
			title: 'Proposal',
			link_to: [
				'/v1/contacts/1000',
				'/v1/contacts/1001',
				'/v1/opportunities/7',
			],
		}),
	).toEqual({ location: '/v1/files/5000' });
	expect(await sent(0)).toMatchObject({
		call: 'POST /files',
		body: {
			name: 'proposal.pdf',
			extension: 'pdf',
			title: 'Proposal',
			contacts: [
				{ contact: '/v1/contacts/1000' },
				{ contact: '/v1/contacts/1001' },
			],
			opportunities: [{ opportunity: '/v1/opportunities/7' }],
		},
	});
	expect(await sent(1)).toMatchObject({
		call: 'PUT /files/5000/content',
		type: 'application/pdf',
		body: 'proposal',
	});
});
it('says which record stays when the bytes do not arrive', async () => {
	mock()
		.mockResolvedValueOnce(
			Response.json({ location: '/v1/files/5000' }, { status: 201 }),
		)
		.mockResolvedValueOnce(
			Response.json({ error: 'unknown_failure' }, { status: 400 }),
		);
	await expect(endpoints.files.upload(ctx(), { file })).rejects.toThrow(
		/record \/v1\/files\/5000, but refused its content\. Delete it with files\.delete.*\(unknown_failure\)/,
	);
	mock()
		.mockResolvedValueOnce(
			Response.json({ location: '/v1/files/5000' }, { status: 201 }),
		)
		.mockResolvedValueOnce(
			Response.json({}, { status: 429, headers: { 'Retry-After': '7' } }),
		);
	// The record is made, so this is no call that never ran, which a status of 4xx would say.
	const error = await endpoints.files.upload(ctx(), { file }).catch((e) => e);
	expect(error.message).toContain('/v1/files/5000');
	expect(error).not.toHaveProperty('status');
	for (const lost of [
		Promise.reject(new Error('private')),
		Promise.resolve(Response.json({}, { status: 502 })),
	]) {
		mock()
			.mockResolvedValueOnce(
				Response.json({ location: '/v1/files/5000' }, { status: 201 }),
			)
			.mockReturnValueOnce(lost);
		await expect(endpoints.files.upload(ctx(), { file })).rejects.toThrow(
			'did not say if its content arrived. Look at it with files.download',
		);
	}
});
it('sends nothing when the input is wrong', async () => {
	const spy = mock();
	await expect(
		endpoints.files.upload(ctx(), { file, link_to: ['/v1/users/1'] }),
	).rejects.toThrow('A file can not be linked to that kind of record');
	await expect(
		endpoints.emails.setBody(ctx(), { id: 1, html: '' }),
	).rejects.toThrow('input at html');
	await expect(
		endpoints.images.set(ctx(), { type: 'contacts', id: 1000, file }),
	).rejects.toThrow('the file is not an image');
	expect(spy).not.toHaveBeenCalled();
});
it('downloads a file under its own name', async () => {
	mock().mockResolvedValueOnce(
		new Response('proposal', {
			headers: {
				'Content-Type': 'application/pdf',
				'Content-Disposition': 'attachment; filename="proposal.pdf"',
			},
		}),
	);
	expect(
		await endpoints.files.download(ctx(), { id: '/v1/files/5000' }),
	).toMatchObject({
		filename: 'proposal.pdf',
		contentType: 'application/pdf',
		contentBase64: file.base64,
	});
	expect((await sent(0)).call).toBe('GET /files/5000/content');
});
it('gets and sets the picture of a contact', async () => {
	mock()
		.mockResolvedValueOnce(
			new Response('jpeg', { headers: { 'Content-Type': 'image/jpeg' } }),
		)
		.mockResolvedValueOnce(ok(201));
	expect(
		await endpoints.images.get(ctx(), { type: 'contacts', id: 1000 }),
	).toMatchObject({
		filename: 'contacts-1000.jpg',
		contentType: 'image/jpeg',
	});
	expect(await sent(0)).toMatchObject({
		call: 'GET /contacts/1000/image',
		accept: 'image/jpeg',
	});
	const picture = { ...file, filename: 'mark.png', contentType: 'image/png' };
	await endpoints.images.set(ctx(), {
		type: 'contacts',
		id: '/v1/contacts/1000',
		file: picture,
	});
	expect(await sent(1)).toMatchObject({
		call: 'PUT /contacts/1000/image',
		type: 'image/png',
		body: 'proposal',
	});
});
it('reads and adds the text of an email as HTML', async () => {
	const html =
		'<p>Reset it here: https://example.org/reset?token={{token}}</p>';
	mock()
		.mockResolvedValueOnce(
			new Response(html, { headers: { 'Content-Type': 'text/html' } }),
		)
		.mockResolvedValueOnce(ok(201));
	expect(await endpoints.emails.getBody(ctx(), { id: 4005 })).toEqual({ html });
	expect(await sent(0)).toMatchObject({
		call: 'GET /emails/4005/body',
		accept: 'text/html',
	});
	await endpoints.emails.setBody(ctx(), { id: 4005, html });
	expect(await sent(1)).toMatchObject({
		call: 'PUT /emails/4005/body',
		type: 'text/html; charset=utf-8',
		body: html,
	});
});
it('says to check first when an upload answers something else', async () => {
	for (const body of [
		{ saved: true },
		{ result: 'error' },
		{ result: 'company_not_found' },
	]) {
		mock().mockResolvedValueOnce(Response.json(body));
		await expect(
			endpoints.emails.setBody(ctx(), { id: 4005, html: '<p>Hi</p>' }),
		).rejects.toThrow('Check the outcome before retrying');
	}
});
it('refuses an address of another type', async () => {
	const spy = mock();
	for (const run of [
		() =>
			endpoints.images.get(ctx(), {
				type: 'contacts',
				id: '/v1/companies/1000',
			}),
		() =>
			endpoints.images.set(ctx(), {
				type: 'companies',
				id: '/v1/contacts/1000',
				file,
			}),
		() =>
			endpoints.images.delete(ctx(), {
				type: 'contacts',
				id: '/v1/companies/1000',
			}),
		() =>
			endpoints.records.setOwner(ctx(), {
				type: 'contacts',
				id: '/v1/companies/1000',
				body: { owner: '/v1/users/2' },
			}),
		() =>
			endpoints.records.listEmails(ctx(), {
				type: 'contacts',
				id: '/v1/companies/1000',
			}),
		() =>
			endpoints.trash.get(ctx(), {
				type: 'contacts',
				id: '/v1/companies/1000',
			}),
		() =>
			endpoints.trash.restore(ctx(), {
				type: 'contacts',
				id: '/v1/companies/1000',
			}),
	])
		await expect(run()).rejects.toThrow(
			'input at id. The address belongs to another type of record.',
		);
	expect(spy).not.toHaveBeenCalled();
});
it('downloads a file as large as one that can be uploaded', async () => {
	const big = new Uint8Array(33 * 1024 * 1024);
	mock().mockResolvedValueOnce(
		new Response(big, { headers: { 'Content-Type': 'application/pdf' } }),
	);
	expect((await endpoints.files.download(ctx(), { id: 5000 })).byteLength).toBe(
		big.length,
	);
	mock().mockResolvedValueOnce(new Response(new Uint8Array(51 * 1024 * 1024)));
	await expect(endpoints.files.download(ctx(), { id: 5000 })).rejects.toThrow(
		'over 50 MB',
	);
});
