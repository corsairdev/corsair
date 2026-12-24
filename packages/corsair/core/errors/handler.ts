import type {
	CorsairErrorHandler,
	ErrorContext,
	ErrorHandler,
	RetryStrategy,
} from './index';
import { errorMessageForLog, summarizeForLog } from './log-summary';

// Logs where the call failed and why, and a summary of its input: the full
// input (an issue body, an email's text) is the customer's and stays out of
// logs. See summarizeForLog for what is kept.
const defaultErrorHandler: ErrorHandler = async (error, context) => {
	console.error(`[corsair:${context.pluginId}:${context.operation}]`, {
		error: errorMessageForLog(String(error?.message ?? error)),
		input: summarizeForLog(context.input),
	});
	return {
		maxRetries: 0,
	};
};

// Handlers pick a retry by words in the message ("connection", "429"), and log
// it. The details an app lists next to its message can hold any words, the
// customer's included, so handlers get the error with its short message.
const forHandlers = (error: Error): Error => {
	const short = (error as { shortMessage?: unknown }).shortMessage;
	if (typeof short !== 'string') return error;
	return Object.create(error, {
		message: { value: short },
		// The stack starts with the message.
		stack: { value: error.stack?.replace(error.message, () => short) },
	});
};

/**
 * Hierarchy of error handlers
 * 1. specific error's handler defined in plugin
 * 2. specific error's handler defined in root-level Corsair schema
 * 3. DEFAULT handler defined in plugin
 * 4. DEFAULT handler defined in root-level Corsair schema
 * 5. defaultErrorHandler that comes pre-configured in Corsair
 */
export async function handleCorsairError(
	error: Error,
	pluginId: string,
	operation: string,
	input: Record<string, unknown>,
	errorHandlers: CorsairErrorHandler,
): Promise<RetryStrategy> {
	const seen = forHandlers(error);
	const context = {
		pluginId,
		operation,
		input,
		originalError: error,
	} satisfies ErrorContext;

	// Find the first matching named handler. DEFAULT is the fallback, never a
	// candidate: most plugins' DEFAULT matches everything, so checking it in
	// key order would hide every named handler that comes after it.
	const matchingHandlerName = Object.keys(errorHandlers).find(
		(errorName) =>
			errorName !== 'DEFAULT' && errorHandlers[errorName]?.match(seen, context),
	);

	const pluginSpecificErrorHandler =
		errorHandlers[matchingHandlerName || 'DEFAULT']?.handler;

	const handler = pluginSpecificErrorHandler || defaultErrorHandler;

	return await handler(seen, context);
}
