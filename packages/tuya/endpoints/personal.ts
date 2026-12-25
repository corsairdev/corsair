import { z } from 'zod';

// Replies of Tuya's personal-key API (https://tuya.ai/developer/docs), reshaped to
// match what the same action returns for a developer project. Each helper takes
// `unknown` because a reply can hold any JSON until its schema here has checked it.
export const own = '/v1.0/end-user';
export const ownDevice = (a: { device_id: string }) =>
	own + '/devices/' + a.device_id;

const entry = z.object({
	device_id: z.string(),
	name: z.string(),
	category: z.string().nullish(),
	category_name: z.string().nullish(),
	product_id: z.string().nullish(),
	product_name: z.string().nullish(),
	online: z.boolean(),
	room_id: z.string().nullish(),
});
const devicesReply = z.object({ devices: z.array(entry) });
const detailReply = entry.extend({
	properties: z.record(z.string(), z.json()).nullish(),
});

/** Devices of a reply, or undefined for the caller's schema to reject. */
export function entries(result: unknown) {
	const reply = devicesReply.safeParse(result);
	return reply.success ? reply.data.devices : undefined;
}

export function appDevices(result: unknown) {
	return entries(result)?.map(({ device_id, ...rest }) => ({
		id: device_id,
		...rest,
	}));
}

/** Tuya answers success with a null result when the account has no such device. */
export function detail(result: unknown) {
	if (result === null)
		throw new Error('Device not found in this Tuya account.');
	const reply = detailReply.safeParse(result);
	return reply.success ? reply.data : undefined;
}

export function statuses(result: unknown, codes?: string[]) {
	const device = detail(result);
	return (
		device &&
		Object.entries(device.properties ?? {})
			.filter(([code]) => !codes || codes.includes(code))
			.map(([code, value]) => ({ code, value }))
	);
}

const homesReply = z.object({
	homes: z.array(
		z.object({
			home_id: z.string(),
			name: z.string(),
			role: z.string().nullish(),
			latitude: z.object({ Value: z.string() }).nullish(),
			longitude: z.object({ Value: z.string() }).nullish(),
		}),
	),
});
export function ownHomes(result: unknown) {
	const reply = homesReply.safeParse(result);
	return reply.success ? reply.data.homes : undefined;
}
export function ownHome(result: unknown, homeId: string | number) {
	const homes = ownHomes(result);
	const home = homes?.find((item) => item.home_id === String(homeId));
	if (homes && !home) throw new Error('Home not found in this Tuya account.');
	return home;
}
