import { createCorsair } from 'corsair/core';
import { influxdb } from './index';

const key = process.env.INFLUXDB_API_KEY;
const instanceUrl = process.env.INFLUXDB_INSTANCE_URL;
const ready = Boolean(key && instanceUrl);

if (!ready)
	process.stderr.write(
		'Skipping InfluxDB live tests. Set INFLUXDB_API_KEY and INFLUXDB_INSTANCE_URL to enable them.\n',
	);

(ready ? describe : describe.skip)('InfluxDB live API', () => {
	it('lists buckets visible to the API token', async () => {
		const corsair = createCorsair({
			plugins: [influxdb({ key, instanceUrl })],
		});
		await expect(
			corsair.influxdb.api.buckets.list({ limit: 1 }),
		).resolves.toEqual(expect.objectContaining({ buckets: expect.any(Array) }));
	});
});
