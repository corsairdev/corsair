import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { send, withRenewal } from '../client';
import type { TeamupContext } from '../index';
import type { Route } from './routes';

const id = z
	.union([z.number(), z.string().min(1)])
	.refine((v) => !/^\.{1,2}$|[\\/\x00-\x1f\x7f]/.test(String(v)));
const uploadInput = z.strictObject({
	file: FileInputSchema,
	provider_id: id.optional(),
});
const uploadOutput = z.looseObject({ id });
const waiverInput = z.strictObject({ id, provider_id: id.optional() });
const headers = { 'TeamUp-Provider-ID': 'provider_id' };

const uploadRoute: Route = {
	method: 'POST',
	path: '/images',
	query: [],
	headers,
	riskLevel: 'write',
	description:
		'Upload an image of up to 10 MB. Pass its id where an operation takes an image.',
};
const waiverRoute: Route = {
	method: 'GET',
	path: '/waiver_agreements/{id}/download',
	query: [],
	headers,
	riskLevel: 'read',
	description: 'Download a signed waiver as a PDF.',
	accept: 'application/pdf',
	binary: true,
};
export const fileSchemas = {
	'images.upload': { input: uploadInput, output: uploadOutput },
	'signedWaivers.downloadPdf': { input: waiverInput, output: FileOutputSchema },
};
export const fileMeta = {
	'images.upload': {
		description: uploadRoute.description,
		riskLevel: 'write' as const,
	},
	'signedWaivers.downloadPdf': {
		description: waiverRoute.description,
		riskLevel: 'read' as const,
	},
};
const refuse = (name: string, issue?: { path: PropertyKey[] }) =>
	new Error(
		'Invalid TeamUp ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.',
	);

export const uploadImage: CorsairEndpoint<
	TeamupContext,
	z.input<typeof uploadInput>,
	z.output<typeof uploadOutput>
> = async (ctx, args) => {
	const name = 'images.upload';
	const input = uploadInput.safeParse(args);
	if (!input.success) throw refuse(name, input.error.issues[0]);
	const { file, contentType } = await resolveFileInput(input.data.file, {
		httpsOnly: true,
		maxBytes: 10 * 1024 * 1024,
	});
	if (!/^image\//i.test(contentType))
		throw new Error(
			'TeamUp takes an image here. Set contentType if the link does not state one.',
		);
	const { provider_id } = input.data;
	const raw = await withRenewal(ctx, 'write', (key) => {
		const body = new FormData();
		body.append('image', file);
		return send(key, name, { provider_id, body }, uploadRoute);
	});
	const output = uploadOutput.safeParse(raw);
	if (!output.success)
		throw new Error(
			'TeamUp accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return output.data;
};

export const downloadWaiver: CorsairEndpoint<
	TeamupContext,
	z.input<typeof waiverInput>,
	z.output<typeof FileOutputSchema>
> = async (ctx, args) => {
	const name = 'signedWaivers.downloadPdf';
	const input = waiverInput.safeParse(args);
	if (!input.success) throw refuse(name, input.error.issues[0]);
	const bytes = await send(ctx.key, name, input.data, waiverRoute);
	if (
		!(bytes instanceof Uint8Array) ||
		Buffer.from(bytes.subarray(0, 5)).toString() !== '%PDF-'
	)
		throw new Error('Invalid or empty TeamUp ' + name + ' response.');
	return toFileOutput(bytes, 'application/pdf', {
		filename: 'waiver-' + input.data.id + '.pdf',
	});
};
