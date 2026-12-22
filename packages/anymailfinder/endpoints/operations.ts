import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { AnymailFinderRequest } from '../client';
import { makeAnymailFinderRequest } from '../client';
import type { AnymailFinderContext } from '../index';
import {
	anymailfinderInputFields,
	anymailfinderOperationFor,
	customerMapKeys,
	getAnymailFinderInputSchema,
	getAnymailFinderOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
} from './openapi-schema';
import type {
	AnymailFinderOperationId,
	AnymailFinderOperationInputs,
	AnymailFinderOperationOutputs,
} from './operation-types';

export type AnymailFinderOperationEndpoint<
	Id extends AnymailFinderOperationId,
> = CorsairEndpoint<
	AnymailFinderContext,
	AnymailFinderOperationInputs[Id],
	AnymailFinderOperationOutputs[Id]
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
										anymailfinderInputFields(id)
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

/**
 * Query values: lists repeat the key (or go out as one joined value where
 * the spec says `explode: false`), maps go out as `name[key]=value`.
 */
// `unknown` because query values are validated scalars, lists or maps.
export function queryValue(value: unknown, join?: string): unknown {
	if (Array.isArray(value) && join !== undefined) {
		return value.map(String).join(join);
	}
	if (Array.isArray(value)) {
		return value.map((item) =>
			typeof item === 'object' && item !== null ? JSON.stringify(item) : item,
		);
	}
	// A map goes through as is: core writes it as `name[key]=value` (deepObject).
	return value;
}

/** Operations that download a search's rows. */
const DOWNLOAD_OPERATIONS: ReadonlySet<string> = new Set([
	'bulkSearches.download',
	'geoLeads.download',
]);

/**
 * One endpoint per manifest operation. The caller passes one flat object;
 * each named field goes to the path, query string or a header as the spec
 * says, and everything else is the request body.
 */
export function createAnymailFinderOperation<
	Id extends AnymailFinderOperationId,
>(id: Id): AnymailFinderOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = anymailfinderOperationFor(id);
		const parsedInput = getAnymailFinderInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for anymailfinder ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		const refused = inputRuleBroken(id, valid);
		if (refused !== undefined) {
			throw new Error(`Invalid input for anymailfinder ${id}: ${refused}`);
		}
		const fields = anymailfinderInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		// `unknown` because query values are validated scalars or lists.
		const query: Record<string, unknown> = {};
		const headers: Record<string, string> = {};
		for (const field of fields) {
			if (field.in === 'body') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value === undefined) continue;
			if (value === null) continue;
			switch (field.in) {
				case 'path':
					pathParameters[field.wire] = String(value);
					break;
				case 'query':
					query[field.wire] = queryValue(value, field.join);
					break;
			}
		}

		// Rows come back as JSON objects unless the caller asked for lists.
		if (DOWNLOAD_OPERATIONS.has(id) && query.download_as === undefined) {
			query.download_as = 'json_obj';
		}

		const request: AnymailFinderRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			query,
			headers,
			...(operation.timeoutMs ? { timeoutMs: operation.timeoutMs } : {}),
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};
		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		if (operation.request === 'json') {
			request.body = body;
		}

		// `unknown` because the response is untrusted until the output schema parses it.
		const result: unknown = await makeAnymailFinderRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never a Anymail Finder answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(
				`Anymail Finder ${id} answered with an HTML page, not JSON`,
			);
		}
		if (result === undefined) {
			throw new Error(
				`Anymail Finder ${id} answered without a valid JSON body`,
			);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getAnymailFinderOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			throw new Error(
				`Anymail Finder ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// A download's rows are objects (json_obj) or lists of cells (json_arr);
		// the output schema only knows they are a list.
		if (DOWNLOAD_OPERATIONS.has(id)) {
			const lists = query.download_as === 'json_arr';
			const wrong = (parsedOutput.data as unknown[]).findIndex((row) =>
				lists
					? !Array.isArray(row)
					: typeof row !== 'object' || row === null || Array.isArray(row),
			);
			if (wrong !== -1) {
				throw new Error(
					`Anymail Finder ${id} answered with row ${wrong} that is not ${lists ? 'a list of cells' : 'an object'}`,
				);
			}
		}

		// Inputs and results hold work email addresses, names, job titles and LinkedIn profiles: log only which operation ran.
		await logEventFromContext(
			ctx,
			'anymailfinder.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as AnymailFinderOperationOutputs[Id];
	};
}

/** Rows a bulk search takes (docs/bulk-search: "up to 100,000 rows"). */
const MAX_BULK_ROWS = 100_000;

/** The column-index fields of bulkSearches.create. */
const BULK_COLUMNS = [
	'domain_field_index',
	'company_name_field_index',
	'full_name_field_index',
	'first_name_field_index',
	'last_name_field_index',
	'linkedin_url_field_index',
	'email_field_index',
] as const;

/**
 * Why an input Anymail Finder would refuse is refused, or undefined. The
 * schema checks each field; these rules span fields:
 * - emails.findPerson: linkedin_url, or a name (full_name, or first_name and
 *   last_name) with domain or company_name (docs/find-person-email).
 * - bulkSearches.create: the mapped columns name one search
 *   (docs/bulk/create-json) and lie inside the first row.
 */
// `unknown` because the fields were just validated by the operation's schema.
export function inputRuleBroken(
	id: string,
	input: Record<string, unknown>,
): string | undefined {
	if (id === 'emails.findPerson') {
		const has = (name: string) =>
			typeof input[name] === 'string' && (input[name] as string).trim() !== '';
		// The docs pair the split names "unless full_name is used".
		if (!has('full_name') && has('first_name') !== has('last_name')) {
			return 'pass first_name and last_name together (or full_name)';
		}
		const named = has('full_name') || has('first_name');
		const company = has('domain') || has('company_name');
		if (!has('linkedin_url') && !(named && company)) {
			return 'pass linkedin_url, or a name (full_name, or first_name and last_name) with domain or company_name';
		}
		return undefined;
	}
	if (id !== 'bulkSearches.create') return undefined;
	const mapped = (name: string) => typeof input[name] === 'number';
	if (mapped('first_name_field_index') !== mapped('last_name_field_index')) {
		return 'map first_name_field_index and last_name_field_index together';
	}
	const categories = Array.isArray(input.decision_maker_category);
	const company =
		mapped('domain_field_index') || mapped('company_name_field_index');
	const named =
		mapped('full_name_field_index') || mapped('first_name_field_index');
	if (mapped('email_field_index')) {
		const others = BULK_COLUMNS.filter(
			(name) => name !== 'email_field_index' && mapped(name),
		);
		if (others.length > 0 || categories) {
			return 'a verification bulk maps email_field_index only, without other columns or decision_maker_category';
		}
	} else if (categories && !company) {
		return 'decision_maker_category needs domain_field_index or company_name_field_index';
	} else if (!company && !mapped('linkedin_url_field_index')) {
		return named
			? 'a name column needs domain_field_index or company_name_field_index (or map linkedin_url_field_index)'
			: 'map the columns to search: a company (domain or name), names with a company, a LinkedIn URL, or emails to verify';
	}
	const rows = Array.isArray(input.data) ? input.data : [];
	// The schema allows one more row for a header; without one, every row is data.
	if (input.has_header === false && rows.length > MAX_BULK_ROWS) {
		return `a table without a header row can have at most ${MAX_BULK_ROWS.toLocaleString('en-US')} rows`;
	}
	const width = Array.isArray(rows[0]) ? rows[0].length : 0;
	const outside = BULK_COLUMNS.find(
		(name) => mapped(name) && (input[name] as number) >= width,
	);
	if (outside !== undefined) {
		return `${outside} is past the last column of the first row (${width} columns)`;
	}
	return undefined;
}
