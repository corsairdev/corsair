import type { CorsairEndpoint } from 'corsair/core';
import { apiCredentials, providerError, readBody, send } from '../client';
import type { AgiloftContext } from '../index';
import type { Echo } from '../privacy';
import { asRecord, collectEcho, maskOutput, scrubText } from '../privacy';
import {
	agiloftInputFields,
	agiloftOperationFor,
	getAgiloftInputSchema,
	getAgiloftOutputSchema,
} from './openapi-schema';
import type {
	AgiloftOperationId,
	AgiloftOperationInputs,
	AgiloftOperationOutputs,
} from './operation-types';

const commonNames: Record<string, string> = {
	table: '$table',
	ids: 'id',
	replacementIds: 'subs',
	includeLinkedInfo: 'includelinkedinfo',
	savedSearch: 'search',
	callbackId: 'callback_id',
};
const hookNames: Record<string, string> = {
	status: 'byStatus',
	eventType: 'byEventType',
	table: 'byTable',
	field: 'byField',
};
const jobStates = {
	200: 'complete',
	201: 'queued',
	202: 'in_progress',
	501: 'failed',
	523: 'unknown',
} as const;
const reserved = new Set([
	'id',
	'query',
	'search',
	'err_code_resp',
	'__proto__',
	'constructor',
	'prototype',
]);

function append(parameters: URLSearchParams, field: string, value: unknown) {
	for (const part of Array.isArray(value) ? value : [value]) {
		parameters.append(field, String(part));
	}
}

function recordFields(form: URLSearchParams, value: unknown) {
	const values = Object.entries(asRecord(value));
	if (!values.length)
		throw new Error('Provide at least one logical Agiloft record field');
	for (const [name, field] of values) {
		if (
			!/^[A-Za-z0-9_][A-Za-z0-9_.-]*$/.test(name) ||
			reserved.has(name.toLowerCase())
		) {
			throw new Error(
				'Agiloft record fields must use logical names and cannot replace request parameters',
			);
		}
		append(form, name, field);
	}
}

function legacyResult(raw: unknown, id: AgiloftOperationId) {
	if (id !== 'actions.run' || typeof raw !== 'string') return raw;
	// The legacy async response assigns fixed scalars. Parse those scalars without executing code.
	const match =
		/^\s*EWREST_id\s*=\s*'([0-9]+)'\s*;\s*EWREST_EWCALLBACK_ID\s*=\s*'([0-9_]+)'\s*;\s*$/.exec(
			raw,
		);
	return match ? { id: match[1], callbackId: match[2] } : raw;
}

export function createAgiloftOperation<Id extends AgiloftOperationId>(
	id: Id,
): CorsairEndpoint<
	AgiloftContext,
	AgiloftOperationInputs[Id],
	AgiloftOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = agiloftOperationFor(id);
		const parsed = getAgiloftInputSchema(id).safeParse(input);
		if (!parsed.success) {
			const details = parsed.error.issues
				.slice(0, 5)
				.map((issue) => `${issue.path.join('.') || 'input'}: ${issue.message}`);
			throw new Error(`Invalid Agiloft input for ${id}: ${details.join('. ')}`);
		}
		const { base, knowledgebase, token } = apiCredentials(ctx.key);
		const echoes: Echo[] = [
			{ text: token, exact: false },
			{ text: knowledgebase, exact: true },
		];
		const form = new URLSearchParams();
		const url = new URL(operation.path, base);
		const parameters = operation.request === 'form' ? form : url.searchParams;
		const hookList = id === 'webhookSubscriptions.list';
		if (!hookList) {
			parameters.set('$KB', knowledgebase);
			parameters.set('$lang', 'en');
			if (operation.path.endsWith('/.json'))
				parameters.set('err_code_resp', '1');
		}

		for (const { name, schema } of agiloftInputFields(id)) {
			const value = parsed.data[name];
			if (value === undefined) continue;
			collectEcho(value, schema, name, echoes);
			if (name === 'fields' && operation.request === 'form') {
				recordFields(form, value);
				continue;
			}
			const wire = hookList
				? (hookNames[name] ?? name)
				: id === 'records.upsert' && name === 'query'
					? '$query'
					: id === 'records.search' && name === 'fields'
						? 'field'
						: id === 'tables.list' && name === 'table'
							? 'table'
							: (commonNames[name] ?? name);
			append(parameters, wire, value);
		}
		if (id === 'records.delete') {
			const replace = form.get('deleteRule') === 'REPLACE_WITH_ANOTHER';
			const replacements = form.getAll('subs');
			if (
				replace
					? replacements.length !== form.getAll('id').length
					: replacements.length > 0
			) {
				throw new Error(
					'Use one replacement ID per record only with the replace delete rule',
				);
			}
		}

		const response = await send(
			url,
			{
				method: operation.method,
				headers: {
					Accept: 'application/json',
					Authorization: `Bearer ${token}`,
					...(operation.request === 'form' && {
						'Content-Type': 'application/x-www-form-urlencoded',
					}),
				},
				body: operation.request === 'form' ? form.toString() : undefined,
			},
			operation.method === 'GET' && id !== 'jobs.get',
		);
		const state = jobStates[response.status as keyof typeof jobStates];
		if (id === 'jobs.get' && state) {
			await response.body?.cancel().catch(() => undefined);
			return {
				ok: true,
				status: response.status,
				state,
			} as AgiloftOperationOutputs[Id];
		}
		const original = await readBody(response).catch(() => undefined);
		const payload = legacyResult(original, id);
		const record = asRecord(payload);
		if (
			!response.ok ||
			record.success === false ||
			(typeof record.error === 'string' && record.error.length > 0)
		) {
			const messages = [
				record.error,
				record.message,
				record.error_description,
				typeof payload === 'string' ? payload : '',
			].join(' ');
			const stale =
				/token is expired|no active session found for current token/i.test(
					messages,
				);
			throw providerError(
				operation.method,
				operation.path,
				response,
				payload,
				echoes,
				stale ? 401 : undefined,
			);
		}
		const done = { ok: true, status: response.status };
		const masked =
			typeof payload === 'string'
				? scrubText(payload, echoes)
				: maskOutput(payload, token);
		if (masked === undefined) return done as AgiloftOperationOutputs[Id];
		const result = getAgiloftOutputSchema(id).safeParse(masked);
		if (result.success) return result.data as AgiloftOperationOutputs[Id];
		if (operation.method !== 'GET')
			return { ...done, body: masked } as AgiloftOperationOutputs[Id];
		throw new Error(
			`Agiloft ${id} response did not match its documented schema`,
		);
	};
}
