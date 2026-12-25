import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { sendAuthorized } from '../client';
import type { Cin7Context } from '../index';

const MAX_FILE = 25 * 1024 * 1024;
// Where a file can go: the address, and the field that names the record.
const targets = {
	'products.attachFile': ['/product/attachments', 'ProductID', 'product'],
	'productFamilies.attachFile': [
		'/productFamily/attachments',
		'FamilyID',
		'product family',
	],
	'sales.attachFile': ['/sale/attachment', 'SaleID', 'sale'],
	'purchases.attachFile': ['/purchase/attachment', 'PurchaseID', 'purchase'],
	'productionOrders.attachFile': [
		'/production/order/attachment',
		'ProductionOrderID',
		'production order',
	],
} as const;
type Name = keyof typeof targets;
const input = z.strictObject({
	ID: z.string().min(1).describe('The ID of the record.'),
	file: FileInputSchema.describe('Up to 25 MB.'),
});
// Cin7 answers with one file or with all files of the record.
const output = z.union([z.array(z.looseObject({})), z.looseObject({})]);
const names = Object.keys(targets) as Name[];
export const fileMeta = Object.fromEntries(
	names.map((name) => [
		name,
		{
			riskLevel: 'write' as const,
			description: 'Add an image or a file to a ' + targets[name][2] + '.',
		},
	]),
	// Built from the names above, so none can be missing.
) as Record<Name, { riskLevel: 'write'; description: string }>;
export const fileSchemas = Object.fromEntries(
	names.map((name) => [name, { input, output }]),
	// Built from the names above, so none can be missing.
) as Record<Name, { input: typeof input; output: typeof output }>;

const attach =
	(
		name: Name,
	): CorsairEndpoint<
		Cin7Context,
		z.input<typeof input>,
		z.output<typeof output>
	> =>
	async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw new Error(
				'Invalid Cin7 Core ' +
					name +
					' input at ' +
					(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
					'.',
			);
		const { file } = await resolveFileInput(parsed.data.file, {
			maxBytes: MAX_FILE,
			httpsOnly: true,
		});
		const [path, field] = targets[name];
		const Content = Buffer.from(await file.arrayBuffer()).toString('base64');
		const order = name === 'productionOrders.attachFile';
		const reply: Unchecked = await sendAuthorized(
			ctx,
			name,
			{
				[field]: parsed.data.ID,
				body: {
					// Only production orders take the record in the address.
					...(order ? { ContentType: file.type } : { [field]: parsed.data.ID }),
					FileName: file.name,
					Content,
				},
			},
			{
				method: 'POST',
				path,
				query: order ? [field] : [],
				riskLevel: 'write',
				description: '',
			},
		);
		const result = output.safeParse(reply);
		if (result.success) return result.data;
		throw new Error(
			'Cin7 Core accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	};
export const attachToProduct = attach('products.attachFile');
export const attachToFamily = attach('productFamilies.attachFile');
export const attachToSale = attach('sales.attachFile');
export const attachToPurchase = attach('purchases.attachFile');
export const attachToOrder = attach('productionOrders.attachFile');
