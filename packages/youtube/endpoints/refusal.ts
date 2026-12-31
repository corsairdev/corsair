import { ApiError } from 'corsair/http';

/**
 * A call the plugin refuses before it changes anything. An ApiError with a 4xx,
 * because core then gives the owner's approval back and callers see the words.
 */
export function refusal(message: string, status: 400 | 404 = 400): ApiError {
	return new ApiError(
		{ method: 'PUT', url: 'youtube' },
		{
			url: 'youtube',
			ok: false,
			status,
			statusText: status === 404 ? 'Not Found' : 'Bad Request',
			body: { error: { code: status, message } },
		},
		message,
	);
}

/** The one item a read by id returned, or a refusal that names what is missing. */
export function found<T>(items: T[] | undefined, what: string): T {
	const item = items?.[0];
	if (!item) {
		throw refusal(`YouTube has no ${what} that this account can see.`, 404);
	}
	return item;
}
