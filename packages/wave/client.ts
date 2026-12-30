import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { waveDefinitions, waveOperations } from './endpoints/manifest';
import type { WaveOperationId } from './endpoints/operation-types';
import documents from './graphql-operations.json';

export const WAVE_GRAPHQL_URL = 'https://gql.waveapps.com/graphql/public';

export async function tryGetStoredKey(
	getter: () => Promise<string | null | undefined> | undefined,
) {
	try {
		return (await getter()) ?? undefined;
	} catch (error) {
		if (error instanceof Error && /no dek found/i.test(error.message))
			return undefined;
		throw error;
	}
}

function record(value: unknown): Record<string, unknown> | undefined {
	return value !== null && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: undefined;
}

const support = /(?<![\w.@-])(?:[a-z0-9-]+\.)*waveapps\.com(?![\w.-])/gi;
const contacts = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}|\+\d[\d(). -]{7,}\d/gi;
const credentials =
	/password|token|secret|authorization|api.?key|bank.?account|routing.?number|(?:signed|pdf|view|readonly)Url/i;
const meaningfulText = /[\p{L}\p{N}]/u;

function postProcess(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(postProcess);
	const fields = record(value);
	if (!fields) {
		if (typeof value === 'string' && /^https?:/i.test(value)) {
			try {
				const url = new URL(value);
				if (
					url.username ||
					url.password ||
					[...url.searchParams.keys()].some((name) =>
						/^(?:sig|signature|token|key|code|secret|x-amz-.+)$/i.test(name),
					)
				)
					return '[REDACTED]';
			} catch {
				return '[REDACTED]';
			}
		}
		return value;
	}
	return Object.fromEntries(
		Object.entries(fields)
			.filter(([key]) => !credentials.test(key))
			.map(([key, child]) => [key, postProcess(child)]),
	);
}

function schemaVariants(value: unknown, depth = 0): Record<string, unknown>[] {
	const node = record(value);
	if (!node || depth > 12) return [];
	const referenced =
		typeof node.$ref === 'string' ? waveDefinitions[node.$ref] : undefined;
	return [
		node,
		...schemaVariants(referenced, depth + 1),
		...[node.anyOf, node.oneOf, node.allOf].flatMap((members) =>
			Array.isArray(members)
				? members.flatMap((member) => schemaVariants(member, depth + 1))
				: [],
		),
	];
}

function callerValues(id: WaveOperationId, args: unknown, bearer: string) {
	const operation = waveOperations.find((item) => item.id === id);
	const values = new Set<string>();
	if (bearer && meaningfulText.test(bearer)) values.add(bearer);
	const walk = (
		value: unknown,
		schemas: Array<Record<string, unknown>>,
		secret = false,
	) => {
		if (typeof value === 'string') {
			const diagnostic = schemas.some(
				(schema) => Array.isArray(schema.enum) && schema.enum.includes(value),
			);
			if (
				(secret || (!diagnostic && value.length >= 3)) &&
				meaningfulText.test(value)
			)
				values.add(value);
			return;
		}
		if (Array.isArray(value)) {
			for (const item of value)
				walk(
					item,
					schemas.flatMap((schema) => schemaVariants(schema.items)),
					secret,
				);
			return;
		}
		for (const [key, child] of Object.entries(record(value) ?? {})) {
			const sub = schemas.flatMap((schema) =>
				schemaVariants(record(schema.properties)?.[key]),
			);
			walk(
				child,
				sub,
				credentials.test(key) || /(?:^id$|Id$|email|phone)/i.test(key),
			);
		}
	};
	walk(args, schemaVariants(operation?.input));
	return [...values].sort((left, right) => right.length - left.length);
}

function redact(text: string, values: string[]): string {
	const protectedHosts = [...text.matchAll(support)].map(
		(m) => [m.index, m.index + m[0].length] as const,
	);
	const hidden = new Uint8Array(text.length);
	for (const value of values) {
		if (!meaningfulText.test(value)) continue;
		let start = text.indexOf(value);
		while (start >= 0) {
			const end = start + value.length;
			const bounded =
				value.length >= 6 ||
				(!/[\p{L}\p{N}]/u.test(text[start - 1] ?? '') &&
					!/[\p{L}\p{N}]/u.test(text[end] ?? ''));
			if (bounded) hidden.fill(1, start, end);
			start = text.indexOf(value, end);
		}
	}
	for (const [start, end] of protectedHosts) hidden.fill(0, start, end);
	let result = '';
	for (let index = 0; index < text.length; index++) {
		if (!hidden[index]) result += text[index];
		else if (index === 0 || !hidden[index - 1]) result += '[REDACTED]';
	}
	return result.replace(contacts, '[REDACTED]').slice(0, 460);
}

function errorsOf(value: unknown, values: string[]) {
	const list = Array.isArray(value) ? value : [value];
	return list.slice(0, 8).flatMap((item) => {
		const field = record(item);
		const message = field?.message ?? item;
		if (typeof message !== 'string' || !message.trim() || /^\s*</.test(message))
			return [];
		const code = record(field?.extensions)?.code ?? field?.code;
		return [
			{
				message: redact(message, values),
				...(typeof code === 'string' && /^[A-Z0-9_]+$/.test(code)
					? { code }
					: {}),
				...(Array.isArray(field?.path)
					? {
							path: field.path.flatMap<string | number>((part) =>
								typeof part === 'string'
									? [redact(part, values)]
									: typeof part === 'number'
										? [part]
										: [],
							),
						}
					: {}),
			},
		];
	});
}

export async function makeWaveRequest(
	key: string,
	id: WaveOperationId,
	variables: Record<string, unknown>,
): Promise<{ status: number; body: unknown }> {
	if (!key) throw new AuthMissingError('wave', 'api_key');
	const document = documents[id];
	const payload = JSON.stringify({ query: document.query, variables });
	let remaining = 60_000;
	for (let attempt = 0; ; attempt++) {
		const response = await fetch(WAVE_GRAPHQL_URL, {
			method: 'POST',
			redirect: 'error',
			signal: AbortSignal.timeout(60_000),
			headers: {
				Authorization: `Bearer ${key}`,
				'Content-Type': 'application/json',
				Accept: 'application/json',
			},
			body: payload,
		});
		let plain = '';
		let result: Record<string, unknown> | undefined;
		try {
			plain = await response.text();
			if (plain) result = record(JSON.parse(plain));
		} catch {
			// Keep the status and rate-limit headers if the server already answered.
		}
		const data = document.result.reduce<unknown>(
			(node, field) => record(node)?.[field],
			result?.data,
		);
		const mutationError = record(data)?.didSucceed === false;
		const graphErrors = result?.errors;
		if (
			response.ok &&
			!mutationError &&
			(!Array.isArray(graphErrors) || graphErrors.length === 0 || data != null)
		) {
			return { status: response.status, body: postProcess(data) };
		}
		const errors = errorsOf(
			mutationError
				? record(data)?.inputErrors
				: (graphErrors ?? result?.error ?? result?.message ?? plain),
			callerValues(id, variables, key),
		);
		const status = response.ok
			? errors.some(({ code }) => code === 'UNAUTHENTICATED')
				? 401
				: 422
			: response.status;
		const retryHeader = response.headers.get('Retry-After');
		const retryAfter =
			retryHeader && /^\d+$/.test(retryHeader)
				? Number(retryHeader) * 1000
				: undefined;
		const reason = errors
			.map(({ message, code }) => (code ? `${message} (${code})` : message))
			.join(' ')
			.slice(0, 460);
		const error = new ApiError(
			{ method: 'POST', url: WAVE_GRAPHQL_URL },
			{
				url: WAVE_GRAPHQL_URL,
				ok: false,
				status,
				statusText: '',
				body: { operation: id, errors },
			},
			`Wave ${status}: ${reason || (mutationError ? 'Mutation validation failed' : 'Request failed')}`,
			{ retryAfter },
		);
		const wait = retryAfter ?? 1000 * 2 ** attempt;
		if (status !== 429 || attempt >= 3 || wait > remaining) throw error;
		remaining -= wait;
		await new Promise((resolve) => setTimeout(resolve, wait));
	}
}
