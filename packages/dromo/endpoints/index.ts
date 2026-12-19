import { z } from 'zod';
import type { DromoContext } from '..';
import { dromoCall, dromoUpload } from '../client';
import { EndpointInputSchemas as inputs } from './types';

const field = z.object({
	key: z.string().min(1),
	type: z.union([z.string().min(1), z.array(z.string())]),
	label: z.string(),
});
const schemaRow = z.object({
	id: z.string().min(1),
	name: z.string(),
	fields: z.array(field),
});

function schemaOf(body: unknown) {
	const parsed = schemaRow.safeParse(body);
	if (!parsed.success) throw new Error('Invalid Dromo response');
	return {
		id: parsed.data.id,
		name: parsed.data.name,
		fields: parsed.data.fields.map((row) => ({
			key: row.key,
			type: Array.isArray(row.type) ? row.type.join(',') : row.type,
			label: row.label,
		})),
	};
}

async function call(
	ctx: DromoContext,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	url: string,
	extra?: { query?: Record<string, number>; body?: Record<string, unknown> },
) {
	return dromoCall({ key: ctx.key, method, url, ...extra });
}

export const dromoEndpointsNested = {
	schemas: {
		list: async (ctx: DromoContext, input: Record<string, never>) => {
			const parsed = inputs['schemas.list'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			const body = await call(ctx, 'GET', '/schemas/');
			const rows = z.array(schemaRow).safeParse(body);
			if (!rows.success) throw new Error('Invalid Dromo response');
			return { schemas: rows.data.slice(0, 20).map(schemaOf) };
		},
		get: async (ctx: DromoContext, input: { id: string }) => {
			const parsed = inputs['schemas.get'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			return schemaOf(await call(ctx, 'GET', `/schemas/${parsed.data.id}/`));
		},
		create: async (
			ctx: DromoContext,
			input: {
				name: string;
				fields: { key: string; type: string; label: string }[];
				settings: { importIdentifier?: string; invalidDataBehavior?: string };
			},
		) => {
			const parsed = inputs['schemas.create'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			return schemaOf(
				await call(ctx, 'POST', '/schemas/', { body: parsed.data }),
			);
		},
		update: async (
			ctx: DromoContext,
			input: {
				id: string;
				name: string;
				fields: { key: string; type: string; label: string }[];
				settings: { importIdentifier?: string; invalidDataBehavior?: string };
			},
		) => {
			const parsed = inputs['schemas.update'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			const { id, ...body } = parsed.data;
			return schemaOf(await call(ctx, 'PUT', `/schemas/${id}/`, { body }));
		},
		delete: async (ctx: DromoContext, input: { id: string }) => {
			const parsed = inputs['schemas.delete'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			await call(ctx, 'DELETE', `/schemas/${parsed.data.id}/`);
			return { ok: true as const };
		},
	},
	uploads: {
		list: async (
			ctx: DromoContext,
			input: { start?: number; end?: number },
		) => {
			const parsed = inputs['uploads.list'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			const query: Record<string, number> = {};
			if (parsed.data.start !== undefined) query.start = parsed.data.start;
			if (parsed.data.end !== undefined) query.end = parsed.data.end;
			const body = await call(ctx, 'GET', '/uploads/', {
				...(Object.keys(query).length ? { query } : {}),
			});
			const page = z
				.object({
					data: z.array(
						z.object({
							id: z.string().min(1),
							raw_upload: z
								.object({ filename: z.string().optional() })
								.optional(),
							upload_status: z.string().optional(),
						}),
					),
				})
				.safeParse(body);
			if (!page.success) throw new Error('Invalid Dromo response');
			return {
				uploads: page.data.data.slice(0, 20).map((row) => ({
					id: row.id,
					...(row.raw_upload?.filename
						? { filename: row.raw_upload.filename }
						: {}),
					...(row.upload_status ? { status: row.upload_status } : {}),
				})),
			};
		},
	},
	imports: {
		create: async (
			ctx: DromoContext,
			input: {
				schema_id: string;
				original_filename?: string;
				initial_data?: Record<string, unknown>[];
			},
		) => {
			const parsed = inputs['imports.create'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			const body = await call(ctx, 'POST', '/headless/imports/', {
				body: parsed.data,
			});
			const row = z
				.object({
					id: z.string().min(1),
					status: z.string().optional(),
					upload: z.string().optional(),
				})
				.safeParse(body);
			if (!row.success) throw new Error('Invalid Dromo response');
			return row.data;
		},
		upload: async (
			ctx: DromoContext,
			input: { upload_url: string; content_base64: string },
		) => {
			const parsed = inputs['imports.upload'].safeParse(input);
			if (!parsed.success) throw new Error('Invalid Dromo input');
			const bytes = Uint8Array.from(
				Buffer.from(parsed.data.content_base64, 'base64'),
			);
			if (!bytes.length) throw new Error('Invalid Dromo input');
			await dromoUpload({
				key: ctx.key,
				url: parsed.data.upload_url,
				bytes,
			});
			return { ok: true as const };
		},
	},
};
