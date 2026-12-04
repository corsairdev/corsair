import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { resolveFileInput, toFileOutput } from 'corsair/http';
import type { z } from 'zod';
import type { EversignCall } from '../client';
import {
	businessIdFor,
	EversignResponseError,
	eversignRequest,
} from '../client';
import type { EversignContext } from '../context';
import { BusinessEntity, DocumentEntity } from '../schema/database';
import type { EversignOperationName } from './types';
import { EndpointInputSchemas, EndpointOutputSchemas } from './types';

type In<N extends EversignOperationName> = z.infer<
	(typeof EndpointInputSchemas)[N]
>;
type Out<N extends EversignOperationName> = z.infer<
	(typeof EndpointOutputSchemas)[N]
>;
type Endpoint<N extends EversignOperationName> = CorsairEndpoint<
	EversignContext,
	z.input<(typeof EndpointInputSchemas)[N]>,
	Out<N>
>;

const bit = (v: boolean | undefined) =>
	v === undefined ? undefined : v ? 1 : 0;

/** Drops undefined values so optional inputs are not sent. */
function compact<T extends Record<string, unknown>>(o: T): Partial<T> {
	const out: Record<string, unknown> = {};
	for (const [k, v] of Object.entries(o)) if (v !== undefined) out[k] = v;
	return out as Partial<T>;
}

type Field = NonNullable<In<'documents.create'>['fields']>[number][number];

function fieldBody(f: Field): Record<string, unknown> {
	const {
		validationType,
		textStyle,
		textFont,
		textSize,
		textColor,
		required,
		readonly,
		merge,
		...rest
	} = f as Field & Record<string, unknown>;
	return compact({
		...rest,
		required: bit(required),
		readonly: bit(readonly),
		merge: bit(merge),
		validation_type: validationType,
		text_style: textStyle,
		text_font: textFont,
		text_size: textSize,
		text_color: textColor,
	});
}

type FileIn = In<'documents.create'>['files'][number];
const fileBody = (f: FileIn) =>
	compact({
		name: f.name,
		file_id: f.fileId,
		file_url: f.fileUrl,
		file_base64: f.fileBase64,
	});

function sandboxFor(ctx: EversignContext, given: boolean | undefined) {
	return bit(given ?? ctx.options?.sandbox);
}

type Settings = Omit<
	Partial<In<'documents.useTemplate'>>,
	'signers' | 'recipients' | 'fields'
>;
function settingsBody(ctx: EversignContext, i: Settings) {
	return compact({
		sandbox: sandboxFor(ctx, i.sandbox),
		title: i.title,
		message: i.message,
		custom_requester_name: i.customRequesterName,
		custom_requester_email: i.customRequesterEmail,
		redirect: i.redirect,
		redirect_decline: i.redirectDecline,
		client: i.client,
		expires: i.expires,
		embedded_signing_enabled: bit(i.embeddedSigningEnabled),
		meta: i.meta,
	});
}

async function call<N extends EversignOperationName>(
	ctx: EversignContext,
	name: N,
	request: Omit<EversignCall, 'businessId'> & { business?: number | false },
): Promise<Out<N>> {
	const { business, ...rest } = request;
	const businessId =
		business === false ? undefined : await businessIdFor(ctx, business);
	const response = await eversignRequest(ctx.key ?? '', {
		...rest,
		businessId,
	});
	const schema = EndpointOutputSchemas[name] as unknown as z.ZodType<Out<N>>;
	const parsed = schema.safeParse(response ?? { success: true });
	if (!parsed.success) {
		const where = parsed.error.issues
			.slice(0, 3)
			.map((issue) => `${issue.path.join('.') || '(root)'}: ${issue.message}`)
			.join('; ');
		throw new Error(
			`Xodo Sign returned an unexpected response to ${request.method} ${request.route} (${where})`,
		);
	}
	return parsed.data;
}

/** Saves a document's state (no signer names or emails) and logs the call. */
async function saveDocuments(
	ctx: EversignContext,
	docs: Array<Record<string, unknown>>,
) {
	const table = ctx.database ? ctx.db?.documents : undefined;
	if (!table) return;
	for (const d of docs) {
		const signers = Array.isArray(d.signers) ? d.signers : [];
		const row = DocumentEntity.safeParse({
			id: d.document_hash,
			title: typeof d.title === 'string' ? d.title : undefined,
			isTemplate: Number(d.is_template) === 1,
			isDraft: Number(d.is_draft) === 1,
			isCompleted: Number(d.is_completed) === 1,
			isCancelled: Number(d.is_cancelled) === 1,
			isSandbox:
				typeof d.title === 'string' &&
				d.title.startsWith('[test-only-not-binding]'),
			signerCount: signers.length,
			signedCount: signers.filter(
				(s) => Number((s as { signed?: unknown }).signed) === 1,
			).length,
			created: Number(d.created) || undefined,
		});
		if (!row.success) continue;
		try {
			await table.upsertByEntityId(row.data.id, row.data);
		} catch {
			console.warn('Failed to save Xodo Sign document');
		}
	}
}

async function log(
	ctx: EversignContext,
	name: EversignOperationName,
	details: Record<string, unknown> = {},
) {
	await logEventFromContext(ctx, `eversign.${name}`, details, 'completed');
}

const DOC = '/document';

// ── Businesses ────────────────────────────────────────────────────────────

export const businessesList: Endpoint<'businesses.list'> = async (
	ctx,
	input,
) => {
	EndpointInputSchemas['businesses.list'].parse(input ?? {});
	const list = await call(ctx, 'businesses.list', {
		method: 'GET',
		path: '/business',
		route: '/business',
		business: false,
	});
	const table = ctx.database ? ctx.db?.businesses : undefined;
	for (const b of table ? list : []) {
		const row = BusinessEntity.safeParse({
			id:
				b.business_id === undefined || b.business_id === null
					? undefined
					: String(b.business_id),
			name: b.business_name ?? undefined,
			identifier: b.business_identifier ?? undefined,
			isPrimary: Number(b.is_primary) === 1,
			active: Number(b.business_status) === 1,
		});
		if (row.success) {
			try {
				await table?.upsertByEntityId(row.data.id, row.data);
			} catch {
				console.warn('Failed to save Xodo Sign business');
			}
		}
	}
	await log(ctx, 'businesses.list', { count: list.length });
	return list;
};

// ── Documents ─────────────────────────────────────────────────────────────

export const documentsCreate: Endpoint<'documents.create'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['documents.create'].parse(input);
	const body = compact({
		...settingsBody(ctx, i),
		is_draft: bit(i.isDraft),
		use_signer_order: bit(i.useSignerOrder),
		reminders: bit(i.reminders),
		require_all_signers: bit(i.requireAllSigners),
		flexible_signing: bit(i.flexibleSigning),
		use_hidden_tags: bit(i.useHiddenTags),
		files: i.files.map(fileBody),
		signers: i.signers.map((s) =>
			compact({
				id: s.id,
				name: s.name,
				email: s.email,
				order: s.order,
				pin: s.pin,
				signer_authentication_sms_enabled: bit(s.smsAuthentication),
				signer_authentication_phone_number: s.phoneNumber,
				message: s.message,
				deliver_email: bit(s.deliverEmail),
				language: s.language,
			}),
		),
		recipients: i.recipients?.map((r) => compact({ ...r })),
		// One list per file; an empty list where a file has no fields.
		fields: i.fields
			? i.files.map((_, n) => (i.fields?.[n] ?? []).map(fieldBody))
			: undefined,
	});
	const doc = await call(ctx, 'documents.create', {
		method: 'POST',
		path: DOC,
		route: DOC,
		body,
		business: i.businessId,
	});
	await saveDocuments(ctx, [doc]);
	await log(ctx, 'documents.create', { documentHash: doc.document_hash });
	return doc;
};

export const documentsUseTemplate: Endpoint<'documents.useTemplate'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['documents.useTemplate'].parse(input);
	const body = compact({
		...settingsBody(ctx, i),
		template_id: i.templateId,
		signers: i.signers.map((s) =>
			compact({
				role: s.role,
				name: s.name,
				email: s.email,
				pin: s.pin,
				signer_authentication_sms_enabled: bit(s.smsAuthentication),
				signer_authentication_phone_number: s.phoneNumber,
				message: s.message,
				deliver_email: bit(s.deliverEmail),
				language: s.language,
			}),
		),
		recipients: i.recipients?.map((r) => compact({ ...r })),
		fields: i.fields,
	});
	const doc = await call(ctx, 'documents.useTemplate', {
		method: 'POST',
		path: DOC,
		route: `${DOC} (template_id)`,
		body,
		business: i.businessId,
	});
	await saveDocuments(ctx, [doc]);
	await log(ctx, 'documents.useTemplate', { documentHash: doc.document_hash });
	return doc;
};

export const documentsGet: Endpoint<'documents.get'> = async (ctx, input) => {
	const i = EndpointInputSchemas['documents.get'].parse(input);
	const doc = await call(ctx, 'documents.get', {
		method: 'GET',
		path: DOC,
		route: `${DOC}?document_hash={document_hash}`,
		query: { document_hash: i.documentHash },
		business: i.businessId,
	});
	await saveDocuments(ctx, [doc]);
	await log(ctx, 'documents.get', { documentHash: i.documentHash });
	return doc;
};

async function listDocuments<N extends 'documents.list' | 'templates.list'>(
	ctx: EversignContext,
	name: N,
	i: { businessId?: number; type: string; limit?: number; page?: number },
) {
	try {
		const list = await call(ctx, name, {
			method: 'GET',
			path: DOC,
			route: `${DOC}?type=${i.type}`,
			query: { type: i.type, limit: i.limit, page: i.page },
			business: i.businessId,
		});
		await saveDocuments(ctx, list as Array<Record<string, unknown>>);
		await log(ctx, name, { count: (list as unknown[]).length });
		return list;
	} catch (error) {
		// An empty list comes back as the error "no_result".
		if ((error as { type?: string }).type === 'no_result') {
			await log(ctx, name, { count: 0 });
			return [] as Out<N>;
		}
		throw error;
	}
}

export const documentsList: Endpoint<'documents.list'> = async (ctx, input) =>
	listDocuments(
		ctx,
		'documents.list',
		EndpointInputSchemas['documents.list'].parse(input ?? {}),
	);

export const templatesList: Endpoint<'templates.list'> = async (ctx, input) =>
	listDocuments(
		ctx,
		'templates.list',
		EndpointInputSchemas['templates.list'].parse(input ?? {}),
	);

export const documentsSendReminder: Endpoint<'documents.sendReminder'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['documents.sendReminder'].parse(input);
	const result = await call(ctx, 'documents.sendReminder', {
		method: 'POST',
		path: '/send_reminder',
		route: '/send_reminder',
		body: { document_hash: i.documentHash, signer_id: i.signerId },
		business: i.businessId,
	});
	await log(ctx, 'documents.sendReminder', { documentHash: i.documentHash });
	return result;
};

export const documentsReassignSigner: Endpoint<
	'documents.reassignSigner'
> = async (ctx, input) => {
	const i = EndpointInputSchemas['documents.reassignSigner'].parse(input);
	const result = await call(ctx, 'documents.reassignSigner', {
		method: 'POST',
		path: '/reassign',
		route: '/reassign',
		body: compact({
			document_hash: i.documentHash,
			signer_id: i.signerId,
			new_signer_name: i.newSignerName,
			new_signer_email: i.newSignerEmail,
			reason: i.reason,
		}),
		business: i.businessId,
	});
	await log(ctx, 'documents.reassignSigner', { documentHash: i.documentHash });
	return result;
};

function removal(
	name: 'documents.cancel' | 'documents.trash' | 'documents.delete',
	flag?: 'cancel' | 'trash',
): Endpoint<typeof name> {
	return async (ctx, input) => {
		const i = EndpointInputSchemas[name].parse(input);
		const result = await call(ctx, name, {
			method: 'DELETE',
			path: DOC,
			route: `${DOC}?document_hash={document_hash}${flag ? `&${flag}=1` : ''}`,
			query: { document_hash: i.documentHash, ...(flag ? { [flag]: 1 } : {}) },
			business: i.businessId,
		});
		if (name === 'documents.delete') {
			const table = ctx.database ? ctx.db?.documents : undefined;
			try {
				await table?.deleteByEntityId(i.documentHash);
			} catch {
				console.warn('Failed to remove Xodo Sign document');
			}
		}
		await log(ctx, name, { documentHash: i.documentHash });
		return result;
	};
}

export const documentsCancel = removal('documents.cancel', 'cancel');
export const documentsTrash = removal('documents.trash', 'trash');
export const documentsDelete = removal('documents.delete');

type Binary = { bytes: Uint8Array; contentType: string | null };

export const documentsDownloadOriginal: Endpoint<
	'documents.downloadOriginal'
> = async (ctx, input) => {
	const i = EndpointInputSchemas['documents.downloadOriginal'].parse(input);
	const businessId = await businessIdFor(ctx, i.businessId);
	const file = (await eversignRequest(ctx.key ?? '', {
		method: 'GET',
		path: '/download_raw_document',
		route: '/download_raw_document',
		query: { document_hash: i.documentHash },
		binary: true,
		businessId,
	})) as Binary;
	await log(ctx, 'documents.downloadOriginal', {
		documentHash: i.documentHash,
	});
	return toFileOutput(file.bytes, file.contentType, {
		filename: `${i.documentHash}.pdf`,
	});
};

export const documentsDownloadFinal: Endpoint<
	'documents.downloadFinal'
> = async (ctx, input) => {
	const i = EndpointInputSchemas['documents.downloadFinal'].parse(input);
	const businessId = await businessIdFor(ctx, i.businessId);
	const query = {
		document_hash: i.documentHash,
		audit_trail: bit(i.auditTrail),
		document_id: i.documentId,
		url_only: bit(i.urlOnly),
	};
	await log(ctx, 'documents.downloadFinal', { documentHash: i.documentHash });
	if (i.urlOnly) {
		return call(ctx, 'documents.downloadFinal', {
			method: 'GET',
			path: '/download_final_document',
			route: '/download_final_document',
			query,
			business: businessId,
		});
	}
	const file = (await eversignRequest(ctx.key ?? '', {
		method: 'GET',
		path: '/download_final_document',
		route: '/download_final_document',
		query,
		binary: true,
		businessId,
	})) as Binary;
	return toFileOutput(file.bytes, file.contentType, {
		filename: `${i.documentHash}${i.documentId === 'AT' ? '-audit-trail' : ''}.pdf`,
	});
};

export const documentsAuditLog: Endpoint<'documents.auditLog'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['documents.auditLog'].parse(input);
	const path = `/document/${encodeURIComponent(i.documentHash)}/audit_log`;
	const result = await call(ctx, 'documents.auditLog', {
		method: 'GET',
		path,
		route: '/document/{document_hash}/audit_log',
		business: i.businessId,
	});
	await log(ctx, 'documents.auditLog', { count: result.length });
	return result;
};

// ── Templates and files ───────────────────────────────────────────────────

export const templatesCreate: Endpoint<'templates.create'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['templates.create'].parse(input);
	const body = compact({
		sandbox: sandboxFor(ctx, i.sandbox),
		is_draft: bit(i.isDraft),
		is_template: 1,
		title: i.title,
		message: i.message,
		use_signer_order: bit(i.useSignerOrder),
		reminders: bit(i.reminders),
		require_all_signers: bit(i.requireAllSigners),
		files: i.files.map(fileBody),
		signers: i.signers?.map((s) =>
			compact({ ...s, required: bit(s.required) }),
		),
		recipients: i.recipients?.map((r) =>
			compact({ ...r, required: bit(r.required) }),
		),
		meta: i.meta,
		fields: i.fields
			? i.files.map((_, n) => (i.fields?.[n] ?? []).map(fieldBody))
			: undefined,
	});
	const doc = await call(ctx, 'templates.create', {
		method: 'POST',
		path: DOC,
		route: `${DOC} (is_template)`,
		body,
		business: i.businessId,
	});
	await saveDocuments(ctx, [doc]);
	await log(ctx, 'templates.create', { documentHash: doc.document_hash });
	return doc;
};

export const filesUpload: Endpoint<'files.upload'> = async (ctx, input) => {
	const i = EndpointInputSchemas['files.upload'].parse(input);
	const file = await resolveFileInput(i.file, { fallbackName: 'document.pdf' });
	const form = new FormData();
	form.append('upload', file.file, file.filename);
	const result = await call(ctx, 'files.upload', {
		method: 'POST',
		path: '/file',
		route: '/file',
		body: form,
		business: i.businessId,
	});
	await log(ctx, 'files.upload', { pages: result.total_pages });
	return result;
};

// ── Bulk sending ──────────────────────────────────────────────────────────

const tpl = (hash: string, rest: string) =>
	`/template/${encodeURIComponent(hash)}${rest}`;

export const bulkSendingGetBlankCsv: Endpoint<
	'bulkSending.getBlankCsv'
> = async (ctx, input) => {
	const i = EndpointInputSchemas['bulkSending.getBlankCsv'].parse(input);
	const text = await eversignRequest(ctx.key ?? '', {
		method: 'GET',
		path: tpl(i.templateHash, '/bulk/csv/blank'),
		route: '/template/{template_hash}/bulk/csv/blank',
		businessId: await businessIdFor(ctx, i.businessId),
	});
	if (typeof text !== 'string') {
		throw new Error('Xodo Sign returned no CSV for this template');
	}
	await log(ctx, 'bulkSending.getBlankCsv');
	return { csv: text };
};

export const bulkSendingValidateCsv: Endpoint<
	'bulkSending.validateCsv'
> = async (ctx, input) => {
	const i = EndpointInputSchemas['bulkSending.validateCsv'].parse(input);
	const form = new FormData();
	form.append(
		'csv_with_bulk_data',
		new Blob([i.csv], { type: 'text/csv' }),
		'bulk.csv',
	);
	try {
		const result = await call(ctx, 'bulkSending.validateCsv', {
			method: 'POST',
			path: tpl(i.templateHash, '/bulk/csv/validate'),
			route: '/template/{template_hash}/bulk/csv/validate',
			body: form,
			business: i.businessId,
		});
		await log(ctx, 'bulkSending.validateCsv', { valid: true });
		return result;
	} catch (error) {
		// A CSV that fails validation is an answer, not a failure: return the
		// problems ({row, validation_error, description}) so they can be fixed.
		if (
			error instanceof EversignResponseError &&
			error.type === 'validation_errors'
		) {
			await log(ctx, 'bulkSending.validateCsv', { valid: false });
			return {
				valid: false,
				type: 'validation_errors',
				details: error.details ?? [],
			};
		}
		throw error;
	}
};

export const bulkJobsCreate: Endpoint<'bulkJobs.create'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['bulkJobs.create'].parse(input);
	const result = await call(ctx, 'bulkJobs.create', {
		method: 'POST',
		path: tpl(i.templateHash, '/bulk/job'),
		route: '/template/{template_hash}/bulk/job',
		body: i.rows as unknown as Record<string, unknown>,
		business: i.businessId,
	});
	await log(ctx, 'bulkJobs.create');
	return result;
};

const job = (id: string | number, rest = '') =>
	`/bulk_job/${encodeURIComponent(String(id))}${rest}`;

export const bulkJobsGet: Endpoint<'bulkJobs.get'> = async (ctx, input) => {
	const i = EndpointInputSchemas['bulkJobs.get'].parse(input);
	const result = await call(ctx, 'bulkJobs.get', {
		method: 'GET',
		path: job(i.bulkJobId),
		route: '/bulk_job/{id}',
		business: i.businessId,
	});
	await log(ctx, 'bulkJobs.get');
	return result;
};

export const bulkJobsGetStatus: Endpoint<'bulkJobs.getStatus'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['bulkJobs.getStatus'].parse(input);
	const result = await call(ctx, 'bulkJobs.getStatus', {
		method: 'GET',
		path: job(i.bulkJobId, '/status'),
		route: '/bulk_job/{id}/status',
		business: i.businessId,
	});
	await log(ctx, 'bulkJobs.getStatus');
	return result;
};

export const bulkJobsListDocuments: Endpoint<'bulkJobs.listDocuments'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['bulkJobs.listDocuments'].parse(input);
	const result = await call(ctx, 'bulkJobs.listDocuments', {
		method: 'GET',
		path: job(i.bulkJobId, '/documents'),
		route: '/bulk_job/{id}/documents',
		query: { limit: i.limit, offset: i.offset },
		business: i.businessId,
	});
	await log(ctx, 'bulkJobs.listDocuments', { count: result.data.length });
	return result;
};

export const bulkJobsList: Endpoint<'bulkJobs.list'> = async (ctx, input) => {
	const i = EndpointInputSchemas['bulkJobs.list'].parse(input ?? {});
	const result = await call(ctx, 'bulkJobs.list', {
		method: 'GET',
		path: '/bulk_job',
		route: '/bulk_job',
		query: { limit: i.limit, offset: i.offset },
		business: i.businessId,
	});
	await log(ctx, 'bulkJobs.list', { count: result.data.length });
	return result;
};

// ── Business emails (custom requester addresses) ──────────────────────────

const EMAILS = '/v2/business_emails';
const email = (hash: string, rest = '') =>
	`${EMAILS}/${encodeURIComponent(hash)}${rest}`;

export const businessEmailsList: Endpoint<'businessEmails.list'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['businessEmails.list'].parse(input ?? {});
	const businessId = await businessIdFor(ctx, i.businessId);
	const raw = await eversignRequest(ctx.key ?? '', {
		method: 'GET',
		path: EMAILS,
		route: EMAILS,
		query: {
			page: i.page,
			itemsPerPage: i.itemsPerPage,
			emailAddress: i.emailAddress,
			status: i.status,
		},
		businessId,
	});
	// application/json gives a plain list, JSON-LD wraps it in {member}.
	const list =
		raw && typeof raw === 'object' && !Array.isArray(raw) && 'member' in raw
			? (raw as { member: unknown }).member
			: raw;
	const parsed = EndpointOutputSchemas['businessEmails.list'].safeParse(list);
	if (!parsed.success) {
		throw new Error(
			`Xodo Sign returned an unexpected response to GET ${EMAILS}`,
		);
	}
	await log(ctx, 'businessEmails.list', { count: parsed.data.length });
	return parsed.data;
};

export const businessEmailsCreate: Endpoint<'businessEmails.create'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['businessEmails.create'].parse(input);
	const result = await call(ctx, 'businessEmails.create', {
		method: 'POST',
		path: EMAILS,
		route: EMAILS,
		body: { emailAddress: i.emailAddress, scope: 'custom_requester' },
		business: i.businessId,
	});
	await log(ctx, 'businessEmails.create');
	return result;
};

export const businessEmailsGet: Endpoint<'businessEmails.get'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['businessEmails.get'].parse(input);
	const result = await call(ctx, 'businessEmails.get', {
		method: 'GET',
		path: email(i.hash),
		route: `${EMAILS}/{hash}`,
		business: i.businessId,
	});
	await log(ctx, 'businessEmails.get');
	return result;
};

export const businessEmailsDelete: Endpoint<'businessEmails.delete'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['businessEmails.delete'].parse(input);
	const result = await call(ctx, 'businessEmails.delete', {
		method: 'DELETE',
		path: email(i.hash),
		route: `${EMAILS}/{hash}`,
		business: i.businessId,
	});
	await log(ctx, 'businessEmails.delete');
	return result;
};

export const businessEmailsSendVerification: Endpoint<
	'businessEmails.sendVerification'
> = async (ctx, input) => {
	const i =
		EndpointInputSchemas['businessEmails.sendVerification'].parse(input);
	const result = await call(ctx, 'businessEmails.sendVerification', {
		method: 'POST',
		path: email(i.hash, '/send_verification'),
		route: `${EMAILS}/{hash}/send_verification`,
		body: {},
		business: i.businessId,
	});
	await log(ctx, 'businessEmails.sendVerification');
	return result;
};

export const businessEmailsVerify: Endpoint<'businessEmails.verify'> = async (
	ctx,
	input,
) => {
	const i = EndpointInputSchemas['businessEmails.verify'].parse(input);
	const result = await call(ctx, 'businessEmails.verify', {
		method: 'POST',
		path: email(i.hash, '/verify'),
		route: `${EMAILS}/{hash}/verify`,
		body: { verificationCode: i.code },
		business: i.businessId,
	});
	await log(ctx, 'businessEmails.verify');
	return result;
};
