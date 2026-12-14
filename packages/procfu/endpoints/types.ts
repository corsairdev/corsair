import { z } from 'zod';

const item = z.union([z.string().trim().min(1).max(80), z.number()]);
const pair = z.object({
	left: z.array(item).min(1).max(20),
	right: z.array(item).min(1).max(20),
});
const id = z.string().regex(/^[1-9]\d{0,11}$/);
const token = z.string().regex(/^[A-Za-z0-9_-]{1,80}$/);
const sheet = z.string().regex(/^[A-Za-z0-9_-]{8,80}$/);
const tab = z.string().regex(/^[A-Za-z0-9_ .'-]{1,40}$/);
const prompt = z.string().trim().min(1).max(200);
const dummyType =
	/^(int|price|decimal2|date|dateTime|word|title|sentence|paragraph|text|loremText|html|loremHtml|name|firstName|lastName|company|jobTitle|catchPhrase|bullShit|phoneNumber|tollFree|address|streetAddress|city|state|zip|country|lat|long|email|username|password|domain|url|ipv4|ipv6|cardNumber|cardExp|iban|swift|image|portrait|landscape|smallImage|avatar|userFace)$/;

export const EndpointInputSchemas = {
	'arrays.diffNew': pair,
	'arrays.diffSame': pair,
	'arrays.diffRemoved': pair,
	'arrays.sort': z.object({
		values: z.array(item).min(1).max(20),
		descending: z.boolean().optional(),
	}),
	'gpt.ask': z.object({
		prompt,
		model: z
			.string()
			.regex(/^[A-Za-z0-9._-]{1,40}$/)
			.optional(),
	}),
	'gpt.image': z.object({
		prompt,
		orientation: z.string().regex(/^(square|portrait|landscape)$/),
	}),
	'files.toFtp': z.object({
		item_id: id,
		pattern: z.string().regex(/^[A-Za-z0-9.*?_-]{1,40}$/),
		connection: token,
		directory: z.string().regex(/^[A-Za-z0-9_./-]{1,80}$/),
	}),
	'data.dummy': z.object({ type: z.string().regex(dummyType) }),
	'sheets.get': z.object({ sheet_id: sheet, tab }),
	'sheets.headers': z.object({ sheet_id: sheet, tab }),
	'drive.delete': z.object({
		file_id: z.string().regex(/^[A-Za-z0-9_-]{8,80}$/),
	}),
	'podio.uploadImage': z.object({
		item_id: id,
		field_id: token,
		file_url: z.string().regex(/^https:\/\/[^\s]{1,200}$/),
	}),
} as const;

const listed = z.object({ values: z.array(z.string()) });
const ok = z.object({ ok: z.boolean() });

export const EndpointOutputSchemas = {
	'arrays.diffNew': listed,
	'arrays.diffSame': listed,
	'arrays.diffRemoved': listed,
	'arrays.sort': listed,
	'gpt.ask': z.object({ text: z.string() }),
	'gpt.image': ok,
	'files.toFtp': z.object({ count: z.number() }),
	'data.dummy': z.object({ value: z.string() }),
	'sheets.get': z.object({ rows: z.number(), columns: z.array(z.string()) }),
	'sheets.headers': z.object({ headers: z.array(z.string()) }),
	'drive.delete': ok,
	'podio.uploadImage': ok,
} as const;
