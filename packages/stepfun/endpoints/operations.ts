import type { CorsairEndpoint } from 'corsair/core';
import { API_ORIGIN, providerError, readBody, send } from '../client';
import type { StepfunContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getStepfunInputSchema,
	getStepfunOutputSchema,
	stepfunInputFields,
	stepfunOperationFor,
} from './openapi-schema';
import type {
	StepfunOperationId,
	StepfunOperationInputs,
	StepfunOperationOutputs,
} from './operation-types';

export function createStepfunOperation<Id extends StepfunOperationId>(
	id: Id,
): CorsairEndpoint<
	StepfunContext,
	StepfunOperationInputs[Id],
	StepfunOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = stepfunOperationFor(id);
		const parsed = getStepfunInputSchema(id).safeParse(input);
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
			throw new Error(`Invalid StepFun input for ${id}: ${message}`);
		}

		const base = API_ORIGIN;
		const token = ctx.key;
		const echoes: Echo[] = [{ text: token, exact: false }];
		const fields = stepfunInputFields(id);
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
				query.append(
					wire,
					Array.isArray(value) ? value.join(',') : String(value),
				);
			} else body[wire] = value;
		}
		const url = new URL(path, base);
		url.search = query.toString();
		const headers = new Headers({ Accept: 'application/json' });
		try {
			headers.set('Authorization', `Bearer ${token}`);
		} catch {
			throw new Error('Invalid StepFun API key format');
		}
		let payload: string | undefined;
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			if (id === 'messages.create')
				headers.set('anthropic-version', '2023-06-01');
			if (id === 'audio.generate' || id === 'audio.synthesize') {
				body.return_url = true;
				body.stream_format = 'audio';
			}
			if (id === 'music.submit') validateMusic(body);
			payload = JSON.stringify(body);
		}
		const response = await send(
			url,
			{ method: operation.method, headers, body: payload },
			operation.timeoutMs,
		);

		const read =
			operation.method === 'GET' || id === 'tokens.count' || id === 'music.get';
		let unreadable = false;
		const raw =
			response.ok && read
				? await readBody(response)
				: await readBody(response).catch(() => {
						unreadable = true;
						return undefined;
					});
		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);

		const rawResult = asRecord(raw);
		if (
			rawResult.error &&
			id !== 'music.get' &&
			rawResult.status !== 'failed'
		) {
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);
		}
		const done = { ok: true as const, status: response.status };
		if (raw === undefined) {
			if (read)
				throw new Error(`StepFun ${id} returned an empty response body`);
			return (
				unreadable ? { ...done, body: { responseReadFailed: true } } : done
			) as StepfunOperationOutputs[Id];
		}
		const masked =
			typeof raw === 'string' ? scrubText(raw, echoes) : maskOutput(raw, id);
		const result = getStepfunOutputSchema(id).safeParse(masked);
		const usable =
			id === 'music.submit'
				? typeof rawResult.task_id === 'string' && Boolean(rawResult.task_id)
				: id === 'audio.synthesize' || id === 'audio.generate'
					? typeof asRecord(rawResult.data).url === 'string'
					: true;
		if (result.success && usable)
			return result.data as StepfunOperationOutputs[Id];
		if (!read) return { ...done, body: masked } as StepfunOperationOutputs[Id];
		throw new Error(
			`StepFun ${id} response did not match its documented schema`,
		);
	};
}

function validateMusic(body: Readonly<Record<string, unknown>>) {
	const { task, lyrics, instrumental, song_audio, vocal_audio } = body;
	if (
		task === 'music_cover' &&
		(!lyrics ||
			!song_audio ||
			vocal_audio !== undefined ||
			instrumental !== undefined)
	) {
		throw new Error('A music cover requires lyrics and song_audio');
	}
	if (
		task === 'vocal_to_music' &&
		(!lyrics ||
			!vocal_audio ||
			song_audio !== undefined ||
			instrumental !== undefined)
	) {
		throw new Error('Vocal-to-music requires lyrics and vocal_audio');
	}
	if (
		task === 'text_to_music' &&
		(song_audio !== undefined ||
			vocal_audio !== undefined ||
			(instrumental && lyrics !== undefined))
	) {
		throw new Error(
			'Text-to-music does not accept reference audio, and instrumental requests omit lyrics',
		);
	}
}
