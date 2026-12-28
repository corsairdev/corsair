import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from '../client';
import { at, isExampleKey, unsentNames, unsure, usedKey } from '../guards';
import type { QontoContext } from '../index';
import type { Route } from './routes';
import { headerText, segment } from './types';

const KEY = { 'X-Qonto-Idempotency-Key': 'idempotency_key' };
const REPEAT =
	'A new unique text for each upload, such as a UUID, and the same one to repeat an upload whose answer was lost. The same text within 30 minutes returns the first answer and uploads nothing. After that it uploads the file again';
const repeatKey = headerText.describe(REPEAT + '.');
const attachKey = headerText.describe(
	REPEAT + ', so wait a little and look at transactions.listAttachments first.',
);
const locale = z
	.enum(['en', 'fr', 'it', 'de', 'es', 'pt', 'nl'])
	.optional()
	.describe('Language of the document.');
const upload = (path: string, description: string): Route => ({
	method: 'POST',
	path,
	query: [],
	riskLevel: 'write',
	description,
});
const download = (
	method: 'GET' | 'POST',
	path: string,
	description: string,
): Route => ({
	method,
	path,
	query: [],
	riskLevel: 'read',
	description,
	accept: '*/*',
	binary: true,
});
const routes = {
	'attachments.upload': {
		...upload(
			'/v2/attachments',
			'Upload a PDF, JPEG or PNG. Transfers, requests and supplier invoices take the ID this returns. With an idempotency_key of the last 30 minutes Qonto answers with the ID of the earlier file. The plugin cannot notice that, because the reply is only an ID: attachments.get shows its file. A lost reply leaves no ID to look at. Uploading the file again then stores it twice, and nothing uses the one whose ID nobody has.',
		),
		headers: KEY,
	},
	'transactions.uploadAttachment': {
		...upload(
			'/v2/transactions/{id}/attachments',
			'Attach a receipt or an invoice to a transaction, as a PDF, JPEG or PNG. Qonto works on the file first, so it shows up a little later. The reply is empty, so nobody can see from it if an idempotency_key was used before. Before you upload a file again, wait a little and look at transactions.listAttachments.',
		),
		headers: KEY,
		empty: true,
	},
	'clientInvoices.uploadFile': upload(
		'/v2/client_invoices/uploads',
		'Upload a PDF to go with a client invoice or a quote. Pass the ID as upload_id when you create or update one.',
	),
	'clientInvoices.importFiles': upload(
		'/v2/client_invoices/bulk',
		'Import 1 to 5 client invoices that were issued somewhere else, as files. Importing a file again makes a second invoice. If one file is refused, none is imported. Not for Italian companies.',
	),
	'supplierInvoices.importFiles': upload(
		'/v2/supplier_invoices/bulk',
		'Add up to 20 supplier invoices from files or from attachments that are uploaded already. The reply lists the invoices and, separately, the errors. With a used idempotency_key Qonto answers with the earlier invoice. The plugin compares the names of the files that the reply shows. It cannot tell a used key when only what is in a file changed, or when an attachment_id did. When a name does not fit, it says so after the import and does not return the reply.',
	),
	'bankAccounts.downloadIbanCertificate': {
		...download(
			'GET',
			'/v2/bank_accounts/{id}/iban_certificate',
			'Download the IBAN certificate of a business account as a PDF. The account has to be active and the company checks done.',
		),
		query: ['locale'],
	},
	'creditNotes.download': download(
		'GET',
		'/v2/credit_notes/{id}/file',
		'Download a credit note as a PDF.',
	),
	'sepaTransfers.downloadProof': download(
		'POST',
		'/v2/sepa/transfers/{id}/download_proof',
		'Download the proof of a completed SEPA transfer as a PDF.',
	),
} satisfies Record<string, Route>;
type Name = keyof typeof routes;

const id = { id: segment };
const uploaded = z.looseObject({
	data: z.looseObject({ id: z.string() }),
});
const errors = z
	.array(
		z.looseObject({ code: z.string().nullish(), detail: z.string().nullish() }),
	)
	.nullish();
export const fileSchemas = {
	'attachments.upload': {
		input: z.strictObject({
			file: FileInputSchema,
			idempotency_key: repeatKey,
		}),
		output: z.looseObject({ attachment: z.looseObject({ id: z.string() }) }),
	},
	'transactions.uploadAttachment': {
		input: z.strictObject({
			...id,
			file: FileInputSchema,
			idempotency_key: attachKey,
		}),
		output: z.null(),
	},
	'clientInvoices.uploadFile': {
		input: z.strictObject({ file: FileInputSchema }),
		output: uploaded,
	},
	'clientInvoices.importFiles': {
		input: z.strictObject({
			files: z
				.array(FileInputSchema)
				.min(1)
				.max(5)
				.describe('PDF files of up to 5 MB each and 15 MB together.'),
			import_clients: z
				.boolean()
				.describe(
					'true links each invoice to a client later, in the background, and creates the client when no saved one matches.',
				),
		}),
		output: z.looseObject({
			client_invoices: z.array(
				z.looseObject({
					invoice_id: z.string().nullish(),
					file_name: z.string().nullish(),
				}),
			),
		}),
	},
	'supplierInvoices.importFiles': {
		input: z.strictObject({
			supplier_invoices: z
				.array(
					z
						.strictObject({
							file: FileInputSchema.optional(),
							attachment_id: z
								.string()
								.min(1)
								.optional()
								.describe('From attachments.upload, in place of a file.'),
							idempotency_key: headerText.describe(
								'A unique text for this invoice. Keep it when you send the same invoice again: then it is not added twice.',
							),
						})
						.refine(
							(v) => (v.file === undefined) !== (v.attachment_id === undefined),
							{
								message: 'Give either a file or an attachment_id',
							},
						),
				)
				.min(1)
				.max(20),
			skip_attachment_matcher: z
				.boolean()
				.optional()
				.describe(
					'true does not look for the transactions that belong to these invoices.',
				),
		}),
		output: z.looseObject({
			supplier_invoices: z.array(z.looseObject({ id: z.string() })),
			errors,
		}),
	},
	'bankAccounts.downloadIbanCertificate': {
		input: z.strictObject({ ...id, locale }),
		output: FileOutputSchema,
	},
	'creditNotes.download': {
		input: z.strictObject(id),
		output: FileOutputSchema,
	},
	'sepaTransfers.downloadProof': {
		input: z.strictObject(id),
		output: FileOutputSchema,
	},
};
type Input<K extends Name> = z.input<(typeof fileSchemas)[K]['input']>;
type Output<K extends Name> = z.output<(typeof fileSchemas)[K]['output']>;

// Both maps are built from the routes, so every name is there.
export const fileMeta = Object.fromEntries(
	Object.entries(routes).map(([name, { description, riskLevel }]) => [
		name,
		{ description, riskLevel },
	]),
) as { [K in Name]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };

function check<K extends Name>(name: K, args: Input<K>) {
	const parsed = fileSchemas[name].input.safeParse(args);
	if (parsed.success) {
		const rows = at(parsed.data, 'supplier_invoices');
		const keys = [parsed.data, ...(Array.isArray(rows) ? rows : [])].map(
			(row) => at(row, 'idempotency_key'),
		);
		if (keys.some(isExampleKey))
			throw new Error(
				'Qonto ' +
					name +
					' sent nothing: the idempotency_key is the one of an example. Make one for each file, and keep it to send the same file again.',
			);
		return parsed.data;
	}
	const issue = parsed.error.issues[0];
	throw new Error(
		'Invalid Qonto ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.' +
			(issue?.code === 'custom' ? ' ' + issue.message + '.' : ''),
	);
}
const MB = 1024 * 1024;
const read = async (file: FileInput, maxBytes: number) => {
	const found = await resolveFileInput(file, { maxBytes, httpsOnly: true });
	return [found.file, found.filename] as const;
};

/** Sends a form. A form can be read once, so each try gets its own. */
async function submit<K extends Name>(
	ctx: QontoContext,
	name: K,
	fields: Record<string, string>,
	fill: (form: FormData) => void,
): Promise<Output<K>> {
	const reply = await withRenewal(ctx, 'write', (key) => {
		const body = new FormData();
		fill(body);
		return send(key, name, { ...fields, body }, routes[name]);
	});
	const checked = fileSchemas[name].output.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'Qonto accepted ' +
				name +
				', but its reply was unexpected.' +
				unsure(name, routes[name].headers),
		);
	// The schema chosen by this name checked the value. Indexing by it widened the type.
	return checked.data as Output<K>;
}
type Endpoint<K extends Name> = CorsairEndpoint<
	QontoContext,
	Input<K>,
	Output<K>
>;

export const uploadAttachment: Endpoint<'attachments.upload'> = async (
	ctx,
	args,
) => {
	const { file, ...fields } = check(
		'attachments.upload',
		args,
	) as Input<'attachments.upload'>;
	const found = await read(file, 15 * MB);
	return submit(ctx, 'attachments.upload', fields, (form) =>
		form.append('file', ...found),
	);
};
export const attachToTransaction: Endpoint<
	'transactions.uploadAttachment'
> = async (ctx, args) => {
	const { file, ...fields } = check(
		'transactions.uploadAttachment',
		args,
	) as Input<'transactions.uploadAttachment'>;
	const found = await read(file, 15 * MB);
	return submit(
		ctx,
		'transactions.uploadAttachment',
		{ ...fields, id: String(fields.id) },
		(form) => form.append('file', ...found),
	);
};
export const uploadInvoiceFile: Endpoint<'clientInvoices.uploadFile'> = async (
	ctx,
	args,
) => {
	const { file } = check(
		'clientInvoices.uploadFile',
		args,
	) as Input<'clientInvoices.uploadFile'>;
	const found = await read(file, 15 * MB);
	return submit(ctx, 'clientInvoices.uploadFile', {}, (form) =>
		form.append('client_invoices_upload', ...found),
	);
};
export const importInvoices: Endpoint<'clientInvoices.importFiles'> = async (
	ctx,
	args,
) => {
	const { files, import_clients } = check(
		'clientInvoices.importFiles',
		args,
	) as Input<'clientInvoices.importFiles'>;
	const found = await Promise.all(files.map((file) => read(file, 5 * MB)));
	if (found.reduce((sum, [file]) => sum + file.size, 0) > 15 * MB)
		throw new Error(
			'Qonto clientInvoices.importFiles sent nothing: the files are over 15 MB together.',
		);
	return submit(ctx, 'clientInvoices.importFiles', {}, (form) => {
		for (const file of found) form.append('client_invoices', ...file);
		form.append('import_clients', String(import_clients));
	});
};
export const importSupplierInvoices: Endpoint<
	'supplierInvoices.importFiles'
> = async (ctx, args) => {
	const { supplier_invoices, skip_attachment_matcher } = check(
		'supplierInvoices.importFiles',
		args,
	) as Input<'supplierInvoices.importFiles'>;
	const found = await Promise.all(
		supplier_invoices.map(async ({ file, ...rest }) => ({
			...rest,
			file: file && (await read(file, 10 * MB)),
		})),
	);
	const reply = await submit(
		ctx,
		'supplierInvoices.importFiles',
		{},
		(form) => {
			// Qonto starts a new invoice at each file or attachment, so its key comes after it.
			for (const { file, attachment_id, idempotency_key } of found) {
				if (file) form.append('supplier_invoices[][file]', ...file);
				else
					form.append(
						'supplier_invoices[][attachment_id]',
						String(attachment_id),
					);
				form.append('supplier_invoices[][idempotency_key]', idempotency_key);
			}
			if (skip_attachment_matcher !== undefined)
				form.append('skip_attachment_matcher', String(skip_attachment_matcher));
		},
	);
	// The name of an attachment that was there before is not known here, so as many
	// names can be new as attachments were sent.
	const attachments = found.filter(({ file }) => !file).length;
	const names = found.flatMap(({ file }) => (file ? [file[1]] : []));
	const shown = reply.supplier_invoices.map((invoice) =>
		at(invoice, 'file_name'),
	);
	// No status: a 4xx says that nothing ran, and an approval would be good once more.
	if (unsentNames(names, shown).length > attachments)
		throw new Error(
			'Qonto supplierInvoices.importFiles: ' +
				usedKey('the name of a file', 'supplierInvoices.list') +
				'.',
		);
	return reply;
};

type Pdf =
	| 'bankAccounts.downloadIbanCertificate'
	| 'creditNotes.download'
	| 'sepaTransfers.downloadProof';
const pdf =
	<K extends Pdf>(
		name: K,
		prefix: string,
	): CorsairEndpoint<
		QontoContext,
		Input<K>,
		z.output<typeof FileOutputSchema>
	> =>
	async (ctx, args) => {
		// All three take an ID, and one of them a language.
		const fields = check(name, args) as { id: string; locale?: string };
		const reply = await withRenewal(ctx, 'read', (key) =>
			send(key, name, fields, routes[name]),
		);
		const found = z.object({ base64: z.string() }).safeParse(reply).data;
		const bytes = Buffer.from(found?.base64 ?? '', 'base64');
		if (bytes.subarray(0, 5).toString() !== '%PDF-')
			throw new Error('Qonto ' + name + ' did not return a PDF.');
		return FileOutputSchema.parse(
			toFileOutput(bytes, 'application/pdf', {
				// Without a limit of its own, the core keeps files over 700,000 bytes back.
				maxBytes: 32 * MB,
				filename: prefix + fields.id + '.pdf',
			}),
		);
	};
export const downloadIbanCertificate = pdf(
	'bankAccounts.downloadIbanCertificate',
	'iban-',
);
export const downloadCreditNote = pdf('creditNotes.download', 'credit-note-');
export const downloadProof = pdf('sepaTransfers.downloadProof', 'transfer-');
