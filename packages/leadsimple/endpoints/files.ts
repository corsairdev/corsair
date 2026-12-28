import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send } from '../client';
import type { LeadsimpleContext } from '../index';
import type { Route } from './routes';
import { identifier, reference } from './types';

const input = z.strictObject({
	file: FileInputSchema,
	uploadable_type: z.enum(['deals', 'processes']),
	uploadable_id: identifier.describe('ID of the deal or process.'),
});
const output = z.looseObject({
	id: reference,
	filename: z.string().nullish(),
	url: z.string().nullish(),
	public_access: z.union([z.string(), z.boolean()]).nullish(),
});
const name = 'files.upload';
const route: Route = {
	method: 'POST',
	path: '/uploaded_files',
	query: [],
	riskLevel: 'write',
	tells: ['id'],
	description:
		'Add a file of up to 25 MB to a deal or a process. Only people who are signed in to LeadSimple can open it.',
};
export const fileMeta = {
	[name]: { description: route.description, riskLevel: 'write' as const },
};
export const fileSchemas = { [name]: { input, output } };

export const uploadFile: CorsairEndpoint<
	LeadsimpleContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid LeadSimple ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { file: source, ...fields } = parsed.data;
	const { file, filename } = await resolveFileInput(source, {
		maxBytes: 25 * 1024 * 1024,
		httpsOnly: true,
	});
	const body = new FormData();
	body.append('file', file, filename);
	for (const [field, value] of Object.entries(fields))
		body.append(field, String(value));
	// true would let anybody with the address open the file.
	body.append('public_access', 'false');
	const reply: Unchecked = await send(ctx.key, name, { body }, route);
	const checked = output.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'LeadSimple accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return checked.data;
};
