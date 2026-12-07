import type { ItemListFilter } from '@1password/sdk';
import { logEventFromContext } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { OnePasswordEndpoints } from '..';
import { makeOnePasswordRequest, OnePasswordAPIError } from '../client';
import {
	getServiceAccountClient,
	mergeUpdate,
	requireServiceAccount,
	toConnectItem,
	toConnectItemOverview,
	toSdkCreateParams,
} from '../sdk-client';
import type {
	BatchError,
	ItemsCreateAllInput,
	OnePasswordEndpointOutputs,
	VaultItem,
} from './types';

export const list: OnePasswordEndpoints['itemsList'] = async (ctx, input) => {
	let response: OnePasswordEndpointOutputs['itemsList'];
	if (ctx.options.connectUrl) {
		if (input.state && input.state !== 'active') {
			throw new OnePasswordAPIError(
				'The 1Password Connect API lists active items only. Archived items need a service account token.',
				'UNSUPPORTED_WITH_CONNECT',
			);
		}
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsList']
		>(ctx.options.connectUrl, `v1/vaults/${input.vaultId}/items`, ctx.key, {
			method: 'GET',
			query: {
				limit: input.limit,
				offset: input.offset,
			},
		});
	} else {
		const client = await getServiceAccountClient(ctx.key);
		const filters: ItemListFilter[] =
			input.state && input.state !== 'active'
				? [
						{
							type: 'ByState',
							content: {
								active: input.state === 'all',
								archived: true,
							},
						},
					]
				: [];
		// The SDK returns the whole vault; paging is applied here.
		const all = (await client.items.list(input.vaultId, ...filters)).map(
			toConnectItemOverview,
		);
		const start = input.offset ?? 0;
		response =
			input.limit !== undefined
				? all.slice(start, start + input.limit)
				: all.slice(start);
	}

	await logEventFromContext(ctx, 'onepassword.items.list', input, 'completed');
	return response;
};

export const get: OnePasswordEndpoints['itemsGet'] = async (ctx, input) => {
	let response: OnePasswordEndpointOutputs['itemsGet'];
	if (ctx.options.connectUrl) {
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsGet']
		>(
			ctx.options.connectUrl,
			`v1/vaults/${input.vaultId}/items/${input.id}`,
			ctx.key,
			{ method: 'GET' },
		);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = toConnectItem(await client.items.get(input.vaultId, input.id));
	}

	await logEventFromContext(ctx, 'onepassword.items.get', input, 'completed');
	return response;
};

export const create: OnePasswordEndpoints['itemsCreate'] = async (
	ctx,
	input,
) => {
	let response: OnePasswordEndpointOutputs['itemsCreate'];
	if (ctx.options.connectUrl) {
		const body = {
			title: input.title,
			category: input.category,
			vault: { id: input.vaultId },
			urls: input.urls,
			fields: input.fields,
		};
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsCreate']
		>(ctx.options.connectUrl, `v1/vaults/${input.vaultId}/items`, ctx.key, {
			method: 'POST',
			body,
		});
	} else {
		const client = await getServiceAccountClient(ctx.key);
		response = toConnectItem(
			await client.items.create(toSdkCreateParams(input)),
		);
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.create',
		{ vaultId: input.vaultId, title: input.title, category: input.category },
		'completed',
	);
	return response;
};

export const update: OnePasswordEndpoints['itemsUpdate'] = async (
	ctx,
	input,
) => {
	let response: OnePasswordEndpointOutputs['itemsUpdate'];
	if (ctx.options.connectUrl) {
		const body = {
			id: input.id,
			vault: { id: input.vaultId },
			title: input.title,
			category: input.category,
			urls: input.urls,
			fields: input.fields,
		};
		response = await makeOnePasswordRequest<
			OnePasswordEndpointOutputs['itemsUpdate']
		>(
			ctx.options.connectUrl,
			`v1/vaults/${input.vaultId}/items/${input.id}`,
			ctx.key,
			{
				method: 'PUT',
				body,
			},
		);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		const existing = await client.items.get(input.vaultId, input.id);
		response = toConnectItem(
			await client.items.put(mergeUpdate(existing, input)),
		);
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.update',
		{ vaultId: input.vaultId, id: input.id },
		'completed',
	);
	return response;
};

export const deleteItem: OnePasswordEndpoints['itemsDelete'] = async (
	ctx,
	input,
) => {
	if (ctx.options.connectUrl) {
		await makeOnePasswordRequest<void>(
			ctx.options.connectUrl,
			`v1/vaults/${input.vaultId}/items/${input.id}`,
			ctx.key,
			{ method: 'DELETE' },
		);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		await client.items.delete(input.vaultId, input.id);
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.delete',
		input,
		'completed',
	);
	return { success: true };
};

export const archive: OnePasswordEndpoints['itemsArchive'] = async (
	ctx,
	input,
) => {
	requireServiceAccount(ctx.options.connectUrl, 'items.archive');
	const client = await getServiceAccountClient(ctx.key);
	await client.items.archive(input.vaultId, input.id);

	await logEventFromContext(
		ctx,
		'onepassword.items.archive',
		input,
		'completed',
	);
	return { success: true };
};

// ── Batches ──────────────────────────────────────────────────────────────────
// The SDK runs a batch in one call and reports each item on its own. Under
// Connect (and when the SDK refuses a batch with an archived or deleted item)
// the batch is one call per item, reported the same way.

function errorMessage(error: unknown): string {
	return error instanceof Error ? error.message : String(error);
}

/** The SDK's batch calls refuse an archived or deleted item this way. */
function isNotActiveError(error: unknown): boolean {
	return /not in an active state/i.test(errorMessage(error));
}

function isLimitOrAuthError(error: unknown): boolean {
	const name = (error as { constructor?: { name?: string } })?.constructor
		?.name;
	return name === 'RateLimitExceededError' || name === 'AuthExpiredError';
}

function sdkBatchError(error: { type: string; message?: string }): BatchError {
	return error.message
		? { type: error.type, message: error.message }
		: { type: error.type };
}

/** Under Connect only a missing item is that item's own problem. */
function connectItemError(error: unknown): BatchError | undefined {
	if (error instanceof ApiError && error.status === 404) {
		return { type: 'itemNotFound' };
	}
	return undefined;
}

/** In the SDK fallback, anything but a rate limit or a refused token is per item. */
function sdkItemError(error: unknown): BatchError | undefined {
	if (isLimitOrAuthError(error)) return undefined;
	return {
		type: isNotActiveError(error) ? 'itemNotActive' : 'internal',
		message: errorMessage(error),
	};
}

type Outcome<R> = { value: R } | { error: BatchError };

/**
 * Runs a batch one call per item, in order. An error `itemError` accepts is
 * recorded for that item and the batch goes on. Any other error (a rate
 * limit, a refused token, a 403 or 5xx) stops the batch:
 * - when nothing has succeeded yet, the original error is thrown unchanged,
 *   so the plugin's error handlers see its status;
 * - otherwise the results so far are returned, the failed item marked
 *   `stopped` (with its HTTP status) and the rest `notAttempted`, so a
 *   finished write is never lost and nothing needs replaying.
 */
export async function oneByOne<T, R>(
	inputs: readonly T[],
	run: (input: T) => Promise<R>,
	itemError: (error: unknown) => BatchError | undefined,
): Promise<Outcome<R>[]> {
	const outcomes: Outcome<R>[] = [];
	for (const [index, input] of inputs.entries()) {
		try {
			outcomes.push({ value: await run(input) });
		} catch (error) {
			const recorded = itemError(error);
			if (recorded) {
				outcomes.push({ error: recorded });
				continue;
			}
			if (!outcomes.some((outcome) => 'value' in outcome)) throw error;
			outcomes.push({
				error: {
					type: 'stopped',
					message: errorMessage(error),
					...(error instanceof ApiError ? { status: error.status } : {}),
				},
			});
			for (let rest = index + 1; rest < inputs.length; rest++) {
				outcomes.push({
					error: {
						type: 'notAttempted',
						message: 'Not sent: the batch stopped at an earlier error.',
					},
				});
			}
			break;
		}
	}
	return outcomes;
}

export const getAll: OnePasswordEndpoints['itemsGetAll'] = async (
	ctx,
	input,
) => {
	let response: OnePasswordEndpointOutputs['itemsGetAll'];
	const connectUrl = ctx.options.connectUrl;
	if (connectUrl) {
		const outcomes = await oneByOne(
			input.ids,
			(id) =>
				makeOnePasswordRequest<VaultItem>(
					connectUrl,
					`v1/vaults/${input.vaultId}/items/${id}`,
					ctx.key,
					{ method: 'GET' },
				),
			connectItemError,
		);
		response = outcomes.map((outcome, index) => {
			const id = input.ids[index] ?? '';
			return 'value' in outcome
				? { id, item: outcome.value }
				: { id, error: outcome.error };
		});
	} else {
		const client = await getServiceAccountClient(ctx.key);
		try {
			const { individualResponses } = await client.items.getAll(
				input.vaultId,
				input.ids,
			);
			// One response per id, in the order asked.
			response = individualResponses.map((result, index) => {
				const id = result.content?.id ?? input.ids[index] ?? '';
				if (result.content) {
					return { id, item: toConnectItem(result.content) };
				}
				return {
					id,
					error: result.error
						? sdkBatchError(result.error)
						: { type: 'internal', message: '1Password returned no result.' },
				};
			});
		} catch (error) {
			// getAll refuses the whole batch when one item is archived or
			// deleted; then each item is read on its own.
			if (!isNotActiveError(error)) throw error;
			const outcomes = await oneByOne(
				input.ids,
				(id) => client.items.get(input.vaultId, id),
				sdkItemError,
			);
			response = outcomes.map((outcome, index) => {
				const id = input.ids[index] ?? '';
				return 'value' in outcome
					? { id, item: toConnectItem(outcome.value) }
					: { id, error: outcome.error };
			});
		}
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.getAll',
		input,
		'completed',
	);
	return response;
};

function connectCreateBody(
	vaultId: string,
	item: ItemsCreateAllInput['items'][number],
) {
	return {
		title: item.title,
		category: item.category,
		vault: { id: vaultId },
		urls: item.urls,
		fields: item.fields,
	};
}

export const createAll: OnePasswordEndpoints['itemsCreateAll'] = async (
	ctx,
	input,
) => {
	let response: OnePasswordEndpointOutputs['itemsCreateAll'];
	const connectUrl = ctx.options.connectUrl;
	if (connectUrl) {
		// A failed create is never a missing item: any error stops the batch,
		// keeping the items already created in the results.
		const outcomes = await oneByOne(
			input.items,
			(item) =>
				makeOnePasswordRequest<VaultItem>(
					connectUrl,
					`v1/vaults/${input.vaultId}/items`,
					ctx.key,
					{ method: 'POST', body: connectCreateBody(input.vaultId, item) },
				),
			() => undefined,
		);
		response = outcomes.map((outcome) =>
			'value' in outcome ? { item: outcome.value } : { error: outcome.error },
		);
	} else {
		// Every item is checked before any is created.
		const params = input.items.map((item) =>
			toSdkCreateParams({ ...item, vaultId: input.vaultId }),
		);
		const client = await getServiceAccountClient(ctx.key);
		const { individualResponses } = await client.items.createAll(
			input.vaultId,
			params,
		);
		response = individualResponses.map((result) => {
			if (result.content) return { item: toConnectItem(result.content) };
			return {
				error: result.error
					? sdkBatchError(result.error)
					: { type: 'internal', message: '1Password returned no result.' },
			};
		});
	}

	// Titles are the caller's text: the event keeps only the vault and count.
	await logEventFromContext(
		ctx,
		'onepassword.items.createAll',
		{ vaultId: input.vaultId, count: input.items.length },
		'completed',
	);
	return response;
};

export const deleteAll: OnePasswordEndpoints['itemsDeleteAll'] = async (
	ctx,
	input,
) => {
	let response: OnePasswordEndpointOutputs['itemsDeleteAll'];
	const toResults = (outcomes: Outcome<unknown>[]) =>
		outcomes.map((outcome, index) => {
			const id = input.ids[index] ?? '';
			return 'value' in outcome
				? { id, success: true }
				: { id, success: false, error: outcome.error };
		});
	const connectUrl = ctx.options.connectUrl;
	if (connectUrl) {
		response = toResults(
			await oneByOne(
				input.ids,
				(id) =>
					makeOnePasswordRequest<void>(
						connectUrl,
						`v1/vaults/${input.vaultId}/items/${id}`,
						ctx.key,
						{ method: 'DELETE' },
					),
				connectItemError,
			),
		);
	} else {
		const client = await getServiceAccountClient(ctx.key);
		try {
			const { individualResponses } = await client.items.deleteAll(
				input.vaultId,
				input.ids,
			);
			response = input.ids.map((id) => {
				const result = individualResponses[id];
				if (result?.error) {
					return { id, success: false, error: sdkBatchError(result.error) };
				}
				if (!result) {
					return {
						id,
						success: false,
						error: {
							type: 'internal',
							message: '1Password returned no result.',
						},
					};
				}
				return { id, success: true };
			});
		} catch (error) {
			// deleteAll refuses the whole batch when one item is archived ("item
			// is not in an active state"), though items.delete takes archived
			// items. Then each item is deleted on its own.
			if (!isNotActiveError(error)) throw error;
			response = toResults(
				await oneByOne(
					input.ids,
					(id) => client.items.delete(input.vaultId, id),
					sdkItemError,
				),
			);
		}
	}

	await logEventFromContext(
		ctx,
		'onepassword.items.deleteAll',
		input,
		'completed',
	);
	return response;
};
