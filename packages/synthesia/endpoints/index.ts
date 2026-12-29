import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { SynthesiaContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		SynthesiaContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Synthesia input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Synthesia response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}

const id = z.uuid();
const text = z.string().trim().min(1);
const page = {
	limit: z.int().min(1).max(100).optional(),
	offset: z.int().nonnegative().optional(),
};
const nextOffset = z.int().nonnegative().nullish();
const meta = {
	id,
	title: z.string().nullish(),
	description: z.string().nullish(),
	createdAt: z.number().optional(),
	lastUpdatedAt: z.number().optional(),
	duration: z.string().nullish(),
	visibility: z.enum(['private', 'public']).optional(),
	test: z.boolean().optional(),
};
const video = z.object({
	...meta,
	status: text,
	callbackId: z.string().nullish(),
});
const template = z.object({
	...meta,
	variables: z
		.array(
			z.object({
				name: text.optional(),
				type: text.optional(),
				id: text.optional(),
			}),
		)
		.optional(),
});
const options = {
	test: z.boolean(),
	title: text.optional(),
	description: z.string().optional(),
	callbackId: text.optional(),
	folderId: id.optional(),
	visibility: z.enum(['private', 'public']).optional(),
};
const lookup = z.strictObject({ id, includeRejected: z.boolean().optional() });

const operations = {
	'videos.list': operation(
		'List videos by offset and source.',
		'read',
		z.strictObject({
			...page,
			source: z.enum(['workspace', 'shared_with_me', 'my_videos']).optional(),
		}),
		z.object({ videos: z.array(video), nextOffset }),
		(a) => ({ path: '/v2/videos', query: a }),
	),
	'videos.get': operation(
		'Poll one render and optionally include rejected videos.',
		'read',
		lookup,
		video,
		(a) => ({
			path: '/v2/videos/' + a.id,
			query: { includeRejected: a.includeRejected },
		}),
	),
	'videos.downloadLink': operation(
		'Reveal a temporary download link for a completed video.',
		'destructive',
		z.strictObject({ id }),
		z.object({
			id,
			status: z.literal('complete'),
			download: z.url({ protocol: /^https$/ }),
		}),
		(a) => ({ path: '/v2/videos/' + a.id }),
	),
	'templates.list': operation(
		'List workspace or stock templates.',
		'read',
		z.strictObject({
			...page,
			source: z.enum(['workspace', 'synthesia']).optional(),
		}),
		z.object({ templates: z.array(template), nextOffset }),
		(a) => ({ path: '/v2/templates', query: a }),
	),
	'templates.get': operation(
		'Read template variables before rendering.',
		'read',
		z.strictObject({ id }),
		template,
		(a) => ({ path: '/v2/templates/' + a.id }),
	),
	'videos.createFromTemplate': operation(
		'Submit a template render that can spend credits.',
		'destructive',
		z.strictObject({
			...options,
			templateId: id,
			templateData: z.record(z.string().min(1), z.string()),
			brandKitId: text.optional(),
		}),
		video,
		(a) => ({ method: 'POST', path: '/v2/videos/fromTemplate', body: a }),
	),
	'videos.create': operation(
		'Submit scripted scenes for rendering. Production renders spend credits.',
		'destructive',
		z.strictObject({
			...options,
			aspectRatio: z.enum(['16:9', '9:16', '1:1', '4:5', '5:4']).optional(),
			input: z
				.array(
					z.strictObject({ avatar: text, background: text, scriptText: text }),
				)
				.min(1),
		}),
		video,
		(a) => ({ method: 'POST', path: '/v2/videos', body: a }),
	),
};
export const synthesiaEndpoints = {
	videos: {
		list: operations['videos.list'].endpoint,
		get: operations['videos.get'].endpoint,
		downloadLink: operations['videos.downloadLink'].endpoint,
		createFromTemplate: operations['videos.createFromTemplate'].endpoint,
		create: operations['videos.create'].endpoint,
	},
	templates: {
		list: operations['templates.list'].endpoint,
		get: operations['templates.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const synthesiaEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const synthesiaEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const synthesiaEndpointInputSchemas = project('input');
export const synthesiaEndpointOutputSchemas = project('output');
