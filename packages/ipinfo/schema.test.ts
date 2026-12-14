import { IpinfoSchema } from './schema';

describe('Ipinfo schema', () => {
	it('declares a semver version', () => {
		expect(IpinfoSchema.version).toBeDefined();
		expect(IpinfoSchema.version).toMatch(/^\d+\.\d+\.\d+$/);
	});

	it('declares an entities map', () => {
		expect(typeof IpinfoSchema.entities).toBe('object');
		expect(IpinfoSchema.entities).not.toBeNull();
		expect(Array.isArray(IpinfoSchema.entities)).toBe(false);
		for (const entity of Object.values(IpinfoSchema.entities)) {
			expect(entity).toBeDefined();
		}
	});
});
