import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { TeableContext } from '../index';
import type { Route } from './routes';
import { record, segment } from './types';

const input = z.strictObject({
	file: FileInputSchema,
	tableId: segment,
	recordId: segment,
	fieldId: segment.describe('An attachment field.'),
});
const output = record;
const name = 'records.uploadAttachment';
const route: Route = {
	method: 'POST',
	path: '/table/{tableId}/record/{recordId}/{fieldId}/uploadAttachment',
	query: [],
	riskLevel: 'write',
	description:
		'Add a file to an attachment field of a record. It is added after the files that are already there. Automations of the table can run on it.',
};
export const fileMeta = {
	[name]: { description: route.description, riskLevel: 'write' as const },
};
export const fileSchemas = { [name]: { input, output } };

export const uploadAttachment: CorsairEndpoint<
	TeableContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid Teable ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { file: source, ...fields } = parsed.data;
	const { file, filename } = await resolveFileInput(source, {
		maxBytes: 50 * 1024 * 1024,
		httpsOnly: true,
	});
	const reply: Unchecked = await withRenewal(ctx, route.riskLevel, (key) => {
		// A form can be read once, so each try gets its own.
		const body = new FormData();
		body.append('file', file, filename);
		return send(key, name, { ...fields, body }, route);
	});
	const checked = output.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'Teable accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return checked.data;
};
