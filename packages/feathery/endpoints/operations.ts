import type { CorsairEndpoint } from 'corsair/core';
import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import type { FeatheryRequest } from '../client';
import { makeFeatheryRequest } from '../client';
import { apiOrigin, webhookDestinations, webhookSecrets } from '../connection';
import type { FeatheryContext } from '../index';
import { maskFeatheryOutput } from '../privacy';
import { FEATHERY_SECRET_HEADER } from '../webhooks';
import {
	featheryInputFields,
	featheryOperationFor,
	getFeatheryInputSchema,
	getFeatheryOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	FeatheryOperationId,
	FeatheryOperationInputs,
	FeatheryOperationOutputs,
} from './operation-types';

export type FeatheryOperationEndpoint<Id extends FeatheryOperationId> =
	CorsairEndpoint<
		FeatheryContext,
		FeatheryOperationInputs[Id],
		FeatheryOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent. Map keys (metadata keys) are masked, and so is every unknown key
 * the caller sent; the message lists the fields the operation takes instead.
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return issues
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const message =
				issue.code === 'unrecognized_keys'
					? `${unknown} unknown field${unknown === 1 ? '' : 's'} (${Array(
							unknown,
						)
							.fill(MASKED_KEY)
							.join(', ')})${
							issue.path.length === 0 && mode === 'input'
								? `; this operation takes ${
										featheryInputFields(id)
											.map((field) => field.name)
											.join(', ') || 'no fields'
									}`
								: ''
						}`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

function objectOf(value: unknown): Record<string, unknown> {
	return value && typeof value === 'object' && !Array.isArray(value)
		? (value as Record<string, unknown>)
		: {};
}

function testSafeguards(
	id: FeatheryOperationId,
	input: Record<string, unknown>,
) {
	if (
		id === 'dataHubEntries.act' &&
		['update', 'delete'].includes(String(input.operation)) &&
		!input.entry_id &&
		(!Array.isArray(input.where) || input.where.length === 0)
	) {
		throw new Error(
			'Provide an entry_id or at least one condition to update or delete a hub entry.',
		);
	}
	if (
		id === 'logs.listAudit' &&
		input.cursor &&
		Object.keys(input).some((name) => name !== 'cursor' && name !== 'limit')
	) {
		throw new Error(
			'Use only cursor and optionally limit when continuing an audit log request.',
		);
	}
	if (
		id === 'oneTimeLinks.create' &&
		input.expires_at != null &&
		input.expires_in != null
	) {
		throw new Error('Provide only one of expires_at and expires_in.');
	}
	if (id === 'forms.delete' && input.confirm_delete !== true) {
		throw new Error('Feathery requires confirm_delete to delete a form.');
	}
	if (
		(id === 'accounts.updateMany' || id === 'accounts.removeMany') &&
		Array.isArray(input.items) &&
		input.items.some(
			(item: unknown) => !objectOf(item).email && !objectOf(item).account_id,
		)
	) {
		throw new Error('Specify email or account_id for every account.');
	}
}

function callbackUrl(address: string): string {
	try {
		const url = new URL(address);
		if (
			url.protocol === 'https:' &&
			!url.username &&
			!url.password &&
			!url.hash
		)
			return url.href;
	} catch {
		// Report a fixed error without exposing the supplied address.
	}
	throw new Error('Feathery webhook destinations must use HTTPS.');
}

async function addFormSecret(
	ctx: FeatheryContext,
	id: string,
	body: Record<string, unknown>,
	request: FeatheryRequest,
) {
	if (!Array.isArray(body.integrations) || body.integrations.length === 0)
		return;
	const [secrets, destinations] = await Promise.all([
		webhookSecrets(ctx),
		webhookDestinations(ctx),
	]);
	const secret = secrets[id];
	const approved = new Set(
		(destinations[id] ?? []).map((address) => callbackUrl(address)),
	);
	if (!secret && body.integrations.length > 0) {
		throw new Error(
			'Configure a shared Feathery webhook secret for this form.',
		);
	}
	body.integrations = body.integrations.map((value: unknown) => {
		const integration = objectOf(value);
		const metadata = objectOf(integration.metadata);
		for (const address of [metadata.webhook, metadata.test_webhook]) {
			if (
				address !== undefined &&
				(typeof address !== 'string' || !approved.has(callbackUrl(address)))
			) {
				throw new Error(
					'Configure the production and test webhook destinations for this form before attaching its secret.',
				);
			}
		}
		return {
			...integration,
			metadata: {
				...metadata,
				headers: [{ key: FEATHERY_SECRET_HEADER, value: secret }],
			},
		};
	});
	if (secret) request.echoes.push({ secret });
}

export function createFeatheryOperation<Id extends FeatheryOperationId>(
	id: Id,
): FeatheryOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = featheryOperationFor(id);
		const parsed = getFeatheryInputSchema(id).safeParse(input ?? {});
		if (!parsed.success) {
			throw new Error(
				`Invalid input for Feathery ${id}: ${describeIssues(id, parsed.error.issues, 'input', 5)}`,
			);
		}
		const valid = parsed.data;
		testSafeguards(id, valid);
		const request: FeatheryRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters: {},
			query: new URLSearchParams(),
			echoes: [],
			base: await apiOrigin(ctx),
		};
		const body: Record<string, unknown> = {};
		for (const field of featheryInputFields(id)) {
			const value = valid[field.name];
			if (value === undefined) continue;
			switch (field.in) {
				case 'path':
					request.pathParameters[field.wire] = String(value);
					break;
				case 'query':
					for (const item of Array.isArray(value) ? value : [value]) {
						request.query.append(
							field.wire,
							typeof item === 'object' ? JSON.stringify(item) : String(item),
						);
					}
					break;
				case 'body':
					body[field.wire] = value;
					break;
				case 'rawBody':
					request.body = value;
					break;
				default:
					throw new Error('Unsupported Feathery input field location');
			}
			if (
				![
					'type',
					'role',
					'category',
					'format',
					'status',
					'sort',
					'sort_direction',
					'operation',
					'fields',
					'operator',
				].includes(field.name) ||
				(field.name === 'fields' && typeof value === 'object')
			) {
				if (field.name !== 'files')
					request.echoes.push({ [field.wire]: value });
			}
		}
		if (id === 'forms.update')
			await addFormSecret(ctx, String(valid.form_id), body, request);
		if (operation.request === 'json' && !operation.bodyField)
			request.body = body;
		if (operation.request === 'multipart') {
			const form = new FormData();
			const files = Array.isArray(body.files) ? body.files : [];
			let remaining = 25 * 1024 * 1024;
			for (const inputFile of files) {
				const resolved = await resolveFileInput(inputFile as FileInput, {
					maxBytes: remaining,
				});
				remaining -= resolved.file.size;
				form.append('files', resolved.file, resolved.filename);
				request.echoes.push(resolved.filename);
			}
			for (const [name, value] of Object.entries(body)) {
				if (name !== 'files') form.append(name, JSON.stringify(value));
			}
			request.body = form;
		}
		const response = await makeFeatheryRequest(ctx, request);
		let result = response.body;
		if (id === 'logs.listAudit' && response.retryAfter !== undefined) {
			result = { ...objectOf(result), retry_after: response.retryAfter / 1000 };
		}
		if (
			id.startsWith('logs.') &&
			id !== 'logs.listAudit' &&
			Array.isArray(result)
		) {
			result = result.map((entry) => {
				const {
					request: _request,
					response: _response,
					...metadata
				} = objectOf(entry);
				return metadata;
			});
		}
		const allowUrl =
			id === 'oneTimeLinks.create' ||
			id === 'submissions.exportPdf' ||
			id === 'documents.fill';
		const clean = maskFeatheryOutput(
			result,
			ctx.key.replace(/^(?:Token|Bearer) /, ''),
			allowUrl,
		);
		const schema = getFeatheryOutputSchema(id);
		let parsedOutput = schema.safeParse(
			clean ?? { ok: true, status: response.status },
		);
		if (!parsedOutput.success && operation.method !== 'GET') {
			parsedOutput = schema.safeParse({
				ok: true,
				status: response.status,
				response: clean,
			});
		}
		if (!parsedOutput.success)
			throw new Error(
				`Feathery ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		return parsedOutput.data as FeatheryOperationOutputs[Id];
	};
}
