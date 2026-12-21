import { createCorsair } from 'corsair/core';
import { nagerdate } from './index';

const enabled = process.env.NAGERDATE_LIVE === '1';
if (!enabled)
	process.stderr.write(
		'Skipping live Nager.Date reads. Set NAGERDATE_LIVE=1 only for permitted use. Commercial use requires active sponsorship.\n',
	);
(enabled ? describe : describe.skip)(
	'Nager.Date live reads through Corsair',
	() => {
		const {
			nagerdate: { api },
		} = createCorsair({
			plugins: [nagerdate({ permissions: { mode: 'readonly' } })],
		});
		it('holidays.list', async () => {
			const data = await api.holidays.list({ countryCode: 'at', year: 2026 });
			expect(data.some((h) => h.date === '2026-01-01')).toBe(true);
		});
		it('holidays.next', async () => {
			const data = await api.holidays.next({ countryCode: 'AT' });
			expect(data.every((h) => h.countryCode === 'AT')).toBe(true);
		});
		it('holidays.isToday', async () => {
			const data = await api.holidays.isToday({ isoCode: 'AT-1', offset: 2 });
			expect(typeof data.isHoliday).toBe('boolean');
		});
		it('countries.list', async () => {
			const data = await api.countries.list({});
			expect(data.some((c) => c.countryCode === 'AT')).toBe(true);
		});
		it('countries.get', async () => {
			const data = await api.countries.get({ countryCode: 'at' });
			expect(data.countryCode).toBe('AT');
		});
		it('service.version', async () => {
			const data = await api.service.version({});
			expect(data.version.length).toBeGreaterThan(0);
		});
	},
);
