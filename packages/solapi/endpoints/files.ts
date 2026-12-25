import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from '../client';
import type { SolapiContext } from '../index';
import type { Route } from './routes';
import { solapiEndpointOutputSchemas as outputs } from './types';

const KB = 1024;
// SOLAPI's own limit for each type of file.
const limits = {
	DOCUMENT: 5120,
	MMS: 200,
	KAKAO: 500,
	ATA: 500,
	KAKAO_HIGHLIGHT: 1000,
	RCS: 1000,
	FAX: 20480,
	BMS: 5120,
	BMS_WIDE: 5120,
} as const;
const input = z.strictObject({
	file: FileInputSchema,
	type: z
		.enum(Object.keys(limits) as [keyof typeof limits])
		.default('DOCUMENT')
		.describe(
			'What it is for. MMS takes a JPG up to 200 KB, ATA and KAKAO up to 500 KB, BMS and BMS_WIDE up to 5 MB, FAX a document up to 20 MB.',
		),
	name: z.string().max(100).optional(),
	link: z.url().optional().describe('Opens when someone taps the picture.'),
});
const output = outputs['files.get'];
const name = 'files.upload';
const route: Route = {
	method: 'POST',
	path: '/storage/v1/files',
	query: [],
	riskLevel: 'write',
	description:
		'Upload a picture or document and get the fileId that messages and templates take. Kakao checks the size and shape of pictures: ATA has to be exactly twice as wide as high.',
};
export const fileMeta = {
	[name]: { description: route.description, riskLevel: 'write' as const },
};
export const fileSchemas = { [name]: { input, output } };

export const uploadFile: CorsairEndpoint<
	SolapiContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid SOLAPI ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { file: source, type, ...rest } = parsed.data;
	const { file, filename } = await resolveFileInput(source, {
		maxBytes: limits[type] * KB,
		httpsOnly: true,
	});
	const body = {
		file: Buffer.from(await file.arrayBuffer()).toString('base64'),
		type,
		...rest,
		name: rest.name ?? filename.slice(0, 100),
	};
	const reply = output.safeParse(
		await withRenewal(ctx, 'write', (key) => send(key, name, { body }, route)),
	);
	if (!reply.success || !reply.data.fileId)
		throw new Error(
			'SOLAPI accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return reply.data;
};
