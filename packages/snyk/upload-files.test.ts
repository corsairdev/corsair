import type { SnykContext } from './index';
import { createSnykOperation } from './index';
import { snykUploadForm } from './upload-files';

// Y59: uploadRevisions.uploadFiles sends each file as one multipart part
// named by its path (Snyk's reference: "The name of each part is the file
// path ... use / as the directory separator"). The input takes the files
// themselves, so a call can't send an empty form that Snyk accepts.

const KEY = 'snyk-test-token-5c1e9a';
const ORG = '4a18d42f-0706-4ad0-b127-24078731fbed';
const REVISION = '7d3773f7-56a3-58dd-9434-38b0799e8315';

const ctx = () =>
	({
		key: KEY,
		options: {},
		$getAccountId: async () => 'test-account',
	}) as unknown as SnykContext;

afterEach(() => jest.restoreAllMocks());

/** The multipart body as it goes on the wire, with the boundary named `B`. */
async function wireOf(body: unknown): Promise<string> {
	const request = new Request('https://api.snyk.io/upload', {
		method: 'POST',
		body: body as FormData,
	});
	const type = request.headers.get('content-type') ?? '';
	const boundary = /boundary=(.+)$/.exec(type)?.[1] ?? '';
	expect(boundary).not.toBe('');
	// A CRLF after the closing boundary is optional (RFC 2046); Node versions differ.
	return (await request.text()).split(boundary).join('B').replace(/\r\n$/, '');
}

const PACKAGE_JSON =
	'{"name": "payments-ledger", "dependencies": {"qs": "6.5.2"}}';
const LEDGER_JS =
	"const qs = require('qs');\nmodule.exports = (q) => qs.parse(q);\n";

describe('uploadRevisions.uploadFiles (Y59)', () => {
	it('sends one part per file, named by its path, and lets fetch set the boundary', async () => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 204 }));
		await createSnykOperation('uploadRevisions.uploadFiles')(ctx(), {
			org_id: ORG,
			upload_revision_id: REVISION,
			files: [
				{ path: 'package.json', content: PACKAGE_JSON },
				{ path: 'src/ledger.js', content: LEDGER_JS },
			],
		});
		expect(fetch).toHaveBeenCalledTimes(1);
		const call = fetch.mock.calls[0];
		expect(String(call?.[0])).toBe(
			`https://api.snyk.io/rest/orgs/${ORG}/upload_revisions/${REVISION}/files?version=2026-09-09`,
		);
		const init = call?.[1] as RequestInit;
		expect(init.method).toBe('POST');
		// No hand-set Content-Type: fetch writes multipart/form-data with its boundary.
		expect(new Headers(init.headers).get('content-type')).toBeNull();
		expect(await wireOf(init.body)).toBe(
			[
				'--B',
				'Content-Disposition: form-data; name="package.json"; filename="package.json"',
				'Content-Type: application/octet-stream',
				'',
				PACKAGE_JSON,
				'--B',
				'Content-Disposition: form-data; name="src/ledger.js"; filename="ledger.js"',
				'Content-Type: application/octet-stream',
				'',
				LEDGER_JS,
				'--B--',
			].join('\r\n'),
		);
	});

	it('decodes base64 content to its bytes', async () => {
		const form = snykUploadForm([
			{ path: 'bin/blob', content: 'AAEC/w==', encoding: 'base64' },
		]);
		const part = form.get('bin/blob');
		expect(part).toBeInstanceOf(Blob);
		expect([...new Uint8Array(await (part as Blob).arrayBuffer())]).toEqual([
			0, 1, 2, 255,
		]);
	});

	it.each([
		['a carriage return', 'src/a\rb.js'],
		['a newline', 'src/a\nb.js'],
		['a double quote', 'src/a"b.js'],
		['a backslash', 'src\\ledger.js'],
		['nothing', ''],
	])(
		'refuses a path with %s before any call, naming only its position',
		async (_, path) => {
			const fetch = jest.spyOn(globalThis, 'fetch');
			const call = createSnykOperation('uploadRevisions.uploadFiles')(ctx(), {
				org_id: ORG,
				upload_revision_id: REVISION,
				files: [
					{ path: 'package.json', content: PACKAGE_JSON },
					{ path, content: 'secret-source-line' },
				],
			});
			await expect(call).rejects.toThrow('files.1.path');
			await call.catch((error: Error) => {
				expect(error.message).not.toContain('secret-source-line');
				if (path) expect(error.message).not.toContain(path);
			});
			expect(fetch).not.toHaveBeenCalled();
		},
	);

	it('refuses no files, a path over 256 bytes and content that is not base64', () => {
		expect(() => snykUploadForm([])).toThrow('send at least one file');
		expect(() =>
			snykUploadForm([{ path: `${'d/'.repeat(128)}x`, content: '' }]),
		).toThrow('files.0.path: longer than 256 bytes');
		expect(() =>
			snykUploadForm([
				{ path: 'ok.txt', content: 'not base64!', encoding: 'base64' },
			]),
		).toThrow('files.0.content: not base64');
	});

	it('refuses an empty file list in the input schema too', async () => {
		const fetch = jest.spyOn(globalThis, 'fetch');
		await expect(
			createSnykOperation('uploadRevisions.uploadFiles')(ctx(), {
				org_id: ORG,
				upload_revision_id: REVISION,
				files: [],
			}),
		).rejects.toThrow();
		expect(fetch).not.toHaveBeenCalled();
	});
});
