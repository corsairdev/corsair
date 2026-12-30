import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import type { RizamoRequest } from '../client';
import { makeRizamoRequest } from '../client';
import type { RizamoContext } from '../index';
import type { RizamoEndpointInputs, RizamoEndpointOutputs } from './types';
import {
	RizamoEndpointInputSchemas,
	RizamoEndpointOutputSchemas,
} from './types';

type Issue = z.core.$ZodIssue;

/** `postsCreate` as callers write it: `posts.create`. */
const pathOf = (name: string) =>
	name.replace(
		/^([a-z]+)([A-Z])/,
		(_, group: string, first: string) => `${group}.${first.toLowerCase()}`,
	);

/** Where a value is. It stops at `fields`, whose names are the customer's own. */
function placeOf({ path }: Issue): string {
	const own = path.indexOf('fields');
	return (own < 0 ? path : path.slice(0, own + 1)).join('.') || 'the top';
}

/**
 * A choice Rizamo added after this version, such as a new network. The rest of
 * the answer is as described, so it goes to the caller instead of failing a read.
 */
const isNewerChoice = ({ code }: Issue) =>
	code === 'invalid_value' || code === 'invalid_union';

function refusal(request: RizamoRequest, status: number, message: string) {
	return new ApiError(
		{ method: request.method, url: request.url },
		{
			url: request.url,
			ok: false,
			status,
			statusText: 'Unexpected shape',
			body: { error: { code: 'unexpected_shape', message } },
		},
		message,
	);
}

/**
 * One operation: its input is checked before anything is sent, and Rizamo's
 * answer before it is stored, logged or returned.
 */
export async function call<K extends keyof RizamoEndpointOutputs>(
	ctx: RizamoContext,
	name: K,
	input: RizamoEndpointInputs[K],
	toRequest: (input: RizamoEndpointInputs[K]) => RizamoRequest,
): Promise<RizamoEndpointOutputs[K]> {
	const given = input ?? ({} as RizamoEndpointInputs[K]);
	const wrong = RizamoEndpointInputSchemas[name].safeParse(given).error;
	if (wrong) {
		const [issue] = wrong.issues as Issue[];
		throw refusal(
			{ method: 'POST', url: pathOf(name) },
			400,
			`Rizamo ${pathOf(name)}: nothing was sent. At ${issue ? placeOf(issue) : 'the top'}: ${issue?.message ?? 'not accepted'}.`,
		);
	}
	const request = toRequest(given);
	const answer = await makeRizamoRequest<RizamoEndpointOutputs[K]>(
		ctx.key,
		request,
	);
	// Outside makeRizamoRequest, so that this error is never tried again.
	const issues = (RizamoEndpointOutputSchemas[name].safeParse(answer).error
		?.issues ?? []) as Issue[];
	const unknown = issues.find((issue) => !isNewerChoice(issue));
	if (unknown) {
		const changes = request.method !== 'GET' && !request.readOnly;
		throw refusal(
			request,
			502,
			`Rizamo ${pathOf(name)}: the answer has a shape this plugin does not know, at ${placeOf(unknown)}.${changes ? ' Rizamo accepted the request, so check what it did before sending it again.' : ''}`,
		);
	}
	return answer;
}
