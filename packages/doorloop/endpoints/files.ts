import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send } from '../client';
import type { DoorloopContext } from '../index';
import type { Route } from './routes';
import {
	identifier,
	doorloopEndpointOutputSchemas as outputs,
	segment,
} from './types';

const fileInput = z.strictObject({
	file: FileInputSchema,
	linkedResource: z
		.strictObject({
			resourceId: identifier,
			resourceType: z.enum([
				'TENANT',
				'OWNER',
				'VENDOR',
				'PROPERTY',
				'UNIT',
				'LEASE',
				'LEASE_DRAFT',
				'TASK',
				'RENTAL_APPLICATION',
				'BILL',
				'BILL_PAYMENT',
				'VENDOR_CREDIT',
				'NOTE',
				'INSURANCE_POLICY',
				'COMMUNICATION',
			]),
		})
		.describe('The record that the file belongs to.'),
	name: z
		.string()
		.min(1)
		.optional()
		.describe('Without it the file keeps its own name.'),
	notes: z.string().min(1).optional(),
	tags: z.array(identifier).min(1).optional(),
});
const propertyPicture = z.strictObject({
	file: FileInputSchema,
	property_id: segment,
});
const unitPicture = z.strictObject({ file: FileInputSchema, unit_id: segment });
// The reference shows no reply for an upload.
const uploaded = outputs['files.get'].nullable();

function upload<
	I extends z.ZodType<{ file: z.output<typeof FileInputSchema> }>,
	O extends z.ZodType,
>(
	id: string,
	route: Route,
	megabytes: number,
	input: I,
	output: O,
	// What goes out with the file, which each operation writes in its own way.
	body: (fields: z.output<I>, file: Blob, name: string) => Promise<Unchecked>,
) {
	const run: CorsairEndpoint<DoorloopContext, z.input<I>, z.output<O>> = async (
		ctx,
		args,
	) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid DoorLoop ' +
					id +
					' input at ' +
					(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
					'.',
			);
		const { file, filename } = await resolveFileInput(parsed.data.file, {
			maxBytes: megabytes * 1024 * 1024,
			httpsOnly: true,
		});
		const reply = await send(
			ctx.key,
			id,
			{ ...parsed.data, body: await body(parsed.data, file, filename) },
			route,
		);
		const checked = output.safeParse(reply);
		if (!checked.success)
			throw new Error(
				'DoorLoop accepted ' +
					id +
					', but its reply was unexpected. Check the outcome before retrying.',
			);
		return checked.data;
	};
	return { run, input, output };
}
const picture = async (_: unknown, file: Blob, name: string) => ({
	name,
	contentBase64: Buffer.from(await file.arrayBuffer()).toString('base64'),
});
const fileUploadRoute = {
	method: 'POST',
	path: '/files',
	query: [],
	riskLevel: 'write',
	description:
		'Add a file of up to 50 MB to a property, unit, lease, tenant, owner, vendor, task or another record.',
	open: true,
} as const satisfies Route;
const fileUpload = upload(
	'files.upload',
	fileUploadRoute,
	50,
	fileInput,
	uploaded,
	async (fields, file, name) => {
		const form = new FormData();
		form.append('file', file, name);
		form.append('name', fields.name ?? name);
		if (fields.notes) form.append('notes', fields.notes);
		// Lists and records inside a form are JSON, as OpenAPI has it.
		form.append('linkedResource', JSON.stringify(fields.linkedResource));
		if (fields.tags) form.append('tags', JSON.stringify(fields.tags));
		return form;
	},
);
const propertyPictureUploadRoute = {
	method: 'POST',
	path: '/properties/{property_id}/pictures',
	query: [],
	riskLevel: 'destructive',
	description:
		'Add a listing picture of up to 10 MB to a property, after the others. DoorLoop stores it at a public link and shows it in listings. Sending it twice adds it twice.',
	tells: ['id', 'name'],
} as const satisfies Route;
const propertyPictureUpload = upload(
	'properties.addPicture',
	propertyPictureUploadRoute,
	10,
	propertyPicture,
	outputs['properties.get'],
	picture,
);
const unitPictureUploadRoute = {
	method: 'POST',
	path: '/units/{unit_id}/pictures',
	query: [],
	riskLevel: 'destructive',
	description:
		'Add a listing picture of up to 10 MB to a unit, after the others. DoorLoop stores it at a public link and shows it in listings. Sending it twice adds it twice.',
	tells: ['id', 'name'],
} as const satisfies Route;
const unitPictureUpload = upload(
	'units.addPicture',
	unitPictureUploadRoute,
	10,
	unitPicture,
	outputs['units.get'],
	picture,
);

export const uploads = { fileUpload, propertyPictureUpload, unitPictureUpload };
export const fileMeta = {
	'files.upload': {
		description: fileUploadRoute.description,
		riskLevel: fileUploadRoute.riskLevel,
	},
	'properties.addPicture': {
		description: propertyPictureUploadRoute.description,
		riskLevel: propertyPictureUploadRoute.riskLevel,
	},
	'units.addPicture': {
		description: unitPictureUploadRoute.description,
		riskLevel: unitPictureUploadRoute.riskLevel,
	},
};
export const fileSchemas = {
	'files.upload': { input: fileUpload.input, output: fileUpload.output },
	'properties.addPicture': {
		input: propertyPictureUpload.input,
		output: propertyPictureUpload.output,
	},
	'units.addPicture': {
		input: unitPictureUpload.input,
		output: unitPictureUpload.output,
	},
};
