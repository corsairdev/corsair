import { asRecord } from 'corsair/core';
import type { ZeroBounceEndpoints } from '..';
import {
	makeZeroBounceRequest,
	ZEROBOUNCE_BULK_BASE,
	ZeroBounceAPIError,
} from '../client';
import { call } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

// The Inbox Placement Tester takes the account key as a Bearer token and lives
// under `/api/ipt/` on the bulk host (the docs write "YOUR_API_HOST"; the
// official SDK, OpenAPI file and Postman collection use bulkapi).
// Reference: https://www.zerobounce.net/docs/inbox-placement-tester-api

const path = (rest: string) => `/api/ipt/${rest}`;

export const create: ZeroBounceEndpoints['inboxTestsCreate'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'inboxTests.create',
			input: Inputs.createInboxTest,
			output: Outputs.createInboxTest,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'bearer',
				method: 'POST',
				base: ZEROBOUNCE_BULK_BASE,
				path: path('test'),
				body: Object.fromEntries(
					Object.entries(parsed).filter(([, value]) => value !== undefined),
				),
			}),
		(_, result) => ({ id: String(result.id) }),
	);

export const get: ZeroBounceEndpoints['inboxTestsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'inboxTests.get',
			input: Inputs.getInboxTest,
			output: Outputs.getInboxTest,
		},
		input,
		({ id }) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'bearer',
				method: 'GET',
				base: ZEROBOUNCE_BULK_BASE,
				path: path(`test/${encodeURIComponent(id)}`),
			}),
		({ id }, result) => ({ id, status: result.status ?? undefined }),
	);

// Newest first. ZeroBounce ignores `pageSize` and `created_after`, so only the
// spellings below reach it.
export const list: ZeroBounceEndpoints['inboxTestsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'inboxTests.list',
			input: Inputs.listInboxTests,
			output: Outputs.listInboxTests,
		},
		input,
		(parsed) =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'bearer',
				method: 'GET',
				base: ZEROBOUNCE_BULK_BASE,
				path: path('tests'),
				query: {
					status: parsed.status,
					createdAfter: parsed.createdAfter,
					createdBefore: parsed.createdBefore,
					page: parsed.page,
					page_size: parsed.page_size,
				},
			}),
		(parsed, result) => ({
			page: parsed.page ?? 1,
			count: result.results.length,
		}),
	);

// Only a finished test can be deleted. ZeroBounce answers either
// `{"id", "status": "deleted"}` or an empty 204. Bearer requests require a JSON
// body unless the status is 204, so undefined here means a real 204; a JSON
// `null` is not a confirmation and fails.
// unknown: the endpoint's zod output schema parses the body.
async function deleteTest(apiKey: string, id: string): Promise<unknown> {
	const body = await makeZeroBounceRequest(apiKey, {
		kind: 'bearer',
		method: 'DELETE',
		base: ZEROBOUNCE_BULK_BASE,
		path: path(`test/${encodeURIComponent(id)}`),
	});
	if (body === undefined) return { id, status: 'deleted' };
	if (body === null) {
		throw new ZeroBounceAPIError('ZeroBounce: the delete response was empty', {
			status: 200,
			code: 'REQUEST_FAILED',
			method: 'DELETE',
		});
	}
	return body;
}

export const remove: ZeroBounceEndpoints['inboxTestsDelete'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'inboxTests.delete',
			input: Inputs.deleteInboxTest,
			output: Outputs.deleteInboxTest,
		},
		input,
		({ id }) => deleteTest(ctx.key, id),
		({ id }) => ({ id }),
	);

export const listProviders: ZeroBounceEndpoints['inboxTestsListProviders'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'inboxTests.listProviders',
			input: Inputs.listInboxProviders,
			output: Outputs.listInboxProviders,
		},
		input,
		() =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'bearer',
				method: 'GET',
				base: ZEROBOUNCE_BULK_BASE,
				path: path('providers'),
			}),
	);

export const listTypes: ZeroBounceEndpoints['inboxTestsListTypes'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'inboxTests.listTypes',
			input: Inputs.listInboxTestTypes,
			output: Outputs.listInboxTestTypes,
		},
		input,
		() =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'bearer',
				method: 'GET',
				base: ZEROBOUNCE_BULK_BASE,
				path: path('test-types'),
			}),
	);

// One URL per API key, posted (unsigned) when a test finishes. GET answers
// `{"webhookUrl": ""}` when none is set.
export const getWebhook: ZeroBounceEndpoints['inboxTestsGetWebhook'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'inboxTests.getWebhook',
			input: Inputs.getInboxWebhook,
			output: Outputs.getInboxWebhook,
		},
		input,
		() =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'bearer',
				method: 'GET',
				base: ZEROBOUNCE_BULK_BASE,
				path: path('webhook'),
			}),
		(_, result) => ({ set: Boolean(result.webhookUrl) }),
	);

// ZeroBounce documents no body for the answer, and the URL can be replaced but
// not cleared through the API.
export const setWebhook: ZeroBounceEndpoints['inboxTestsSetWebhook'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'inboxTests.setWebhook',
			input: Inputs.setInboxWebhook,
			output: Outputs.setInboxWebhook,
		},
		input,
		async ({ webhookUrl }) => {
			const body = await makeZeroBounceRequest(ctx.key, {
				kind: 'bearer',
				method: 'PUT',
				base: ZEROBOUNCE_BULK_BASE,
				path: path('webhook'),
				body: { webhookUrl },
				emptyOk: true,
			});
			const record = asRecord(body);
			return { webhookUrl, ...record, saved: true };
		},
	);
