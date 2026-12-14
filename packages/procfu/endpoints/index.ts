import type { ProcfuContext } from '..';
import { procfuCall, procfuKey, procfuText, procfuValues } from '../client';

const scalar = /^[\p{L}\p{N} .,'@:_/-]{1,80}$/u;

function values(input: Array<string | number>): string {
	const rows = input.map((item) => {
		if (typeof item === 'number' && Number.isFinite(item)) return item;
		const text = String(item).trim();
		if (!scalar.test(text)) throw new Error('value is invalid');
		return text;
	});
	return JSON.stringify(rows);
}

function prompt(value: string): string {
	const text = value.trim();
	if (!/^[\p{L}\p{N} .,'!?-]{1,200}$/u.test(text))
		throw new Error('prompt is invalid');
	return text;
}

function match(value: string, pattern: RegExp, label: string): string {
	if (!pattern.test(value)) throw new Error(`${label} is invalid`);
	return value;
}

async function run(
	ctx: ProcfuContext,
	script: string,
	fields: Record<string, string>,
): Promise<unknown> {
	return procfuCall({ key: procfuKey(ctx.key), script, fields });
}

export const procfuEndpointsNested = {
	arrays: {
		diffNew: async (
			input: { left: Array<string | number>; right: Array<string | number> },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'array_diff_new.pf', {
				json_array_a: values(input.left),
				json_array_b: values(input.right),
			});
			return { values: procfuValues(body) };
		},
		diffSame: async (
			input: { left: Array<string | number>; right: Array<string | number> },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'array_diff_same.pf', {
				json_array_a: values(input.left),
				json_array_b: values(input.right),
			});
			return { values: procfuValues(body) };
		},
		diffRemoved: async (
			input: { left: Array<string | number>; right: Array<string | number> },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'array_diff_del.pf', {
				json_array_a: values(input.left),
				json_array_b: values(input.right),
			});
			return { values: procfuValues(body) };
		},
		sort: async (
			input: { values: Array<string | number>; descending?: boolean },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'array_sort.pf', {
				json_array: values(input.values),
				...(input.descending === undefined
					? {}
					: { reverse: input.descending ? 'true' : 'false' }),
			});
			return { values: procfuValues(body) };
		},
	},
	gpt: {
		ask: async (
			input: { prompt: string; model?: string },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'open_ai_gpt.pf', {
				prompt: prompt(input.prompt),
				...(input.model
					? { model: match(input.model, /^[A-Za-z0-9._-]{1,40}$/, 'model') }
					: {}),
			});
			return { text: procfuText(body, 240) };
		},
		image: async (
			input: { prompt: string; orientation: string },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'open_ai_image.pf', {
				prompt: prompt(input.prompt),
				orientation: match(
					input.orientation,
					/^(square|portrait|landscape)$/,
					'orientation',
				),
			});
			if (typeof body !== 'string' || body.length < 8)
				throw new Error('ProcFu request failed');
			return { ok: true };
		},
	},
	files: {
		toFtp: async (
			input: {
				item_id: string;
				pattern: string;
				connection: string;
				directory: string;
			},
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'podio_files_to_ftp.pf', {
				podio_item_id: match(input.item_id, /^[1-9]\d{0,11}$/, 'item id'),
				pattern: match(input.pattern, /^[A-Za-z0-9.*?_-]{1,40}$/, 'pattern'),
				conn_name: match(
					input.connection,
					/^[A-Za-z0-9_-]{1,80}$/,
					'connection',
				),
				directory: match(
					input.directory,
					/^[A-Za-z0-9_./-]{1,80}$/,
					'directory',
				),
			});
			return { count: Array.isArray(body) ? Math.min(body.length, 20) : 0 };
		},
	},
	data: {
		dummy: async (input: { type: string }, ctx: ProcfuContext) => {
			const body = await run(ctx, 'dummy_data.pf', {
				type: match(
					input.type,
					/^(int|price|decimal2|date|dateTime|word|title|sentence|paragraph|text|loremText|html|loremHtml|name|firstName|lastName|company|jobTitle|catchPhrase|bullShit|phoneNumber|tollFree|address|streetAddress|city|state|zip|country|lat|long|email|username|password|domain|url|ipv4|ipv6|cardNumber|cardExp|iban|swift|image|portrait|landscape|smallImage|avatar|userFace)$/,
					'type',
				),
			});
			return { value: procfuText(body, 80) };
		},
	},
	sheets: {
		get: async (
			input: { sheet_id: string; tab: string },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'sheets_get.pf', {
				sheet_id: match(input.sheet_id, /^[A-Za-z0-9_-]{8,80}$/, 'sheet id'),
				range: match(input.tab, /^[A-Za-z0-9_ .'-]{1,40}$/, 'tab'),
			});
			const rows = Array.isArray(body) ? body : [];
			const first = rows.find(
				(row) => row && typeof row === 'object' && !Array.isArray(row),
			);
			const columns = first
				? Object.keys(first as Record<string, unknown>).slice(0, 12)
				: [];
			return { rows: Math.min(rows.length, 100), columns };
		},
		headers: async (
			input: { sheet_id: string; tab: string },
			ctx: ProcfuContext,
		) => {
			const body = await run(ctx, 'sheets_def.pf', {
				sheet_id: match(input.sheet_id, /^[A-Za-z0-9_-]{8,80}$/, 'sheet id'),
				range: match(input.tab, /^[A-Za-z0-9_ .'-]{1,40}$/, 'tab'),
			});
			return { headers: procfuValues(body) };
		},
	},
	drive: {
		delete: async (input: { file_id: string }, ctx: ProcfuContext) => {
			await run(ctx, 'google_drive_delete.pf', {
				google_id: match(input.file_id, /^[A-Za-z0-9_-]{8,80}$/, 'file id'),
			});
			return { ok: true };
		},
	},
	podio: {
		uploadImage: async (
			input: { item_id: string; field_id: string; file_url: string },
			ctx: ProcfuContext,
		) => {
			await run(ctx, 'podio_item_image_upload.pf', {
				podio_item_id: match(input.item_id, /^[1-9]\d{0,11}$/, 'item id'),
				image_field_id: match(
					input.field_id,
					/^[A-Za-z0-9_-]{1,80}$/,
					'field id',
				),
				file_url: match(input.file_url, /^https:\/\/[^\s]{1,200}$/, 'file url'),
			});
			return { ok: true };
		},
	},
} as const;
