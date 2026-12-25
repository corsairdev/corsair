import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { MailupContext } from '../index';
import type { Route } from './routes';
import { id } from './types';

const input = z.strictObject({
	list_id: id,
	message_id: id,
	slot: z
		.number()
		.int()
		.min(1)
		.max(5)
		.describe(
			'A message has five places for files. Look at messageAttachments.list for a free one.',
		),
	file: FileInputSchema,
});
const output = z.array(
	z.looseObject({
		Name: z.string().nullish(),
		Path: z.string().nullish(),
		Slot: z.number().nullish(),
	}),
);
const name = 'messageAttachments.add';
const route: Route = {
	method: 'POST',
	path: '/List/{list_id}/Email/{message_id}/Attachment/{slot}',
	query: [],
	riskLevel: 'write',
	description:
		'Add a file of up to 10 MB to an email message. It refuses a slot that holds a file already. The reply lists all attachments of the message.',
};
export const fileMeta = {
	[name]: { description: route.description, riskLevel: 'write' as const },
};
export const fileSchemas = { [name]: { input, output } };

export const addAttachment: CorsairEndpoint<
	MailupContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid MailUp ' +
				name +
				' input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { file: source, ...fields } = parsed.data;
	const { file, filename } = await resolveFileInput(source, {
		maxBytes: 10 * 1024 * 1024,
		httpsOnly: true,
	});
	const Base64Data = Buffer.from(await file.arrayBuffer()).toString('base64');
	const reply: Unchecked = await withRenewal(ctx, 'write', async (key) => {
		const present = output.parse(
			await send(key, 'messageAttachments.list', fields, {
				...route,
				method: 'GET',
				riskLevel: 'read',
				path: '/List/{list_id}/Email/{message_id}/Attachment',
			}),
		);
		if (present.some(({ Slot }) => Slot === fields.slot))
			throw new Error(
				'MailUp ' +
					name +
					' changed nothing: slot ' +
					fields.slot +
					' holds a file already.',
			);
		const body = {
			Base64Data,
			Name: filename,
			Slot: fields.slot,
			idList: Number(fields.list_id),
			idMessage: Number(fields.message_id),
		};
		return send(key, name, { ...fields, body }, route);
	});
	const checked = output.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'MailUp accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return checked.data;
};
