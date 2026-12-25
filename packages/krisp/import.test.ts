import { createCorsair } from 'corsair/core';
import { krisp } from './index';

const app = createCorsair({
	plugins: [krisp({ key: 'krsp_u_fixture', permissions: { mode: 'open' } })],
});
const mock = jest.spyOn(globalThis, 'fetch');
beforeEach(() => {
	mock.mockReset().mockRejectedValue(new Error('offline'));
});
afterAll(() => {
	mock.mockRestore();
});
const file = {
	base64: 'SGVsbG8=',
	filename: 'call.mp3',
	contentType: 'audio/mpeg',
};
const started = (url: string) =>
	Response.json(
		{ import_id: 'imp_1', url, expires_at: '2026-12-25T10:00:00Z' },
		{ status: 201 },
	);

it('uploads the recording without the API key', async () => {
	const url =
		'https://recordings.s3.us-east-1.amazonaws.com/a?X-Amz-Signature=b';
	mock.mockResolvedValueOnce(started(url));
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await app.krisp.api.recordings.import({ file })).toEqual({
		import_id: 'imp_1',
	});
	const [start, upload] = mock.mock.calls;
	expect(JSON.parse(String(start![1]?.body))).toEqual({
		title: 'call.mp3',
		size: 5,
	});
	expect(String(upload![0])).toBe(url);
	expect(upload![1]?.method).toBe('PUT');
	expect(new Headers(upload![1]?.headers).has('Authorization')).toBe(false);
	expect(await (upload![1]?.body as File).text()).toBe('Hello');
});

it('sends the recording only to Krisp storage and says when it did not arrive', async () => {
	for (const url of [
		'http://recordings.s3.amazonaws.com/a',
		'https://amazonaws.com.example.org/a',
		'not a url',
	]) {
		mock.mockResolvedValueOnce(started(url));
		await expect(app.krisp.api.recordings.import({ file })).rejects.toThrow(
			'was not uploaded',
		);
	}
	expect(mock).toHaveBeenCalledTimes(3);
	mock.mockResolvedValueOnce(started('https://s3.amazonaws.com/a'));
	mock.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(app.krisp.api.recordings.import({ file })).rejects.toThrow(
		'Import imp_1',
	);
});

it('sends nothing for an import it could not follow', async () => {
	const url = 'https://s3.amazonaws.com/a';
	for (const import_id of [undefined, null, '', 'a/b', 'a b', { a: 1 }]) {
		mock.mockResolvedValueOnce(
			Response.json({ import_id, url }, { status: 201 }),
		);
		await expect(app.krisp.api.recordings.import({ file })).rejects.toThrow(
			'no usable import id',
		);
	}
	// One call each: the import was started, and the recording stayed here.
	expect(mock).toHaveBeenCalledTimes(6);
});

it('hands out only an upload address in Krisp storage', async () => {
	const start = () =>
		app.krisp.api.recordings.createUpload({ title: 'Call', size: 5 });
	mock.mockResolvedValueOnce(started('https://s3.amazonaws.com/a'));
	expect(await start()).toMatchObject({ url: 'https://s3.amazonaws.com/a' });
	for (const url of [
		'https://example.org/a',
		'http://s3.amazonaws.com/a',
		'',
	]) {
		mock.mockResolvedValueOnce(started(url));
		await expect(start()).rejects.toThrow('Import imp_1');
	}
});

it('says to check the import when the upload got no clear answer', async () => {
	for (const answer of [undefined, new Response(null, { status: 503 })]) {
		mock.mockResolvedValueOnce(started('https://s3.amazonaws.com/a'));
		if (answer) mock.mockResolvedValueOnce(answer);
		const failure: Error = await app.krisp.api.recordings.import({ file }).then(
			() => new Error('no failure'),
			(e) => e,
		);
		expect(failure.message).toContain(
			'Check import imp_1 with recordings.getImportStatus',
		);
		expect(failure.message).not.toContain('was not uploaded');
	}
});

it('downloads a recording over HTTPS only', async () => {
	await expect(
		app.krisp.api.recordings.import({ file: 'http://example.org/call.mp3' }),
	).rejects.toThrow(/https/i);
	expect(mock).not.toHaveBeenCalled();
});

it.each([
	[
		403,
		'Your plan no longer includes API access.',
		'until the plan is upgraded',
	],
	[403, 'API Key does not have this access.', 'Read or Write'],
	[403, 'Recording storage is full', 'storage of this Krisp account is full'],
	[401, 'This API key was revoked and can no longer be used.', 'revoked'],
	[409, 'This meeting is still processing.', 'try again later'],
	[400, 'Something new about sam@example.org', 'the request was not accepted'],
])('explains %s %s', async (status, error, words) => {
	mock.mockResolvedValueOnce(Response.json({ error }, { status }));
	const failure: Error = await app.krisp.api.meetings.get({ id: 'a' }).then(
		() => new Error('no failure'),
		(e) => e,
	);
	expect(failure.message).toContain(words);
	expect(failure.message).not.toContain('sam@example.org');
});
