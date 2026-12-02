import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import {
	AWS_DEFAULT_REGION,
	parseAwsCredentials,
	sendAwsCommand,
} from '../client';
import type { AwsContext } from '../index';
import { fromSdkOutput, toSdkInput } from './convert';
import { awsEndpointMeta } from './meta';
import { membersOf, operationFor } from './model';
import {
	getAwsInputSchema,
	getAwsOutputSchema,
	inputMemberNames,
} from './schema';
import type { AwsEndpointInputs, AwsEndpointOutputs } from './types';

type Issue = {
	path: readonly PropertyKey[];
	message: string;
	code?: string;
	keys?: readonly string[];
};

/** A name as the caller typed it, cut to what is safe to repeat in an error. */
function safeName(name: string): string {
	const clean = name.replace(/[^A-Za-z0-9_.-]/g, '?');
	return clean.length > 40 ? `${clean.slice(0, 39)}…` : clean;
}

/**
 * Zod's issues as one line: where, and what was expected (never the value
 * sent). An unknown member names AWS's member with the same letters, since
 * the usual slip is case (`bucket` for `Bucket`).
 */
export function describeIssues(
	issues: readonly Issue[],
	known: readonly string[],
	mode: 'input' | 'output',
	limit: number,
): string {
	const byLower = new Map(known.map((name) => [name.toLowerCase(), name]));
	// An unknown member first: "bucket (did you mean Bucket?)" explains the missing Bucket too.
	const ordered = [...issues].sort(
		(a, b) =>
			Number(b.code === 'unrecognized_keys') -
			Number(a.code === 'unrecognized_keys'),
	);
	return ordered
		.slice(0, limit)
		.map((issue) => {
			const where =
				issue.path.map((part) => safeName(String(part))).join('.') ||
				(mode === 'input' ? 'input' : 'response');
			if (issue.code === 'unrecognized_keys' && issue.keys) {
				// Only a case slip of a real member is named back: any other key
				// the caller sent could be their own data (a name used as a key).
				const slips: string[] = [];
				let others = 0;
				for (const key of issue.keys) {
					const match =
						issue.path.length === 0
							? byLower.get(key.toLowerCase())
							: undefined;
					if (match && match !== key) {
						slips.push(`${safeName(key)} (did you mean ${match}?)`);
					} else {
						others++;
					}
				}
				const parts = [
					...slips.slice(0, 5),
					...(others > 0
						? [`${others} unknown member${others === 1 ? '' : 's'}`]
						: []),
				];
				const takes =
					issue.path.length === 0 && mode === 'input'
						? `; this operation takes ${known.join(', ')}`
						: '';
				return `${where}: ${slips.length > 0 ? 'unknown member ' : ''}${parts.join(', ')}${takes}`;
			}
			return `${where}: ${issue.message}`;
		})
		.join('; ');
}

/** Whether a JSON value has an own `__proto__` key anywhere. */
export function hasProtoKey(value: unknown, depth = 0): boolean {
	if (!value || typeof value !== 'object' || depth > 64) return false;
	if (value instanceof Uint8Array || value instanceof Date) return false;
	if (Object.hasOwn(value, '__proto__')) return true;
	const items = Array.isArray(value) ? value : Object.values(value);
	return items.some((item) => hasProtoKey(item, depth + 1));
}

export type AwsOperationEndpoint<Id extends keyof AwsEndpointOutputs> =
	CorsairEndpoint<AwsContext, AwsEndpointInputs[Id], AwsEndpointOutputs[Id]>;

/** The file name for a downloaded object: the last part of its key. */
function filenameOf(input: Record<string, unknown>): string | undefined {
	const key = input.Key;
	if (typeof key !== 'string') return undefined;
	const last = key.split('/').filter(Boolean).pop();
	return last ? last.slice(0, 200) : undefined;
}

/**
 * Runs one typed operation: validates the input against AWS's model, sends it
 * through the service's SDK client with the connection's credentials, and
 * checks the answer against the model's output shape.
 */
export async function runAwsOperation(
	ctx: { key: string },
	id: string,
	input: unknown,
): Promise<{ region: string; output: Record<string, unknown> }> {
	const ref = operationFor(id);
	if (hasProtoKey(input)) {
		// Zod drops an own `__proto__` key without a word; the call would go
		// without it (a DynamoDB attribute, a KMS encryption context entry).
		throw new Error(
			`Invalid input for aws ${id}: a key named __proto__ isn't supported`,
		);
	}
	const parsed = getAwsInputSchema(id).safeParse(input ?? {});
	if (!parsed.success) {
		throw new Error(
			`Invalid input for aws ${id}: ${describeIssues(parsed.error.issues, inputMemberNames(id), 'input', 5)}`,
		);
	}
	const data = parsed.data as Record<string, unknown>;
	const credentials = parseAwsCredentials(ctx.key);
	const region =
		(typeof data.region === 'string' ? data.region : undefined) ??
		credentials.region ??
		AWS_DEFAULT_REGION;
	const { input: sdkInput, bodyType } = await toSdkInput(
		ref.model,
		ref.operation.i,
		data,
	);
	// An upload with no ContentType takes the type its body came with.
	if (
		bodyType &&
		sdkInput.ContentType === undefined &&
		membersOf(ref.model, ref.operation.i)?.some(
			(member) => member[0] === 'ContentType',
		)
	) {
		sdkInput.ContentType = bodyType;
	}
	const meta = awsEndpointMeta[id as keyof typeof awsEndpointMeta];
	const raw = await sendAwsCommand({
		key: ref.key,
		operation: ref.name,
		input: sdkInput,
		credentials,
		region,
		read: meta?.riskLevel === 'read',
	});
	const json = await fromSdkOutput(raw, {
		text: ref.operation.tx,
		filename: filenameOf(sdkInput),
		contentType:
			typeof raw.ContentType === 'string' ? raw.ContentType : undefined,
		contentLength:
			typeof raw.ContentLength === 'number' ? raw.ContentLength : undefined,
	});
	const output = getAwsOutputSchema(id).safeParse(json);
	if (!output.success) {
		// Never replaced with a default (R8): a mismatch is reported.
		throw new Error(
			`AWS ${id} answered in a shape its model doesn't document: ${describeIssues(output.error.issues, [], 'output', 3)}`,
		);
	}
	return { region, output: output.data as Record<string, unknown> };
}

export function createAwsOperation<Id extends keyof AwsEndpointOutputs>(
	id: Id,
): AwsOperationEndpoint<Id> {
	return async (ctx, input) => {
		const { region, output } = await runAwsOperation(ctx, id, input);
		// Inputs and answers hold objects, secrets and customer data: log which operation ran and where.
		await logEventFromContext(
			ctx,
			'aws.operation',
			{ operationId: id, region },
			'completed',
		);
		return output as AwsEndpointOutputs[Id];
	};
}
