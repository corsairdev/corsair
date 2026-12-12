import type { CorsairEndpoint } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import {
	API_ORIGIN,
	fileBytes,
	providerError,
	readBody,
	send,
} from '../client';
import type { DetrackContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput } from '../privacy';
import {
	detrackInputFields,
	detrackOperationFor,
	getDetrackInputSchema,
	getDetrackOutputSchema,
} from './openapi-schema';
import type {
	DetrackOperationId,
	DetrackOperationInputs,
	DetrackOperationOutputs,
} from './operation-types';

export function createDetrackOperation<Id extends DetrackOperationId>(
	id: Id,
): CorsairEndpoint<
	DetrackContext,
	DetrackOperationInputs[Id],
	DetrackOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = detrackOperationFor(id);
		const parsed = getDetrackInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const message = parsed.error.issues
				.slice(0, 5)
				.map((issue) => {
					const path = issue.path.join('.') || 'input';
					if (issue.code === 'unrecognized_keys') {
						const root = asRecord(operation.input.properties);
						let shape = { properties: root } as Record<string, unknown>;
						for (const segment of issue.path) {
							shape =
								typeof segment === 'number'
									? asRecord(shape.items)
									: asRecord(asRecord(shape.properties)[String(segment)]);
						}
						const allowed = Object.keys(asRecord(shape.properties)).join(', ');
						return `${path}: unrecognized input fields. Accepted fields: ${allowed || 'see the operation schema'}`;
					}
					return `${path}: ${issue.message}`;
				})
				.join('; ');
			throw new Error(`Invalid Detrack input for ${id}: ${message}`);
		}

		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = detrackInputFields(id);
		let path = operation.path;
		const body: Record<string, unknown> = Object.create(null);
		const query = new URLSearchParams();

		for (const { name, location, schema, wire } of fields) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				const segment = String(value);
				if (segment === '.' || segment === '..')
					throw new Error('Invalid path parameter');
				path = path.replace(`{${wire}}`, encodeURIComponent(segment));
			} else if (location === 'query') {
				const clamped =
					wire === 'limit' &&
					typeof value === 'number' &&
					(id === 'contacts.list' || id === 'vehicleChecks.list')
						? Math.min(value, 100)
						: value;
				query.append(
					wire,
					Array.isArray(clamped) ? clamped.join(',') : String(clamped),
				);
			} else body[wire] = value;
		}
		if (id === 'jobs.downloadDocument' && !query.has('format'))
			query.set('format', 'pdf');
		const url = new URL(API_ORIGIN + path);
		url.search = query.toString();
		const headers = new Headers({
			Accept: 'application/json',
			'X-API-KEY': `${token}`,
		});
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(body);
		}
		const response = await send(
			url,
			{ method: operation.method, headers, body: payload },
			operation.method === 'GET' || id === 'jobs.search',
			id === 'routes.plan' ? 120_000 : undefined,
		);

		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				await readBody(response).catch(() => undefined),
				echoes,
			);

		let result: unknown;
		if (operation.response === 'file') {
			const format = query.get('format') ?? parsed.data.format;
			const filename =
				id === 'jobs.downloadDocument'
					? `detrack-document.${format}`
					: `detrack-contact-sample.${format}`;
			const contentType = response.headers.get('Content-Type');
			if (
				contentType?.includes('application/json') ||
				contentType?.includes('text/html')
			)
				throw new Error('Detrack returned an error instead of a file');
			result = toFileOutput(await fileBytes(response), contentType, {
				filename,
				maxBytes: 32 * 1024 * 1024,
			});
		} else {
			const raw = await readBody(response).catch(() => {
				throw new Error(`Could not read Detrack ${id} response`);
			});
			const masked = maskOutput(raw, token);
			result =
				operation.response === 'empty'
					? { success: true, status: response.status, body: masked }
					: masked;
		}
		const output = getDetrackOutputSchema(id).safeParse(result);
		if (result !== undefined && output.success)
			return output.data as DetrackOperationOutputs[Id];
		throw new Error(
			`Detrack ${id} response did not match its documented schema`,
		);
	};
}
