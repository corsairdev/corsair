import type { CorsairEndpoint } from 'corsair/core';
import { FileInputSchema, resolveFileInput } from 'corsair/http';
import { z } from 'zod';
import type { CloudtalkServer } from '../client';
import { requestCloudtalk } from '../client';
import type { CloudtalkContext } from '../index';

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type Options = {
	query?: readonly string[];
	commaQuery?: readonly string[];
	headers?: readonly string[];
	body?: string;
	timeoutMs?: number;
	multipart?: readonly string[];
	maxFileBytes?: number;
	server: CloudtalkServer;
	downloadSound?: boolean;
};

const empty = z.object({ ok: z.literal(true), status: z.number() });
const fallback = empty.extend({ body: z.unknown() });

export function define<S extends z.ZodRawShape, O extends z.ZodType>(
	method: Verb,
	route: string,
	fields: S,
	output: O,
	options: Options,
) {
	const input = z.strictObject(fields);
	const endpoint: CorsairEndpoint<
		CloudtalkContext,
		z.input<typeof input>,
		z.output<O> | z.output<typeof empty> | z.output<typeof fallback>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args ?? {});
		if (!parsed.success)
			throw new Error(
				`Invalid CloudTalk input. ${parsed.error.issues
					.slice(0, 3)
					.map((issue) =>
						issue.code === 'unrecognized_keys'
							? 'Unknown input fields.'
							: `${issue.path.slice(0, 1).join('.') || 'input'}: ${issue.message}`,
					)
					.join(' ')}`,
			);
		const values = parsed.data as Record<string, unknown>;
		const path = route.replace(/\{([\w-]+)\}/g, (_, field: string) => {
			const value = String(values[field]);
			if (value === '.' || value === '..')
				throw new Error('Invalid CloudTalk path identifier.');
			return encodeURIComponent(value);
		});
		const query = new URLSearchParams();
		for (const name of options.query ?? []) {
			const v = values[name];
			if (v === undefined || v === null) continue;
			if (Array.isArray(v) && !options.commaQuery?.includes(name)) {
				for (const item of v) query.append(name, String(item));
			} else
				query.set(
					name,
					typeof v === 'object' && !Array.isArray(v)
						? JSON.stringify(v)
						: String(v),
				);
		}
		const headers = new Headers();
		for (const name of options.headers ?? []) {
			const value = values[name];
			if (value != null) headers.set(name, String(value));
		}
		let body = options.body ? values[options.body] : undefined;
		if (options.multipart) {
			const form = new FormData();
			for (const name of options.multipart) {
				const value = values[name];
				if (value === undefined) continue;
				if (name === 'file') {
					const file = await resolveFileInput(FileInputSchema.parse(value), {
						maxBytes: options.maxFileBytes ?? 25 * 1024 * 1024,
					});
					form.set(name, file.file);
				} else {
					form.set(
						name,
						typeof value === 'object' ? JSON.stringify(value) : String(value),
					);
				}
			}
			body = form;
		}
		const answer = await requestCloudtalk(ctx, {
			method,
			path,
			route,
			query,
			headers,
			body,
			values,
			timeoutMs: options.timeoutMs,
			server: options.server,
			downloadSound: options.downloadSound,
		});
		if (answer.bodyUnavailable)
			return {
				ok: true,
				status: answer.status,
				body: {
					warning:
						'The provider accepted the request, but its response body could not be read. Check the provider before retrying.',
				},
			};
		if (answer.value === undefined) {
			if (method === 'GET' && answer.status === 200)
				throw new Error('CloudTalk did not return a body for this read.');
			return { ok: true, status: answer.status };
		}
		const checked = output.safeParse(answer.value);
		if (checked.success) return checked.data;
		if (method !== 'GET')
			return { ok: true, status: answer.status, body: answer.value };
		throw new Error(
			'CloudTalk returned a response that does not match its documented shape.',
		);
	};
	return { endpoint, input, output: z.union([output, empty, fallback]) };
}
