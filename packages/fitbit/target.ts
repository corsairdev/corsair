import { AuthMissingError } from 'corsair/core';

/** The Google Health API, successor of the Fitbit Web API (https://developers.google.com/health). */
export const FITBIT_API_BASE = 'https://health.googleapis.com';

export type FitbitCallContext = {
	key: string;
};

/** The base URL, headers and secrets of a call: the tenant's Google OAuth access token. */
export async function fitbitTarget(ctx: FitbitCallContext): Promise<{
	base: string;
	headers: Record<string, string>;
	secrets: string[];
}> {
	if (!ctx.key) throw new AuthMissingError('fitbit', 'oauth_2');
	return {
		base: FITBIT_API_BASE,
		headers: { Authorization: `Bearer ${ctx.key}` },
		secrets: [ctx.key],
	};
}

// `unknown` because an error body is untrusted provider JSON, narrowed below.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** `details[]` entries of Google's error body, each `{ "@type", ... }`. */
// `unknown` because the details are untrusted provider JSON.
function detailsOf(error: Record<string, unknown>): Record<string, unknown>[] {
	return Array.isArray(error.details) ? error.details.filter(isRecord) : [];
}

const HINT_KEYS = [
	'redirect_uri',
	'quota_limit',
	'quota_limit_value',
	'quota_metric',
];

/**
 * Google's error body (https://developers.google.com/health/endpoints):
 * `{ error: { code, message, status, details: [{ "@type":
 * "type.googleapis.com/google.rpc.ErrorInfo", reason, domain, metadata }] } }`.
 * The reason is the message, then the status and the ErrorInfo reason (Y51:
 * `ACCOUNT_NOT_LINKED` tells the agent the user has to link Google Health,
 * `RATE_LIMIT_EXCEEDED` a quota), then the documented metadata hints and
 * the field violations of a BadRequest detail.
 */
// `unknown` because the body is untrusted provider JSON.
export function fitbitVendorReason(body: unknown): string | undefined {
	if (!isRecord(body) || !isRecord(body.error)) return undefined;
	const error = body.error;
	const message =
		typeof error.message === 'string' && error.message.trim()
			? error.message.trim()
			: undefined;
	const codes: string[] = [];
	if (typeof error.status === 'string' && /^[A-Z_]{1,64}$/.test(error.status)) {
		codes.push(error.status);
	}
	const hints: string[] = [];
	const violations: string[] = [];
	for (const detail of detailsOf(error)) {
		if (
			typeof detail.reason === 'string' &&
			/^[A-Z_]{1,64}$/.test(detail.reason)
		) {
			codes.push(detail.reason);
		}
		if (isRecord(detail.metadata)) {
			for (const key of HINT_KEYS) {
				const value = detail.metadata[key];
				if (typeof value === 'string' && value.length <= 200) {
					hints.push(`${key}: ${value}`);
				}
			}
		}
		if (Array.isArray(detail.fieldViolations)) {
			for (const violation of detail.fieldViolations
				.filter(isRecord)
				.slice(0, 5)) {
				if (typeof violation.description === 'string') {
					violations.push(
						typeof violation.field === 'string'
							? `${violation.field}: ${violation.description}`
							: violation.description,
					);
				}
			}
		}
	}
	const text = [message, violations.join('; ')].filter(Boolean).join(' ');
	if (!text) return undefined;
	const tags = [...new Set(codes), ...hints].join('; ');
	return tags ? `${text} (${tags})` : text;
}

/**
 * Google documents no rate-limit headers for the Health API; a 429
 * (`RESOURCE_EXHAUSTED`) is retried with backoff (client.ts), or after a
 * Retry-After when one is sent.
 */
export function fitbitRetryAfterMs(_headers: Headers): number | undefined {
	return undefined;
}

/**
 * A 429 for the project's daily quota (86.4M requests a day) resets at the
 * end of the day: its ErrorInfo names a per-day `quota_limit`
 * (https://developers.google.com/health/rate-limits). The per-minute
 * quotas (300 a minute per user) are retried.
 */
// `unknown` because the body is untrusted provider JSON.
export function fitbitIsLongQuota(body: unknown): boolean {
	if (!isRecord(body) || !isRecord(body.error)) return false;
	return detailsOf(body.error).some(
		(detail) =>
			isRecord(detail.metadata) &&
			Object.values(detail.metadata).some(
				(value) => typeof value === 'string' && /per\s*day/i.test(value),
			),
	);
}

/** Inputs of a data point write that aren't its data field. */
const NOT_DATA_FIELDS = new Set([
	'user',
	'dataType',
	'dataPointId',
	'name',
	'dataSource',
]);

/**
 * Data types the discovery document (revision 20261207) gives no data field
 * in `DataPoint`: their points come from devices and can't be written.
 */
const UNWRITABLE_TYPES = new Set([
	'calories-in-heart-rate-zone',
	'heart-rate-notification',
	'mindfulness-session',
	'running-vertical-oscillation',
	'skin-temperature-sensors',
	'speed',
	'step-cadence',
	'stride-length',
	'total-calories',
]);

/** `nutrition-log` -> `nutritionLog`: the DataPoint field that holds a type's values. */
function dataField(dataType: string): string {
	return dataType.replace(/-([a-z0-9])/g, (_, next: string) =>
		next.toUpperCase(),
	);
}

/**
 * Rules Google states only in prose (Y36): a data point write carries exactly
 * the data field named after its `dataType` (`dataType: steps` takes `steps`,
 * not `nutritionLog`). Returns the problem, or undefined.
 */
// `unknown` because each validated input field keeps its own type.
export function checkFitbitInput(
	id: string,
	data: Record<string, unknown>,
): string | undefined {
	if (id !== 'dataPoints.create' && id !== 'dataPoints.update')
		return undefined;
	const dataType = data.dataType;
	if (typeof dataType !== 'string') return undefined;
	if (UNWRITABLE_TYPES.has(dataType)) {
		return `dataType: ${dataType} data points come from devices and can't be written`;
	}
	const expected = dataField(dataType);
	const sent = Object.keys(data).filter(
		(key) => !NOT_DATA_FIELDS.has(key) && data[key] !== undefined,
	);
	const others = sent.filter((key) => key !== expected);
	if (others.length > 0) {
		return `${others.join(', ')}: a ${dataType} data point takes only ${expected}`;
	}
	if (sent.length === 0)
		return `${expected}: required for dataType ${dataType}`;
	return undefined;
}
