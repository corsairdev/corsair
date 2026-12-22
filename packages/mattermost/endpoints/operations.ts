import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import {
	downloadPublicFile,
	resolveFileInput,
	toFileOutput,
} from 'corsair/http';

import { providerError, readBody, readMembershipChunk, send } from '../client';
import type { MattermostContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	getMattermostInputSchema,
	getMattermostOutputSchema,
	mattermostInputFields,
	mattermostOperationFor,
} from './openapi-schema';
import type {
	MattermostOperationId,
	MattermostOperationInputs,
	MattermostOperationOutputs,
} from './operation-types';

async function multipart(
	parts: ReadonlyArray<{ wire: string; value: unknown; binary: boolean }>,
	echoes: Echo[],
) {
	const form = new FormData();
	for (const { wire, value, binary } of parts) {
		const values = Array.isArray(value) ? value : [value];
		for (const entry of values) {
			if (entry === null) continue;
			const name = wire;
			if (binary) {
				const upload = await resolveFileInput(entry as FileInput, {
					maxBytes: 16 * 1024 * 1024,
				});
				collectEcho(upload.filename, {}, 'filename', echoes);
				form.append(name, upload.file);
			} else
				form.append(
					name,
					typeof entry === 'object' ? JSON.stringify(entry) : String(entry),
				);
		}
	}
	return form;
}

const membershipMedia = 'application/x-ndjson';

export class MattermostMembershipError extends Error {
	constructor(readonly partialProgress: ReturnType<typeof toFileOutput>) {
		super('Mattermost did not complete the membership update');
		this.name = 'MattermostMembershipError';
	}
}

function membershipOutput(
	bytes: Uint8Array,
	token: string,
	echoes: readonly Echo[],
	interrupted: boolean,
) {
	const lines: string[] = [];
	const file = () =>
		toFileOutput(Buffer.from(lines.join('')), membershipMedia, {
			filename: 'membership-updates.ndjson',
			maxBytes: 32 * 1024 * 1024,
		});
	for (const line of new TextDecoder().decode(bytes).split('\n')) {
		if (!line.trim()) continue;
		let packet: ReturnType<typeof asRecord>;
		try {
			const parsed = JSON.parse(line);
			if (
				parsed === null ||
				typeof parsed !== 'object' ||
				Array.isArray(parsed)
			)
				throw new Error('Invalid membership progress record');
			packet = asRecord(parsed);
		} catch {
			throw new MattermostMembershipError(file());
		}
		if (Object.hasOwn(packet, 'error'))
			throw new MattermostMembershipError(file());
		if (Array.isArray(packet.errors)) {
			packet.errors = packet.errors.map((value) => {
				const error = asRecord(value);
				return {
					user_id: error.user_id,
					id: error.id,
					error:
						typeof error.error === 'string'
							? scrubText(error.error, echoes)
							: 'Membership batch entry failed',
				};
			});
		}
		lines.push(JSON.stringify(maskOutput(packet, token)) + '\n');
	}
	if (interrupted) throw new MattermostMembershipError(file());
	return file();
}

export function createMattermostOperation<Id extends MattermostOperationId>(
	id: Id,
): CorsairEndpoint<
	MattermostContext,
	MattermostOperationInputs[Id],
	MattermostOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = mattermostOperationFor(id);
		const parsed = getMattermostInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const accepted = Object.keys(asRecord(operation.input.properties)).join(
				', ',
			);
			const issues = parsed.error.issues.slice(0, 5).map((issue) => {
				const path = issue.path.length ? String(issue.path[0]) : 'input';
				return `${path}: ${issue.code === 'unrecognized_keys' ? `Unrecognized input fields. Accepted top-level fields: ${accepted || 'none'}` : issue.message}`;
			});
			throw new Error(
				`Invalid Mattermost input for ${id}: ${issues.join('; ')}`,
			);
		}

		const [base, token] = JSON.parse(ctx.key) as [string, string];
		const echoes: Echo[] = [{ text: token, exact: false }];
		const headers = new Headers({
			Accept: operation.response === 'file' ? '*/*' : 'application/json',
			Authorization: `Bearer ${token}`,
		});
		const query = new URLSearchParams();
		const body: Record<string, unknown> = Object.create(null);
		let path = operation.path;
		let rawBody: unknown;
		const formParts: { wire: string; value: unknown; binary: boolean }[] = [];
		for (const { name, location, schema, wire } of mattermostInputFields(id)) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (location === 'path') {
				const segment = String(value);
				if (segment === '.' || segment === '..')
					throw new Error(`Invalid Mattermost path input: ${name}`);
				path = path.replace(`{${wire}}`, encodeURIComponent(segment));
				const copy = schema['x-corsair-body-copy'];
				if (typeof copy === 'string') body[copy] = value;
			} else if (location === 'query' && value != null) {
				const join = schema['x-corsair-join'];
				if (Array.isArray(value) && typeof join === 'string')
					query.append(wire, value.join(join));
				else if (Array.isArray(value))
					for (const child of value) query.append(wire, String(child));
				else query.append(wire, String(value));
			} else if (location === 'header' && value !== null)
				headers.set(wire, String(value));
			else if (location === 'rawBody') rawBody = value;
			else if (location === 'body') {
				body[wire] = value;
				if (operation.request === 'multipart') {
					formParts.push({
						wire,
						value,
						binary:
							schema.format === 'binary' ||
							asRecord(schema.items).format === 'binary',
					});
				}
			}
		}
		let payload: RequestInit['body'];
		if (operation.request === 'json') {
			headers.set('Content-Type', 'application/json');
			payload = JSON.stringify(operation.bodyField ? rawBody : body);
		} else if (operation.request === 'binary') {
			const resolved = await resolveFileInput(rawBody as FileInput, {
				maxBytes: 16 * 1024 * 1024,
			});
			headers.set(
				'Content-Type',
				operation.bodyMediaType ?? 'application/octet-stream',
			);
			collectEcho(resolved.filename, {}, 'filename', echoes);
			payload = Uint8Array.from(resolved.bytes);
		} else if (operation.request === 'multipart')
			payload = await multipart(formParts, echoes);

		const url = new URL(path.slice(1), `${base}/`);
		url.search = query.toString();
		const retrySafe = operation.method === 'GET';
		const membershipStream = id === 'channels.setChannelMembers';
		const batchDelay = Number(parsed.data.batch_delay_ms ?? 500);
		const response = await send(
			url,
			{
				method: operation.method,
				headers,
				body: payload,
				redirect: operation.response === 'file' ? 'manual' : 'error',
			},
			retrySafe,
			membershipStream ? 20_000 + batchDelay : undefined,
			membershipStream,
		);

		if (operation.response === 'file') {
			let file: unknown;
			if (
				response.status === 302 ||
				response.status === 303 ||
				response.status === 307
			) {
				const location = response.headers.get('Location');
				if (!location)
					throw new Error('Mattermost did not provide a download location');
				try {
					const download = await downloadPublicFile(location, {
						maxBytes: 32 * 1024 * 1024,
					});
					file = toFileOutput(download.bytes, download.contentType);
				} catch {
					throw new Error(
						'Could not download the file from Mattermost storage',
					);
				}
			} else if (response.ok) {
				const reader = response.body?.getReader();
				const chunks: Uint8Array[] = [];
				let size = 0;
				let interrupted = false;
				if (reader) {
					try {
						for (;;) {
							const { done, value } = membershipStream
								? await readMembershipChunk(reader, batchDelay)
								: await reader.read();
							if (done) break;
							size += value.byteLength;
							if (size > 32 * 1024 * 1024)
								throw new Error(
									'Mattermost file exceeds the 32 MiB download limit',
								);
							chunks.push(value);
						}
					} catch (error) {
						if (!membershipStream) throw error;
						interrupted = true;
					} finally {
						await reader.cancel().catch(() => undefined);
					}
				}
				const bytes = Buffer.concat(chunks);
				file = membershipStream
					? membershipOutput(bytes, token, echoes, interrupted)
					: toFileOutput(bytes, response.headers.get('Content-Type'));
			}
			if (file)
				return getMattermostOutputSchema(id).parse(
					file,
				) as MattermostOperationOutputs[Id];
		}

		const raw =
			response.ok && operation.method === 'GET'
				? await readBody(response)
				: await readBody(response).catch(() => undefined);
		if (!response.ok)
			throw providerError(
				operation.method,
				operation.path,
				response,
				raw,
				echoes,
			);
		const secrets = [
			...new Set(echoes.filter((echo) => !echo.exact).map((echo) => echo.text)),
		];
		const masked = secrets.reduce<unknown>(
			(data, secret) => maskOutput(data, secret),
			raw,
		);
		if (operation.response === 'empty')
			return {
				success: true,
				status: response.status,
				body: masked,
			} as unknown as MattermostOperationOutputs[Id];
		const done = { ok: true, status: response.status };
		const result = masked === undefined ? done : masked;
		const output = getMattermostOutputSchema(id).safeParse(result);
		if (output.success) return output.data as MattermostOperationOutputs[Id];
		if (operation.method !== 'GET')
			return {
				...done,
				body: masked,
			} as unknown as MattermostOperationOutputs[Id];
		throw new Error(
			`Mattermost ${id} response did not match its documented schema`,
		);
	};
}
