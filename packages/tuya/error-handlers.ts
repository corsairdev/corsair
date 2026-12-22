import type { CorsairErrorHandler } from 'corsair/core';
import { ApiError } from 'corsair/http';

// Replaying a timed-out command could trigger the physical action a second time.
export const errorHandlers = {
	RATE_LIMIT: {
		match: (error: Error) => error instanceof ApiError && error.status === 429,
		handler: async () => ({ maxRetries: 0 }),
	},
	DEFAULT: {
		match: () => true,
		handler: async () => ({ maxRetries: 0 }),
	},
} satisfies CorsairErrorHandler;

export function failure(code: number) {
	if ([1001, 1004, 1005].includes(code))
		return [
			401,
			'Check the Access ID, Access Secret and data center.',
		] as const;
	if ([1010, 1011, 1012].includes(code))
		return [401, 'Tuya rejected the access token.'] as const;
	if ([1110, 1113, 1199, 28841004, 28841104].includes(code))
		return [429, 'Tuya request limit or plan quota reached.'] as const;
	if (code === 1106 || code === 1114 || (code >= 28841001 && code <= 28841106))
		return [
			403,
			'Check the project permissions, device link and IoT Core subscription.',
		] as const;
	if (code === 2001 || code === 40000801)
		return [409, 'The device is offline.'] as const;
	if (code === 2010 || code === 40000901)
		return [404, 'Device not found in this project.'] as const;
	if ([1103, 1104, 2003, 2008, 40000308].includes(code))
		return [
			400,
			'Check the command code and value against the device specification.',
		] as const;
	if (code === 1013)
		return [400, 'Check the system clock used to sign requests.'] as const;
	return [502, 'Tuya rejected the request.'] as const;
}
