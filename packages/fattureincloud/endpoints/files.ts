import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from '../client';
import type { FattureincloudContext } from '../index';
import type { Route } from './routes';

const id = z
	.union([z.number(), z.string().min(1)])
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(String(v)));
const uploadInput = z.strictObject({ company_id: id, file: FileInputSchema });
const uploadOutput = z.looseObject({
	data: z.looseObject({ attachment_token: z.string() }),
});
const xmlInput = z.strictObject({
	company_id: id,
	document_id: id,
	include_attachment: z.boolean().optional(),
});
type Upload = CorsairEndpoint<
	FattureincloudContext,
	z.input<typeof uploadInput>,
	z.output<typeof uploadOutput>
>;

const places = {
	'issuedDocuments.uploadAttachment': [
		'/issued_documents/attachment',
		'issuedDocuments.create or issuedDocuments.update',
	],
	'receivedDocuments.uploadAttachment': [
		'/received_documents/attachment',
		'receivedDocuments.create or receivedDocuments.update',
	],
	'f24.uploadAttachment': ['/taxes/attachment', 'f24.create or f24.update'],
	'archive.uploadAttachment': [
		'/archive/attachment',
		'archive.create or archive.update',
	],
} as const;
type Place = keyof typeof places;
const describe = (name: Place) =>
	'Upload a file up to 25 MB (PNG, JPG, GIF, PDF, ZIP, XLS, XLSX, DOC or DOCX). It is attached once you pass the returned attachment_token to ' +
	places[name][1] +
	'.';
const upload = { input: uploadInput, output: uploadOutput };
const uploadRisk = 'write' as const;

export const fileSchemas = {
	'issuedDocuments.uploadAttachment': upload,
	'receivedDocuments.uploadAttachment': upload,
	'f24.uploadAttachment': upload,
	'archive.uploadAttachment': upload,
	'eInvoices.getXml': { input: xmlInput, output: FileOutputSchema },
};
export const fileMeta = {
	'issuedDocuments.uploadAttachment': {
		description: describe('issuedDocuments.uploadAttachment'),
		riskLevel: uploadRisk,
	},
	'receivedDocuments.uploadAttachment': {
		description: describe('receivedDocuments.uploadAttachment'),
		riskLevel: uploadRisk,
	},
	'f24.uploadAttachment': {
		description: describe('f24.uploadAttachment'),
		riskLevel: uploadRisk,
	},
	'archive.uploadAttachment': {
		description: describe('archive.uploadAttachment'),
		riskLevel: uploadRisk,
	},
	'eInvoices.getXml': {
		description:
			'Download the XML of an e-invoice as a file. Set include_attachment to keep the attached files inside it.',
		riskLevel: 'read' as const,
	},
};

const refuse = (name: string, issue?: { path: PropertyKey[] }) =>
	new Error(
		'Invalid Fatture in Cloud ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.',
	);

function uploader(name: Place): Upload {
	const route: Route = {
		method: 'POST',
		path: '/c/{company_id}' + places[name][0],
		query: [],
		riskLevel: uploadRisk,
		description: describe(name),
	};
	return async (ctx, args) => {
		const input = uploadInput.safeParse(args);
		if (!input.success) throw refuse(name, input.error.issues[0]);
		const { file, filename } = await resolveFileInput(input.data.file, {
			httpsOnly: true,
			maxBytes: 25 * 1024 * 1024,
		});
		if (!/\.(?:png|jpe?g|gif|pdf|zip|xlsx?|docx?)$/i.test(filename))
			throw new Error(
				'Fatture in Cloud takes PNG, JPG, GIF, PDF, ZIP, XLS, XLSX, DOC and DOCX files. Set filename if the link does not end in one of these.',
			);
		const raw = await withRenewal(ctx, uploadRisk, (key) => {
			const body = new FormData();
			body.append('filename', filename);
			body.append('attachment', file, filename);
			return send(
				key,
				name,
				{ company_id: input.data.company_id, body },
				route,
			);
		});
		const output = uploadOutput.safeParse(raw);
		if (!output.success)
			throw new Error(
				'Fatture in Cloud accepted ' +
					name +
					', but its reply was unexpected. Check the outcome before retrying.',
			);
		return output.data;
	};
}
export const uploads = {
	'issuedDocuments.uploadAttachment': uploader(
		'issuedDocuments.uploadAttachment',
	),
	'receivedDocuments.uploadAttachment': uploader(
		'receivedDocuments.uploadAttachment',
	),
	'f24.uploadAttachment': uploader('f24.uploadAttachment'),
	'archive.uploadAttachment': uploader('archive.uploadAttachment'),
};

const xmlRoute: Route = {
	method: 'GET',
	path: '/c/{company_id}/issued_documents/{document_id}/e_invoice/xml',
	query: ['include_attachment'],
	riskLevel: 'read',
	description: 'Download the XML of an e-invoice.',
	accept: 'text/xml',
};
export const getXml: CorsairEndpoint<
	FattureincloudContext,
	z.input<typeof xmlInput>,
	z.output<typeof FileOutputSchema>
> = async (ctx, args) => {
	const name = 'eInvoices.getXml';
	const input = xmlInput.safeParse(args);
	if (!input.success) throw refuse(name, input.error.issues[0]);
	const xml = await send(ctx.key, name, input.data, xmlRoute);
	if (typeof xml !== 'string' || !xml.trim().startsWith('<'))
		throw new Error('Invalid or empty Fatture in Cloud ' + name + ' response.');
	return toFileOutput(new TextEncoder().encode(xml), 'text/xml', {
		filename: 'e-invoice-' + input.data.document_id + '.xml',
	});
};
