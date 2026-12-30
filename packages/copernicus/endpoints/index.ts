import type { CorsairEndpoint } from 'corsair/core';
import { operations } from './types';

export { copernicusEndpointMeta, copernicusEndpointSchemas } from './types';

function endpoints<T extends Record<string, { endpoint: CorsairEndpoint }>>(
	group: T,
) {
	return Object.fromEntries(
		Object.entries(group).map(([name, op]) => [name, op.endpoint]),
	) as {
		[K in keyof T]: T[K]['endpoint'];
	};
}

export const copernicusEndpoints = {
	catalog: endpoints(operations.catalog),
	products: endpoints(operations.products),
	imagery: endpoints(operations.imagery),
	openeo: endpoints(operations.openeo),
	jobs: endpoints(operations.jobs),
	processGraphs: endpoints(operations.processGraphs),
	subscriptions: endpoints(operations.subscriptions),
	traces: endpoints(operations.traces),
	batch: endpoints(operations.batch),
	batchStatistics: endpoints(operations.batchStatistics),
	ownData: endpoints(operations.ownData),
	zarr: endpoints(operations.zarr),
};
