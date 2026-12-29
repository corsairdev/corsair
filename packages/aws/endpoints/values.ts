import { z } from 'zod';

/**
 * How AWS values travel as JSON, in and out of every operation.
 *
 * Member names stay exactly as AWS names them (`Bucket`, `MaxKeys`,
 * `InstanceIds`), so the AWS API reference and SDK docs apply as written.
 * Only the values that have no JSON form change:
 *
 * - Timestamps go in as an ISO 8601 string, epoch seconds or a Date, and
 *   come back as ISO 8601 strings.
 * - Binary fields (a KMS plaintext, a DynamoDB `B` attribute) go in as a
 *   string, sent as its UTF-8 bytes, or `{ base64 }`, and come back as
 *   `{ base64 }`, so a value read back (a DynamoDB `LastEvaluatedKey`) can be
 *   passed in again unchanged.
 * - Streamed bodies (an S3 object) go in as a string, `{ text }`,
 *   `{ base64 }` or `{ url }`, and come back as a file (`contentBase64`
 *   or `text`, or a Files id when the host keeps large files). A body over
 *   100 MB is not read at all: it comes back with `contentOmitted:
 *   'over_limit'` and no Files id.
 */

/** An ISO 8601 date-time, epoch seconds, or (in TypeScript) a Date. */
export type AwsTimestampInput = string | number | Date;

/** Binary data: a string (sent as UTF-8), or `{ base64 }` for raw bytes. */
export type AwsBlobInput = string | { base64: string } | Uint8Array;

/** Binary data as it comes back: base64, in the same form an input takes. */
export type AwsBlobOutput = { base64: string };

/** A streamed body: a string (sent as UTF-8), `{ text }`, `{ base64 }`, `{ url }`, or a Blob. */
export type AwsBodyInput =
	| string
	| { text: string; contentType?: string }
	| { base64: string; filename?: string; contentType?: string }
	| { url: string; filename?: string; contentType?: string }
	| Uint8Array
	| Blob;

/** A free-form JSON value (Smithy `document`). */
export type AwsDocument =
	| string
	| number
	| boolean
	| null
	| AwsDocument[]
	| { [key: string]: AwsDocument };

/** Fields every typed operation takes besides AWS's own. */
export type AwsCallOptions = {
	/** The region for this call (`eu-west-1`). Defaults to the connection's region, else us-east-1. */
	region?: string;
};

export type AwsEmptyOutput = Record<string, unknown>;

/** An output whose named blob fields come back as UTF-8 text instead of base64. */
export type AwsWithText<T, K extends string> = Omit<T, K> & {
	[P in K]?: string | null;
};

export const AwsTimestampInputSchema = z
	.union([z.string().min(1), z.number(), z.date()])
	.describe('An ISO 8601 date-time (2026-01-31T12:00:00Z) or epoch seconds.');

export const AwsBlobInputSchema = z
	.union([
		z.string(),
		z.object({ base64: z.string() }).strict(),
		z.instanceof(Uint8Array),
	])
	.describe(
		'Binary data: a string (sent as its UTF-8 bytes), or {base64} for raw bytes.',
	);

const named = {
	filename: z.string().optional(),
	contentType: z.string().optional(),
};

export const AwsBodyInputSchema = z
	.union([
		z.string(),
		z.object({ text: z.string(), contentType: z.string().optional() }).strict(),
		// An empty string is a zero-byte object.
		z
			.object({ base64: z.string(), ...named })
			.strict(),
		z.object({ url: z.string().min(1), ...named }).strict(),
		z.instanceof(Uint8Array),
		z.instanceof(Blob),
	])
	.describe(
		'The content: a string (sent as UTF-8 text), {text}, {base64} for binary, or {url} to send a public file.',
	);

export const AwsDocumentSchema: z.ZodType<AwsDocument> = z.lazy(() =>
	z.union([
		z.string(),
		z.number(),
		z.boolean(),
		z.null(),
		z.array(AwsDocumentSchema),
		z.record(z.string(), AwsDocumentSchema),
	]),
);

/** AWS region names: `us-east-1`, `eu-central-2`, `us-gov-west-1`, `cn-north-1`, `eusc-de-east-1`. */
export const AWS_REGION = /^[a-z]{2,4}(-[a-z]+)+-\d{1,2}$/;

export const AwsRegionSchema = z
	.string()
	.regex(AWS_REGION, 'an AWS region such as us-east-1')
	.describe(
		"The region for this call (eu-west-1). Defaults to the connection's region, else us-east-1.",
	);
