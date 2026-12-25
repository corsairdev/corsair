import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import type { Download } from '../client';
import { send, withRenewal } from '../client';
import type { GocanvasContext } from '../index';
import type { Route } from './routes';

const id = z
	.union([z.number(), z.string().min(1)])
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(String(v)));
const guid = z.string().regex(/^[\w-]{1,100}$/);
const submission_id = id.describe('The number or the GUID of the submission.');
// GoCanvas takes attachments up to a limit the company sets.
const MAX_UPLOAD = 25 * 1024 * 1024;

const uploadInput = z.strictObject({
	submission_id,
	content_guid: guid
		.refine((v) => !RESERVED.includes(v), 'GoCanvas uses this name itself')
		.describe('The GUID you put on the response.'),
	file: FileInputSchema,
	displayed: z.boolean().optional(),
});
// The file is sent under its GUID, beside the fields of the form.
const RESERVED = [
	'action',
	'controller',
	'format',
	'response',
	'submission_id',
	'submission_guid',
];
const uploadOutput = z.looseObject({}).nullable();
const reads = {
	'referenceImages.download': {
		input: z.strictObject({ image_id: id }),
		path: '/reference_images/{image_id}',
		about: 'Download an image that a form uses.',
	},
	'submissions.downloadPdf': {
		input: z.strictObject({ submission_id }),
		path: '/submissions/{submission_id}/pdf',
		about:
			"Download a submission as a PDF in the form's default layout, such as a finished inspection or work order.",
	},
	'submissions.downloadStandardPdf': {
		input: z.strictObject({ submission_id }),
		path: '/submissions/{submission_id}/standard_pdf',
		about: 'Download a submission as a PDF in the plain standard layout.',
	},
	'submissions.downloadReport': {
		input: z.strictObject({
			submission_id,
			report_id: z
				.union([z.number().int(), z.string().regex(/^-?\d+$/)])
				.describe('From reports.list. It can be -2.'),
		}),
		path: '/submissions/{submission_id}/reports/{report_id}',
		about: 'Download a submission as a PDF in one of the layouts of its form.',
	},
	'submissions.downloadValue': {
		input: z.strictObject({
			submission_id,
			value_id: id.describe('The id of the response, from submissions.get.'),
		}),
		path: '/submissions/{submission_id}/values/{value_id}',
		about:
			'Download a photo, video, signature or attachment of a submission. An attachment is ready once GoCanvas has scanned it for viruses.',
	},
} as const;
type Read = keyof typeof reads;
const names = Object.keys(reads) as Read[];
const upload: Route = {
	method: 'POST',
	path: '/values',
	query: [],
	// The last missing file finishes the submission, which can start its emails.
	riskLevel: 'destructive',
	description:
		'Send the photo or file for a content_guid in a submission, up to 25 MB. The last one that is missing finishes a submission that was already sent, with its workflow and emails. If you are unsure whether it arrived, check submissions.listUploads.',
};
export const fileMeta = {
	...(Object.fromEntries(
		names.map((name) => [
			name,
			{ description: reads[name].about, riskLevel: 'read' as const },
		]),
		// Built from the names above, so none can be missing.
	) as { [K in Read]: { description: string; riskLevel: 'read' } }),
	'submissions.uploadFile': {
		description: upload.description,
		riskLevel: 'destructive' as const,
	},
};
export const fileSchemas = {
	...(Object.fromEntries(
		names.map((name) => [
			name,
			{ input: reads[name].input, output: FileOutputSchema },
		]),
		// Built from the names above, so none can be missing.
	) as {
		[K in Read]: {
			input: (typeof reads)[K]['input'];
			output: typeof FileOutputSchema;
		};
	}),
	'submissions.uploadFile': { input: uploadInput, output: uploadOutput },
};
const refuse = (name: string, issue?: { path: PropertyKey[] }) =>
	new Error(
		'Invalid GoCanvas ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.',
	);

function downloader<K extends Read>(
	name: K,
	pdf: boolean,
): CorsairEndpoint<
	GocanvasContext,
	z.input<(typeof reads)[K]['input']>,
	z.output<typeof FileOutputSchema>
> {
	const { input, path, about } = reads[name];
	return async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) throw refuse(name, parsed.error.issues[0]);
		const reply = (await withRenewal(
			ctx,
			'read',
			(key) =>
				send(key, name, parsed.data, {
					method: 'GET',
					path,
					query: [],
					riskLevel: 'read',
					description: about,
					accept: pdf ? 'application/pdf' : '*/*',
					binary: true,
				}),
			// A route with `binary` always answers with this type.
		)) as Download;
		if (
			!reply.bytes.length ||
			(pdf && reply.bytes.subarray(0, 5).toString() !== '%PDF-')
		)
			throw new Error('Invalid or empty GoCanvas ' + name + ' response.');
		const type = pdf
			? 'application/pdf'
			: reply.contentType.split(';')[0]?.trim() || 'application/octet-stream';
		const given = /filename="?([^";]+)"?/i.exec(reply.disposition)?.[1];
		const last = Object.values(parsed.data).join('-');
		return toFileOutput(reply.bytes, type, {
			filename: given ?? 'gocanvas-' + last + (pdf ? '.pdf' : ''),
		});
	};
}
export const downloadImage = downloader('referenceImages.download', false);
export const downloadPdf = downloader('submissions.downloadPdf', true);
export const downloadStandardPdf = downloader(
	'submissions.downloadStandardPdf',
	true,
);
export const downloadReport = downloader('submissions.downloadReport', true);
export const downloadValue = downloader('submissions.downloadValue', false);

export const uploadFile: CorsairEndpoint<
	GocanvasContext,
	z.input<typeof uploadInput>,
	z.output<typeof uploadOutput>
> = async (ctx, args) => {
	const name = 'submissions.uploadFile';
	const parsed = uploadInput.safeParse(args);
	if (!parsed.success) throw refuse(name, parsed.error.issues[0]);
	const { content_guid, displayed } = parsed.data;
	const { file } = await resolveFileInput(parsed.data.file, {
		maxBytes: MAX_UPLOAD,
		httpsOnly: true,
	});
	const submission = String(parsed.data.submission_id);
	const raw = await withRenewal(ctx, 'destructive', (key) => {
		const body = new FormData();
		body.append(
			/^\d+$/.test(submission) ? 'submission_id' : 'submission_guid',
			submission,
		);
		body.append('response', JSON.stringify({ content_guid, displayed }));
		body.append(content_guid, file);
		return send(key, name, { body }, upload);
	});
	// GoCanvas documents no reply here, so there is no shape to hold it to. A
	// refusal or an unreadable reply has thrown by now, and the rest is a success.
	return uploadOutput.safeParse(raw).data ?? null;
};
