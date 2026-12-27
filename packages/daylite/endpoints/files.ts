import type { CorsairEndpoint } from 'corsair/core';
import {
	ApiError,
	FileInputSchema,
	FileOutputSchema,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';
import { z } from 'zod';
import type { Unchecked } from '../client';
import { send, withRenewal } from '../client';
import type { DayliteContext } from '../index';
import type { Route } from './routes';
import { fits, idOf, link, numberOf } from './types';

const MB = 1024 * 1024;
const PICTURE = ['contacts', 'companies'] as const;
const get = (path: string, accept = '*/*'): Route => ({
	method: 'GET',
	path,
	query: [],
	riskLevel: 'read',
	description: '',
	accept,
	binary: true,
});
const put = (path: string, riskLevel: 'write' | 'destructive'): Route => ({
	method: 'PUT',
	path,
	query: [],
	riskLevel,
	description: '',
	tells: ['result'],
});
const routes = {
	body: get('/emails/{id}/body', 'text/html'),
	setBody: put('/emails/{id}/body', 'write'),
	picture: get('/{type}/{id}/image', 'image/jpeg'),
	setPicture: put('/{type}/{id}/image', 'destructive'),
	content: get('/files/{id}/content'),
	setContent: put('/files/{id}/content', 'write'),
	newFile: {
		method: 'POST',
		path: '/files',
		query: [],
		riskLevel: 'write',
		description: '',
		tells: ['location'],
	},
} satisfies Record<string, Route>;

const record = z
	.union([
		z.number().int().min(1),
		z.string().regex(/^(\/v1\/(contacts|companies)\/)?[1-9]\d*$/),
	])
	.describe('The number or the address of the contact or company.');
// An address names its type already, so the two have to agree.
const mismatch = {
	path: ['id'],
	message: 'The address belongs to another type of record',
};
const links = z.array(link).min(1).max(100);
const inputs = {
	'emails.getBody': z.strictObject({ id: idOf('emails') }),
	'emails.setBody': z.strictObject({
		id: idOf('emails'),
		html: z
			.string()
			.min(1)
			.describe('The email as HTML. Not the whole message with its headers.'),
	}),
	'images.get': z
		.strictObject({ type: z.enum(PICTURE), id: record })
		.refine(({ type, id }) => fits(type, id), mismatch)
		.transform((v) => ({ ...v, id: numberOf(v.id) })),
	'images.set': z
		.strictObject({ type: z.enum(PICTURE), id: record, file: FileInputSchema })
		.refine(({ type, id }) => fits(type, id), mismatch)
		.transform((v) => ({ ...v, id: numberOf(v.id) })),
	'files.upload': z.strictObject({
		file: FileInputSchema,
		title: z.string().min(1).optional().describe('The title in Daylite.'),
		note: z.string().min(1).optional().describe('What the file is.'),
		link_to: links
			.optional()
			.describe(
				'Addresses of contacts, companies, opportunities, projects, tasks, appointments, notes, groups or forms that the file belongs to.',
			)
			.refine(
				(v) => v === undefined || v.every((x) => kindOf(x) !== undefined),
				'A file can not be linked to that kind of record',
			),
	}),
	'files.download': z.strictObject({ id: idOf('files') }),
};
const done = z.looseObject({ result: z.literal('ok') });
const outputs = {
	'emails.getBody': z.object({ html: z.string() }),
	'emails.setBody': done,
	'images.get': FileOutputSchema,
	'images.set': done,
	'files.upload': z.object({ location: z.string() }),
	'files.download': FileOutputSchema,
};
type Name = keyof typeof inputs;
export const fileMeta = {
	'emails.getBody': {
		description: 'Read the text of an email, as HTML.',
		riskLevel: 'read',
	},
	'emails.setBody': {
		description:
			'Add the text to an email that was filed with emails.create. This works once: a different text is refused later.',
		riskLevel: 'write',
	},
	'images.get': {
		description: 'Download the picture of a contact or company as a JPEG.',
		riskLevel: 'read',
	},
	'images.set': {
		description:
			'Set the picture of a contact or company, from a JPEG or PNG. It replaces the one that is there.',
		riskLevel: 'destructive',
	},
	'files.upload': {
		description:
			'Upload a file of up to 50 MB and link it to records. The reply is the address of the file.',
		riskLevel: 'write',
	},
	'files.download': {
		description: 'Download the content of a file.',
		riskLevel: 'read',
	},
} as const satisfies Record<
	Name,
	{ description: string; riskLevel: Route['riskLevel'] }
>;
export const fileSchemas = {
	'emails.getBody': {
		input: inputs['emails.getBody'],
		output: outputs['emails.getBody'],
	},
	'emails.setBody': {
		input: inputs['emails.setBody'],
		output: outputs['emails.setBody'],
	},
	'images.get': { input: inputs['images.get'], output: outputs['images.get'] },
	'images.set': { input: inputs['images.set'], output: outputs['images.set'] },
	'files.upload': {
		input: inputs['files.upload'],
		output: outputs['files.upload'],
	},
	'files.download': {
		input: inputs['files.download'],
		output: outputs['files.download'],
	},
};
type Endpoint<K extends Name> = CorsairEndpoint<
	DayliteContext,
	z.input<(typeof inputs)[K]>,
	z.output<(typeof outputs)[K]>
>;

// The list a link goes into and the name it has there: contacts, contact.
const KINDS: Record<string, string> = {
	contacts: 'contact',
	companies: 'company',
	opportunities: 'opportunity',
	projects: 'project',
	tasks: 'task',
	appointments: 'appointment',
	notes: 'note',
	groups: 'group',
	forms: 'form',
};
function kindOf(address: string) {
	const type = address.split('/')[2] ?? '';
	const single = Object.hasOwn(KINDS, type) ? KINDS[type] : undefined;
	return single && { type, single };
}
function check<K extends Name>(name: K, args: Unchecked) {
	const parsed = inputs[name].safeParse(args);
	// The schema chosen by this name checked the value. Indexing by it widened the type.
	if (parsed.success) return parsed.data as z.output<(typeof inputs)[K]>;
	const issue = parsed.error.issues[0];
	throw new Error(
		'Invalid Daylite ' +
			name +
			' input at ' +
			(issue?.path.map(String).join('.') || 'request') +
			'.' +
			(issue?.code === 'custom' ? ' ' + issue.message + '.' : ''),
	);
}
const run = (
	ctx: DayliteContext,
	name: Name,
	route: Route,
	args: Record<string, Unchecked>,
) => withRenewal(ctx, route.riskLevel, (key) => send(key, name, args, route));

async function download(
	ctx: DayliteContext,
	name: Name,
	route: Route,
	args: Record<string, Unchecked>,
) {
	const reply = z
		.object({
			base64: z.string(),
			contentType: z.string(),
			filename: z.string().optional(),
		})
		.parse(await run(ctx, name, route, args));
	return {
		bytes: Buffer.from(reply.base64, 'base64'),
		type: reply.contentType,
		filename: reply.filename,
	};
}
/** Sends the bytes themselves, which is what Daylite wants for a file. */
async function upload(
	ctx: DayliteContext,
	name: Name,
	route: Route,
	args: Record<string, Unchecked>,
	content: Blob,
) {
	const reply = await run(ctx, name, route, { ...args, body: content });
	const checked = done.safeParse(reply);
	if (!checked.success)
		throw new Error(
			'Daylite accepted ' +
				name +
				', but its reply was unexpected. Check the outcome before retrying.',
		);
	return checked.data;
}

export const getBody: Endpoint<'emails.getBody'> = async (ctx, args) => {
	const name = 'emails.getBody';
	const { bytes } = await download(ctx, name, routes.body, check(name, args));
	return outputs[name].parse({ html: bytes.toString('utf8') });
};
export const setBody: Endpoint<'emails.setBody'> = async (ctx, args) => {
	const name = 'emails.setBody';
	const { id, html } = check(name, args);
	const content = new Blob([html], { type: 'text/html; charset=utf-8' });
	return upload(ctx, name, routes.setBody, { id }, content);
};
export const getPicture: Endpoint<'images.get'> = async (ctx, args) => {
	const name = 'images.get';
	const { type, id } = check(name, args);
	const found = await download(ctx, name, routes.picture, { type, id });
	return FileOutputSchema.parse(
		toFileOutput(found.bytes, found.type, {
			filename: type + '-' + id + '.jpg',
		}),
	);
};
export const setPicture: Endpoint<'images.set'> = async (ctx, args) => {
	const name = 'images.set';
	const { type, id, file: source } = check(name, args);
	const { file, contentType } = await resolveFileInput(source, {
		maxBytes: 20 * MB,
		httpsOnly: true,
	});
	if (!/^image\//.test(contentType))
		throw new Error(
			'Daylite images.set sent nothing: the file is not an image.',
		);
	const content = new Blob([await file.arrayBuffer()], { type: contentType });
	return upload(ctx, name, routes.setPicture, { type, id }, content);
};
export const downloadFile: Endpoint<'files.download'> = async (ctx, args) => {
	const name = 'files.download';
	const { id } = check(name, args);
	const found = await download(ctx, name, routes.content, { id });
	return FileOutputSchema.parse(
		toFileOutput(found.bytes, found.type, {
			filename: found.filename ?? 'file-' + id,
		}),
	);
};
export const uploadFile: Endpoint<'files.upload'> = async (ctx, args) => {
	const name = 'files.upload';
	const { file: source, link_to, ...rest } = check(name, args);
	const { file, filename, contentType } = await resolveFileInput(source, {
		maxBytes: 50 * MB,
		httpsOnly: true,
	});
	const lists: Record<string, Record<string, string>[]> = {};
	for (const address of link_to ?? []) {
		const kind = kindOf(address);
		// The schema refuses every address without a kind.
		if (kind) (lists[kind.type] ??= []).push({ [kind.single]: address });
	}
	const extension = /\.([A-Za-z0-9]{1,16})$/.exec(filename)?.[1];
	const body = {
		name: filename,
		...(extension && { extension }),
		...rest,
		...lists,
	};
	const made = z
		.looseObject({ location: z.string().regex(/^\/v1\/files\/[1-9]\d*$/) })
		.safeParse(await run(ctx, name, routes.newFile, { body })).data;
	if (!made)
		throw new Error(
			'Daylite accepted files.upload, but its reply was unexpected. Check the outcome before retrying.',
		);
	const { location } = made;
	try {
		const content = new Blob([await file.arrayBuffer()], { type: contentType });
		await upload(
			ctx,
			name,
			routes.setContent,
			{ id: location.split('/').at(-1) },
			content,
		);
	} catch (error) {
		// The record is there by now. Uploading again would make a second one.
		const refused =
			error instanceof ApiError && error.status < 500 && error.status !== 408;
		const message =
			'Daylite made the file record ' +
			location +
			(refused
				? ', but refused its content. Delete it with files.delete before you try again. '
				: ', but did not say if its content arrived. Look at it with files.download before you delete it or try again. ') +
			(error instanceof Error ? error.message : '');
		if (!(error instanceof ApiError)) throw new Error(message);
		const { request, status, statusText, url, retryAfter } = error;
		throw new ApiError(
			request,
			{ url, status, statusText, ok: false, body: { message } },
			message,
			{ retryAfter },
		);
	}
	return outputs[name].parse({ location });
};
