import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { passslotRequest } from '../client';
import type { PassslotContext } from '../context';
import { imageUpload, passMultipart } from './schemas';

type Kind = 'pass' | 'passType' | 'template' | 'scanner';
type Options = {
	path?: readonly string[];
	json?: boolean;
	bodyFields?: readonly string[];
	multipart?: 'pass' | 'image';
	binary?: boolean;
	empty?: boolean;
	store?: Kind;
	remove?: Kind;
};

const binaryResponse = z.object({
	bytes: z.instanceof(Uint8Array),
	contentType: z.string().nullable(),
});
const record = z.object({
	id: z.union([z.string(), z.number()]).optional(),
	name: z.string().nullish(),
	serialNumber: z.string().optional(),
	passTypeIdentifier: z.string().nullish(),
	passType: z.string().nullish(),
});

function select(fields: Record<string, unknown>, keys: readonly string[] = []) {
	return Object.fromEntries(
		keys
			.filter((key) => fields[key] !== undefined)
			.map((key) => [key, fields[key]]),
	);
}

function png(base64: string, name: string) {
	return new File([Buffer.from(base64, 'base64')], `${name}.png`, {
		type: 'image/png',
	});
}

function multipart(body: unknown, kind: 'pass' | 'image') {
	if (kind === 'image') {
		const value = imageUpload.parse(body);
		return { image: png(value.image, 'image') };
	}
	const value = passMultipart.parse(body);
	return {
		values: new File([JSON.stringify(value.values)], 'values.json', {
			type: 'application/json',
		}),
		...Object.fromEntries(
			Object.entries(value.images ?? {}).map(([name, image]) => [
				name,
				png(image, name),
			]),
		),
	};
}

function toPortableBinary(raw: unknown) {
	const response = binaryResponse.safeParse(raw);
	return response.success
		? {
				base64: Buffer.from(response.data.bytes).toString('base64'),
				contentType: response.data.contentType,
			}
		: raw;
}

function recordKey(kind: Kind, id: string | number, passType?: string | null) {
	return kind === 'pass'
		? `pass:${encodeURIComponent(passType ?? '')}:${id}`
		: `${kind}:${id}`;
}

async function saveRecords(
	ctx: PassslotContext,
	kind: Kind,
	data: unknown,
	passType?: string,
) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	for (const entry of Array.isArray(data) ? data : [data]) {
		const row = record.safeParse(entry);
		if (!row.success) continue;
		const id = kind === 'pass' ? row.data.serialNumber : row.data.id;
		if (id === undefined) continue;
		// An empty type string is treated like a missing one, so the row keeps the request's type.
		const entityId = recordKey(
			kind,
			id,
			row.data.passTypeIdentifier || row.data.passType || passType,
		);
		try {
			await table.upsertByEntityId(entityId, {
				id: String(id),
				name: row.data.name ?? undefined,
			});
		} catch {
			console.warn('Failed to save PassSlot record');
		}
	}
}

export function operation<I extends z.ZodObject, O extends z.ZodType>(
	name: string,
	method: ApiRequestOptions['method'],
	url: string,
	input: I,
	output: O,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	options: Options,
) {
	const endpoint: CorsairEndpoint<
		PassslotContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const fields: Record<string, unknown> = input.parse(args);
		const passType =
			typeof fields.passTypeIdentifier === 'string'
				? fields.passTypeIdentifier
				: undefined;
		const removeKind = options.remove;
		const id = fields[removeKind === 'pass' ? 'serialNumber' : 'id'];
		const entityId =
			removeKind && (typeof id === 'string' || typeof id === 'number')
				? recordKey(removeKind, id, passType)
				: undefined;
		const removeLocal = async () => {
			if (!entityId || !ctx.database) return;
			try {
				await ctx.db.records.deleteByEntityId(entityId);
			} catch {
				throw new Error(
					'PassSlot confirms the resource is absent, but the local record could not be removed. Retry the delete to retry local cleanup.',
				);
			}
		};
		const raw = await passslotRequest(ctx.key, {
			method,
			url,
			path: select(fields, options.path),
			...(options.json
				? { body: fields.body, mediaType: 'application/json' }
				: {}),
			...(options.bodyFields
				? {
						body: select(fields, options.bodyFields),
						mediaType: 'application/json',
					}
				: {}),
			...(options.multipart
				? { formData: multipart(fields.body, options.multipart) }
				: {}),
			...(options.binary || options.empty ? { responseType: 'binary' } : {}),
		}).catch(async (error: unknown) => {
			if (entityId && error instanceof ApiError && error.status === 404)
				// The caller still gets the provider's ApiError (status, retry timing) if cleanup fails.
				await removeLocal().catch(() =>
					console.warn('Failed to remove the local PassSlot record'),
				);
			throw error;
		});
		const result = output.safeParse(
			options.binary ? toPortableBinary(raw) : raw,
		);
		if (!result.success)
			throw new Error(`PassSlot returned an invalid response for ${name}`);
		if (options.store)
			await saveRecords(ctx, options.store, result.data, passType);
		await removeLocal();
		await logEventFromContext(ctx, `passslot.${name}`, {}, 'completed');
		return result.data;
	};
	return {
		endpoint,
		schemas: { input, output },
		meta: { riskLevel, description },
	};
}
