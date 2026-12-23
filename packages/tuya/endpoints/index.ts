import type { CorsairEndpoint } from 'corsair/core';
import { operations } from './types';

export { tuyaEndpointMeta, tuyaEndpointSchemas } from './types';

function endpoints<T extends Record<string, { endpoint: CorsairEndpoint }>>(
	group: T,
) {
	return Object.fromEntries(
		Object.entries(group).map(([name, op]) => [name, op.endpoint]),
	) as {
		[K in keyof T]: T[K]['endpoint'];
	};
}

export const tuyaEndpoints = {
	devices: endpoints(operations.devices),
	categories: endpoints(operations.categories),
	homes: endpoints(operations.homes),
	rooms: endpoints(operations.rooms),
	spaces: endpoints(operations.spaces),
	groups: endpoints(operations.groups),
	rules: endpoints(operations.rules),
	scenes: endpoints(operations.scenes),
	automations: endpoints(operations.automations),
	timers: endpoints(operations.timers),
	weather: endpoints(operations.weather),
	notifications: endpoints(operations.notifications),
	statistics: endpoints(operations.statistics),
	cameras: endpoints(operations.cameras),
};
