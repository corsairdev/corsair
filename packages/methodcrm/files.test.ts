import * as http from 'corsair/http';
import { endpoints } from './endpoints';

// Downloads go through a pinned connection of the SDK, which fetch mocks can't reach.
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, resolveFileInput: jest.fn(actual.resolveFileInput) };
});

// The handler reads only the key and the renewal from the bound context.
const ctx = (extra: object = {}) => ({ key: 'mock-access', ...extra }) as never;
const file = {
	base64: Buffer.from('report').toString('base64'),
	filename: 'report.pdf',
	contentType: 'application/pdf',
};
const saved = {
	id: 'f1',
	filename: 'report.pdf',
	fileExtension: 'pdf',
	size: 6,
	links: null,
};
const mock = () => jest.spyOn(globalThis, 'fetch');

it('sends the file the way the examples of Method do', async () => {
	const spy = mock().mockResolvedValueOnce(
		Response.json(saved, { status: 201 }),
	);
	const args = { table: 'Contacts', recordId: 4, file };
	expect(await endpoints.files.upload(ctx(), args)).toEqual(saved);
	const [url, init] = spy.mock.calls[0]!;
	expect([init?.method, String(url)]).toEqual([
		'POST',
		'https://rest.method.me/api/v1/files',
	]);
	const form = [...(init?.body as FormData)].map(([name, value]) => [
		name,
		typeof value === 'string' ? value : value.name,
	]);
	expect(form).toEqual([
		['', 'report.pdf'],
		['table', 'Contacts'],
		['recordId', '4'],
		['attachToEmail', 'false'],
	]);
});
it('sends nothing when the input is wrong', async () => {
	const spy = mock();
	// The last one has a field that TypeScript would refuse as well.
	for (const [args, place] of [
		[{ table: 'Users', recordId: 4, file }, 'table. Users and their rights'],
		[{ table: 'Contacts', recordId: 0, file }, 'recordId'],
		[{ table: 'Contacts', recordId: 4, file, attachToEmail: true }, 'request'],
	] as const)
		await expect(endpoints.files.upload(ctx(), { ...args })).rejects.toThrow(
			'input at ' + place,
		);
	expect(spy).not.toHaveBeenCalled();
});
it('says to check first when an upload answers something else', async () => {
	mock().mockResolvedValueOnce(Response.json({ filename: 'report.pdf' }));
	await expect(
		endpoints.files.upload(ctx(), { table: 'Contacts', recordId: 4, file }),
	).rejects.toThrow('Check the outcome before retrying');
});
it('downloads a file through its own link and keeps the key at Method', async () => {
	jest.spyOn(Date, 'now').mockReturnValue(1_800_000_000_000);
	const link = 'https://files.example.org/report.pdf?sig=1';
	const spy = mock().mockResolvedValueOnce(Response.json(link));
	const resolve = jest.mocked(http.resolveFileInput);
	resolve.mockResolvedValueOnce(await http.resolveFileInput(file));
	const reply = await endpoints.files.download(ctx(), { fileId: 'f1' });
	expect(reply).toMatchObject({
		contentType: 'application/pdf',
		filename: 'report.pdf',
		contentBase64: file.base64,
		sourceUrl: link,
		// The link works for 20 minutes.
		sourceUrlExpiresAt: '2027-01-15T08:20:00.000Z',
	});
	expect(String(spy.mock.calls[0]![0])).toBe(
		'https://rest.method.me/api/v1/files/f1/url',
	);
	expect(spy).toHaveBeenCalledTimes(1);
	const [source, options] = resolve.mock.lastCall!;
	expect(source).toBe(link);
	expect(options).toMatchObject({ httpsOnly: true });
	expect(JSON.stringify(resolve.mock.lastCall)).not.toContain('mock-access');
});
it('stops when there is no link', async () => {
	mock().mockResolvedValueOnce(Response.json('http://files.example.org/a'));
	await expect(
		endpoints.files.download(ctx(), { fileId: 'f1' }),
	).rejects.toThrow('did not get a link');
});
