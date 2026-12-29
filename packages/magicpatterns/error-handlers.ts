import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { MagicpatternsAPIError } from './client';

// Magic Patterns answers an HTTP error only when the Authorization header is
// missing (401) or for rate limits and outages. Everything else, a bad key
// included, is a tool result with `isError: true` whose text is a sentence
// ("Authentication failed. Please log in again.", "Project not found.",
// "Missing osId. ...", "No such file: x"), so the text is matched too.
//
// An HTTP error (core's ApiError) is routed by its status alone; the text
// checks are for Magic Patterns' tool errors.
//
// No handler retries: core's request() already retries a 429 three times
// (honouring Retry-After), and a write or a paid generation must not be
// replayed blindly.
function text(error: Error): string {
	const code = error instanceof MagicpatternsAPIError ? (error.code ?? '') : '';
	return `${error.message} ${code}`.toLowerCase();
}

export const errorHandlers = {
	AUTH_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError)
				return error.status === 401 || error.status === 403;
			const msg = text(error);
			return (
				msg.includes('authentication failed') ||
				msg.includes('invalid authorization') ||
				msg.includes('please authenticate') ||
				msg.includes('unauthorized')
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	RATE_LIMIT_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError) return error.status === 429;
			const msg = text(error);
			return msg.includes('rate limit') || msg.includes('too many requests');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// The workspace's credit pool is used up: MagicOS runs, image generation
	// and legacy prompts can't run until it refreshes or is topped up.
	INSUFFICIENT_CREDITS_ERROR: {
		match: (error: Error) => {
			// An HTTP error is routed by its status alone, so a 429 that
			// mentions a credit limit still reaches RATE_LIMIT_ERROR.
			if (error instanceof ApiError) return error.status === 402;
			const msg = text(error);
			return (
				msg.includes('out of credits') ||
				msg.includes('enough credits') ||
				msg.includes('insufficient credits') ||
				msg.includes('credit limit') ||
				msg.includes('upgrade your plan')
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	NOT_FOUND_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError) return error.status === 404;
			const msg = text(error);
			return msg.includes('not found') || msg.includes('no such file');
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	VALIDATION_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError)
				return error.status === 400 || error.status === 422;
			if (error instanceof MagicpatternsAPIError && error.code === '-32602')
				return true;
			const msg = text(error);
			return (
				msg.startsWith('missing ') ||
				msg.includes('invalid ') ||
				msg.includes('validation')
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	// Magic Patterns or a service behind it failed ("API error 500").
	// Not retried here: the call may be a write or a paid generation.
	SERVER_ERROR: {
		match: (error: Error) => {
			if (error instanceof ApiError) return error.status >= 500;
			const msg = text(error);
			return (
				/api error 5\d\d/.test(msg) ||
				msg.includes('temporarily unavailable') ||
				msg.includes('internal server error')
			);
		},
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;
