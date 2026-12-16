import { asRecord } from 'corsair/core';
import type { ZeroBounceEndpoints } from '..';
import { mainBase, makeZeroBounceRequest, ZeroBounceAPIError } from '../client';
import { call } from './call';
import {
	ZeroBounceEndpointInputSchemas as Inputs,
	ZeroBounceEndpointOutputSchemas as Outputs,
} from './types';

// Reference: https://www.zerobounce.net/docs/email-validation-api-quickstart/v2-allowlist-and-blocklist

/**
 * Add and delete answer `{"Message": "..."}`: "Filter successfully added",
 * "Filter successfully updated" or "Filter successfully deleted" when
 * something changed, "Filter already exists" or "Filter does not exist" when
 * nothing did. A refused call comes back as `{"Error": ...}` and is thrown by
 * the client before this runs.
 */
// unknown: the raw body, shaped into the output here.
function changeResult(body: unknown): { success: boolean; message: string } {
	const message = asRecord(body)?.Message;
	if (typeof message !== 'string' || !message) {
		// A 200 without a Message is not a result we can report either way.
		throw new ZeroBounceAPIError(
			'ZeroBounce: the filter response had no Message',
			{ status: 200, code: 'REQUEST_FAILED', method: 'POST' },
		);
	}
	return { success: /successfully/i.test(message), message };
}

export const list: ZeroBounceEndpoints['filtersList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'filters.list',
			input: Inputs.listFilters,
			output: Outputs.listFilters,
		},
		input,
		() =>
			makeZeroBounceRequest(ctx.key, {
				kind: 'form',
				base: mainBase(ctx.options.region),
				path: '/v2/filters/list',
			}),
		(_, result) => ({ count: result.length }),
	);

// Sending a rule that exists with the other `rule` updates it.
export const add: ZeroBounceEndpoints['filtersAdd'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'filters.add',
			input: Inputs.addFilter,
			output: Outputs.addFilter,
		},
		input,
		async ({ rule, target, value }) =>
			changeResult(
				await makeZeroBounceRequest(ctx.key, {
					kind: 'form',
					base: mainBase(ctx.options.region),
					path: '/v2/filters/add',
					params: { rule, target, value },
				}),
			),
		({ rule, target }, result) => ({ rule, target, changed: result.success }),
	);

export const remove: ZeroBounceEndpoints['filtersDelete'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'filters.delete',
			input: Inputs.deleteFilter,
			output: Outputs.deleteFilter,
		},
		input,
		async ({ rule, target, value }) =>
			changeResult(
				await makeZeroBounceRequest(ctx.key, {
					kind: 'form',
					base: mainBase(ctx.options.region),
					path: '/v2/filters/delete',
					params: { rule, target, value },
				}),
			),
		({ rule, target }, result) => ({ rule, target, changed: result.success }),
	);
