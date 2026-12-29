import { upload } from './endpoints/files';

jest.mock('corsair/core', () => ({ logEventFromContext: jest.fn() }));

// Not valid UTF-8: sent as text, these bytes would be lost.
const PDF = Buffer.from([0x25, 0x50, 0x44, 0x46, 0xff, 0xfe, 0x00, 0x80]);

const sent: Request[] = [];
const originalFetch = global.fetch;

beforeEach(() => {
	sent.length = 0;
	global.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
		sent.push(new Request(input, init));
		return Response.json({});
	}) as typeof fetch;
});
afterEach(() => {
	global.fetch = originalFetch;
});

// any: a stand-in for the bound plugin context, with only what this call reads
const ctx = { key: 'token', db: {} } as any;
const body = async () =>
	Buffer.from((await sent[0]?.arrayBuffer()) ?? new ArrayBuffer(0));

describe('dropbox files.upload', () => {
	it('uploads a file byte for byte', async () => {
		await upload(ctx, {
			path: '/Reports/q3.pdf',
			file: { base64: PDF.toString('base64') },
		});
		expect((await body()).equals(PDF)).toBe(true);
		expect(sent[0]?.headers.get('content-type')).toBe(
			'application/octet-stream',
		);
	});

	it('still uploads text, an empty file included', async () => {
		await upload(ctx, { path: '/Reports/q3.pdf', content: 'a,b' });
		expect((await body()).toString()).toBe('a,b');
		sent.length = 0;
		await upload(ctx, { path: '/Reports/q3.pdf', content: '' });
		expect((await body()).toString()).toBe('');
	});

	it('asks for one of file and content, before sending anything', async () => {
		const both = { file: { base64: 'aGk=' }, content: 'hi' };
		await expect(
			upload(ctx, { path: '/Reports/q3.pdf', ...both }),
		).rejects.toThrow(/one of them/);
		await expect(upload(ctx, { path: '/Reports/q3.pdf' })).rejects.toThrow(
			/one of them/,
		);
		expect(sent).toEqual([]);
	});

	it('takes a name in any script: the header is ASCII, and reads back as the same path', async () => {
		const path = '/履歴書/résumé ✍️.pdf';
		await upload(ctx, { path, content: 'x' });
		const header = sent[0]?.headers.get('dropbox-api-arg') ?? '';
		expect(header).toMatch(/^[\x20-\x7e]+$/);
		expect(JSON.parse(header).path).toBe(path);
	});
});
