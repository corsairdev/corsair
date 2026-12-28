import type { CorsairEndpoint } from 'corsair/core';
import { FileOutputSchema, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from '../client';
import type { CobotContext } from '../index';
import type { Route } from './routes';
import { key as recordId } from './types';

const input = z.strictObject({
	invoice_id: recordId,
	e_invoice: z
		.boolean()
		.optional()
		.describe('true leaves out everything about the payment.'),
});
const name = 'invoices.downloadPdf';
const route: Route = {
	method: 'GET',
	path: '/invoices/{invoice_id}.pdf',
	query: ['e_invoice'],
	riskLevel: 'read',
	description: 'Download an invoice as a PDF.',
	accept: '*/*',
	binary: true,
};
export const fileMeta = {
	[name]: { description: route.description, riskLevel: 'read' as const },
};
export const fileSchemas = { [name]: { input, output: FileOutputSchema } };

export const downloadPdf: CorsairEndpoint<
	CobotContext,
	z.input<typeof input>,
	z.output<typeof FileOutputSchema>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid Cobot ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const bytes = await withRenewal(ctx, 'read', (key) =>
		send(key, name, parsed.data, route),
	);
	if (!Buffer.isBuffer(bytes) || bytes.subarray(0, 5).toString() !== '%PDF-')
		throw new Error('Cobot ' + name + ' did not return a PDF.');
	return FileOutputSchema.parse(
		toFileOutput(bytes, 'application/pdf', {
			filename: 'invoice-' + parsed.data.invoice_id + '.pdf',
		}),
	);
};
