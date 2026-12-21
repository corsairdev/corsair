import { createCorsair } from 'corsair/core';
import { openmeteo } from './index';

const key = process.env.OPENMETEO_API_KEY?.trim();
const enabled = process.env.OPENMETEO_LIVE === '1' && Boolean(key);
if (!enabled)
	process.stderr.write(
		'Skipping live Open-Meteo reads. Set OPENMETEO_LIVE=1 with OPENMETEO_API_KEY to use commercial plan quota.\n',
	);
(enabled ? describe : describe.skip)(
	'Open-Meteo live reads through Corsair',
	() => {
		const {
			openmeteo: { api },
		} = createCorsair({
			plugins: [openmeteo({ key, permissions: { mode: 'readonly' } })],
		});
		it('weather.forecast', async () => {
			const data = await api.weather.forecast({
				latitude: 52.52,
				longitude: 13.41,
				forecast_days: 1,
				current: ['temperature_2m', 'wind_speed_10m'],
			});
			expect(data.current?.time).toBeDefined();
		});
		it('airQuality.forecast', async () => {
			const data = await api.airQuality.forecast({
				latitude: 52.52,
				longitude: 13.41,
				forecast_days: 1,
				hourly: ['pm10', 'pm2_5'],
			});
			expect(data.hourly?.time.length).toBeGreaterThan(0);
		});
		it('marine.forecast', async () => {
			const data = await api.marine.forecast({
				latitude: 54.5,
				longitude: 10.9,
				forecast_days: 1,
				hourly: ['wave_height'],
			});
			expect(data.hourly?.time.length).toBeGreaterThan(0);
		});
		it('floods.discharge', async () => {
			const data = await api.floods.discharge({
				latitude: 48.85,
				longitude: 2.35,
				forecast_days: 2,
				daily: ['river_discharge'],
			});
			expect(data.daily.time.length).toBeGreaterThan(0);
		});
		it('places.search', async () => {
			const data = await api.places.search({
				name: 'Berlin',
				count: 1,
				language: 'de',
				countryCode: 'DE',
			});
			expect(data.results?.[0]?.country_code).toBe('DE');
		});
		it('places.get', async () => {
			const data = await api.places.get({ id: 2950159 });
			expect(data.id).toBe(2950159);
		});
		it('elevation.get', async () => {
			const data = await api.elevation.get({
				latitude: [52.52],
				longitude: [13.41],
			});
			expect(data.elevation).toHaveLength(1);
		});
	},
);
