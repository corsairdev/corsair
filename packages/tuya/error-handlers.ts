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

/** Personal keys have their own codes for the account and for messages sent to its owner. */
export function personalFailure(code: number): readonly [number, string] {
	if (code === 1010 || code === 10010)
		return [
			401,
			'Tuya rejected this personal key. Create a new one at tuya.ai.',
		];
	if (code === 429 || code === 1199)
		return [429, 'Too many requests to Tuya. Wait a few seconds.'];
	if ([20002, 30002, 40002].includes(code))
		return [429, 'Tuya’s daily limit for messages to this account is reached.'];
	if ([20003, 30003, 40003].includes(code))
		return [429, 'The same message was just sent. Wait a minute.'];
	if ([10011, 20001, 20005, 30001, 30004, 40005, 50001].includes(code))
		return [
			409,
			'The Tuya account has no usable phone number or email for this message. Add one in the Tuya or Smart Life app.',
		];
	if (code === 40000901) return [404, 'Device not found in this Tuya account.'];
	if (code === 40000903) return [404, 'Tuya has no model for this device.'];
	if (code === 10001 || code === 1109)
		return [400, 'Check the values sent to Tuya.'];
	if (code === 1106 || code === 40000804)
		return [403, 'This Tuya account has no access to that home or device.'];
	if (code === 501)
		return [502, 'Tuya gave no reason. Check the device ID and code.'];
	return failure(code);
}
