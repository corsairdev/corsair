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
 * A choice Rizamo added after this version: a new network, a new kind of author
 * or a new kind of custom field. The rest of the answer is as described, so it
 * goes to the caller instead of failing a read. A choice that isn't text, or a
 * known kind of author with a wrong field, is not one.
 */
function isNewerChoice(issue: Issue): boolean {
	if (issue.code === 'invalid_value') return typeof issue.input === 'string';
	if (issue.code !== 'invalid_union') return false;
	if (issue.path.includes('fields')) return true;
	// Without errors no kind matched. The path then ends at the field that names the kind.
	const kind = Object(issue.input)[issue.path.at(-1) ?? ''];
	return issue.errors.length === 0 && typeof kind === 'string';
}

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
	const checked = RizamoEndpointInputSchemas[name].safeParse(given);
	if (!checked.success) {
		const [issue] = checked.error.issues as Issue[];
		throw refusal(
			{ method: 'POST', url: pathOf(name) },
			400,
			`Rizamo ${pathOf(name)}: nothing was sent. At ${issue ? placeOf(issue) : 'the top'}: ${issue?.message ?? 'not accepted'}.`,
		);
	}
	// What the schema kept: a field it doesn't declare is never sent.
	const request = toRequest(checked.data as RizamoEndpointInputs[K]);
	const answer = await makeRizamoRequest<RizamoEndpointOutputs[K]>(
		ctx.key,
		request,
	);
	// Outside makeRizamoRequest, so that this error is never tried again.
	const issues = (RizamoEndpointOutputSchemas[name].safeParse(answer, {
		reportInput: true,
	}).error?.issues ?? []) as Issue[];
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
