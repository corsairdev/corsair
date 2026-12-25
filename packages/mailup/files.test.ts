import { endpoints } from './endpoints';

// The handler reads only the token from the bound context.
const ctx = { key: 'mock-access' } as never;
const file = {
	base64: Buffer.from('%PDF').toString('base64'),
	filename: 'brochure.pdf',
	contentType: 'application/pdf',
};
const args = { list_id: 2, message_id: 24, slot: 2 };
const first = {
	Name: '24/jp.txt',
	Path: 'http://d0i4f.s57.it\\download\\jp.txt',
	Slot: 1,
};
const added = [first, { Name: '24/brochure.pdf', Path: 'x', Slot: 2 }];
const add = endpoints.messageAttachments.add;
const mock = () => jest.spyOn(globalThis, 'fetch');

it('sends the file as base64 to a free slot', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json([first]))
		.mockResolvedValueOnce(Response.json(added));
	expect(await add(ctx, { ...args, file })).toEqual(added);
	const [url, init] = spy.mock.calls[1]!;
	expect(String(url)).toBe(
		'https://services.mailup.com/API/v1.1/Rest/ConsoleService.svc/Console/List/2/Email/24/Attachment/2',
	);
	expect(init?.method).toBe('POST');
	expect(JSON.parse(String(init?.body))).toEqual({
		Base64Data: file.base64,
		Name: 'brochure.pdf',
		Slot: 2,
		idList: 2,
		idMessage: 24,
	});
});
it('never replaces a file that is there', async () => {
	const spy = mock().mockResolvedValueOnce(Response.json(added));
	await expect(add(ctx, { ...args, file })).rejects.toThrow(
		'changed nothing: slot 2',
	);
	expect(spy).toHaveBeenCalledTimes(1);
});
it('refuses an http link and a sixth slot before any request', async () => {
	const spy = mock();
	await expect(
		add(ctx, { ...args, file: 'http://example.org/a.pdf' }),
	).rejects.toThrow();
	await expect(add(ctx, { ...args, slot: 6, file })).rejects.toThrow(
		'input at slot.',
	);
	expect(spy).not.toHaveBeenCalled();
});
it('says to check when the upload may have worked', async () => {
	for (const last of [Response.json('text'), new Error('private')]) {
		const spy = mock().mockResolvedValueOnce(Response.json([]));
		if (last instanceof Error) spy.mockRejectedValueOnce(last);
		else spy.mockResolvedValueOnce(last);
		await expect(add(ctx, { ...args, file })).rejects.toThrow(
			'Check the outcome before retrying',
		);
	}
});
