import type { CorsairEndpoint } from 'corsair/core';
import {
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import { MAX_REPLY, named, sendAuthorized, uncertain } from '../client';
import type { PaychexContext } from '../index';
import type { Route } from './routes';
import { moment, segment } from './types';

const workerId = segment.describe('ID of the worker.');
const inputs = {
	'documents.download': z.strictObject({
		workerId,
		documentId: segment.describe('docId from documents.list.'),
	}),
	'documents.upload': z.strictObject({
		requestId: z
			.string()
			.regex(/^[\w-]{8,64}$/)
			.optional()
			.describe(
				'Names this request, such as a UUID. Send the same one when you repeat an upload whose answer got lost.',
			),
		workerId,
		file: FileInputSchema,
		category: z
			.string()
			.min(1)
			.describe('categoryId from companies.listDocumentCategories.'),
		workerVisible: z
			.boolean()
			.describe('true lets the worker open it in Paychex Flex.'),
		workerVisibleDate: moment
			.optional()
			.describe('From when the worker can open it.'),
		notifyWorker: z
			.boolean()
			.optional()
			.describe('true tells the worker about it. false when left out.'),
		expirationDate: moment.optional(),
		expirationReminderDays: z.number().int().min(0).optional(),
	}),
};
const record = z.looseObject({
	docId: z.string().nullish(),
	name: z.string().nullish(),
	category: z.string().nullish(),
	workerVisible: z.boolean().nullish(),
});
const outputs = {
	'documents.download': FileOutputSchema,
	'documents.upload': z.looseObject({ content: z.array(record) }),
};
// The reply of a download, before the file is taken out of it.
const held = z.object({
	content: z
		.array(
			z.object({ name: z.string().nullish(), document: z.string().min(1) }),
		)
		.min(1),
});
const PATH = '/workers/{workerId}/documents';
export const fileRoutes = {
	'documents.download': {
		method: 'GET',
		path: PATH + '/{documentId}',
		query: [],
		riskLevel: 'read',
		description:
			'Download a document of a worker. Such documents are often private: pass on only what was asked for. The file comes back as it is. Nothing in it is masked, so it can hold full tax IDs and bank account numbers.',
	},
	'documents.upload': {
		method: 'POST',
		path: PATH,
		query: [],
		riskLevel: 'destructive',
		headers: { 'X-payx-client-correlationId': 'requestId' },
		tells: ['content'],
		description:
			'Add a document, up to 20 MB, to an active or terminated worker. With workerVisible true the worker can open it.',
	},
} as const satisfies Record<string, Route>;
const invalid = (id: string, error: z.ZodError) =>
	new Error(
		'Invalid Paychex ' +
			id +
			' input at ' +
			(error.issues[0]?.path.map(String).join('.') || 'request') +
			'.',
	);

export const download: CorsairEndpoint<
	PaychexContext,
	z.input<(typeof inputs)['documents.download']>,
	z.output<typeof FileOutputSchema>
> = async (ctx, args) => {
	const id = 'documents.download';
	const input = inputs[id].safeParse(args);
	if (!input.success) throw invalid(id, input.error);
	const reply = held.safeParse(
		await sendAuthorized(ctx, id, named(input.data), fileRoutes[id]),
	);
	const { document, name } = reply.data?.content[0] ?? {};
	// data:application/pdf;base64,…
	const [, type, data] =
		/^data:([^;,]*);base64,(.+)$/s.exec(document ?? '') ?? [];
	if (!data) throw new Error('Paychex ' + id + ' returned no file.');
	const output = outputs[id].safeParse(
		toFileOutput(Buffer.from(data, 'base64'), type, {
			filename: name ?? undefined,
			// Without a host that stores files, the default leaves out the content of
			// a file over 700 kB.
			maxBytes: MAX_REPLY,
		}),
	);
	if (!output.success) throw new Error('Invalid Paychex ' + id + ' response.');
	return output.data;
};

export const upload: CorsairEndpoint<
	PaychexContext,
	z.input<(typeof inputs)['documents.upload']>,
	z.output<(typeof outputs)['documents.upload']>
> = async (ctx, args) => {
	const id = 'documents.upload';
	const input = inputs[id].safeParse(args);
	if (!input.success) throw invalid(id, input.error);
	const {
		requestId,
		workerId,
		file: source,
		notifyWorker,
		...metadata
	} = input.data;
	const { file, filename } = await resolveFileInput(source, {
		maxBytes: 20 * 1024 * 1024,
		httpsOnly: true,
	});
	const body = new FormData();
	body.append('file', file, filename);
	body.append(
		'metadata',
		new Blob([JSON.stringify(metadata)], { type: 'application/json' }),
	);
	body.append('notificationToggle', String(notifyWorker ?? false));
	const { [id]: route } = fileRoutes;
	const request = named({ requestId, workerId, body });
	const reply = await sendAuthorized(ctx, id, request, route);
	const checked = outputs[id].safeParse(reply);
	if (!checked.success)
		throw new Error(
			'Paychex accepted ' +
				id +
				', but its reply was unexpected.' +
				uncertain(route, request.requestId),
		);
	return checked.data;
};

const pair = <K extends keyof typeof inputs>(id: K) => ({
	input: inputs[id],
	output: outputs[id],
});
export const fileSchemas = {
	'documents.download': pair('documents.download'),
	'documents.upload': pair('documents.upload'),
};
const meta = <R extends Route>({ riskLevel, description }: R) => ({
	riskLevel,
	description,
});
export const fileMeta = {
	'documents.download': meta(fileRoutes['documents.download']),
	'documents.upload': meta(fileRoutes['documents.upload']),
};
