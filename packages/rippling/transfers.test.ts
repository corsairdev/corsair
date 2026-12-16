// Signed links and signed upload forms (BATCH-Y Y20, Y32, Y50, Y54, Y55, Y56). Rippling's file
// links never reach the caller: receipt and attachment links are dropped from every answer, and the
// download ops read the record again and return the file itself. files.upload fills Rippling's signed
// S3 form and confirms the upload; sites.downloadFile reads its short-lived link and checks the SHA-256.
// Shapes from the reference's 200 schemas (GET /card-transactions/{id}/, /bills/{id}/,
// /reimbursements/{id}/, /files/{id}/, /sites/{api_name}/file-download-urls/{path}/) and the
// file-uploads guide. Build-only: no Rippling account answered these.
import { createHash } from 'node:crypto';
import { createRipplingOperation } from './endpoints';
import type { RipplingContext } from './index';
import {
	RIPPLING_DOWNLOAD_MAX_BYTES,
	RIPPLING_TRANSFER_TIMEOUT_MS,
	readSignedFile,
} from './transfers';

const KEY = 'rippling-test-token-3e8b1f';
const TRANSACTION = '6a1b2c3d4e5f60718293a4b5';
const BILL = '674c17a6c3f93afc6971617e';
const REIMBURSEMENT = '65f0c2d1a9e4b7c3d2e1f0a9';
const FILE = '66b2d9e0f1a2b3c4d5e6f708';
const SIGNED =
	'https://rippling-spend.s3.amazonaws.com/receipts/r1.pdf?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIAEXAMPLE%2F20261210&X-Amz-Signature=9f86d081884c7d65';
const PREVIEW =
	'https://rippling-spend.s3.amazonaws.com/receipts/r1-preview.png?X-Amz-Signature=1c2d3e4f';
const PLAIN = 'https://files.rippling.com/spend/attachments/a7f3c1/lease.pdf';
const PDF = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 52, 10]);
const PNG = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);

type Sent = {
	url: string;
	method: string;
	headers: Headers;
	// `unknown` because the body is JSON text, a FormData or nothing.
	body: unknown;
};
let sent: Sent[] = [];

function context(): RipplingContext {
	return {
		key: KEY,
		options: { authType: 'api_key' },
		db: {},
		$getAccountId: async () => '',
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as RipplingContext;
}

// `unknown` because each reply is its own JSON body, bytes or nothing.
function respond(
	...replies: Array<[number, unknown, Record<string, string>?]>
) {
	let call = 0;
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async (input, init) => {
			const request = input instanceof Request ? input : undefined;
			sent.push({
				url: String(request?.url ?? input),
				method: String(init?.method ?? request?.method ?? 'GET'),
				headers: new Headers(init?.headers ?? request?.headers),
				body: init?.body,
			});
			const [status, body, headers = {}] = replies[call++] ?? [500, undefined];
			if (body instanceof Uint8Array) {
				return new Response(body, { status, headers });
			}
			return body === undefined
				? new Response(null, { status, headers })
				: new Response(JSON.stringify(body), {
						status,
						headers: { 'content-type': 'application/json', ...headers },
					});
		});
}

// `unknown` because a rejection can carry any value.
async function failure(promise: Promise<unknown>): Promise<Error> {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) return error;
		throw error;
	}
	throw new Error('expected the call to fail');
}

// `unknown` because the inputs differ per operation.
function call(id: string, input: unknown) {
	return createRipplingOperation(
		id as Parameters<typeof createRipplingOperation>[0],
	)(context(), input as never);
}

function transaction() {
	return {
		id: TRANSACTION,
		receipts: [
			{
				url: SIGNED,
				preview_url: PREVIEW,
				file_name: 'dinner-2026-12-01.pdf',
				content_type: 'application/pdf',
			},
			{
				url: `${SIGNED}&n=2`,
				preview_url: null,
				file_name: 'taxi.png',
				content_type: 'image/png',
			},
		],
		attachments: [
			{
				url: PLAIN,
				file_name: 'client-agenda.pdf',
				uploaded_at: '2026-12-02T10:00:00Z',
			},
		],
	};
}

beforeEach(() => {
	sent = [];
});
afterEach(() => {
	jest.restoreAllMocks();
	jest.useRealTimers();
});

describe('record downloads (review 5 item 7; Y20, Y54, Y56)', () => {
	it("reads the card transaction, then the receipt's signed link without Rippling's token", async () => {
		respond(
			[200, transaction()],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		const file = await call('cardTransactions.downloadFile', {
			id: TRANSACTION,
		});
		expect(sent).toHaveLength(2);
		expect(sent[0]?.url).toBe(
			`https://rest.ripplingapis.com/card-transactions/${TRANSACTION}/`,
		);
		expect(sent[0]?.headers.get('authorization')).toBe(`Bearer ${KEY}`);
		expect(sent[1]?.url).toBe(SIGNED);
		expect(sent[1]?.headers.get('authorization')).toBeNull();
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: PDF.byteLength,
			filename: 'dinner-2026-12-01.pdf',
			contentBase64: Buffer.from(PDF).toString('base64'),
		});
		expect(JSON.stringify(file)).not.toContain('X-Amz');
	});

	it('never sends the selector inputs to Rippling', async () => {
		respond([200, transaction()], [200, PNG, { 'content-type': 'image/png' }]);
		const file = await call('cardTransactions.downloadFile', {
			id: TRANSACTION,
			receipt_index: 1,
			preview: false,
		});
		expect(new URL(sent[0]?.url ?? '').search).toBe('');
		expect(sent[1]?.url).toBe(`${SIGNED}&n=2`);
		expect(file).toMatchObject({
			filename: 'taxi.png',
			contentType: 'image/png',
		});
	});

	it("returns a receipt's preview, and says when an image receipt has none", async () => {
		respond([200, transaction()], [200, PNG, { 'content-type': 'image/png' }]);
		const file = await call('cardTransactions.downloadFile', {
			id: TRANSACTION,
			preview: true,
		});
		expect(sent[1]?.url).toBe(PREVIEW);
		expect(file).toMatchObject({ contentType: 'image/png' });

		sent = [];
		jest.restoreAllMocks();
		respond([200, transaction()]);
		const error = await failure(
			call('cardTransactions.downloadFile', {
				id: TRANSACTION,
				receipt_index: 1,
				preview: true,
			}),
		);
		expect(error.message).toBe(
			'Rippling cardTransactions.downloadFile: the receipt has no preview (an image receipt has none); call it without preview',
		);
		expect(sent).toHaveLength(1);
	});

	it("returns a card transaction's attachment, and refuses an attachment and a receipt together", async () => {
		respond(
			[200, transaction()],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		const file = await call('cardTransactions.downloadFile', {
			id: TRANSACTION,
			attachment_index: 0,
		});
		expect(sent[1]?.url).toBe(PLAIN);
		expect(file).toMatchObject({ filename: 'client-agenda.pdf' });

		sent = [];
		jest.restoreAllMocks();
		respond([200, transaction()]);
		const error = await failure(
			call('cardTransactions.downloadFile', {
				id: TRANSACTION,
				attachment_index: 0,
				receipt_index: 1,
			}),
		);
		expect(error.message).toBe(
			'Rippling cardTransactions.downloadFile: send attachment_index for an attachment, or receipt_index and preview for a receipt, not both',
		);
		expect(sent).toHaveLength(1);
	});

	it('names the receipts there are when the index is past the end, and a transaction with none', async () => {
		respond([200, transaction()]);
		const past = await failure(
			call('cardTransactions.downloadFile', {
				id: TRANSACTION,
				receipt_index: 4,
			}),
		);
		expect(past.message).toBe(
			'Rippling cardTransactions.downloadFile: the record has 2 receipts (index 0 to 1); 4 is past the end',
		);
		jest.restoreAllMocks();
		respond([200, { id: TRANSACTION, receipts: [], attachments: [] }]);
		const none = await failure(
			call('cardTransactions.downloadFile', { id: TRANSACTION }),
		);
		expect(none.message).toBe(
			'Rippling cardTransactions.downloadFile: the record has no receipt',
		);
		expect(sent).toHaveLength(2);
	});

	it("returns a bill's invoice by default and an attachment by index", async () => {
		const bill = {
			id: BILL,
			invoice: { url: `${PLAIN}?invoice=1`, file_name: 'INV-2026-114.pdf' },
			attachments: [{ url: PLAIN, file_name: 'po-4471.pdf' }],
		};
		respond(
			[200, bill],
			[200, PDF, { 'content-type': 'application/pdf' }],
			[200, bill],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		const invoice = await call('bills.downloadFile', { id: BILL });
		expect(sent[0]?.url).toBe(`https://rest.ripplingapis.com/bills/${BILL}/`);
		expect(sent[1]?.url).toBe(`${PLAIN}?invoice=1`);
		expect(invoice).toMatchObject({ filename: 'INV-2026-114.pdf' });
		const attachment = await call('bills.downloadFile', {
			id: BILL,
			attachment_index: 0,
		});
		expect(sent[3]?.url).toBe(PLAIN);
		expect(attachment).toMatchObject({ filename: 'po-4471.pdf' });
	});

	it('says a bill without an invoice file has none', async () => {
		respond([200, { id: BILL, invoice: null, attachments: [] }]);
		const error = await failure(call('bills.downloadFile', { id: BILL }));
		expect(error.message).toBe(
			'Rippling bills.downloadFile: the bill has no invoice file',
		);
		expect(sent).toHaveLength(1);
	});

	it("returns a reimbursement's receipt by default and an attachment by index", async () => {
		const reimbursement = {
			id: REIMBURSEMENT,
			receipt: { url: SIGNED, file_name: 'hotel.png' },
			attachments: [{ url: PLAIN, file_name: 'itinerary.pdf' }],
		};
		respond(
			[200, reimbursement],
			[200, PNG, { 'content-type': 'image/png' }],
			[200, reimbursement],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		const receipt = await call('reimbursements.downloadFile', {
			id: REIMBURSEMENT,
		});
		expect(sent[0]?.url).toBe(
			`https://rest.ripplingapis.com/reimbursements/${REIMBURSEMENT}/`,
		);
		expect(receipt).toMatchObject({
			filename: 'hotel.png',
			contentType: 'image/png',
		});
		const attachment = await call('reimbursements.downloadFile', {
			id: REIMBURSEMENT,
			attachment_index: 0,
		});
		expect(attachment).toMatchObject({ filename: 'itinerary.pdf' });
	});

	it('returns an active file, and refuses an infected or unconfirmed one without fetching it', async () => {
		respond(
			[
				200,
				{
					id: FILE,
					status: 'active',
					display_name: 'offer-letter.pdf',
					content_type: 'application/pdf',
					url_data: { s3_url: SIGNED, preview_url: PREVIEW },
				},
			],
			[200, PDF, { 'content-type': 'binary/octet-stream' }],
		);
		const file = await call('files.download', { id: FILE });
		expect(sent[0]?.url).toBe(`https://rest.ripplingapis.com/files/${FILE}/`);
		expect(sent[1]?.url).toBe(SIGNED);
		// Rippling's recorded type wins over the storage's generic one.
		expect(file).toMatchObject({
			filename: 'offer-letter.pdf',
			contentType: 'application/pdf',
		});

		for (const [status, reason] of [
			[
				'infected',
				'Rippling marked the file infected, so it was not downloaded',
			],
			[
				'awaiting_upload',
				'the file is not ready to download (status awaiting_upload); confirm its upload first',
			],
		]) {
			sent = [];
			jest.restoreAllMocks();
			respond([200, { id: FILE, status, url_data: { s3_url: SIGNED } }]);
			const error = await failure(call('files.download', { id: FILE }));
			expect(error.message).toBe(`Rippling files.download: ${reason}`);
			expect(sent).toHaveLength(1);
		}
	});

	it('refuses a link that is not https and never fetches it', async () => {
		respond([
			200,
			{ id: BILL, invoice: { url: 'http://files.rippling.com/inv.pdf' } },
		]);
		const error = await failure(call('bills.downloadFile', { id: BILL }));
		expect(error.message).toBe(
			'Rippling bills.downloadFile answered with a file link that is not https',
		);
		expect(sent).toHaveLength(1);
	});

	it('keeps a path out of a file name Rippling records', async () => {
		respond(
			[
				200,
				{ id: BILL, invoice: { url: PLAIN, file_name: '../../etc/passwd' } },
			],
			[200, PDF, { 'content-type': 'application/pdf' }],
		);
		const file = await call('bills.downloadFile', { id: BILL });
		expect(file).toMatchObject({ filename: 'passwd' });
	});

	it('says a link that answered with no file', async () => {
		respond([200, transaction()], [200, new Uint8Array(0)]);
		const error = await failure(
			call('cardTransactions.downloadFile', { id: TRANSACTION }),
		);
		expect(error.message).toBe(
			'Rippling cardTransactions.downloadFile: the file link answered with no file',
		);
	});
});

describe('reading a signed link (Y55)', () => {
	it('keeps the status of a link that expired, without the link', async () => {
		respond([200, transaction()], [403, undefined]);
		const error = await failure(
			call('cardTransactions.downloadFile', { id: TRANSACTION }),
		);
		expect(error.message).toBe(
			'Rippling cardTransactions.downloadFile: the file link answered 403; it lasts minutes, so call cardTransactions.downloadFile again',
		);
		expect(error.message).not.toContain('X-Amz');
	});

	it('says a link that timed out or could not be reached, without the link', async () => {
		const timeout = new Error('The operation was aborted due to timeout');
		timeout.name = 'TimeoutError';
		jest.spyOn(globalThis, 'fetch').mockRejectedValueOnce(timeout);
		const slow = await failure(
			readSignedFile('files.download', { url: SIGNED }),
		);
		expect(slow.message).toBe(
			`Rippling files.download: the file link did not answer within ${RIPPLING_TRANSFER_TIMEOUT_MS / 1000} seconds; call files.download again`,
		);
		jest.restoreAllMocks();
		jest
			.spyOn(globalThis, 'fetch')
			.mockRejectedValueOnce(
				new TypeError(`fetch failed: getaddrinfo ENOTFOUND for ${SIGNED}`),
			);
		const unreachable = await failure(
			readSignedFile('files.download', { url: SIGNED }),
		);
		expect(unreachable.message).toBe(
			'Rippling files.download: the file link could not be reached (network error); call files.download again',
		);
		expect(unreachable.message).not.toContain('X-Amz');
	});

	it('refuses a file over 100 MB by its declared size', async () => {
		respond([
			200,
			PDF,
			{ 'content-length': String(RIPPLING_DOWNLOAD_MAX_BYTES + 1) },
		]);
		const declared = await failure(
			readSignedFile('files.download', { url: SIGNED }),
		);
		expect(declared.message).toBe(
			'Rippling files.download: the file is larger than the plugin reads (100 MB)',
		);
	});

	it('stops reading past the 100 MB cap without a declared length', async () => {
		const chunk = new Uint8Array(8 * 1024 * 1024);
		let pulls = 0;
		let cancelled = false;
		const body = new ReadableStream<Uint8Array>({
			pull(controller) {
				pulls += 1;
				controller.enqueue(chunk);
			},
			cancel() {
				cancelled = true;
			},
		});
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(body, { status: 200 }));
		const error = await failure(
			readSignedFile('files.download', { url: SIGNED }),
		);
		expect(error.message).toBe(
			'Rippling files.download: the file is larger than the plugin reads (100 MB)',
		);
		expect(cancelled).toBe(true);
		expect(pulls).toBeLessThanOrEqual(
			Math.ceil(RIPPLING_DOWNLOAD_MAX_BYTES / chunk.byteLength) + 2,
		);
	});

	it('names the op when the body breaks off', async () => {
		let started = false;
		const body = new ReadableStream<Uint8Array>({
			pull(controller) {
				if (!started) {
					started = true;
					controller.enqueue(PDF);
				} else {
					controller.error(new TypeError('terminated'));
				}
			},
		});
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValue(new Response(body, { status: 200 }));
		expect(
			(await failure(readSignedFile('files.download', { url: SIGNED })))
				.message,
		).toBe(
			'Rippling files.download: the file link broke off while sending the file (network error); call files.download again',
		);
	});
});

describe('sites.downloadFile', () => {
	it("reads the signed link, checks Rippling's SHA-256 and encodes each path segment", async () => {
		const sha256 = createHash('sha256').update(PNG).digest('hex');
		respond(
			[
				200,
				{
					download_url: SIGNED,
					path: 'assets/img/logo v2.png',
					content_type: 'image/png',
					sha256,
				},
			],
			[200, PNG, { 'content-type': 'image/png' }],
		);
		const file = await call('sites.downloadFile', {
			api_name: 'benefits_portal',
			path: 'assets/img/logo v2.png',
		});
		expect(sent[0]?.url).toBe(
			'https://rest.ripplingapis.com/sites/benefits_portal/file-download-urls/assets/img/logo%20v2.png/',
		);
		expect(file).toMatchObject({
			filename: 'logo v2.png',
			contentType: 'image/png',
		});
	});

	it('refuses bytes that do not match the SHA-256', async () => {
		respond(
			[
				200,
				{ download_url: SIGNED, path: 'index.html', sha256: 'a'.repeat(64) },
			],
			[200, PNG],
		);
		const error = await failure(
			call('sites.downloadFile', {
				api_name: 'benefits_portal',
				path: 'index.html',
			}),
		);
		expect(error.message).toBe(
			'Rippling sites.downloadFile: the downloaded file does not match the SHA-256 Rippling sent; call sites.downloadFile again',
		);
	});
});

describe('files.upload (Y32)', () => {
	const registered = {
		id: FILE,
		status: 'awaiting_upload',
		display_name: 'offer-letter.pdf',
		content_type: 'application/pdf',
		upload_url: 'https://rippling-uploads.s3.amazonaws.com/',
		upload_fields: {
			key: `uploads/${FILE}`,
			policy: 'eyJleHBpcmF0aW9uIjoi',
			'x-amz-signature': 'b3c1d2e4',
		},
	};
	const confirmed = {
		id: FILE,
		status: 'active',
		display_name: 'offer-letter.pdf',
		content_type: 'application/pdf',
		url_data: { s3_url: SIGNED, preview_url: PREVIEW },
	};

	it('registers the file, fills the signed form (fields first, file last) and confirms it', async () => {
		respond([201, registered], [204, undefined], [200, confirmed]);
		const answer = await call('files.upload', {
			file: {
				base64: Buffer.from(PDF).toString('base64'),
				filename: 'offer-letter.pdf',
			},
			content_type: 'application/pdf',
			display_name: 'offer-letter.pdf',
		});
		expect(sent.map((s) => `${s.method} ${s.url}`)).toEqual([
			'POST https://rest.ripplingapis.com/files/',
			'POST https://rippling-uploads.s3.amazonaws.com/',
			`POST https://rest.ripplingapis.com/files/${FILE}/confirm-upload/`,
		]);
		expect(JSON.parse(String(sent[0]?.body))).toEqual({
			content_type: 'application/pdf',
			display_name: 'offer-letter.pdf',
		});
		const form = sent[1]?.body as FormData;
		expect([...form.keys()]).toEqual([
			'key',
			'policy',
			'x-amz-signature',
			'file',
		]);
		expect(sent[1]?.headers.get('authorization')).toBeNull();
		// Neither the upload form nor the file's links come back.
		expect(answer).toEqual({
			id: FILE,
			status: 'active',
			display_name: 'offer-letter.pdf',
			content_type: 'application/pdf',
		});
	});

	it('confirms again while S3 has not shown the upload yet', async () => {
		jest.useFakeTimers({ doNotFake: ['nextTick', 'setImmediate'] });
		respond(
			[201, registered],
			[204, undefined],
			[
				400,
				{
					code: 'upload_not_found_in_s3',
					message: 'Confirm was called too early',
				},
			],
			[200, confirmed],
		);
		const pending = call('files.upload', {
			file: { base64: Buffer.from(PDF).toString('base64'), filename: 'a.pdf' },
			content_type: 'application/pdf',
		});
		await jest.advanceTimersByTimeAsync(1000);
		await expect(pending).resolves.toMatchObject({ status: 'active' });
		expect(sent).toHaveLength(4);
	});

	it('names the file record left without its file when the form refuses it, without quoting the form, and confirms nothing', async () => {
		respond([201, registered], [403, undefined]);
		const error = await failure(
			call('files.upload', {
				file: {
					base64: Buffer.from(PDF).toString('base64'),
					filename: 'a.pdf',
				},
				content_type: 'application/pdf',
			}),
		);
		expect(error.message).toBe(
			`Rippling files.upload: the upload form answered 403. Rippling registered file ${FILE}, which stays in awaiting_upload without its file (other APIs refuse it): call files.upload again, which registers a new one`,
		);
		expect(error.message).not.toContain('x-amz');
		expect(sent).toHaveLength(2);
	});

	it('names the file record when the form cannot be reached', async () => {
		let call_ = 0;
		jest.spyOn(globalThis, 'fetch').mockImplementation(async () => {
			call_ += 1;
			if (call_ === 1) {
				return new Response(JSON.stringify(registered), {
					status: 201,
					headers: { 'content-type': 'application/json' },
				});
			}
			throw new TypeError('fetch failed');
		});
		const error = await failure(
			call('files.upload', {
				file: {
					base64: Buffer.from(PDF).toString('base64'),
					filename: 'a.pdf',
				},
				content_type: 'application/pdf',
			}),
		);
		expect(error.message).toBe(
			`Rippling files.upload: the upload form could not be reached (network error). Rippling registered file ${FILE}, which stays in awaiting_upload without its file (other APIs refuse it): call files.upload again, which registers a new one`,
		);
		expect(error.message).not.toContain('rippling-uploads');
	});

	it('sends no bytes when the register answer has no file id', async () => {
		const { id: _id, ...withoutId } = registered;
		respond([201, withoutId]);
		const error = await failure(
			call('files.upload', {
				file: {
					base64: Buffer.from(PDF).toString('base64'),
					filename: 'a.pdf',
				},
				content_type: 'application/pdf',
			}),
		);
		expect(error.message).toBe(
			'Rippling files.upload answered without a file id; nothing was uploaded',
		);
		expect(sent).toHaveLength(1);
	});
});
