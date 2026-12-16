import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import type { OdooRequest } from '../client';
import { makeOdooRequest } from '../client';
import type { OdooContext } from '../index';
import { deniedFieldIn } from './denied-fields';
import { isCompleteDomain } from './domain';
import {
	customerMapKeys,
	getOdooInputSchema,
	getOdooOutputSchema,
	MASKED_KEY,
	maskedIssuePath,
	odooInputFields,
	odooOperationFor,
} from './openapi-schema';
import type {
	OdooOperationId,
	OdooOperationInputs,
	OdooOperationOutputs,
} from './operation-types';

export type OdooOperationEndpoint<Id extends OdooOperationId> = CorsairEndpoint<
	OdooContext,
	OdooOperationInputs[Id],
	OdooOperationOutputs[Id]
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
										odooInputFields(id)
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
 * One endpoint per manifest operation. Every Odoo route is
 * `POST /json/2/<model>/<method>`: the caller passes one flat object, `model`
 * (the generic `records.*` routes) fills the path, and everything else is the
 * JSON body of named method arguments.
 */
export function createOdooOperation<Id extends OdooOperationId>(
	id: Id,
): OdooOperationEndpoint<Id> {
	return async (ctx, input) => {
		const operation = odooOperationFor(id);
		const parsedInput = getOdooInputSchema(id).safeParse(input ?? {});
		if (!parsedInput.success) {
			// Paths and messages only: zod's messages name what was expected, not the value sent.
			throw new Error(
				`Invalid input for odoo ${id}: ${describeIssues(id, parsedInput.error.issues, 'input', 5)}`,
			);
		}
		// Send what was validated, not the caller's object.
		// `unknown` is necessary because the fields differ per operation; each was just validated.
		const valid: Record<string, unknown> = { ...parsedInput.data };
		if (!isCompleteDomain(valid.domain)) {
			throw new Error(
				`Invalid input for odoo ${id}: domain: an operator (\`&\`, \`|\` or \`!\`) is missing an operand`,
			);
		}
		// The typed operations (fixed model) never search or sort on a credential,
		// government-id or share-link field; `records.*` can, with approval.
		if (!operation.path.includes('{model}')) {
			const denied = deniedFieldIn(id.split('.')[0] ?? '', valid);
			if (denied) {
				throw new Error(
					`Odoo ${id} refuses \`${denied}\` in domain or order: a credential, government id or share-link field (records.list and records.count read it with approval)`,
				);
			}
		}
		const fields = odooInputFields(id);
		const wireNames = new Map(fields.map((field) => [field.name, field.wire]));
		const wire = (name: string) => wireNames.get(name) ?? name;

		const pathParameters: Record<string, string> = {};
		for (const field of fields) {
			if (field.in !== 'path') continue;
			const value = valid[field.name];
			delete valid[field.name];
			if (value !== undefined && value !== null) {
				pathParameters[field.wire] = String(value);
			}
		}

		// `unknown` because each body field keeps its validated type.
		const body: Record<string, unknown> = {};
		for (const [name, value] of Object.entries(valid)) {
			if (value !== undefined) body[wire(name)] = value;
		}
		const request: OdooRequest = {
			method: operation.method,
			path: operation.path,
			pathParameters,
			body,
			sensitive: customerMapKeys(operation.input, parsedInput.data),
		};

		const result = await makeOdooRequest(ctx, request);
		// Core hands back a non-JSON body as a string; an HTML page there is a
		// proxy or login page, never an Odoo answer.
		if (typeof result === 'string' && /^\s*<(!doctype|html)/i.test(result)) {
			throw new Error(`Odoo ${id} answered with an HTML page, not JSON`);
		}
		if (result === undefined) {
			throw new Error(`Odoo ${id} answered without a valid JSON body`);
		}

		// The output schema is built from the documented response; a body that
		// doesn't match it is an error, never replaced with a default.
		const parsedOutput = getOdooOutputSchema(id).safeParse(result);
		if (!parsedOutput.success) {
			throw new Error(
				`Odoo ${id} response did not match its documented schema: ${describeIssues(id, parsedOutput.error.issues, 'output', 3)}`,
			);
		}

		// Inputs and results hold contacts, orders, invoices, employee records and messages: log only which operation ran.
		await logEventFromContext(
			ctx,
			'odoo.operation',
			{ operationId: id },
			'completed',
		);
		return parsedOutput.data as OdooOperationOutputs[Id];
	};
}
