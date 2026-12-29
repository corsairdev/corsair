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
const uploaded = async () => {
	const part = (await sent[0]?.formData())?.get('file');
	if (!(part instanceof Blob)) throw new Error('no file part');
	return { name: part.name, bytes: Buffer.from(await part.arrayBuffer()) };
};

describe('box files.upload', () => {
	it('uploads a file byte for byte', async () => {
		await upload(ctx, {
			name: 'q3.pdf',
			parent_id: '0',
			file: { base64: PDF.toString('base64') },
		});
		const got = await uploaded();
		expect(got.name).toBe('q3.pdf');
		expect(got.bytes.equals(PDF)).toBe(true);
	});

	it('still uploads text, an empty file included', async () => {
		await upload(ctx, { name: 'q3.pdf', parent_id: '0', content: 'a,b' });
		expect((await uploaded()).bytes.toString()).toBe('a,b');
		sent.length = 0;
		await upload(ctx, { name: 'q3.pdf', parent_id: '0', content: '' });
		expect((await uploaded()).bytes.toString()).toBe('');
	});

	it('asks for one of file and content, before sending anything', async () => {
		const both = { file: { base64: 'aGk=' }, content: 'hi' };
		await expect(
			upload(ctx, { name: 'q3.pdf', parent_id: '0', ...both }),
		).rejects.toThrow(/one of them/);
		await expect(
			upload(ctx, { name: 'q3.pdf', parent_id: '0' }),
		).rejects.toThrow(/one of them/);
		expect(sent).toEqual([]);
	});
});
