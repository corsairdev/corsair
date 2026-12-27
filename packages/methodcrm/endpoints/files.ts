import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, sendAuthorized, withRenewal } from '../client';
import type { MethodcrmContext } from '../index';
import type { Route } from './routes';
import { dataTable, fileId, recordId } from './types';

const MAX_BYTES = 50 * 1024 * 1024;
const upload: Route = {
	method: 'POST',
	path: '/files',
	query: [],
	riskLevel: 'write',
	tells: ['id'],
	description:
		'Attach a file of up to 50 MB to a record. It does not go along when the record is emailed, unless files.setAttachToEmail says so.',
};
export const fileMeta = {
	'files.upload': {
		description: upload.description,
		riskLevel: 'write' as const,
	},
	'files.download': {
		description:
			'Download a file. The link in the reply works for 20 minutes, for anyone who has it.',
		riskLevel: 'read' as const,
	},
};
const uploadInput = z.strictObject({
	table: dataTable,
	recordId,
	file: FileInputSchema,
});
const uploaded = z.looseObject({
	id: z.string().min(1),
	filename: z.string().nullish(),
	fileExtension: z.string().nullish(),
	size: z.number().nullish(),
});
const downloadInput = z.strictObject({ fileId });
export const fileSchemas = {
	'files.upload': { input: uploadInput, output: uploaded },
	'files.download': { input: downloadInput, output: FileOutputSchema },
};

function check<T extends z.ZodType>(name: string, schema: T, args: Unchecked) {
	const parsed = schema.safeParse(args);
	if (parsed.success) return parsed.data;
	const issue = parsed.error.issues[0];
	throw new Error(
		'Invalid Method CRM ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.' +
			(issue?.code === 'custom' && issue.message !== 'Invalid input'
				? ' ' + issue.message + '.'
				: ''),
	);
}

export const uploadFile: CorsairEndpoint<
	MethodcrmContext,
	z.input<typeof uploadInput>,
	z.output<typeof uploaded>
> = async (ctx, args) => {
	const name = 'files.upload';
	const input = check(name, uploadInput, args);
	const { file, filename } = await resolveFileInput(input.file, {
		maxBytes: MAX_BYTES,
		httpsOnly: true,
	});
	const reply = await withRenewal(ctx, 'write', (key) => {
		// A form can be read once, so each try gets its own.
		const body = new FormData();
		// Method's own examples leave the name of this part empty.
		body.append('', file, filename);
		body.append('table', input.table);
		body.append('recordId', String(input.recordId));
		body.append('attachToEmail', 'false');
		return send(key, name, { body }, upload);
	});
	const checked = uploaded.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'Method CRM accepted files.upload, but its reply was unexpected. Check the outcome before retrying.',
		);
	return checked.data;
};

export const downloadFile: CorsairEndpoint<
	MethodcrmContext,
	z.input<typeof downloadInput>,
	z.output<typeof FileOutputSchema>
> = async (ctx, args) => {
	const input = check('files.download', downloadInput, args);
	// Counted from before the call, so the link never ends sooner than this says.
	const sourceUrlExpiresAt = new Date(Date.now() + 20 * 60_000).toISOString();
	const url = z
		.url({ protocol: /^https$/ })
		.safeParse(await sendAuthorized(ctx, 'files.getUrl', input)).data;
	if (!url)
		throw new Error(
			'Method CRM files.download did not get a link to the file.',
		);
	// The link is on another host and works by itself, so the key stays here.
	const { file, filename, contentType } = await resolveFileInput(url, {
		maxBytes: MAX_BYTES,
		httpsOnly: true,
	});
	return FileOutputSchema.parse(
		toFileOutput(new Uint8Array(await file.arrayBuffer()), contentType, {
			filename,
			sourceUrl: url,
			sourceUrlExpiresAt,
		}),
	);
};
