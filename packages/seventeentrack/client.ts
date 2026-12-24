import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';

const caution = ' Check the outcome before retrying.';
// The transport examines only the error envelope. Each operation validates its own success body.
export async function send(
	key: string,
	id: keyof typeof routes,
	// Validated request keys differ by tracking operation.
	args: Record<string, unknown>,
	// Each route validates its own response after transport.
): Promise<unknown> {
	if (!key || /[^\x21-\x7e]/.test(key))
		throw new AuthMissingError('seventeentrack', 'api_key');
	const { path, riskLevel } = routes[id];
	const change = riskLevel !== 'read';
	const response = await fetch('https://api.17track.net' + path, {
		method: 'POST',
		redirect: 'manual',
		credentials: 'omit',
		headers: {
			Accept: 'application/json',
			'Content-Type': 'application/json',
			'17token': key,
		},
		body: JSON.stringify(args.items ?? args),
		signal: AbortSignal.timeout(60000),
	}).catch(() => {
		throw new Error('17TRACK connection failed.' + (change ? caution : ''));
	});
	const value = await response
		.text()
		.then((text) => JSON.parse(text))
		.catch(() => undefined);
	const data = value?.data;
	const accepted = Array.isArray(data?.accepted) && data.accepted.length > 0;
	if (accepted) return value;
	// A processed batch is a result even when every parcel was rejected.
	// Authentication and service failures still take the error path.
	const authCodes = ['-18010001', '-18010002', '-18010004', '-18010005'];
	const rejected = data?.rejected?.[0]?.error?.code;
	if (
		response.ok &&
		(value?.code === 0 || value?.code === '0') &&
		Array.isArray(data?.accepted) &&
		Array.isArray(data?.rejected) &&
		data.rejected.length &&
		!data.errors?.length &&
		!authCodes.includes(String(rejected)) &&
		String(rejected) !== '-18010003'
	)
		return value;
	const reason = data?.errors?.[0]?.code ?? rejected ?? value?.code;
	if (
		!response.ok ||
		data?.errors?.length ||
		data?.rejected?.length ||
		(value?.code != null && value.code !== 0 && value.code !== '0')
	) {
		const code =
			typeof reason === 'number' || typeof reason === 'string'
				? String(reason)
				: '';
		const safe =
			/^-?\d{1,10}$/.test(code) && code !== key && code !== '0' ? code : '';
		const status = !response.ok
			? response.status
			: authCodes.includes(safe)
				? 401
				: safe === '-18010003'
					? 500
					: 400;
		const raw = response.headers.get('retry-after');
		const delay =
			raw === null
				? NaN
				: /^\d+$/.test(raw)
					? Number(raw) * 1000
					: Date.parse(raw) - Date.now();
		throw new ApiError(
			{ method: 'POST', url: id },
			{
				ok: false,
				status,
				statusText: 'Request refused',
				url: id,
				body: undefined,
			},
			'17TRACK ' +
				id +
				' (' +
				status +
				')' +
				(safe ? ' ' + safe : '') +
				(change && status >= 500 ? caution : ''),
			{ retryAfter: Number.isFinite(delay) ? Math.max(0, delay) : undefined },
		);
	}
	return value;
}
