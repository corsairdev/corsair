import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { toFileOutput } from 'corsair/http';
import type { GarminRequest } from '../client';
import { makeGarminRequest } from '../client';
import type { GarminContext } from '../index';
import { sanitizeGarminResponse } from '../sanitize';
import {
	garminFieldsAt,
	garminInputFields,
	garminOperationFor,
	getGarminInputSchema,
	getGarminOutputSchema,
	maskedIssuePath,
	plainSentValues,
} from './openapi-schema';
import type {
	GarminOperationId,
	GarminOperationInputs,
	GarminOperationOutputs,
} from './operation-types';
import { isGarminSignInAccount, personalApiOnSignInMessage } from './summaries';

export type GarminOperationEndpoint<Id extends GarminOperationId> =
	CorsairEndpoint<
		GarminContext,
		GarminOperationInputs[Id],
		GarminOperationOutputs[Id]
	>;

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
	/** For `invalid_union`: each member's own issues. */
	errors?: readonly (readonly Issue[])[];
};

/**
 * Replaces each `invalid_union` ("Invalid input") with the issues of the
 * member that came closest: the one with the FEWEST issues (Y47), so the
 * agent learns which field of that variant is wrong. Paths stay absolute.
 */
export function closestIssues(issues: readonly Issue[], depth = 0): Issue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length || depth > 8) {
			return [issue];
		}
		// The member the input is closest to: fewest issues, and never one whose
		// fixed value (a `type: MANUAL` const) the input contradicts. Ties go to
		// the first member, the spec's default (Y47).
		const score = (member: readonly Issue[]) =>
			member.length +
			(member.some(
				(inner) => inner.code === 'invalid_value' && inner.path.length === 1,
			)
				? 1000
				: 0);
		const best =
			issue.errors.reduce<readonly Issue[] | undefined>(
				(chosen, member) =>
					chosen === undefined || score(member) < score(chosen)
						? member
						: chosen,
				undefined,
			) ?? [];
		if (best.length === 0) return [issue];
		return closestIssues(
			best.map((inner) => ({ ...inner, path: [...issue.path, ...inner.path] })),
			depth + 1,
		);
	});
}

/** An unknown key that reads as a field name, safe to repeat back. */
const FIELD_LIKE = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;

/**
 * Issue paths and zod's messages, which name what was expected rather than the
 * value sent ("Too big: expected number to be <=100"). Map keys are masked,
 * and an unknown key is named only when it reads as a field name (a typo);
 * the message lists the fields that object takes (Y47).
 */
export function describeIssues(
	id: string,
	issues: readonly Issue[],
	mode: 'input' | 'output',
	limit: number,
): string {
	return closestIssues(issues)
		.slice(0, limit)
		.map((issue) => {
			const where =
				maskedIssuePath(id, issue.path, mode) ||
				(mode === 'input' ? 'input' : 'response');
			const unknown = issue.keys?.length ?? 0;
			const fields = (names: readonly string[]) =>
				names.length > 40
					? `${names.slice(0, 40).join(', ')} and ${names.length - 40} more`
					: names.join(', ') || 'no fields';
			// A key shaped like a field name (a typo such as `goal_valeu`) is named;
			// any other key (an email, free text) is only counted.
			const named = (issue.keys ?? []).filter((key) => FIELD_LIKE.test(key));
			const label =
				unknown > 0 && named.length === unknown
					? `unknown field${unknown === 1 ? '' : 's'} ${named.slice(0, 10).join(', ')}${unknown > 10 ? ` and ${unknown - 10} more` : ''}`
					: `${unknown} unknown field${unknown === 1 ? '' : 's'}`;
			const message =
				issue.code === 'unrecognized_keys'
					? `${label}; ${
							issue.path.length === 0 && mode === 'input'
								? `this operation takes ${fields(garminInputFields(id).map((field) => field.name))}`
								: `this object takes ${fields(garminFieldsAt(id, issue.path))}`
						}`
					: issue.message ||
						(issue.code ?? 'invalid value').replaceAll('_', ' ');
			return `${where}: ${message}`;
		})
		.join('; ');
}

/** A percent-encoded name; a stray `%` keeps the raw text instead of throwing. */
function safeDecode(text: string): string {
	try {
		return decodeURIComponent(text);
	} catch {
		return text;
	}
}

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path or the query string as the spec says,
 * and everything else is the JSON body.
 */
export function createGarminOperation<Id extends GarminOperationId>(
	id: Id,
): GarminOperationEndpoint<Id> {
	return async (ctx, input) => {
		// A Garmin sign-in token can't call the Personal API: those accounts
		// read what Garmin pushed to Hub through summaries.list instead.
		if (isGarminSignInAccount(ctx)) {
			throw new Error(personalApiOnSignInMessage(id));
		}
		const operation = garminOperationFor(id);
		const parsedInput = getGarminInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for garmin ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		for (const field of garminInputFields(id)) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined || value === null) continue;
			if (field.in === 'path') {
				pathParameters[field.wire] = String(value);
			} else {
				query[field.wire] = value;
			}
		}
		const request: GarminRequest = {
			id,
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			plain: plainSentValues(operation.input, parsedInput.data),
			retrySafe: operation.retrySafe === true,
			file: operation.response === 'file',
			accept: operation.accept,
		};
		if (operation.request === 'json') {
			// `unknown` because each body field keeps its validated type.
			const body: Record<string, unknown> = {};
			// A body field can go out under another name than its input (Y99: `new_name` -> `name`).
			const wireNames = new Map(
				garminInputFields(id).map((field) => [field.name, field.wire] as const),
			);
			for (const [name, value] of Object.entries(valid)) {
				if (value !== undefined) body[wireNames.get(name) ?? name] = value;
			}
			request.body = body;
		}

		const answer = await makeGarminRequest(ctx, request);
		// A write that answered 2xx has landed: whatever the body, report it as
		// done and never throw, so the agent doesn't repeat it (Y90).
		const landed = operation.retrySafe !== true;
		const done = async (result: unknown) => {
			await logEventFromContext(
				ctx,
				'garmin.operation',
				{ operationId: id },
				'completed',
			);
			return result as GarminOperationOutputs[Id];
		};
		// `unknown` because the response is untrusted until the output schema parses it.
		let response: unknown;
		if (operation.response === 'file') {
			const disposition = answer.headers.get('content-disposition') ?? '';
			const named = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(
				disposition,
			)?.[1];
			const filename = named
				? safeDecode(named).split(/[\\/]/).pop()
				: undefined;
			const bytes = answer.bytes ?? new Uint8Array();
			if (
				operation.magic &&
				!Buffer.from(bytes.subarray(0, operation.magic.length)).equals(
					Buffer.from(operation.magic),
				)
			) {
				throw new Error(
					`Garmin ${id} answered ${answer.status} with something other than the file (${answer.headers.get('content-type') ?? 'no content type'})`,
				);
			}
			const file = toFileOutput(
				bytes,
				answer.headers.get('content-type'),
				filename ? { filename } : {},
			);
			await logEventFromContext(
				ctx,
				'garmin.operation',
				{ operationId: id },
				'completed',
			);
			return file as GarminOperationOutputs[Id];
		}
		if (
			answer.body === undefined &&
			operation.noContent &&
			!answer.unreadable
		) {
			// The documented 204 carries its reason; an empty 200 only its status.
			response = {
				noData: true,
				status: answer.status,
				...(answer.status === 204 ? { reason: operation.noContent } : {}),
			};
		} else {
			if (answer.body === undefined || typeof answer.body === 'string') {
				if (landed) {
					return done({
						success: true,
						status: answer.status,
						...(answer.body === undefined ? {} : { body: answer.body }),
					});
				}
				if (answer.unreadable) {
					throw new Error(
						`Garmin ${id} answered ${answer.status}, but its body could not be read; call it again`,
					);
				}
				// Y105: an empty 2xx (a day with no data) is an answer, not an error.
				if (answer.body === undefined) {
					return done({ noData: true, status: answer.status });
				}
				// The body itself stays out of the message: it can hold user data.
				throw new Error(`Garmin ${id} answered without a valid JSON body`);
			}
			response = await sanitizeGarminResponse(id, answer.body, answer.headers);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const outputSchema = getGarminOutputSchema(id);
		const parsedOutput = outputSchema.safeParse(response);
		if (!parsedOutput.success) {
			if (landed) {
				return done({
					status: answer.status,
					body: response,
					schemaMismatch: describeIssues(
						id,
						parsedOutput.error.issues,
						'output',
						3,
					),
				});
			}
			throw new Error(
				`Garmin ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results can hold customer data: log only which operation ran.
		return done(parsedOutput.data);
	};
}
