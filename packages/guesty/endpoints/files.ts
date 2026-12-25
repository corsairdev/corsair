import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { GuestyContext } from '../index';
import type { Route } from './routes';

const id = z
	.string()
	.min(1)
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(v));
// Guesty takes documents up to 5 MB.
const MAX_DOCUMENT = 5 * 1024 * 1024;
const MAX_PHOTO = 25 * 1024 * 1024;
const saved = z.looseObject({ _id: z.string().nullish() });
const document = {
	ownerId: id,
	file: FileInputSchema.describe('A PDF of up to 5 MB.'),
	name: z.string().min(1),
	description: z.string().optional(),
	type: z
		.enum(['DOCUMENT', 'CONTRACT', 'OWNER1099_COPYB', 'OWNER1099_COPY2'])
		.optional()
		.describe('DOCUMENT if you leave it out.'),
	startDate: z.iso.datetime({ offset: true }).optional(),
	endDate: z.iso.datetime({ offset: true }).optional(),
};
export const fileSchemas = {
	'ownerDocuments.create': { input: z.strictObject(document), output: saved },
	'ownerDocuments.createShared': {
		input: z.strictObject(document),
		output: saved,
	},
	'ownerDocuments.download': {
		input: z.strictObject({ ownerId: id, documentId: id }),
		output: FileOutputSchema,
	},
	'photos.upload': {
		input: z.strictObject({
			propertyId: id,
			file: FileInputSchema.describe('An image of up to 25 MB.'),
			caption: z.string().optional(),
		}),
		// Guesty answers with the photo, or with all photos of the property.
		output: z.union([z.array(z.looseObject({})), z.looseObject({})]),
	},
};
type Name = keyof typeof fileSchemas;
type Input<K extends Name> = z.input<(typeof fileSchemas)[K]['input']>;
type Output<K extends Name> = z.output<(typeof fileSchemas)[K]['output']>;
const about: Record<
	Name,
	Pick<Route, 'method' | 'path' | 'riskLevel' | 'description'>
> = {
	'ownerDocuments.create': {
		method: 'POST',
		path: '/owners/{ownerId}/documents',
		riskLevel: 'write',
		description:
			'Save a PDF with an owner, such as a contract. The owner does not see it.',
	},
	'ownerDocuments.createShared': {
		method: 'POST',
		path: '/owners/{ownerId}/documents',
		riskLevel: 'destructive',
		description: "Save a PDF with an owner and share it in the owner's portal.",
	},
	'ownerDocuments.download': {
		method: 'GET',
		path: '/owners/{ownerId}/documents/{documentId}/download',
		riskLevel: 'read',
		description: 'Download the PDF of an owner document.',
	},
	'photos.upload': {
		method: 'POST',
		path: '/properties-api/property-photos/property-photos/{propertyId}/upload/blob',
		// Guests see it at once.
		riskLevel: 'destructive',
		description:
			'Upload a photo to a property. Guests see it on the booking channels.',
	},
};
// Object.fromEntries only knows strings. Every name of `about` is in it.
export const fileMeta = Object.fromEntries(
	Object.entries(about).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as Record<Name, Pick<Route, 'riskLevel' | 'description'>>;

function check<K extends Name>(name: K, args: Input<K>): Input<K> {
	const parsed = fileSchemas[name].input.safeParse(args);
	// The schema of this name read the value. Indexing by it widened the type.
	if (parsed.success) return parsed.data as Input<K>;
	throw new Error(
		'Invalid Guesty ' +
			name +
			' input at ' +
			(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
			'.',
	);
}
async function upload<K extends Exclude<Name, 'ownerDocuments.download'>>(
	ctx: GuestyContext,
	name: K,
	args: Input<K>,
	extra: Record<string, string>,
	maxBytes: number,
): Promise<Output<K>> {
	// Every upload has a file and otherwise plain text.
	const { file: source, ...fields } = check(name, args) as Input<
		Exclude<Name, 'ownerDocuments.download'>
	>;
	const { file } = await resolveFileInput(source, {
		maxBytes,
		httpsOnly: true,
	});
	const ids = Object.fromEntries(
		Object.entries(fields).filter(([field]) =>
			about[name].path.includes('{' + field + '}'),
		),
	);
	// A form can be read once, so each try gets its own.
	const body = () => {
		const form = new FormData();
		form.append('file', file);
		for (const [field, value] of Object.entries({ ...fields, ...extra }))
			if (value !== undefined && !(field in ids)) form.append(field, value);
		return form;
	};
	const raw = await sendAuthorized(
		ctx,
		name,
		{ ...ids, body },
		{ ...about[name], query: [] },
	);
	const output = fileSchemas[name].output.safeParse(raw);
	if (!output.success)
		throw new Error(
			'Guesty accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	// The schema of this name read the value. Indexing by it widened the type.
	return output.data as Output<K>;
}

export const createDocument: CorsairEndpoint<
	GuestyContext,
	Input<'ownerDocuments.create'>,
	Output<'ownerDocuments.create'>
> = (ctx, args) =>
	upload(
		ctx,
		'ownerDocuments.create',
		args,
		{ isShared: 'false' },
		MAX_DOCUMENT,
	);
export const createSharedDocument: CorsairEndpoint<
	GuestyContext,
	Input<'ownerDocuments.createShared'>,
	Output<'ownerDocuments.createShared'>
> = (ctx, args) =>
	upload(
		ctx,
		'ownerDocuments.createShared',
		args,
		{ isShared: 'true' },
		MAX_DOCUMENT,
	);
export const uploadPhoto: CorsairEndpoint<
	GuestyContext,
	Input<'photos.upload'>,
	Output<'photos.upload'>
> = (ctx, args) => upload(ctx, 'photos.upload', args, {}, MAX_PHOTO);

export const downloadDocument: CorsairEndpoint<
	GuestyContext,
	Input<'ownerDocuments.download'>,
	Output<'ownerDocuments.download'>
> = async (ctx, args) => {
	const name = 'ownerDocuments.download';
	const input = check(name, args);
	const bytes = await sendAuthorized(ctx, name, input, {
		...about[name],
		query: [],
		accept: 'application/pdf',
		binary: true,
	});
	if (!Buffer.isBuffer(bytes) || bytes.subarray(0, 5).toString() !== '%PDF-')
		throw new Error('Invalid or empty Guesty ' + name + ' response.');
	return toFileOutput(bytes, 'application/pdf', {
		filename: 'guesty-' + input.documentId + '.pdf',
	});
};
