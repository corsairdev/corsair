import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import { send } from '../client';
import type { MightynetworksContext } from '../index';
import type { Route } from './routes';

const MAX_BYTES = 25 * 1024 * 1024;
const input = z.strictObject({
	file: FileInputSchema,
	asset_style: z
		.string()
		.regex(/^[a-z0-9_]+$/)
		.optional()
		.describe(
			'What the file is for, such as avatar for a badge, post, header, cover, file or video.',
		),
});
const output = z.looseObject({
	id: z.union([z.number(), z.string()]),
	url: z.string().nullish(),
	type: z.string().nullish(),
	name: z.string().nullish(),
	content_type: z.string().nullish(),
	size: z.union([z.number(), z.string()]).nullish(),
});
const route: Route = {
	method: 'POST',
	path: '/assets',
	query: [],
	riskLevel: 'write',
	description:
		'Upload an image or another file of up to 25 MB. Pass its ID as avatar_id in badges.create. The reply has a link that opens the file.',
};
export const assetMeta = {
	'assets.upload': {
		description: route.description,
		riskLevel: 'write' as const,
	},
};
export const assetSchemas = { 'assets.upload': { input, output } };

export const uploadAsset: CorsairEndpoint<
	MightynetworksContext,
	z.input<typeof input>,
	z.output<typeof output>
> = async (ctx, args) => {
	const parsed = input.safeParse(args);
	if (!parsed.success)
		throw new Error(
			'Invalid Mighty Networks assets.upload input at ' +
				(parsed.error.issues[0]?.path.map(String).join('.') || 'request') +
				'.',
		);
	const { file } = await resolveFileInput(parsed.data.file, {
		maxBytes: MAX_BYTES,
		httpsOnly: true,
	});
	const body = new FormData();
	if (parsed.data.asset_style)
		body.append('asset_style', parsed.data.asset_style);
	body.append('asset_file', file);
	const reply = output.safeParse(
		await send(ctx.key, 'assets.upload', { body }, route),
	);
	if (!reply.success)
		throw new Error(
			'Mighty Networks accepted assets.upload, but its reply was unexpected. Check the outcome before retrying.',
		);
	return reply.data;
};
