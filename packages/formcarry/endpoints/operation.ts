import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { formcarryRequest } from '../client';
import type { FormcarryContext } from '../context';
import { FormcarryRecordEntity } from '../schema/database';

type RecordKind = 'form' | 'submission';

type Options = {
	path?: readonly string[];
	query?: readonly string[];
	json?: boolean;
	multipart?: boolean;
	public?: boolean;
	legacy?: boolean;
	store?: RecordKind;
	remove?: RecordKind;
};

const collection = z.object({ data: z.array(z.unknown()) });
const imageBody = z.object({
	file: z.string(),
	use: z.string(),
	name: z.string().optional(),
});

function select(fields: Record<string, unknown>, keys: readonly string[] = []) {
	return Object.fromEntries(
		keys
			.filter((key) => fields[key] !== undefined)
			.map((key) => [key, fields[key]]),
	);
}

function imageParts(body: unknown) {
	const { file, use, name } = imageBody.parse(body);
	const bytes = Buffer.from(file, 'base64');
	if (bytes.length > 5 * 1024 * 1024) {
		throw new Error('Formcarry images may be up to 5 MiB');
	}
	return { file: new File([bytes], 'image'), use, name };
}

async function saveRecords(
	ctx: FormcarryContext,
	kind: RecordKind,
	data: unknown,
) {
	const table = ctx.database ? ctx.db.records : undefined;
	if (!table) return;
	const list = collection.safeParse(data);
	for (const entry of list.success ? list.data.data : [data]) {
		const record = FormcarryRecordEntity.safeParse(entry);
		if (record.success) {
			try {
				const { id } = record.data;
				await table.upsertByEntityId(
					`${kind}:${id}`,
					kind === 'form' ? record.data : { id },
				);
			} catch {
				console.warn('Failed to save Formcarry record');
			}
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
		FormcarryContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const fields: Record<string, unknown> = input.parse(args);
		const entityId =
			options.remove &&
			`${options.remove}:${fields[options.remove === 'form' ? 'form_id' : 'submission_id']}`;
		const removeLocal = async () => {
			if (!entityId || !ctx.database) return;
			try {
				await ctx.db.records.deleteByEntityId(entityId);
			} catch {
				throw new Error(
					'Formcarry confirms the resource is absent, but the local record could not be removed. Retry the delete to retry local cleanup.',
				);
			}
		};
		const raw = await formcarryRequest(
			options.public ? undefined : ctx.key,
			{
				method,
				url,
				path: select(fields, options.path),
				query: select(fields, options.query),
				...(options.json
					? { body: fields.body, mediaType: 'application/json' }
					: {}),
				...(options.multipart ? { formData: imageParts(fields.body) } : {}),
			},
			options.legacy,
		).catch(async (error: unknown) => {
			if (entityId && error instanceof ApiError && error.status === 404)
				// The caller still gets the provider's ApiError (status, retry timing) if cleanup fails.
				await removeLocal().catch(() =>
					console.warn('Failed to remove the local Formcarry record'),
				);
			throw error;
		});
		const result = output.safeParse(raw);
		if (!result.success)
			throw new Error(`Formcarry returned an invalid response for ${name}`);
		if (options.store) await saveRecords(ctx, options.store, result.data);
		await removeLocal();
		await logEventFromContext(ctx, `formcarry.${name}`, {}, 'completed');
		return result.data;
	};
	return {
		endpoint,
		schemas: { input, output },
		meta: { riskLevel, description },
	};
}
