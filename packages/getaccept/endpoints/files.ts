import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from '../client';
import type { GetacceptContext } from '../index';
import type { Route } from './routes';

const id = z
	.union([z.number(), z.string().min(1)])
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(String(v)));
const file = FileInputSchema;
const text = z.string().optional();
const inputs = {
	'files.upload': z.strictObject({ file }),
	'attachments.upload': z.strictObject({ file }),
	'videos.upload': z.strictObject({ file }),
	'attachments.uploadToDocument': z.strictObject({
		documentId: id,
		documentAttachmentId: id,
		file,
	}),
	'documents.archiveSigned': z.strictObject({
		file,
		name: text,
		type: text,
		value: z.union([z.number(), z.string()]).optional(),
		tags: text,
		contract_start_date: text,
		contract_end_date: text,
		sign_date: text,
		company_name: text,
		company_number: text,
		sender_id: text,
		sender_email: text,
	}),
};
const uploaded = z.looseObject({
	id: id.optional(),
	file_id: id.optional(),
	job_id: id.optional(),
	video_id: id.optional(),
	file_status: z.string().optional(),
	document: z.looseObject({ id }).optional(),
});
type Name = keyof typeof inputs;
type Upload<K extends Name> = CorsairEndpoint<
	GetacceptContext,
	z.input<(typeof inputs)[K]>,
	z.output<typeof uploaded> | null
>;
const levels = {
	'files.upload': 'write',
	'attachments.upload': 'write',
	'videos.upload': 'write',
	// The document can be with its recipients already.
	'attachments.uploadToDocument': 'destructive',
	'documents.archiveSigned': 'write',
} as const satisfies Record<Name, 'write' | 'destructive'>;
const MB = 1024 * 1024;
const uploads: Record<Name, { path: string; limit: number; about: string }> = {
	'files.upload': {
		path: '/v1/upload',
		limit: 20,
		about:
			'Upload a file of up to 20 MB for a document. PDF works best, and Office files and images are converted. Pass file_id in documents.create within 48 hours.',
	},
	'attachments.upload': {
		path: '/v1/upload/attachment',
		limit: 20,
		about:
			'Upload a file of up to 20 MB that you can attach to many documents. Pass its id in documents.create.',
	},
	'videos.upload': {
		path: '/v1/upload/video',
		limit: 25,
		about:
			'Upload a video of up to 25 MB to show with a document. Check videos.getJob with the job_id until it is ready.',
	},
	'attachments.uploadToDocument': {
		path: '/v1/documents/{documentId}/attachments/{documentAttachmentId}/upload',
		limit: 20,
		about:
			'Put a file in an attachment slot of a document that nobody has signed. Recipients of a sent document can see it.',
	},
	'documents.archiveSigned': {
		path: '/v1/upload/archive',
		limit: 20,
		about:
			'Add a document that was signed somewhere else to the archive, with its dates and company.',
	},
};
const names = Object.keys(inputs) as Name[];
const downloadInput = z.strictObject({ id });
const downloadAbout =
	'Download a document as a PDF. A signed document includes its signatures.';
const uploadMeta = Object.fromEntries(
	names.map((name) => [
		name,
		{ description: uploads[name].about, riskLevel: levels[name] },
	]),
) as { [K in Name]: { description: string; riskLevel: (typeof levels)[K] } };
const uploadSchemas = Object.fromEntries(
	names.map((name) => [
		name,
		{ input: inputs[name], output: uploaded.nullable() },
	]),
) as {
	[K in Name]: {
		input: (typeof inputs)[K];
		output: z.ZodNullable<typeof uploaded>;
	};
};
export const fileMeta = {
	...uploadMeta,
	'documents.download': {
		description: downloadAbout,
		riskLevel: 'read' as const,
	},
};
export const fileSchemas = {
	...uploadSchemas,
	'documents.download': { input: downloadInput, output: FileOutputSchema },
};
const refuse = (name: string, issue?: { path: PropertyKey[] }) =>
	new Error(
		'Invalid GetAccept ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.',
	);

function uploader<K extends Name>(name: K): Upload<K> {
	const { path, limit, about } = uploads[name];
	const riskLevel = levels[name];
	const route: Route = {
		method: 'POST',
		path,
		query: [],
		riskLevel,
		description: about,
	};
	return async (ctx, args) => {
		const input = inputs[name].safeParse(args);
		if (!input.success) throw refuse(name, input.error.issues[0]);
		const { file: source, ...fields } = input.data;
		const resolved = await resolveFileInput(source, { maxBytes: limit * MB });
		const raw = await withRenewal(ctx, riskLevel, (key) => {
			const body = new FormData();
			for (const [field, value] of Object.entries(fields))
				if (value !== undefined && !path.includes('{' + field + '}'))
					body.append(field, String(value));
			body.append('file_name', resolved.filename);
			body.append('file', resolved.file);
			return send(key, name, { ...fields, body }, route);
		});
		// Filling an attachment slot answers with an empty body.
		const output = uploaded
			// A video is followed by its job, everything else by the ID of the file.
			.refine((v) =>
				name === 'videos.upload' ? v.job_id : (v.file_id ?? v.id ?? v.document),
			)
			.nullable()
			.safeParse(raw);
		if (
			!output.success ||
			(!output.data && name !== 'attachments.uploadToDocument')
		)
			throw new Error(
				'GetAccept accepted ' +
					name +
					', but its reply was unexpected. Check the outcome before retrying.',
			);
		return output.data;
	};
}
export const uploadFile = uploader('files.upload');
export const uploadAttachment = uploader('attachments.upload');
export const uploadVideo = uploader('videos.upload');
export const uploadToDocument = uploader('attachments.uploadToDocument');
export const archiveSigned = uploader('documents.archiveSigned');

export const download: CorsairEndpoint<
	GetacceptContext,
	z.input<typeof downloadInput>,
	z.output<typeof FileOutputSchema>
> = async (ctx, args) => {
	const name = 'documents.download';
	const input = downloadInput.safeParse(args);
	if (!input.success) throw refuse(name, input.error.issues[0]);
	// `direct` answers with the file itself, not a link to it.
	const bytes = await send(
		ctx.key,
		name,
		{ ...input.data, direct: true },
		{
			method: 'GET',
			path: '/v1/documents/{id}/download',
			query: ['direct'],
			riskLevel: 'read',
			description: downloadAbout,
			accept: 'application/pdf',
			binary: true,
		},
	);
	if (
		!(bytes instanceof Uint8Array) ||
		Buffer.from(bytes.subarray(0, 5)).toString() !== '%PDF-'
	)
		throw new Error('Invalid or empty GetAccept ' + name + ' response.');
	return toFileOutput(bytes, 'application/pdf', {
		filename: 'document-' + input.data.id + '.pdf',
	});
};
