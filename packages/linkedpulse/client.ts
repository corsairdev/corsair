import { ApiError } from 'corsair/http';
import { z } from 'zod';
import { cleanVendorOutput, errorRedactor } from './privacy';

const errorShape = z.object({
	code: z.string().nullish(),
	message: z.string().nullish(),
	reason: z.string().nullish(),
	request_id: z.string().nullish(),
});
const vendorError = errorShape.extend({
	error: z.union([z.string(), errorShape]).nullish(),
});
const uncertain =
	'Check whether LinkedPulse completed or billed the analysis before retrying.';

export async function requestLinkedPulse(
	key: string,
	path: string,
	linkedinUrl: string,
) {
	if (!/^[\x21-\x7e]+$/.test(key))
		throw new Error('Invalid LinkedPulse API key.');
	const response = await fetch(new URL(path, 'https://api.linkedpulse.ai'), {
		method: 'POST',
		redirect: 'manual',
		signal: AbortSignal.timeout(120_000),
		headers: {
			Authorization: `Bearer ${key}`,
			'Content-Type': 'application/json',
			Accept: 'application/json',
		},
		body: JSON.stringify({ linkedin_url: linkedinUrl }),
	}).catch(() => {
		throw new Error(`LinkedPulse did not return a response. ${uncertain}`);
	});
	const raw = await response.text().catch(() => undefined);
	if (response.ok && raw === undefined)
		throw new Error(
			`LinkedPulse response body could not be read. ${uncertain}`,
		);
	let value: unknown;
	if (raw?.trim()) {
		try {
			value = JSON.parse(raw);
		} catch {
			value = raw;
		}
	}
	if (response.ok) return cleanVendorOutput(value);
	const parsed = vendorError.safeParse(value);
	const details = parsed.success ? parsed.data : undefined;
	const nested = typeof details?.error === 'object' ? details.error : undefined;
	const scrub = errorRedactor([key], { linkedin_url: linkedinUrl });
	const text = (s?: string | null) =>
		s ? scrub(s).slice(0, 4_096) : undefined;
	const code = text(nested?.code ?? details?.code);
	const message = text(
		nested?.message ??
			details?.message ??
			(typeof details?.error === 'string' ? details.error : undefined) ??
			(typeof value === 'string' ? value : undefined),
	);
	const reason = text(nested?.reason ?? details?.reason);
	const requestId = text(nested?.request_id ?? details?.request_id);
	const note =
		raw === undefined || response.status === 502 || response.status === 504
			? uncertain
			: undefined;
	const description = [
		code,
		message,
		reason,
		requestId ? `Request ID ${requestId}` : undefined,
		note,
	]
		.filter(Boolean)
		.join('. ');
	throw new ApiError(
		{ method: 'POST', url: 'LinkedPulse API' },
		{
			status: response.status,
			statusText: '',
			ok: false,
			url: 'https://api.linkedpulse.ai',
			body: { code, message, reason, requestId },
		},
		`LinkedPulse HTTP ${response.status}${description ? `: ${description}` : ''}`,
	);
}
