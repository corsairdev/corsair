import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestFields } from '../client';
import { send } from '../client';
import type { AudDContext } from '../index';

function operation<I extends z.ZodType<RequestFields>, O extends z.ZodType>(
	id: string,
	method: 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		AudDContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys'
					? 'unknown fields'
					: 'invalid value';
			throw new Error(
				`Invalid AudD ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid AudD ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const song = z.object({
	artist: z.string(),
	title: z.string(),
	album: z.string().nullable(),
	release_date: z.string().nullable(),
	label: z.string().nullable(),
	timecode: z.string(),
	song_link: z.string(),
	apple_music: z
		.object({
			artistName: z.string().nullish(),
			url: z.string().nullish(),
			name: z.string().nullish(),
			isrc: z.string().nullish(),
			albumName: z.string().nullish(),
			durationInMillis: z.number().nullish(),
		})
		.nullish(),
	spotify: z
		.object({
			id: z.string().nullish(),
			name: z.string().nullish(),
			uri: z.string().nullish(),
			external_urls: z.object({ spotify: z.string().nullish() }).nullish(),
			external_ids: z.object({ isrc: z.string().nullish() }).nullish(),
		})
		.nullish(),
});

const operations = {
	'streams.list': operation(
		'streams.list',
		'POST',
		'/getStreams/',
		z.strictObject({}),
		z.object({
			status: z.literal('success'),
			result: z.array(
				z.object({ radio_id: z.int(), stream_running: z.boolean() }),
			),
		}),
		'List monitored station identifiers and whether each stream is running.',
	),
	'music.recognize': operation(
		'music.recognize',
		'POST',
		'/',
		z.strictObject({
			url: z.url({ protocol: /^https$/ }).refine((value) => {
				if (!URL.canParse(value)) return false;
				const u = new URL(value);
				return !u.username && !u.password;
			}),
			market: z
				.string()
				.regex(/^[a-zA-Z]{2}$/)
				.optional(),
			return: z
				.enum([
					'apple_music',
					'spotify',
					'apple_music,spotify',
					'spotify,apple_music',
				])
				.optional(),
		}),
		z.object({ status: z.literal('success'), result: song.nullable() }),
		'Identify a short recording by URL and optionally look up streaming service metadata.',
	),
};
export const auddEndpoints = {
	streams: { list: operations['streams.list'].endpoint },
	music: { recognize: operations['music.recognize'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// fromEntries loses the link between each ID and its field type. Every ID
	// appears once and keeps the field from its own operation.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// fromEntries widens schema pairs to a union. Both schemas come from the
// same operation and we keep its ID unchanged.
export const auddEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// fromEntries erases per-ID types. Each ID retains its own risk and description.
export const auddEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const auddEndpointInputSchemas = project('input');
export const auddEndpointOutputSchemas = project('output');
