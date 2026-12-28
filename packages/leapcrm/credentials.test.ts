import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { leapcrm } from './index';

const mock = () =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async () =>
		Response.json({
			data: [
				{ id: 31, name: 'AUTOMOTIVE', color: '#006A4E' },
				{ id: 19, name: 'CARPETS & FLOORING', color: '#CD9575' },
				{ id: 33, name: 'DEMOLITION SERVICES', color: '#7C0A02' },
				{ id: 40, name: 'EXCAVATION', color: '#BF4F51' },
				{ id: 30, name: 'FIRE PROTECTION', color: '#FF91AF' },
				{ id: 38, name: 'FOUNDATIONS', color: '#3D2B1F' },
				{ id: 10, name: 'GUTTERS', color: '#9966CC' },
				{ id: 23, name: 'HOME REMODELING & IMPROVEMENTS', color: '#87A96B' },
				{ id: 47, name: 'Insulation', color: '#0D98BA' },
				{ id: 5, name: 'LOCKSMITH', color: '#006A4E' },
				{ id: 24, name: 'OTHER', color: '#FF9966' },
				{ id: 16, name: 'PAVING', color: '#84DE02' },
				{ id: 27, name: 'PEST CONTROL', color: '#568203' },
				{ id: 35, name: 'PROPERTY MANAGEMENT', color: '#9F8170' },
				{ id: 8, name: 'ROOFING', color: '#9C2542' },
				{ id: 18, name: 'SECURITY', color: '#9966CC' },
				{ id: 9, name: 'SIDING', color: '#00C4B0' },
				{ id: 25, name: 'SOLAR', color: '#A52A2A' },
				{ id: 43, name: 'TILE & STONE', color: '#253529' },
				{ id: 17, name: 'TREE SERVICE', color: '#9F2B68' },
				{ id: 41, name: 'WASTEWATER TREATMENT', color: '#000000' },
				{ id: 46, name: 'WATER DAMAGE SERVICES', color: '#A57164' },
				{ id: 32, name: 'WATER TREATMENT', color: '#E0218A' },
				{ id: 11, name: 'WINDOWS', color: '#665D1E' },
			],
			status: 200,
		}),
	);
const sent = (spy: ReturnType<typeof mock>) =>
	new Headers(spy.mock.calls.at(-1)![1]?.headers).get('Authorization');

it('sends the key from the options and prefers a stored one', async () => {
	const db = createTestDatabase();
	const spy = mock();
	try {
		await createIntegrationAndAccount(db.db, 'leapcrm', 'default');
		const app = createCorsair({
			plugins: [leapcrm({ key: 'option' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.leapcrm.issue_new_dek();
		await app.leapcrm.keys.issue_new_dek();
		await app.leapcrm.api.trades.list({ limit: 20, page: 1 });
		expect(sent(spy)).toBe('Bearer option');
		await app.leapcrm.keys.set_api_key('stored');
		await app.leapcrm.api.trades.list({ limit: 20, page: 1 });
		expect(sent(spy)).toBe('Bearer stored');
	} finally {
		db.cleanup();
	}
});
it.each<{ key?: string }>([{}, { key: '' }, { key: 'bad key' }])(
	'refuses %j before a request',
	async (options) => {
		const spy = mock();
		const app = createCorsair({ plugins: [leapcrm(options)] });
		await expect(
			app.leapcrm.api.trades.list({ limit: 20, page: 1 }),
		).rejects.toThrow('auth-missing');
		expect(spy).not.toHaveBeenCalled();
	},
);
