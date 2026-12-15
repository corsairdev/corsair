import type { DromoContext } from '..';
import { dromoCall, dromoKey, dromoUploadTarget, fileBytes } from '../client';

const uuidPattern =
	/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type Field = { key: string; type: string; label: string };

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object'
		? (value as Record<string, unknown>)
		: {};
}

function text(value: unknown, max: number): string {
	return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function schemaUuid(value: string): string {
	if (!uuidPattern.test(value)) throw new Error('schema id is invalid');
	return value;
}

function schemaName(value: string): string {
	const name = value.trim();
	if (!/^[\p{L}\p{N} ._'/-]{1,80}$/u.test(name))
		throw new Error('name is invalid');
	return name;
}

function schemaFields(value: Field[]): Field[] {
	if (value.length < 1 || value.length > 40)
		throw new Error('fields are invalid');
	return value.map((field) => {
		if (!/^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(field.key))
			throw new Error('field key is invalid');
		if (!/^[a-z][a-z0-9_]{0,31}$/.test(field.type))
			throw new Error('field type is invalid');
		const label = field.label.trim();
		if (!/^[\p{L}\p{N} ._'/-]{1,80}$/u.test(label))
			throw new Error('field label is invalid');
		return { key: field.key, type: field.type, label };
	});
}

function filenameOf(value: string): string {
	if (
		value.includes('..') ||
		!/^[A-Za-z0-9][A-Za-z0-9._ -]{0,179}$/.test(value)
	)
		throw new Error('filename is invalid');
	return value;
}

async function run(
	ctx: DromoContext,
	method: 'GET' | 'POST' | 'PUT' | 'DELETE',
	url: string,
	extra?: { query?: Record<string, string>; body?: Record<string, unknown> },
): Promise<unknown> {
	return dromoCall({ key: dromoKey(ctx.key), method, url, ...extra });
}

function schemaBody(name: string, fields: Field[]): Record<string, unknown> {
	return {
		name,
		fields,
		settings: { importIdentifier: name },
	};
}

function schemaView(
	body: unknown,
	fallbackName = '',
): {
	id: string;
	name: string;
	fields: Field[];
} {
	const row = record(body);
	const items = Array.isArray(row.fields) ? row.fields : [];
	return {
		id: text(row.id, 80),
		name: text(row.name, 80) || fallbackName,
		fields: items
			.flatMap((item) => {
				const field = record(item);
				const key = text(field.key, 64);
				const label = text(field.label, 80);
				if (!key || !label) return [];
				const type = text(field.type, 32) || 'string';
				return [{ key, type, label }];
			})
			.slice(0, 40),
	};
}

export const dromoEndpointsNested = {
	schemas: {
		list: async (_input: Record<string, never>, ctx: DromoContext) => {
			const body = await run(ctx, 'GET', '/schemas/');
			const items = Array.isArray(body) ? body : [];
			return {
				schemas: items
					.flatMap((item) => {
						const row = record(item);
						const id = text(row.id, 80);
						if (!id) return [];
						const fields = Array.isArray(row.fields) ? row.fields.length : 0;
						return [{ id, name: text(row.name, 80), fields }];
					})
					.slice(0, 50),
			};
		},
		get: async (input: { schema_id: string }, ctx: DromoContext) => {
			const id = schemaUuid(input.schema_id);
			return schemaView(await run(ctx, 'GET', `/schemas/${id}/`));
		},
		create: async (
			input: { name: string; fields: Field[] },
			ctx: DromoContext,
		) => {
			const name = schemaName(input.name);
			const fields = schemaFields(input.fields);
			return schemaView(
				await run(ctx, 'POST', '/schemas/', {
					body: schemaBody(name, fields),
				}),
				name,
			);
		},
		update: async (
			input: { schema_id: string; name: string; fields: Field[] },
			ctx: DromoContext,
		) => {
			const id = schemaUuid(input.schema_id);
			const name = schemaName(input.name);
			const fields = schemaFields(input.fields);
			return schemaView(
				await run(ctx, 'PUT', `/schemas/${id}/`, {
					body: schemaBody(name, fields),
				}),
				name,
			);
		},
		delete: async (input: { schema_id: string }, ctx: DromoContext) => {
			const id = schemaUuid(input.schema_id);
			await run(ctx, 'DELETE', `/schemas/${id}/`);
			return { ok: true as const };
		},
	},
	uploads: {
		list: async (_input: Record<string, never>, ctx: DromoContext) => {
			const body = await run(ctx, 'GET', '/uploads/', {
				query: { start: '0', end: '50' },
			});
			const items = Array.isArray(record(body).data) ? record(body).data : [];
			return {
				uploads: (items as unknown[])
					.flatMap((item) => {
						const row = record(item);
						const id = text(row.id, 80);
						if (!id) return [];
						const raw = record(row.raw_upload);
						return [
							{
								id,
								filename: text(raw.filename, 180),
								status: text(row.upload_status, 40),
								rows:
									typeof row.total_num_rows === 'number'
										? row.total_num_rows
										: 0,
							},
						];
					})
					.slice(0, 50),
			};
		},
	},
	imports: {
		create: async (
			input: { schema_id: string; filename: string },
			ctx: DromoContext,
		) => {
			const schemaId = schemaUuid(input.schema_id);
			const filename = filenameOf(input.filename);
			const row = record(
				await run(ctx, 'POST', '/headless/imports/', {
					body: { schema_id: schemaId, original_filename: filename },
				}),
			);
			return {
				id: text(row.id, 80),
				status: text(row.status, 40),
				filename: text(row.original_filename, 180) || filename,
			};
		},
		upload: async (
			input: { import_id: string; file_base64: string },
			ctx: DromoContext,
		) => {
			const id = schemaUuid(input.import_id);
			const bytes = fileBytes(input.file_base64);
			const row = record(await run(ctx, 'GET', `/headless/imports/${id}/`));
			const target = dromoUploadTarget(row.upload);
			const response = await fetch(target, { method: 'PUT', body: bytes });
			if (!response.ok) throw new Error(`Dromo upload HTTP ${response.status}`);
			return { ok: true as const };
		},
	},
} as const;
