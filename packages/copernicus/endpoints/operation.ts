import type { CorsairEndpoint } from 'corsair/core';
import type { BinaryResponse, FileOutput } from 'corsair/http';
import { FileOutputSchema, toFileOutput } from 'corsair/http';
import { z } from 'zod';
import type { Request } from '../client';
import { send, withoutSecrets } from '../client';
import type { CopernicusContext } from '../index';

type Risk = 'read' | 'write' | 'destructive';

// `unknown` because this is where callers' input and provider replies are first checked.
function check<S extends z.ZodType>(
	schema: S,
	value: unknown,
	message: string,
): z.output<S> {
	const parsed = schema.safeParse(value);
	if (parsed.success) return parsed.data;
	const issue = parsed.error.issues[0];
	throw new Error(
		`${message} ${issue?.path.join('.') || 'value'}: ${issue?.message ?? 'invalid'}`,
	);
}

/** Core adds this to the context of a call whose sign-in it can renew, once per call. */
function renewal(ctx: CopernicusContext) {
	const renew = (ctx as { _refreshAuth?: () => Promise<string> })._refreshAuth;
	return typeof renew === 'function' ? renew : undefined;
}

// `run` returns `unknown` because the output schema, not the request, decides the result's type.
function define<I extends z.ZodType, O extends z.ZodType>(
	riskLevel: Risk,
	description: string,
	input: I,
	output: O,
	run: (
		call: (request: Request) => Promise<unknown>,
		args: z.output<I>,
	) => Promise<unknown>,
) {
	const endpoint: CorsairEndpoint<
		CopernicusContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = check(input, args ?? {}, 'Invalid Copernicus input.');
		const result = await run(
			(request) => send(ctx.key, request, renewal(ctx)),
			parsed,
		);
		return check(
			output,
			result,
			riskLevel === 'read'
				? 'Unexpected Copernicus response.'
				: 'Copernicus accepted the request but sent an unexpected response. Check the current state before retrying.',
		);
	};
	return { endpoint, input, output, riskLevel, description };
}

/** An operation that answers with JSON. `unwrap` reshapes a reply that no schema has checked yet, so it takes `unknown`. */
export function operation<I extends z.ZodType, O extends z.ZodType>(
	riskLevel: Risk,
	description: string,
	input: I,
	output: O,
	request: (args: z.output<I>) => Request,
	unwrap: (result: unknown, args: z.output<I>) => unknown = (result) => result,
) {
	return define(riskLevel, description, input, output, async (call, args) =>
		unwrap(withoutSecrets(await call(request(args))), args),
	);
}

export const done = z.object({ success: z.literal(true) });

/** An operation Copernicus confirms with a status code and no body. */
export function action<I extends z.ZodType>(
	riskLevel: Exclude<Risk, 'read'>,
	description: string,
	input: I,
	request: (args: z.output<I>) => Request,
) {
	return define(riskLevel, description, input, done, async (call, args) => {
		await call(request(args));
		return { success: true };
	});
}

/** An operation that answers with a file. */
export function file<I extends z.ZodType>(
	riskLevel: Risk,
	description: string,
	input: I,
	request: (args: z.output<I>) => Request,
	name: string,
) {
	return define(
		riskLevel,
		description,
		input,
		FileOutputSchema,
		async (call, args): Promise<FileOutput> => {
			// `binary` makes core return this shape for every successful reply.
			const answer = (await call({
				...request(args),
				binary: request(args).binary ?? {},
			})) as BinaryResponse;
			const type = mediaType(answer);
			return toFileOutput(answer.bytes, type, {
				filename: `${name}.${extensions[type] ?? 'bin'}`,
			});
		},
	);
}

/** Previews arrive as application/octet-stream, so read the type from the first bytes. */
function mediaType({ bytes, contentType }: BinaryResponse) {
	const type = contentType?.split(';')[0]?.trim() ?? '';
	if (type && type !== 'application/octet-stream') return type;
	if (bytes[0] === 0xff && bytes[1] === 0xd8) return 'image/jpeg';
	if (bytes[0] === 0x89 && bytes[1] === 0x50) return 'image/png';
	return type || 'application/octet-stream';
}

const extensions: Record<string, string> = {
	'image/png': 'png',
	'image/jpeg': 'jpg',
	'image/tiff': 'tif',
	'application/json': 'json',
	'application/tar': 'tar',
	'application/x-tar': 'tar',
	'application/x-netcdf': 'nc',
	'text/csv': 'csv',
};

/** One path segment, encoded. A bare "." or ".." would change the route. */
export const segment = (value: string) => {
	if (/^\.{1,2}$/.test(value)) throw new Error('Invalid Copernicus ID.');
	return encodeURIComponent(value);
};
