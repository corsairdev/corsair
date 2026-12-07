import { ApiError, request } from 'corsair/http';
import { forgetPrimaryBusinesses } from './client';
import type { EversignContext } from './context';
import * as ops from './endpoints';

jest.mock('corsair/core', () => ({
	...jest.requireActual('corsair/core'),
	logEventFromContext: jest.fn().mockResolvedValue(undefined),
}));

jest.mock('corsair/http', () => {
	const actual = jest.requireActual('corsair/http');
	return { ...actual, request: jest.fn() };
});

const mockRequest = jest.mocked(request);
const SIGNER = 'person@example.com';

// A document as Xodo Sign returned it in the live run (12-05), trimmed.
const DOC = {
	document_hash: 'bcfd30d9aa',
	is_draft: 0,
	is_template: 0,
	is_completed: 0,
	is_cancelled: 0,
	permission: 0,
	title: '[test-only-not-binding] corsair-plugin-test',
	created: 1796425475,
	completed: '',
	files: [{ name: 'test.pdf', file_id: 'f1', pages: 1 }],
	signers: [
		{
			id: 1,
			name: 'Corsair Plugin Test',
			email: SIGNER,
			signed: 0,
			deliver_email: 0,
			embedded_signing_url: 'https://x.eversign.com/sign/abc',
			status: 'waiting_for_signature',
		},
	],
	recipients: [],
	fields: [[]],
	log: [{ event: 'document_created', signer: '', timestamp: 1796425476 }],
	meta: [],
};

function context(options: Record<string, unknown> = { businessId: 7 }) {
	const documents = {
		upsertByEntityId: jest.fn().mockResolvedValue(undefined),
		deleteByEntityId: jest.fn().mockResolvedValue(true),
	};
	const ctx = {
		key: 'ak',
		options,
		database: {},
		db: { documents, businesses: { upsertByEntityId: jest.fn() } },
	} as unknown as EversignContext;
	return { ctx, documents };
}

function sent(n = 0) {
	const call = mockRequest.mock.calls[n];
	if (!call) throw new Error(`no request #${n}`);
	return call[1];
}

beforeEach(() => {
	jest.resetAllMocks();
	forgetPrimaryBusinesses();
});

describe('documents', () => {
	const base = {
		files: [{ name: 'a.pdf', fileUrl: 'https://example.com/a.pdf' }],
		signers: [{ id: 1, name: 'P', email: SIGNER, deliverEmail: false }],
	};

	it('sends the key and business in the query and snake_case 0/1 flags in the body', async () => {
		mockRequest.mockResolvedValue(DOC);
		const { ctx, documents } = context();
		const doc = await ops.documentsCreate(ctx, {
			...base,
			title: 'T',
			embeddedSigningEnabled: true,
			useSignerOrder: false,
			fields: [
				[
					{
						type: 'signature',
						x: 1,
						y: 2,
						page: 1,
						signer: 1,
						identifier: 's1',
						required: true,
						validationType: 'email_address',
					},
				],
			],
			meta: { ref: 'x' },
		});
		const options = sent();
		expect(options).toMatchObject({
			method: 'POST',
			url: '/document',
			query: { access_key: 'ak', business_id: 7 },
		});
		expect(options.body).toEqual({
			title: 'T',
			embedded_signing_enabled: 1,
			use_signer_order: 0,
			meta: { ref: 'x' },
			files: [{ name: 'a.pdf', file_url: 'https://example.com/a.pdf' }],
			signers: [{ id: 1, name: 'P', email: SIGNER, deliver_email: 0 }],
			fields: [
				[
					{
						type: 'signature',
						x: 1,
						y: 2,
						page: 1,
						signer: 1,
						identifier: 's1',
						required: 1,
						validation_type: 'email_address',
					},
				],
			],
		});
		expect(doc.signers?.[0]?.embedded_signing_url).toContain('https://');
		expect(documents.upsertByEntityId).toHaveBeenCalledWith(
			'bcfd30d9aa',
			expect.objectContaining({
				isSandbox: true,
				signerCount: 1,
				signedCount: 0,
			}),
		);
		expect(JSON.stringify(documents.upsertByEntityId.mock.calls)).not.toContain(
			SIGNER,
		);
	});

	it('uses sandbox mode from the option unless the call sets it', async () => {
		mockRequest.mockResolvedValue(DOC);
		const { ctx } = context({ businessId: 7, sandbox: true });
		await ops.documentsCreate(ctx, base);
		expect(sent(0).body).toMatchObject({ sandbox: 1 });
		await ops.documentsCreate(ctx, { ...base, sandbox: false });
		expect(sent(1).body).toMatchObject({ sandbox: 0 });
	});

	it('wants exactly one file source and an identifier on every field', async () => {
		const { ctx } = context();
		await expect(
			ops.documentsCreate(ctx, {
				...base,
				files: [{ name: 'a', fileId: 'x', fileUrl: 'https://e.com/a' }],
			}),
		).rejects.toThrow(/exactly one/);
		await expect(
			ops.documentsCreate(ctx, {
				...base,
				fields: [[{ type: 'text', x: 1, y: 1, page: 1 } as never]],
			}),
		).rejects.toThrow();
		expect(mockRequest).not.toHaveBeenCalled();
	});

	it('looks up the primary business once when none is given', async () => {
		mockRequest
			.mockResolvedValueOnce([
				{ business_id: 1, is_primary: 0 },
				{ business_id: 2, is_primary: 1 },
			])
			.mockResolvedValue(DOC);
		const { ctx } = context({});
		await ops.documentsGet(ctx, { documentHash: 'h' });
		await ops.documentsGet(ctx, { documentHash: 'h' });
		expect(sent(0).url).toBe('/business');
		expect(sent(1).query).toMatchObject({ business_id: 2, document_hash: 'h' });
		expect(mockRequest).toHaveBeenCalledTimes(3);
	});

	it('turns {success: false} inside HTTP 200 into an ApiError with a status', async () => {
		mockRequest.mockResolvedValue({
			success: false,
			error: { code: 0, type: 'document_not_found' },
		});
		const { ctx } = context();
		const error = await ops
			.documentsGet(ctx, { documentHash: 'h' })
			.catch((e) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error.status).toBe(404);
		expect(error.message).toBe('Xodo Sign error: document_not_found');
		expect(JSON.stringify(error)).not.toContain('ak');

		mockRequest.mockResolvedValue({
			success: false,
			error: { code: 0, type: 'invalid_access_key' },
		});
		expect(
			(await ops.documentsGet(ctx, { documentHash: 'h' }).catch((e) => e))
				.status,
		).toBe(401);

		mockRequest.mockResolvedValue({
			success: false,
			error: { code: 0, type: `Signer ${SIGNER} is invalid.` },
		});
		const sentence = await ops
			.documentsGet(ctx, { documentHash: 'h' })
			.catch((e) => e);
		expect(sentence.message).toBe(
			'Xodo Sign error: Signer [email] is invalid.',
		);
	});

	it('returns an empty list for "no_result"', async () => {
		mockRequest.mockResolvedValue({
			success: false,
			error: { code: 0, type: 'no_result' },
		});
		const { ctx } = context();
		await expect(ops.templatesList(ctx, {})).resolves.toEqual([]);
		expect(sent().query).toMatchObject({ type: 'templates' });
		await expect(
			ops.documentsList(ctx, { type: 'completed', limit: 5, page: 2 }),
		).resolves.toEqual([]);
		expect(sent(1).query).toMatchObject({
			type: 'completed',
			limit: 5,
			page: 2,
		});
	});

	it('cancels, trashes and deletes with the right flags', async () => {
		mockRequest.mockResolvedValue({ success: true });
		const { ctx, documents } = context();
		await ops.documentsCancel(ctx, { documentHash: 'h' });
		await ops.documentsTrash(ctx, { documentHash: 'h' });
		await ops.documentsDelete(ctx, { documentHash: 'h' });
		expect(sent(0)).toMatchObject({
			method: 'DELETE',
			query: { cancel: 1, document_hash: 'h' },
		});
		expect(sent(1).query).toMatchObject({ trash: 1 });
		expect(sent(2).query).not.toHaveProperty('trash');
		expect(sent(2).query).not.toHaveProperty('cancel');
		expect(documents.deleteByEntityId).toHaveBeenCalledWith('h');
	});

	it('sends reminders and reassignments as JSON', async () => {
		mockRequest.mockResolvedValue({ success: true });
		const { ctx } = context();
		await ops.documentsSendReminder(ctx, { documentHash: 'h', signerId: 1 });
		await ops.documentsReassignSigner(ctx, {
			documentHash: 'h',
			signerId: 1,
			newSignerName: 'N',
			newSignerEmail: 'n@example.com',
		});
		expect(sent(0)).toMatchObject({
			url: '/send_reminder',
			body: { document_hash: 'h', signer_id: 1 },
		});
		expect(sent(1)).toMatchObject({
			url: '/reassign',
			body: { new_signer_name: 'N', new_signer_email: 'n@example.com' },
		});
	});

	it('downloads PDFs as files and reports a JSON error in a download', async () => {
		const { ctx } = context();
		mockRequest.mockResolvedValue({
			bytes: new TextEncoder().encode('%PDF-1.4 test'),
			contentType: 'application/pdf',
		});
		const file = await ops.documentsDownloadOriginal(ctx, {
			documentHash: 'h',
		});
		expect(sent()).toMatchObject({
			url: '/download_raw_document',
			responseType: 'binary',
		});
		expect(file).toMatchObject({
			contentType: 'application/pdf',
			byteLength: 13,
			filename: 'h.pdf',
		});

		mockRequest.mockResolvedValue({
			bytes: new TextEncoder().encode(
				'{"success":false,"error":{"code":0,"type":"document_not_completed"}}',
			),
			contentType: 'application/json',
		});
		await expect(
			ops.documentsDownloadFinal(ctx, { documentHash: 'h', auditTrail: true }),
		).rejects.toThrow('document_not_completed');
		expect(sent(1).query).toMatchObject({ audit_trail: 1 });
	});

	it('builds a template-based document from roles and merge values', async () => {
		mockRequest.mockResolvedValue(DOC);
		const { ctx } = context();
		await ops.documentsUseTemplate(ctx, {
			templateId: 't1',
			signers: [{ role: 'Client', name: 'P', email: SIGNER }],
			fields: [{ identifier: 'plan', value: 'Pro' }],
		});
		expect(sent().body).toEqual({
			template_id: 't1',
			signers: [{ role: 'Client', name: 'P', email: SIGNER }],
			fields: [{ identifier: 'plan', value: 'Pro' }],
		});
	});

	it('creates templates with is_template and required roles', async () => {
		mockRequest.mockResolvedValue({ ...DOC, is_template: 1, permission: 1 });
		const { ctx } = context();
		await ops.templatesCreate(ctx, {
			files: [{ name: 't.pdf', fileId: 'f' }],
			signers: [{ id: 1, role: 'Client', required: true }],
		});
		expect(sent().body).toMatchObject({
			is_template: 1,
			files: [{ name: 't.pdf', file_id: 'f' }],
			signers: [{ id: 1, role: 'Client', required: 1 }],
		});
	});
});

describe('files, bulk sending and business emails', () => {
	it('uploads a file as multipart "upload"', async () => {
		mockRequest.mockResolvedValue({ file_id: 'f1', total_pages: 1 });
		const { ctx } = context();
		const out = await ops.filesUpload(ctx, {
			file: {
				base64: Buffer.from('%PDF').toString('base64'),
				filename: 'a.pdf',
			},
		});
		const form = sent().body as FormData;
		expect(form).toBeInstanceOf(FormData);
		expect((form.get('upload') as File).name).toBe('a.pdf');
		expect(out.file_id).toBe('f1');
	});

	it('returns the blank CSV as text and validates a CSV as multipart', async () => {
		const { ctx } = context();
		mockRequest.mockResolvedValueOnce('"Signer name","Signer email"\n');
		const blank = await ops.bulkSendingGetBlankCsv(ctx, {
			templateHash: 't/1',
		});
		expect(sent(0).url).toBe('/template/t%2F1/bulk/csv/blank');
		expect(blank.csv).toContain('Signer email');

		mockRequest.mockResolvedValueOnce([['P', SIGNER]]);
		await ops.bulkSendingValidateCsv(ctx, {
			templateHash: 't',
			csv: 'a,b\n1,2\n',
		});
		const form = sent(1).body as FormData;
		expect(await (form.get('csv_with_bulk_data') as File).text()).toBe(
			'a,b\n1,2\n',
		);
	});

	it('reads bulk jobs with paging', async () => {
		const { ctx } = context();
		mockRequest.mockResolvedValue({
			pagination: { limit: 5, offset: 0, count: 0, total: 0 },
			data: [],
		});
		await ops.bulkJobsList(ctx, { limit: 5 });
		await ops.bulkJobsListDocuments(ctx, { bulkJobId: 9, offset: 10 });
		expect(sent(0)).toMatchObject({ url: '/bulk_job', query: { limit: 5 } });
		expect(sent(1)).toMatchObject({
			url: '/bulk_job/9/documents',
			query: { offset: 10 },
		});
	});

	it('handles business emails as plain or JSON-LD lists and a 204 delete', async () => {
		const { ctx } = context();
		const email = {
			hash: 'e1',
			emailAddress: SIGNER,
			scope: 'custom_requester',
			status: 'unverified',
		};
		mockRequest.mockResolvedValueOnce({ member: [email], totalItems: 1 });
		await expect(ops.businessEmailsList(ctx, {})).resolves.toEqual([email]);
		mockRequest.mockResolvedValueOnce(email);
		await ops.businessEmailsCreate(ctx, { emailAddress: SIGNER });
		expect(sent(1)).toMatchObject({
			method: 'POST',
			url: '/v2/business_emails',
			body: { emailAddress: SIGNER, scope: 'custom_requester' },
		});
		mockRequest.mockResolvedValueOnce(undefined);
		await expect(
			ops.businessEmailsDelete(ctx, { hash: 'e1' }),
		).resolves.toEqual({ success: true });
	});

	it('rebuilds HTTP errors without the access key or bodies', async () => {
		mockRequest.mockRejectedValue(
			new ApiError(
				{
					method: 'POST',
					url: '/v2/business_emails?access_key=ak',
					body: { emailAddress: SIGNER },
				},
				{
					url: 'https://api.eversign.com/v2/business_emails?access_key=ak',
					ok: false,
					status: 422,
					statusText: 'x',
					body: { detail: 'bad' },
				},
				'An error occurred: bad',
				{ retryAfter: 3 },
			),
		);
		const { ctx } = context();
		const error = await ops
			.businessEmailsCreate(ctx, { emailAddress: SIGNER })
			.catch((e) => e);
		expect(error.status).toBe(422);
		expect(error.retryAfter).toBe(3);
		expect(error.url).toBe('https://api.eversign.com/v2/business_emails');
		expect(JSON.stringify(error)).not.toContain('ak');
		expect(JSON.stringify(error)).not.toContain(SIGNER);
	});

	it('returns bulk CSV validation problems instead of throwing', async () => {
		mockRequest.mockResolvedValue({
			success: false,
			error: { code: 0, type: 'validation_errors' },
			details: [
				{
					row: 2,
					validation_error: 'required_entry_is_not_provided',
					description: 'Signer email is required',
				},
			],
		});
		const { ctx } = context();
		await expect(
			ops.bulkSendingValidateCsv(ctx, { templateHash: 't', csv: 'a\n' }),
		).resolves.toEqual({
			valid: false,
			type: 'validation_errors',
			details: [
				{
					row: 2,
					validation_error: 'required_entry_is_not_provided',
					description: 'Signer email is required',
				},
			],
		});
	});

	it('creates a bulk job from validated rows and reads it back', async () => {
		const { ctx } = context();
		const rows = [['P', SIGNER]];
		mockRequest.mockResolvedValueOnce({
			entry_id: 47,
			status: 'DOCUMENTS_CREATED',
		});
		await expect(
			ops.bulkJobsCreate(ctx, { templateHash: 't1', rows }),
		).resolves.toMatchObject({ entry_id: 47 });
		expect(sent(0)).toMatchObject({
			method: 'POST',
			url: '/template/t1/bulk/job',
			body: rows,
			mediaType: 'application/json',
		});

		mockRequest.mockResolvedValueOnce({
			entry_id: 47,
			template_hash: 't1',
			business_id: 7,
			document_count: 1,
			status: 'DOCUMENTS_CREATED',
		});
		await expect(
			ops.bulkJobsGet(ctx, { bulkJobId: 47 }),
		).resolves.toMatchObject({
			document_count: 1,
		});
		expect(sent(1)).toMatchObject({ method: 'GET', url: '/bulk_job/47' });

		mockRequest.mockResolvedValueOnce({
			completed_documents: 0,
			cancelled_documents: 0,
			in_progress_documents: 1,
			document_count: 1,
			origin_template: { document_hash: 't1' },
		});
		await expect(
			ops.bulkJobsGetStatus(ctx, { bulkJobId: 47 }),
		).resolves.toMatchObject({ in_progress_documents: 1 });
		expect(sent(2).url).toBe('/bulk_job/47/status');

		mockRequest.mockResolvedValueOnce({
			success: false,
			error: { code: 0, type: 'bulk_job_not_found' },
		});
		await expect(ops.bulkJobsGet(ctx, { bulkJobId: 1 })).rejects.toThrow(
			'bulk_job_not_found',
		);
	});

	it('sends and checks a business email verification', async () => {
		const { ctx } = context();
		const email = {
			hash: 'e1',
			emailAddress: SIGNER,
			scope: 'custom_requester',
			status: 'unverified',
		};
		mockRequest.mockResolvedValueOnce(email);
		await expect(
			ops.businessEmailsSendVerification(ctx, { hash: 'e1' }),
		).resolves.toMatchObject({ hash: 'e1' });
		expect(sent(0)).toMatchObject({
			method: 'POST',
			url: '/v2/business_emails/e1/send_verification',
		});

		mockRequest.mockResolvedValueOnce(undefined);
		await expect(
			ops.businessEmailsVerify(ctx, { hash: 'e1', code: '123456' }),
		).resolves.toEqual({ success: true });
		expect(sent(1)).toMatchObject({
			method: 'POST',
			url: '/v2/business_emails/e1/verify',
			body: { verificationCode: '123456' },
		});

		mockRequest.mockRejectedValueOnce(
			new ApiError(
				{ method: 'POST', url: '/v2/business_emails/e1/verify' },
				{
					url: 'https://api.eversign.com/v2/business_emails/e1/verify',
					ok: false,
					status: 422,
					statusText: 'x',
					body: {},
				},
				'An error occurred',
			),
		);
		await expect(
			ops.businessEmailsVerify(ctx, { hash: 'e1', code: 'bad' }),
		).rejects.toMatchObject({ status: 422 });
	});

	it('refuses more field lists than files', async () => {
		const { ctx } = context();
		const field = {
			type: 'signature' as const,
			x: 1,
			y: 1,
			page: 1,
			identifier: 's',
		};
		await expect(
			ops.documentsCreate(ctx, {
				files: [{ name: 'a.pdf', fileId: 'f' }],
				signers: [{ id: 1, name: 'P', email: SIGNER }],
				fields: [[], [field]],
			}),
		).rejects.toThrow(/more lists than there are files/);
		await expect(
			ops.templatesCreate(ctx, {
				files: [{ name: 'a.pdf', fileId: 'f' }],
				fields: [[], [field]],
			}),
		).rejects.toThrow(/more lists than there are files/);
		expect(mockRequest).not.toHaveBeenCalled();
	});
});
