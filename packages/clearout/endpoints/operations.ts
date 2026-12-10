import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { clearoutOrigin, sendClearout, tryGetStoredKey } from '../client';
import type { ClearoutContext } from '../index';
import { errorEchoInput, inputFieldsAt } from './error-echo-input';
import {
	clearoutInputFields,
	clearoutOperationFor,
	getClearoutInputSchema,
	getClearoutOutputSchema,
	maskedIssuePath,
} from './openapi-schema';
import type {
	ClearoutOperationId,
	ClearoutOperationInputs,
	ClearoutOperationOutputs,
} from './operation-types';

function countCsvRecords(text: string): number {
	const csv = text.trimEnd();
	let quoted = false;
	let atFieldStart = true;
	let records = 1;
	for (let index = 0; index < csv.length; index++) {
		const char = csv[index];
		if (quoted) {
			if (char === '"') {
				if (csv[index + 1] === '"') index++;
				else quoted = false;
			}
		} else if (char === '"' && atFieldStart) {
			quoted = true;
			atFieldStart = false;
		} else if (char === '\r' || char === '\n') {
			if (char === '\r' && csv[index + 1] === '\n') index++;
			records++;
			atFieldStart = true;
		} else {
			atFieldStart = char === ',';
		}
	}
	if (quoted) throw new Error('Clearout CSV contains an unclosed quoted field');
	return records;
}

function csvUpload(
	values: Record<string, unknown>,
	type: 'finder' | 'verifier',
): FormData {
	const { csv, ...options } = values;
	if (typeof csv !== 'string' || csv.includes('\0'))
		throw new Error('Provide UTF-8 CSV text');
	const rows = countCsvRecords(csv);
	if (rows < 2 || rows > 101) {
		throw new Error('Clearout CSV must have a header and 1 to 100 data rows');
	}
	const form = new FormData();
	form.append(
		'file',
		new Blob([csv], { type: 'text/csv' }),
		`clearout-${type}.csv`,
	);
	for (const [name, value] of Object.entries(options)) {
		if (value !== undefined) form.append(name, String(value));
	}
	return form;
}

type InputIssue = {
	code: string;
	path: readonly PropertyKey[];
	message: string;
	keys?: readonly string[];
	errors?: readonly (readonly InputIssue[])[];
};

function mostSpecificIssues(issues: readonly InputIssue[]): InputIssue[] {
	return issues.flatMap((issue) => {
		if (issue.code !== 'invalid_union' || !issue.errors?.length) return [issue];
		const ranked = issue.errors.map(mostSpecificIssues).sort((a, b) => {
			const mismatches = (branch: readonly InputIssue[]) =>
				branch.filter(
					(child) =>
						child.code === 'invalid_value' &&
						child.path.length === 1 &&
						['type', 'kind', 'mode', 'identifier', 'inputType'].includes(
							String(child.path[0]),
						),
				).length;
			const tagDifference = mismatches(a) - mismatches(b);
			const missing = (branch: readonly InputIssue[]) =>
				branch.filter((child) => child.message.includes('received undefined'))
					.length;
			return tagDifference || a.length - b.length || missing(a) - missing(b);
		});
		return (ranked[0] ?? [issue]).map((child) => ({
			...child,
			path: [...issue.path, ...child.path],
		}));
	});
}

function describeInputIssues(
	id: string,
	issues: readonly InputIssue[],
): string {
	const schema = clearoutOperationFor(id).input;
	return mostSpecificIssues(issues)
		.slice(0, 3)
		.map((issue) => {
			const where = maskedIssuePath(id, issue.path, 'input') || 'input';
			const unknown = issue.keys?.length ?? 0;
			if (issue.code === 'unrecognized_keys') {
				const accepted = inputFieldsAt(schema, issue.path);
				const fields = accepted.length
					? '; ' +
						(issue.path.length ? `${where} takes ` : 'this operation takes ') +
						accepted.join(', ')
					: '';
				return `${where}: ${unknown} unknown field${unknown === 1 ? '' : 's'}${fields}`;
			}
			const message =
				issue.message.length > 400
					? `${issue.message.slice(0, 400)}… (see the input schema for details)`
					: issue.message;
			return `${where}: ${message}`;
		})
		.join('; ');
}

export function createClearoutOperation<Id extends ClearoutOperationId>(
	id: Id,
): CorsairEndpoint<
	ClearoutContext,
	ClearoutOperationInputs[Id],
	ClearoutOperationOutputs[Id]
> {
	return async (ctx, input) => {
		const operation = clearoutOperationFor(id);
		const checked = getClearoutInputSchema(id).safeParse(input ?? {});
		if (!checked.success) {
			throw new Error(
				`Invalid Clearout input for ${id}: ${describeInputIssues(id, checked.error.issues)}`,
			);
		}
		const values = checked.data;
		const query = new URLSearchParams();
		const json: Record<string, unknown> = {};
		for (const field of clearoutInputFields(id)) {
			const value = values[field.name];
			if (value === undefined) continue;
			if (field.in === 'query' && value !== null)
				query.append(field.wire, String(value));
			if (field.in === 'body') json[field.wire] = value;
		}
		const body =
			operation.request === 'multipart'
				? csvUpload(json, id.startsWith('finderLists.') ? 'finder' : 'verifier')
				: operation.request === 'json'
					? json
					: undefined;
		const storedBase = await tryGetStoredKey(() => ctx.keys?.get_api_base());
		const origin = clearoutOrigin(
			storedBase ??
				((ctx.tenantId ?? 'default') === 'default'
					? ctx.options.baseUrl
					: undefined),
		);
		const echoInput = errorEchoInput(input, operation.input);
		if (id === 'names.validate' || id === 'emailFinder.find') {
			echoInput.full_name = echoInput.name;
			echoInput.name = undefined;
		}
		const answer = await sendClearout(ctx.key, origin, {
			method: operation.method,
			path: operation.path,
			query,
			body,
			input: values,
			echoInput,
			download: operation.response === 'file',
		});
		// A write Clearout answered with a 2xx has landed: an answer of another
		// shape comes back as `{ status, raw }` (links already stripped) instead
		// of an error that invites a second, billed send (Y90/Y110).
		// Cast through `unknown`: the landed shape is outside the documented outputs.
		const asLanded = () =>
			({
				status: answer.status,
				raw: answer.data,
			}) as unknown as ClearoutOperationOutputs[Id];
		if (answer.landed) return asLanded();
		const output = answer.data;
		const parsed = getClearoutOutputSchema(id).safeParse(output);
		if (!parsed.success) {
			if (operation.method !== 'GET') return asLanded();
			throw new Error(
				`Invalid response for Clearout ${id}: ${parsed.error.issues
					.map(
						(issue) =>
							maskedIssuePath(id, issue.path, 'output') || 'response body',
					)
					.join(', ')}`,
			);
		}
		await logEventFromContext(
			ctx,
			'clearout.operation',
			{ operationId: id },
			'completed',
		);
		return parsed.data as ClearoutOperationOutputs[Id];
	};
}
