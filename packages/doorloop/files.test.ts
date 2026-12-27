import { ApiError } from 'corsair/http';
import { endpoints } from './endpoints';

// The handlers read only the key from the bound context.
const ctx = { key: 'mock-access' } as never;
const file = {
	base64: Buffer.from('photo').toString('base64'),
	filename: 'photo.jpg',
	contentType: 'image/jpeg',
};
const mock = () => jest.spyOn(globalThis, 'fetch');
const linkedResource = { resourceId: 'l1', resourceType: 'LEASE' } as const;
const { files, properties, units } = endpoints;

it('sends a file as a form with its record', async () => {
	const saved = { id: 'f1', name: 'photo.jpg', linkedResource };
	const spy = mock()
		.mockResolvedValueOnce(Response.json(saved))
		.mockResolvedValueOnce(new Response(''));
	expect(
		await files.upload(ctx, {
			file,
			linkedResource,
			notes: 'Signed',
			tags: ['t1'],
		}),
	).toEqual(saved);
	const [url, init] = spy.mock.calls[0]!;
	expect([String(url), init?.method]).toEqual([
		'https://app.doorloop.com/api/files',
		'POST',
	]);
	const headers = new Headers(init?.headers);
	// fetch sets the type, with the boundary of the form.
	expect([headers.get('Authorization'), headers.get('Content-Type')]).toEqual([
		'Bearer mock-access',
		null,
	]);
	const form = init?.body as FormData;
	const sent = form.get('file') as File;
	expect([sent.name, sent.type, await sent.text()]).toEqual([
		'photo.jpg',
		'image/jpeg',
		'photo',
	]);
	expect([...form].slice(1)).toEqual([
		['name', 'photo.jpg'],
		['notes', 'Signed'],
		['linkedResource', '{"resourceId":"l1","resourceType":"LEASE"}'],
		['tags', '["t1"]'],
	]);
	// The reference shows no reply, so a blank one is fine too.
	expect(
		await files.upload(ctx, { file, linkedResource, name: 'lease.jpg' }),
	).toBeNull();
	expect((spy.mock.calls[1]![1]?.body as FormData).get('name')).toBe(
		'lease.jpg',
	);
});
it('sends a listing picture as base64', async () => {
	const spy = mock()
		.mockResolvedValueOnce(
			Response.json({
				id: 'p1',
				name: 'Elm',
				type: 'RESIDENTIAL_CONDO',
				address: {},
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ id: 'u1', name: '2B', property: 'p1' }),
		);
	expect(
		await properties.addPicture(ctx, { property_id: 'p1', file }),
	).toMatchObject({ id: 'p1' });
	expect(await units.addPicture(ctx, { unit_id: 'u1', file })).toMatchObject({
		id: 'u1',
	});
	expect(
		spy.mock.calls.map(([url, init]) => [
			String(url),
			init?.method,
			JSON.parse(String(init?.body)),
		]),
	).toEqual([
		[
			'https://app.doorloop.com/api/properties/p1/pictures',
			'POST',
			{ name: 'photo.jpg', contentBase64: file.base64 },
		],
		[
			'https://app.doorloop.com/api/units/u1/pictures',
			'POST',
			{ name: 'photo.jpg', contentBase64: file.base64 },
		],
	]);
});
it('refuses an http link, a bad ID and an unknown field before any request', async () => {
	const spy = mock();
	await expect(
		properties.addPicture(ctx, {
			property_id: 'p1',
			file: 'http://example.org/a.jpg',
		}),
	).rejects.toThrow();
	await expect(
		properties.addPicture(ctx, { property_id: '../p1', file }),
	).rejects.toThrow('input at property_id.');
	const extra = { unit_id: 'u1', file, rank: 1 };
	await expect(units.addPicture(ctx, extra)).rejects.toThrow(
		'input at request.',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('says to check when an upload may have worked', async () => {
	mock()
		.mockResolvedValueOnce(Response.json({ message: 'private' }))
		.mockRejectedValueOnce(new Error('private'));
	for (let i = 0; i < 2; i++)
		await expect(
			units.addPicture(ctx, { unit_id: 'u1', file }),
		).rejects.toThrow('Check the outcome before retrying');
	mock().mockResolvedValueOnce(
		Response.json({ message: 'Access Denied' }, { status: 403 }),
	);
	await expect(
		files.upload(ctx, { file, linkedResource }),
	).rejects.toBeInstanceOf(ApiError);
});
it('follows a download to the storage without the key', async () => {
	const spy = mock()
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { Location: 'https://files.example.org/a?sig=1' },
			}),
		)
		.mockResolvedValueOnce(
			new Response('data', { headers: { 'Content-Type': 'text/plain' } }),
		)
		.mockResolvedValueOnce(
			new Response(null, {
				status: 302,
				headers: { Location: 'http://files.example.org/a' },
			}),
		);
	expect(await files.download(ctx, { file_id: 'f1' })).toEqual({
		contentType: 'text/plain',
		size: 4,
		base64: Buffer.from('data').toString('base64'),
	});
	const [url, init] = spy.mock.calls[1]!;
	expect([String(url), init?.headers, init?.redirect]).toEqual([
		'https://files.example.org/a?sig=1',
		undefined,
		'error',
	]);
	await expect(files.download(ctx, { file_id: 'f1' })).rejects.toThrow(
		'without encryption',
	);
	expect(spy).toHaveBeenCalledTimes(3);
});
