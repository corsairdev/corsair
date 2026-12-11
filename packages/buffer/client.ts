import { setTimeout as delay } from 'node:timers/promises';
import { ApiError } from 'corsair/http';
import { cleanBufferOutput, errorRedactor } from './privacy';

const endpoint = 'https://api.buffer.com/';

export type Operation = {
	query: string;
	operationName: string;
	read: boolean;
};

function record(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

async function callBuffer(request: RequestInit, read: boolean) {
	for (let attempt = 0; ; attempt++) {
		let response: Response;
		try {
			response = await fetch(endpoint, {
				...request,
				signal: AbortSignal.timeout(30_000),
			});
		} catch {
			if (!read || attempt >= 2) throw new Error('Buffer request failed.');
			await delay(1000 * 2 ** attempt);
			continue;
		}
		if (!read || response.status < 500 || attempt >= 2) return response;
		await response.body?.cancel().catch(() => undefined);
		await delay(1000 * 2 ** attempt);
	}
}

export async function requestBuffer(
	key: string,
	field: string,
	op: Operation,
	variables: Record<string, unknown>,
) {
	if (!/^[\x21-\x7e]+$/.test(key)) throw new Error('Invalid Buffer API key.');
	const response = await callBuffer(
		{
			method: 'POST',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
				Authorization: `Bearer ${key}`,
			},
			body: JSON.stringify({
				operationName: op.operationName,
				query: op.query,
				variables,
			}),
			redirect: 'manual',
		},
		op.read,
	);
	const raw = await response.text().catch(() => {
		if (response.ok && op.read)
			throw new Error('Unable to read the Buffer response.');
		return '';
	});
	let data: unknown;
	try {
		data = JSON.parse(raw);
	} catch {
		data = undefined;
	}
	const envelope = record(data);
	const scrub = errorRedactor([key], variables);
	const safe = (message: unknown) =>
		typeof message === 'string' ? scrub(message).slice(0, 4096) : undefined;
	const errors = (Array.isArray(envelope.errors) ? envelope.errors : [])
		.slice(0, 20)
		.map((error: unknown) => {
			const info = record(error);
			return {
				message: safe(info.message),
				code: safe(record(info.extensions).code),
			};
		});
	if (!response.ok || errors.length) {
		const reason =
			errors
				.map(({ message, code }) => [code, message].filter(Boolean).join(' '))
				.filter(Boolean)
				.join('; ') ||
			safe(envelope.message) ||
			safe(raw);
		throw new ApiError(
			{ method: 'POST', url: 'Buffer GraphQL API' },
			{
				status: response.status,
				statusText: '',
				ok: false,
				url: endpoint,
				body: { errors },
			},
			`Buffer ${response.ok ? 'GraphQL' : `HTTP ${response.status}`}${reason ? `: ${reason}` : ' request failed.'}`,
		);
	}
	const value = record(envelope.data)[field];
	const typed = record(value);
	const cleaned =
		typeof typed.message === 'string' && typeof typed.__typename === 'string'
			? { ...typed, message: safe(typed.message) }
			: value;
	return {
		status: response.status,
		value: cleanBufferOutput(cleaned, [key]),
		body: raw.trim() ? cleanBufferOutput(data ?? scrub(raw), [key]) : undefined,
	};
}
