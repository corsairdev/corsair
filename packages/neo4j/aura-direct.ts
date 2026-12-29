import { AuthMissingError } from 'corsair/core';
import type { ApiRequestOptions } from 'corsair/http';
import { ApiError } from 'corsair/http';
import {
	credentialSecrets,
	forgetNeo4jToken,
	neo4jAccessToken,
	neo4jCredential,
} from './auth';
import type { Neo4jCallContext, Neo4jRequest } from './client';
import {
	encodeNeo4jPathValue,
	NEO4J_API_BASE,
	NEO4J_DEFAULT_TIMEOUT_MS,
	neo4jRetryWaitMs,
	statusDescription,
	withoutRequestData,
} from './client';

/**
 * Aura API answers core's `request()` can't hand back whole: a response
 * header next to the body (`X-Agent-Invocation-Id`), and a 202 whose
 * `Location` names the job it started. These calls go out with `fetch` and
 * come back as they were sent.
 */
export type Neo4jDirectAnswer = {
	status: number;
	headers: Headers;
	text: string;
};

/**
 * Agent invocations run up to Neo4j's documented 3-minute limit ("Subject to
 * a 3-minute timeout"); the plugin waits a little longer for the answer.
 */
export const NEO4J_AGENT_TIMEOUT_MS = 200_000;

function retryAfterMs(value: string | null): number | undefined {
	if (!value) return undefined;
	if (/^\d+$/.test(value.trim())) return Number(value) * 1000;
	const date = Date.parse(value);
	return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

/**
 * The id Aura gives each request (`X-Request-Id`), which Neo4j support asks
 * for. Anything that isn't a plain id is left out.
 */
export function neo4jRequestIdOf(headers: Headers): string | undefined {
	const id = headers.get('x-request-id') ?? '';
	return /^[\w.:-]{1,100}$/.test(id) ? id : undefined;
}

function routeOf(options: Neo4jRequest): string {
	return options.path.replace(/\{([^}]+)\}/g, (_, name: string) => {
		const value = options.pathParameters?.[name];
		if (value === undefined)
			throw new Error(`Neo4j ${options.path} needs ${name}`);
		return encodeNeo4jPathValue(value);
	});
}

function queryOf(query: Neo4jRequest['query']): string {
	const pairs: string[] = [];
	for (const [name, value] of Object.entries(query ?? {})) {
		if (value === undefined || value === null) continue;
		for (const item of Array.isArray(value) ? value : [value]) {
			pairs.push(
				`${encodeURIComponent(name)}=${encodeURIComponent(String(item))}`,
			);
		}
	}
	return pairs.length > 0 ? `?${pairs.join('&')}` : '';
}

/**
 * Sends one Aura API call with `fetch`, as `makeNeo4jRequest` would: the
 * cached Bearer token (a refused cached token is dropped and the call goes
 * once more with a new one), a 429 retried as `neo4jRetryWaitMs` allows,
 * and failures raised as the same scrubbed `ApiError`, with Aura's
 * `X-Request-Id` in the message. A 202 is never followed or read as a
 * failure, whatever its body.
 */
export async function sendNeo4jDirect(
	ctx: Neo4jCallContext,
	options: Neo4jRequest,
	timeoutMs = NEO4J_DEFAULT_TIMEOUT_MS,
): Promise<Neo4jDirectAnswer> {
	if (!ctx.key) throw new AuthMissingError('neo4j', 'api_key');
	const credential = neo4jCredential(ctx.key);
	if (credential.api === 'query') {
		throw new AuthMissingError(
			'neo4j',
			'api_key',
			'Neo4j Aura API calls need the Aura API client ID (client_id) and client secret (api_key) on the account.',
		);
	}
	const sensitive = [
		...credentialSecrets(credential),
		...(options.sensitive ?? []),
	];
	let minted = false;
	const bearer = async () => {
		if (credential.api === 'token') return credential.token;
		const access = await neo4jAccessToken(credential);
		minted = access.minted;
		sensitive.push(access.token);
		return access.token;
	};
	const url = `${NEO4J_API_BASE}${routeOf(options)}${queryOf(options.query)}`;
	const body =
		options.body === undefined ? undefined : JSON.stringify(options.body);
	const requestOptions: ApiRequestOptions = {
		method: options.method,
		url: options.path,
		path: options.pathParameters,
		query: options.query,
		body: options.body,
	};
	let token = await bearer();
	let waited = 0;
	let refreshed = false;
	for (let attempt = 1; ; attempt++) {
		const response = await fetch(url, {
			method: options.method,
			headers: {
				Accept: 'application/json',
				Authorization: `Bearer ${token}`,
				...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
			},
			body,
			redirect: 'manual',
			signal: AbortSignal.timeout(timeoutMs),
		});
		const text = await response.text();
		if (response.status < 400) {
			return { status: response.status, headers: response.headers, text };
		}
		// Aura answers an expired token with 403 and a revoked one with 401.
		if (
			(response.status === 401 || response.status === 403) &&
			credential.api === 'aura' &&
			!minted &&
			!refreshed
		) {
			refreshed = true;
			forgetNeo4jToken(credential);
			token = await bearer();
			continue;
		}
		const retryAfter = retryAfterMs(response.headers.get('retry-after'));
		// `unknown` because an error body is untrusted provider JSON or text.
		let errorBody: unknown = text.length === 0 ? undefined : text;
		try {
			errorBody = JSON.parse(text);
		} catch {
			// Not JSON: keep the text.
		}
		const error = new ApiError(
			requestOptions,
			{
				url,
				ok: false,
				status: response.status,
				statusText: statusDescription(response.status),
				body: errorBody,
			},
			statusDescription(response.status),
			retryAfter === undefined ? undefined : { retryAfter },
		);
		const wait = options.singleAttempt
			? undefined
			: neo4jRetryWaitMs(error, attempt, waited);
		if (wait !== undefined) {
			waited += wait;
			await new Promise((done) => setTimeout(done, wait));
			continue;
		}
		const scrubbed = withoutRequestData(
			error,
			ctx.key,
			NEO4J_API_BASE,
			sensitive,
			options.kept,
		);
		const requestId = neo4jRequestIdOf(response.headers);
		if (!requestId) throw scrubbed;
		throw new ApiError(
			scrubbed.request,
			{
				url: scrubbed.url,
				ok: false,
				status: scrubbed.status,
				statusText: scrubbed.statusText,
				body: scrubbed.body,
			},
			`${scrubbed.message} (X-Request-Id ${requestId})`,
			retryAfter === undefined ? undefined : { retryAfter },
		);
	}
}

// `unknown` because the answer is untrusted provider JSON until a schema parses it.
function jsonOrText(text: string): unknown {
	if (text.trim().length === 0) return null;
	try {
		return JSON.parse(text);
	} catch {
		return text.slice(0, 2000);
	}
}

/** An agent's answer, with the invocation id Neo4j support asks for. */
// `unknown` because the answer body is checked by the operation's output schema.
export function agentAnswerOf(answer: Neo4jDirectAnswer): unknown {
	const body = jsonOrText(answer.text);
	const invocationId = answer.headers.get('x-agent-invocation-id');
	if (body === null || typeof body !== 'object' || Array.isArray(body)) {
		throw new Error(
			`Neo4j projects.agents.invoke answered ${answer.status} without a JSON object${
				invocationId ? ` (invocation ${invocationId})` : ''
			}`,
		);
	}
	return { ...body, invocationId: invocationId ?? null };
}

/**
 * A started Document Intelligence import (Y58, Y90). Neo4j documents `202
 * Accepted. The import has started.` with no body: the job id comes from the
 * `Location` header when it names one (`.../unstructured-import-jobs/<id>`,
 * with `/operations/<id>` for the operation to poll). Whatever the body is
 * (none, JSON, text), the job started, so the answer is returned, never an
 * error that invites a second start.
 */
export function startedImportOf(answer: Neo4jDirectAnswer) {
	const location = answer.headers.get('location');
	const job = location?.match(/\/unstructured-import-jobs\/([^/?#]+)/)?.[1];
	const operation = location?.match(/\/operations\/([^/?#]+)/)?.[1];
	const body = jsonOrText(answer.text);
	const record =
		body !== null && typeof body === 'object' && !Array.isArray(body)
			? (body as Record<string, unknown>)
			: undefined;
	const fromBody = (name: string) =>
		typeof record?.[name] === 'string' ? (record[name] as string) : undefined;
	return {
		status: answer.status,
		location: location ?? null,
		unstructured_import_job_id: job
			? decodeURIComponent(job)
			: (fromBody('id') ?? fromBody('unstructured_import_job_id') ?? null),
		operation_id: operation
			? decodeURIComponent(operation)
			: (fromBody('operation_id') ?? null),
		body,
	};
}
