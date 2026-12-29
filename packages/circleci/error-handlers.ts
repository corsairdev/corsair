import type { CorsairErrorHandler } from 'corsair/core';
import { CircleCIAPIError } from './client';

/**
 * Every CircleCI API this plugin calls (v2, v3, v1.1) reports failure with an
 * ordinary HTTP status code, wrapped as `CircleCIAPIError` by `client.ts`.
 *
 * Confirmed live 2026-08-16:
 * - 429 with `x-ratelimit-*` headers (limit 300; the reset header's unit was
 *   not determined and is not relied on - see `client.ts`).
 * - 403 "Permission denied" both for genuine permission failures (group
 *   creation on this account) **and** for a context id that does not exist
 *   at all (confirmed by testing a real deleted context and a
 *   never-existed id side by side - both 403, both "Forbidden"). CircleCI
 *   does not distinguish the two on v2 context routes, so a 403 there means
 *   "not accessible", which covers both causes rather than only one. v3
 *   context routes answer 404 for both.
 *
 * **Every message-text fallback below is gated on the error having no
 * status at all.** `ApiError`'s message embeds the response body verbatim
 * for any status this plugin's own status map does not name explicitly
 * (`packages/corsair/async-core/request.ts`'s `catchErrorCodes`), and
 * `CircleCIAPIError` carries that message through unchanged - so a genuine
 * 500 whose body happens to mention a job number, org id, or any other
 * digit string containing "429" or "401" could otherwise be misclassified
 * as a rate limit or an auth failure instead of the real error. A
 * `CircleCIAPIError` is therefore classified by `.status` alone, never by
 * scanning its message; the substring fallback only ever runs for a bare
 * `Error` ("Orb not found: ..."), which carries no status to check instead.
 */
export const errorHandlers = {
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			if (error instanceof CircleCIAPIError) return error.status === 429;
			return error.message.toLowerCase().includes('429');
		},
		/**
		 * Not retried here: the shared `request` helper has already retried the
		 * 429 three times, waiting as long as CircleCI's `Retry-After` asked.
		 */
		handler: async () => ({ maxRetries: 0 }),
	},

	AUTH_ERROR: {
		match: (error: Error) => {
			if (error instanceof CircleCIAPIError) return error.status === 401;
			const msg = error.message.toLowerCase();
			return msg.includes('unauthorized') || msg.includes('401');
		},
		handler: async () => ({ maxRetries: 0 }),
	},

	/**
	 * On a v2 context route this is what CircleCI answers both for a genuine
	 * permission failure and for a subject that does not exist (a deleted or
	 * never-existed context). Do not read it as "the caller lacks access"
	 * without also considering "the id is wrong".
	 */
	PERMISSION_ERROR: {
		match: (error: Error) =>
			error instanceof CircleCIAPIError && error.status === 403,
		handler: async () => ({ maxRetries: 0 }),
	},

	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			// Same gating as RATE_LIMIT_ERROR/AUTH_ERROR above, and the same
			// class of bug: not named in the review that prompted this file's
			// header comment, but the identical pattern - found by enumerating
			// every handler with a message-text fallback rather than fixing
			// only the ones a reviewer happened to point at.
			if (error instanceof CircleCIAPIError) return error.status === 404;
			return error.message.toLowerCase().includes('not found');
		},
		handler: async () => ({ maxRetries: 0 }),
	},

	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
