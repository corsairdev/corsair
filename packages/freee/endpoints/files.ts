import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { FreeeContext } from '../index';
import type { Route } from './routes';
import {} from './types';

const input = z.strictObject({
	file: FileInputSchema,
	company_id: z.number().int().min(1),
	description: z.string().max(255).optional(),
	document_type: z.enum(['receipt', 'invoice', 'other']).optional(),
	qualified_invoice: z
		.enum(['qualified', 'not_qualified', 'unselected'])
		.optional(),
});
const output = z.looseObject({
	receipt: z.looseObject({
		id: z.number(),
		description: z.string().nullish(),
		status: z.string().nullish(),
	}),
});
const name = 'receipts.upload';
const route: Route = {
	method: 'POST',
	path: '/api/1/receipts',
	query: [],
	riskLevel: 'write',
	description:
		'Add a receipt or invoice to the file box, up to 64 64. freee reads the date and amount from it by itself.',
};
export const fileMeta = {
	[name]: { description: route.description, riskLevel: 'write' as const },
};
export const fileSchemas = { [name]: { input, output } };

export const uploadReceipt: CorsairEndpoint<
	FreeeContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid freee ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { file: source, ...fields } = parsed.data;
	const { file, filename } = await resolveFileInput(source, {
		maxBytes: 64 * 1024 * 1024,
		httpsOnly: true,
	});
	const reply: Unchecked = await withRenewal(ctx, route.riskLevel, (key) => {
		// A form can be read once, so each try gets its own.
		const body = new FormData();
		body.append('receipt', file, filename);
		for (const name of [
			'company_id',
			'description',
			'document_type',
			'qualified_invoice',
		] as const)
			if (fields[name] !== undefined) body.append(name, String(fields[name]));
		return send(key, name, { ...fields, body }, route);
	});
	const checked = output.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'freee accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return checked.data;
};
