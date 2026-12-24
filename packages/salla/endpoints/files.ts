import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from '../client';
import type { SallaContext } from '../index';
import type { Route } from './routes';

const id = z
	.union([z.number(), z.string().min(1)])
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(String(v)));
const file = FileInputSchema;
const image = {
	file,
	alt: z.string().optional(),
	sort: z.number().optional(),
};
// Salla's reply says that the file was taken, or returns the new record. Its
// fields differ by operation and are passed on as they come.
const done = z.looseObject({
	data: z.record(z.string(), z.json()).nullish(),
});
const inputs = {
	'customers.importFile': z.strictObject({ file }),
	'products.importFile': z.strictObject({
		file,
		type: z.enum([
			'products',
			'quantities',
			'seo',
			'prices',
			'hs-codes',
			'products-update',
			'brand',
			'category',
		]),
	}),
	'orders.setStatusesFromFile': z.strictObject({ file }),
	'customUrls.importFile': z.strictObject({ file }),
	'productMedia.addImage': z.strictObject({
		product: id,
		...image,
		main: z.boolean().optional(),
	}),
	'productMedia.addImageBySku': z.strictObject({ sku: id, file }),
	'productMedia.updateImage': z.strictObject({
		image: id,
		...image,
		default: z.boolean().optional(),
	}),
	'digital.addFile': z.strictObject({
		product: id,
		file,
		file_name: z.string().optional(),
	}),
};
type Name = keyof typeof inputs;

const uploads: Record<
	Name,
	{
		path: string;
		/** The form field Salla reads the file from. */
		field: 'file' | 'photo';
		riskLevel: 'destructive';
		description: string;
	}
> = {
	'customers.importFile': {
		path: '/customers/import',
		field: 'file',
		riskLevel: 'destructive',
		description:
			'Add and change customers from an Excel file of up to 25 MB. Salla works through it in the background.',
	},
	'products.importFile': {
		path: '/products/import',
		field: 'file',
		riskLevel: 'destructive',
		description:
			'Add or change products, prices, stock, brands or categories from an Excel file of up to 25 MB. Salla works through it in the background, and shoppers see the result.',
	},
	'orders.setStatusesFromFile': {
		path: '/orders/statuses/bulk',
		field: 'file',
		riskLevel: 'destructive',
		description:
			'Change the status of many orders from an xlsx file. Customers can get messages.',
	},
	'customUrls.importFile': {
		path: '/custom-urls/import',
		field: 'file',
		riskLevel: 'destructive',
		description:
			'Change the web addresses of store pages from the file customUrls.exportFile returns. Old links can break.',
	},
	'productMedia.addImage': {
		path: '/products/{product}/images',
		field: 'photo',
		riskLevel: 'destructive',
		description:
			'Add an image to a product. A product can have 10. A product that is set to sell appears in the store after its first image.',
	},
	'productMedia.addImageBySku': {
		path: '/products/sku/{sku}/images',
		field: 'photo',
		riskLevel: 'destructive',
		description:
			'Add an image to a product by its SKU. A product that is set to sell appears in the store after its first image.',
	},
	'productMedia.updateImage': {
		path: '/products/images/{image}',
		field: 'photo',
		riskLevel: 'destructive',
		description:
			'Replace a product image, its place or its text. products.get returns the image ID.',
	},
	'digital.addFile': {
		path: '/products/{product}/digital-files',
		field: 'file',
		riskLevel: 'destructive',
		description:
			'Add a file of up to 25 MB that buyers of a digital product get. A downloaded file cannot be taken back.',
	},
};
// Object.keys and Object.fromEntries widen the names to string. Both maps are built from inputs.
const names = Object.keys(inputs) as Name[];
const exportMeta = {
	description:
		'Download the web addresses of store pages as an Excel file. Edit it and pass it to customUrls.importFile.',
	riskLevel: 'read' as const,
};
const uploadMeta = Object.fromEntries(
	names.map((name) => {
		const { description, riskLevel } = uploads[name];
		return [name, { description, riskLevel }];
	}),
) as Record<Name, { description: string; riskLevel: 'destructive' }>;
const uploadSchemas = Object.fromEntries(
	names.map((name) => [name, { input: inputs[name], output: done }]),
) as { [K in Name]: { input: (typeof inputs)[K]; output: typeof done } };

export const fileMeta = { ...uploadMeta, 'customUrls.exportFile': exportMeta };
export const fileSchemas = {
	...uploadSchemas,
	'customUrls.exportFile': {
		input: z.strictObject({}),
		output: FileOutputSchema,
	},
};

const refuse = (name: string, issue?: { path: PropertyKey[] }) =>
	new Error(
		'Invalid Salla ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.',
	);

function uploader<K extends Name>(
	name: K,
): CorsairEndpoint<
	SallaContext,
	z.input<(typeof inputs)[K]>,
	z.output<typeof done>
> {
	const { path, field, riskLevel, description } = uploads[name];
	const route: Route = {
		method: 'POST',
		path,
		query: [],
		riskLevel,
		description,
	};
	return async (ctx, args) => {
		const input = inputs[name].safeParse(args);
		if (!input.success) throw refuse(name, input.error.issues[0]);
		const { file: source, ...fields } = input.data;
		const resolved = await resolveFileInput(source, {
			httpsOnly: true,
			maxBytes: 25 * 1024 * 1024,
		});
		const raw = await withRenewal(ctx, riskLevel, (key) => {
			const body = new FormData();
			for (const [key, value] of Object.entries(fields))
				if (value !== undefined && !path.includes('{' + key + '}'))
					// Salla reads yes and no as 1 and 0 in forms.
					body.append(
						key,
						typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
					);
			body.append(field, resolved.file);
			return send(key, name, { ...fields, body }, route);
		});
		const output = done.safeParse(raw);
		if (!output.success)
			throw new Error(
				'Salla accepted ' +
					name +
					', but its reply was unexpected. Check the outcome before retrying.',
			);
		return output.data;
	};
}
export const importCustomers = uploader('customers.importFile');
export const importProducts = uploader('products.importFile');
export const importStatuses = uploader('orders.setStatusesFromFile');
export const importUrls = uploader('customUrls.importFile');
export const addImage = uploader('productMedia.addImage');
export const addImageBySku = uploader('productMedia.addImageBySku');
export const updateImage = uploader('productMedia.updateImage');
export const addDigitalFile = uploader('digital.addFile');

export const exportUrls: CorsairEndpoint<
	SallaContext,
	Record<string, never>,
	z.output<typeof FileOutputSchema>
> = async (ctx, args) => {
	const name = 'customUrls.exportFile';
	const input = fileSchemas[name].input.safeParse(args);
	if (!input.success) throw refuse(name, input.error.issues[0]);
	// Reading a file is a POST here, so core's read retry does not cover it.
	const bytes = await withRenewal(ctx, 'write', (key) =>
		send(
			key,
			name,
			{},
			{
				method: 'POST',
				path: '/exports/custom-urls',
				query: [],
				riskLevel: 'read',
				description: exportMeta.description,
				accept: '*/*',
				binary: true,
			},
		),
	);
	// An xlsx file is a zip archive.
	if (!(bytes instanceof Uint8Array) || bytes[0] !== 0x50 || bytes[1] !== 0x4b)
		throw new Error('Invalid or empty Salla ' + name + ' response.');
	return toFileOutput(
		bytes,
		'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
		{ filename: 'custom-urls.xlsx' },
	);
};
