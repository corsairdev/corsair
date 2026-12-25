import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { tuya } from './index';

const {
	TUYA_CLIENT_ID: clientId,
	TUYA_API_KEY: key,
	TUYA_REGION: region,
} = process.env;
const enabled = clientId && key && region;
if (!enabled)
	console.warn(
		'Skipping live Tuya reads. Set TUYA_CLIENT_ID, TUYA_API_KEY and TUYA_REGION.',
	);
(enabled ? it : it.skip)(
	'reads linked devices with a stored Tuya project',
	async () => {
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'tuya');
			const { tuya: account } = createCorsair({
				plugins: [tuya()],
				database: db,
				kek: randomBytes(32).toString('base64'),
			});
			await account.keys.issue_new_dek();
			await account.keys.set_client_id(clientId!);
			await account.keys.set_api_key(key!);
			await account.keys.set_region(region!);
			const devices = account.api.devices;
			const list = await devices.list({ page_size: 1 });
			expect(list.length).toBeLessThanOrEqual(1);
			const first = list[0];
			if (!first) return;
			const detail = await devices.get({ device_id: first.id });
			expect(detail.id === first.id).toBe(true);
			expect('local_key' in detail || 'localKey' in first).toBe(false);
		} finally {
			cleanup();
		}
	},
	60000,
);

// Opt in separately because these additional reads consume project quota.
const virtual = enabled && process.env.TUYA_TEST_VIRTUAL_PLUG === '1';
(virtual ? it : it.skip)(
	'reads the virtual smart plug and its project space',
	async () => {
		const {
			tuya: { api },
		} = createCorsair({ plugins: [tuya({ clientId, key, region })] });
		const devices = await api.devices.list({ categories: ['cz'] });
		const plug = devices.find((item) => item.id.startsWith('vdevo'));
		if (!plug?.bindSpaceId)
			throw new Error('Link a virtual plug to a Tuya project space.');
		const ref = { device_id: plug.id };
		const space = { space_id: plug.bindSpaceId };
		const detail = await api.devices.get(ref);
		expect(detail.id === plug.id).toBe(true);
		expect('local_key' in detail || 'lat' in detail || 'ip' in detail).toBe(
			false,
		);
		// Check only field presence so a failed assertion cannot print private data.
		const local = await api.devices.revealLocalKey(ref);
		expect('local_key' in local && !('lat' in local)).toBe(true);
		const network = await api.devices.revealNetworkAndLocation(ref);
		expect(
			'lat' in network && 'lon' in network && !('local_key' in network),
		).toBe(true);
		expect(
			(await api.devices.specification(ref)).functions.length,
		).toBeGreaterThan(0);
		expect((await api.devices.status(ref)).length).toBeGreaterThan(0);
		expect((await api.devices.model(ref)).services.length).toBeGreaterThan(0);
		expect(
			(await api.devices.properties(ref)).properties.length,
		).toBeGreaterThan(0);
		expect(
			(await api.devices.batchStatus({ device_ids: [plug.id] })).length,
		).toBe(1);
		expect(String((await api.spaces.get(space)).id) === space.space_id).toBe(
			true,
		);
		const resources = await api.spaces.resources({ ...space, last_row_key: 0 });
		expect(resources.data.length).toBeGreaterThan(0);
		expect((await api.groups.list(space)).count).toBeGreaterThanOrEqual(0);
		expect((await api.rules.list(space)).total).toBeGreaterThanOrEqual(0);
	},
	120000,
);

// Read-only. The account can be empty, so each deeper read waits for something to read.
const personalKey = process.env.TUYA_PERSONAL_KEY;
if (!personalKey)
	console.warn('Skipping the live personal-key read. Set TUYA_PERSONAL_KEY.');
(personalKey ? it : it.skip)(
	'reads homes, devices and weather with a personal key',
	async () => {
		const { homes, rooms, devices, statistics, weather } = createCorsair({
			plugins: [tuya({ key: personalKey })],
		}).tuya.api;
		const [mine, found, stats, sky] = await Promise.all([
			homes.list({}),
			devices.list({}),
			statistics.available({}),
			weather.get({ lat: 40.7128, lon: -74.006, hours: 2 }),
		]);
		expect(Array.isArray(stats)).toBe(true);
		expect(sky.data).toHaveProperty(['w.temp.0']);
		const home = mine[0];
		if (home) {
			const ref = { home_id: home.home_id };
			// Compare inside the assertion so a failure cannot print a home's name or place.
			expect((await homes.get(ref)).home_id === home.home_id).toBe(true);
			expect('latitude' in home || 'lat' in home).toBe(false);
			expect(Array.isArray((await rooms.list(ref)).rooms)).toBe(true);
			expect(Array.isArray(await homes.devices(ref))).toBe(true);
		}
		const device = found[0];
		if (device) {
			const ref = { device_id: device.id };
			expect((await devices.get(ref)).id === device.id).toBe(true);
			expect((await devices.model(ref)).services.length).toBeGreaterThan(0);
			expect(Array.isArray((await devices.properties(ref)).properties)).toBe(
				true,
			);
		}
		await expect(
			devices.get({ device_id: 'missing0000000000' }),
		).rejects.toThrow(/not found/i);
	},
	60000,
);
