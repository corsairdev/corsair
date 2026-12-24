import { createHash } from 'node:crypto';
import { discovery, operationIds } from './endpoints/discovery';
import { execute, UPLOAD_MAX_BYTES } from './endpoints/execute';
import { inputSchemas } from './endpoints/schemas';

// The real resolveFileInput, with links served from memory instead of the network.
jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return {
		...actual,
		// unknown: a pass-through to the real resolveFileInput, which checks its own arguments.
		resolveFileInput: (input: unknown, options: unknown) =>
			actual.resolveFileInput(input, options, mockLinks),
	};
});

// The body is only read when a download is allowed to start.
const mockServed = new Map<
	string,
	{ status?: number; headers: Record<string, string>; body?: string }
>();
const mockLinks = {
	resolve: async () => ['93.184.216.34'],
	transport: async (url: URL) => {
		const file = mockServed.get(url.toString());
		return {
			status: file ? (file.status ?? 200) : 404,
			headers: file?.headers ?? {},
			body: (async function* () {
				if (file?.body) yield Buffer.from(file.body);
			})(),
		};
	},
};

const uploads = operationIds.filter((id) => discovery.operations[id].upload);
const edit = { packageName: 'com.example.app', editId: '1' };
const link = 'https://files.example.com/app.aab';
const dataUrl = (type: string, bytes: Uint8Array | string) =>
	`data:${type};base64,${Buffer.from(bytes).toString('base64')}`;

describe('Google Play uploads', () => {
	let fetchMock: jest.SpyInstance<
		ReturnType<typeof fetch>,
		Parameters<typeof fetch>
	>;
	beforeEach(() => {
		fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => Response.json({ versionCode: 7 }));
	});
	afterEach(() => {
		jest.restoreAllMocks();
		mockServed.clear();
	});

	const sent = () => {
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		return {
			url: new URL(String(url)),
			type: new Headers(init?.headers).get('Content-Type'),
			body: init?.body as Blob,
		};
	};

	it('covers the seven operations Google gives an upload address', () => {
		expect(uploads).toEqual([
			'edits.apks.upload',
			'edits.bundles.upload',
			'edits.deobfuscationFiles.upload',
			'edits.expansionFiles.upload',
			'edits.images.upload',
			'internalAppSharingArtifacts.uploadApk',
			'internalAppSharingArtifacts.uploadBundle',
		]);
	});

	it.each(uploads)('%s takes a link, {url} or {base64} as file', (id) => {
		// unknown: some of these values are ones the type refuses.
		const fileOf = (file: unknown) =>
			inputSchemas[id]
				.safeParse({ file })
				.error?.issues.filter(({ path }) => path[0] === 'file') ?? [];
		for (const file of [
			link,
			{ url: link, contentType: 'application/octet-stream' },
			{ base64: 'dGVzdA==' },
		]) {
			expect(fileOf(file)).toEqual([]);
		}
		expect(fileOf({ path: '/tmp/app.aab' })).toHaveLength(1);
		expect(fileOf(undefined)).toHaveLength(1);
	});

	it.each([
		['a link', link],
		['{url}', { url: link }],
	])(
		'downloads %s, through a redirect, and sends its bytes',
		async (_, file) => {
			const storage = 'https://storage.example.com/signed';
			mockServed.set(link, { status: 302, headers: { location: storage } });
			mockServed.set(storage, {
				headers: { 'content-type': 'application/x-authorware-bin' },
				body: 'bundle bytes',
			});
			await execute(
				'edits.bundles.upload',
				{ key: 'token' },
				{ ...edit, file },
			);
			expect(fetchMock).toHaveBeenCalledTimes(1);
			expect(await sent().body.text()).toBe('bundle bytes');
			expect(sent().type).toBe('application/octet-stream');
		},
	);

	it('sends a 64 MB bundle whole, in one request', async () => {
		const bytes = Buffer.alloc(64 * 1024 * 1024, 'aab');
		await expect(
			execute(
				'edits.bundles.upload',
				{ key: 'token' },
				{ ...edit, file: { base64: bytes.toString('base64') } },
			),
		).resolves.toEqual({ versionCode: 7 });
		expect(fetchMock).toHaveBeenCalledTimes(1);
		const { url, body } = sent();
		expect(url.pathname).toBe(
			'/upload/androidpublisher/v3/applications/com.example.app/edits/1/bundles',
		);
		expect(url.searchParams.get('uploadType')).toBe('media');
		const digest = (data: Uint8Array) =>
			createHash('sha256').update(data).digest('hex');
		expect(digest(new Uint8Array(await body.arrayBuffer()))).toBe(
			digest(bytes),
		);
	});

	it.each([
		// What servers call these files, and the only types Google takes for them.
		['application/x-authorware-bin', 'application/octet-stream'],
		['application/zip', 'application/octet-stream'],
		['application/octet-stream', 'application/octet-stream'],
	])('sends a bundle served as %s as %s', async (stated, type) => {
		await execute(
			'edits.bundles.upload',
			{ key: 'token' },
			{ ...edit, file: dataUrl(stated, 'bundle') },
		);
		expect(sent().type).toBe(type);
		expect(await sent().body.text()).toBe('bundle');
	});

	it('sends a text mapping file as the type Google takes', async () => {
		await execute(
			'edits.deobfuscationFiles.upload',
			{ key: 'token' },
			{
				...edit,
				apkVersionCode: 7,
				deobfuscationFileType: 'proguard',
				file: dataUrl('text/plain', 'a.b.C -> a:'),
			},
		);
		expect(sent().type).toBe('application/octet-stream');
	});

	it('keeps the APK type, which Google lists', async () => {
		const type = 'application/vnd.android.package-archive';
		await execute(
			'edits.apks.upload',
			{ key: 'token' },
			{ ...edit, file: dataUrl(type, 'apk') },
		);
		expect(sent().type).toBe(type);
	});

	it.each([
		['image/webp', [1, 2, 3], 'image/webp'],
		['application/octet-stream', [0x89, 0x50, 0x4e, 0x47], 'image/png'],
		['application/octet-stream', [0xff, 0xd8, 0xff, 0xe0], 'image/jpeg'],
	])('sends an image served as %s (%j) as %s', async (stated, bytes, type) => {
		await execute(
			'edits.images.upload',
			{ key: 'token' },
			{
				...edit,
				language: 'en-US',
				imageType: 'icon',
				file: dataUrl(stated, new Uint8Array(bytes)),
			},
		);
		expect(sent().type).toBe(type);
	});

	it('refuses base64 over the limit before asking Google', async () => {
		const base64 = Buffer.alloc(UPLOAD_MAX_BYTES + 1).toString('base64');
		await expect(
			execute(
				'edits.bundles.upload',
				{ key: 'token' },
				{ ...edit, file: { base64 } },
			),
		).rejects.toThrow('larger than the 100 MB limit');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	const sized = (megabytes: number) => ({
		headers: { 'content-length': String(megabytes * 1024 * 1024) },
	});
	it.each([
		['over 100 MB', link, sized(101), 'larger than the 100 MB limit'],
		['that is gone', link, undefined, '404'],
		['on plain http', 'http://files.example.com/a', sized(1), 'https'],
		[
			'that redirects to plain http',
			link,
			{ status: 302, headers: { location: 'http://files.example.com/a' } },
			'https',
		],
	])('refuses a link %s before asking Google', async (_, file, served, why) => {
		if (served) mockServed.set(file, served);
		await expect(
			execute('edits.bundles.upload', { key: 'token' }, { ...edit, file }),
		).rejects.toThrow(why);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('holds an image to the 15 MB Google takes', async () => {
		mockServed.set(link, sized(16));
		await expect(
			execute(
				'edits.images.upload',
				{ key: 'token' },
				{ ...edit, language: 'en-US', imageType: 'icon', file: link },
			),
		).rejects.toThrow('larger than the 15 MB limit');
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
